import { useState, useCallback, useEffect, useRef } from 'react';
import { DashboardColumn } from '@/types/dashboard';
import { formatDashboardContext } from '@/lib/formatDashboardContext';

interface QAMessage {
  role: 'user' | 'assistant';
  content: string;
}

interface UseOwnerQAProps {
  column: DashboardColumn;
  allColumns: DashboardColumn[];
}

const CHAT_URL = `${import.meta.env.VITE_SUPABASE_URL}/functions/v1/ai-chat`;

export function useOwnerQA({ column, allColumns }: UseOwnerQAProps) {
  const [messages, setMessages] = useState<QAMessage[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [streamingContent, setStreamingContent] = useState('');
  const sessionTokenRef = useRef<string | null>(null);
  const isInitializingRef = useRef(false);

  // Initialize session token on mount (once per page load)
  useEffect(() => {
    const initSession = async () => {
      if (sessionTokenRef.current || isInitializingRef.current) return;
      
      isInitializingRef.current = true;
      try {
        const response = await fetch(CHAT_URL, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY}`,
          },
          body: JSON.stringify({}),
        });
        
        if (response.ok) {
          const data = await response.json();
          if (data.sessionToken) {
            sessionTokenRef.current = data.sessionToken;
          }
        }
      } catch (err) {
        console.error('Failed to initialize QA session:', err);
      } finally {
        isInitializingRef.current = false;
      }
    };
    
    initSession();
  }, []);

  const sendAnswer = useCallback(async (userAnswer: string) => {
    // Ensure we have a session token
    if (!sessionTokenRef.current) {
      setMessages(prev => [...prev, { role: 'assistant', content: 'Error: Session not initialized. Please refresh the page.' }]);
      return;
    }

    const userMessage: QAMessage = { role: 'user', content: userAnswer };
    setMessages(prev => [...prev, userMessage]);
    setIsLoading(true);
    setStreamingContent('');

    try {
      const dashboardContext = formatDashboardContext(allColumns, column.id);
      
      const response = await fetch(CHAT_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY}`,
          'x-session-token': sessionTokenRef.current,
        },
        body: JSON.stringify({
          messages: [
            ...messages.map(m => ({ role: m.role, content: m.content })),
            { role: 'user', content: userAnswer },
          ],
          dashboardContext,
          mode: 'inline-qa',
          ownerQuestion: column.ownerQuestion,
          pillar: column.id,
        }),
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.error || 'Failed to get AI response');
      }

      const reader = response.body?.getReader();
      if (!reader) throw new Error('No response body');

      const decoder = new TextDecoder();
      let fullContent = '';
      let buffer = '';

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;

        buffer += decoder.decode(value, { stream: true });

        let newlineIndex: number;
        while ((newlineIndex = buffer.indexOf('\n')) !== -1) {
          let line = buffer.slice(0, newlineIndex);
          buffer = buffer.slice(newlineIndex + 1);

          if (line.endsWith('\r')) line = line.slice(0, -1);
          if (line.startsWith(':') || line.trim() === '') continue;
          if (!line.startsWith('data: ')) continue;

          const jsonStr = line.slice(6).trim();
          if (jsonStr === '[DONE]') break;

          try {
            const parsed = JSON.parse(jsonStr);
            const content = parsed.choices?.[0]?.delta?.content;
            if (content) {
              fullContent += content;
              setStreamingContent(fullContent);
            }
          } catch {
            buffer = line + '\n' + buffer;
            break;
          }
        }
      }

      setMessages(prev => [...prev, { role: 'assistant', content: fullContent }]);
      setStreamingContent('');
    } catch (error) {
      console.error('Owner QA error:', error);
      const errorMessage = error instanceof Error ? error.message : 'Failed to get AI response';
      setMessages(prev => [...prev, { role: 'assistant', content: `Error: ${errorMessage}` }]);
      setStreamingContent('');
    } finally {
      setIsLoading(false);
    }
  }, [messages, column, allColumns]);

  const reset = useCallback(() => {
    setMessages([]);
    setStreamingContent('');
    setIsLoading(false);
  }, []);

  return {
    messages,
    isLoading,
    streamingContent,
    sendAnswer,
    reset,
    currentResponse: streamingContent || messages[messages.length - 1]?.content || '',
    hasConversation: messages.length > 0,
  };
}
