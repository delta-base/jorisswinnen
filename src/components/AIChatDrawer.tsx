import { useState, useRef, useEffect } from 'react';
import ReactMarkdown from 'react-markdown';
import { Send, X, Loader2, Trash2, Sparkles, Briefcase, Users, HelpCircle, GraduationCap } from 'lucide-react';
import { Sheet, SheetContent, SheetHeader, SheetTitle } from '@/components/ui/sheet';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useAIChat, Message } from '@/hooks/useAIChat';
import { audienceQuestions, audienceLabels, AudienceType, healthScoreQuestions } from '@/data/audienceQuestions';
import { ShareButtons } from '@/components/ShareButtons';
import { cn } from '@/lib/utils';

interface AIChatDrawerProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  currentPillar: 'project' | 'flow' | 'maturity' | 'value' | 'sales' | 'finance';
}

export const AIChatDrawer = ({ open, onOpenChange, currentPillar }: AIChatDrawerProps) => {
  const { messages, isLoading, error, sendMessage, clearMessages } = useAIChat(currentPillar);
  const [input, setInput] = useState('');
  const [audience, setAudience] = useState<AudienceType>('executive');
  const scrollRef = useRef<HTMLDivElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const questionSets = audienceQuestions[audience];

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  useEffect(() => {
    if (open && textareaRef.current) {
      textareaRef.current.focus();
    }
  }, [open]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;
    const message = input;
    setInput('');
    await sendMessage(message);
  };

  const handleSuggestionClick = async (question: string) => {
    if (isLoading) return;
    await sendMessage(question);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit(e);
    }
  };

  const pillarColors = {
    project: 'text-status-purple',
    flow: 'text-status-green',
    maturity: 'text-status-teal',
    value: 'text-status-gold',
  };

  const pillarBgColors = {
    project: 'bg-status-purple/10 border-status-purple/30 hover:bg-status-purple/20',
    flow: 'bg-status-green/10 border-status-green/30 hover:bg-status-green/20',
    maturity: 'bg-status-teal/10 border-status-teal/30 hover:bg-status-teal/20',
    value: 'bg-status-gold/10 border-status-gold/30 hover:bg-status-gold/20',
  };

  const pillarLabels = {
    project: 'PROJECT',
    flow: 'FLOW',
    maturity: 'MATURITY',
    value: 'VALUE',
  };

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent className="w-full sm:max-w-lg flex flex-col h-full p-0">
        <SheetHeader className="px-6 py-4 border-b">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Sparkles className={cn('h-5 w-5', pillarColors[currentPillar])} />
              <SheetTitle>AI Assistant</SheetTitle>
            </div>
            <div className="flex items-center gap-2">
              {messages.length > 0 && (
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={clearMessages}
                  className="h-8 w-8"
                  title="Clear conversation"
                >
                  <Trash2 className="h-4 w-4" />
                </Button>
              )}
              <Button
                variant="ghost"
                size="icon"
                onClick={() => onOpenChange(false)}
                className="h-8 w-8"
              >
                <X className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </SheetHeader>

        <ScrollArea className="flex-1 px-6" ref={scrollRef}>
          <div className="py-4 space-y-4">
            {messages.length === 0 && (
              <div className="space-y-4">
                <p className="text-sm text-muted-foreground">
                  Ask me anything about your KPIs, trends, or how to improve performance.
                </p>

                {/* Health Score Explanation - Primary Prompt */}
                <button
                  onClick={() => handleSuggestionClick(healthScoreQuestions[currentPillar])}
                  disabled={isLoading}
                  className={cn(
                    'w-full text-left text-sm px-4 py-3 rounded-lg border-2 transition-all disabled:opacity-50',
                    'flex items-center gap-3',
                    pillarBgColors[currentPillar]
                  )}
                >
                  <HelpCircle className={cn('h-5 w-5 shrink-0', pillarColors[currentPillar])} />
                  <span className="font-medium">
                    How is my {pillarLabels[currentPillar]} health score calculated?
                  </span>
                </button>
                
                <Select value={audience} onValueChange={(value: AudienceType) => setAudience(value)}>
                  <SelectTrigger className="w-full bg-background">
                    <div className="flex items-center gap-2">
                      {audience === 'executive' ? (
                        <Briefcase className="h-4 w-4" />
                      ) : audience === 'enablement' ? (
                        <GraduationCap className="h-4 w-4" />
                      ) : (
                        <Users className="h-4 w-4" />
                      )}
                      <SelectValue />
                    </div>
                  </SelectTrigger>
                  <SelectContent className="bg-popover z-50">
                    <SelectItem value="executive">
                      <div className="flex items-center gap-2">
                        <Briefcase className="h-4 w-4" />
                        <span>{audienceLabels.executive}</span>
                      </div>
                    </SelectItem>
                    <SelectItem value="delivery">
                      <div className="flex items-center gap-2">
                        <Users className="h-4 w-4" />
                        <span>{audienceLabels.delivery}</span>
                      </div>
                    </SelectItem>
                    <SelectItem value="enablement">
                      <div className="flex items-center gap-2">
                        <GraduationCap className="h-4 w-4" />
                        <span>{audienceLabels.enablement}</span>
                      </div>
                    </SelectItem>
                  </SelectContent>
                </Select>

                <div className="space-y-6">
                  {questionSets.map((set, setIndex) => (
                    <div key={set.title} className="space-y-2">
                      <p className="text-xs font-medium text-muted-foreground uppercase tracking-wide">
                        {set.title}
                      </p>
                      <div className="flex flex-col gap-2">
                        {set.questions.map((question, index) => (
                          <button
                            key={index}
                            onClick={() => handleSuggestionClick(question)}
                            disabled={isLoading}
                            className="text-left text-sm px-3 py-2 rounded-lg bg-muted hover:bg-muted/80 transition-colors disabled:opacity-50"
                          >
                            {question}
                          </button>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {messages.map((message, index) => (
              <MessageBubble 
                key={index} 
                message={message} 
                previousMessage={index > 0 ? messages[index - 1] : undefined}
              />
            ))}

            {isLoading && messages[messages.length - 1]?.role !== 'assistant' && (
              <div className="flex items-center gap-2 text-muted-foreground">
                <Loader2 className="h-4 w-4 animate-spin" />
                <span className="text-sm">Thinking...</span>
              </div>
            )}

            {error && (
              <div className="text-sm text-destructive bg-destructive/10 px-3 py-2 rounded-lg">
                {error}
              </div>
            )}
          </div>
        </ScrollArea>

        <form onSubmit={handleSubmit} className="px-6 py-4 border-t bg-background">
          <div className="flex gap-2">
            <Textarea
              ref={textareaRef}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Ask about your KPIs..."
              className="min-h-[44px] max-h-32 resize-none"
              rows={1}
              disabled={isLoading}
            />
            <Button type="submit" size="icon" disabled={!input.trim() || isLoading}>
              {isLoading ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <Send className="h-4 w-4" />
              )}
            </Button>
          </div>
        </form>
      </SheetContent>
    </Sheet>
  );
};

interface MessageBubbleProps {
  message: Message;
  previousMessage?: Message;
}

function MessageBubble({ message, previousMessage }: MessageBubbleProps) {
  const isUser = message.role === 'user';

  // Format content for sharing (include question if this is an assistant message)
  const getShareContent = () => {
    if (isUser) return message.content;
    const question = previousMessage?.role === 'user' ? previousMessage.content : '';
    return question 
      ? `Q: ${question}\n\nA: ${message.content}`
      : message.content;
  };

  return (
    <div className={cn('flex flex-col', isUser ? 'items-end' : 'items-start')}>
      <div
        className={cn(
          'max-w-[85%] rounded-lg px-4 py-2',
          isUser
            ? 'bg-primary text-primary-foreground'
            : 'bg-muted prose prose-sm dark:prose-invert max-w-none'
        )}
      >
        {isUser ? (
          <p className="text-sm whitespace-pre-wrap">{message.content}</p>
        ) : (
          <ReactMarkdown
            components={{
              p: ({ children }) => <p className="mb-2 last:mb-0">{children}</p>,
              ul: ({ children }) => <ul className="mb-2 ml-4 list-disc">{children}</ul>,
              ol: ({ children }) => <ol className="mb-2 ml-4 list-decimal">{children}</ol>,
              li: ({ children }) => <li className="mb-1">{children}</li>,
              strong: ({ children }) => <strong className="font-semibold">{children}</strong>,
              h3: ({ children }) => <h3 className="font-semibold mt-3 mb-1">{children}</h3>,
            }}
          >
            {message.content}
          </ReactMarkdown>
        )}
      </div>
      {/* Share buttons for assistant messages */}
      {!isUser && (
        <ShareButtons 
          content={getShareContent()} 
          title="KPI Dashboard Insight"
          className="mt-1 opacity-60 hover:opacity-100 transition-opacity"
        />
      )}
    </div>
  );
}
