import { Copy, MessageCircle, Twitter, Linkedin } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';
import { toast } from 'sonner';

interface ShareButtonsProps {
  content: string;
  title?: string;
  className?: string;
}

export const ShareButtons = ({ content, title = 'KPI Dashboard Insight', className = '' }: ShareButtonsProps) => {
  const formattedContent = `${title}\n\n${content}\n\n--\nShared from KPI Dashboard`;

  const copyToClipboard = async () => {
    try {
      await navigator.clipboard.writeText(formattedContent);
      toast.success('Copied to clipboard');
    } catch (err) {
      toast.error('Failed to copy');
    }
  };

  const shareToWhatsApp = () => {
    const url = `https://wa.me/?text=${encodeURIComponent(formattedContent)}`;
    window.open(url, '_blank');
  };

  const shareToTwitter = () => {
    // Twitter has a 280 char limit, truncate if needed
    const tweetContent = content.length > 200 
      ? `${content.substring(0, 197)}...` 
      : content;
    const url = `https://twitter.com/intent/tweet?text=${encodeURIComponent(`${title}\n\n${tweetContent}`)}`;
    window.open(url, '_blank');
  };

  const shareToLinkedIn = () => {
    // LinkedIn sharing via text isn't directly supported, use a summary approach
    const url = `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(window.location.href)}&summary=${encodeURIComponent(formattedContent)}`;
    window.open(url, '_blank');
  };

  return (
    <TooltipProvider>
      <div className={`flex items-center gap-1 ${className}`}>
        <Tooltip>
          <TooltipTrigger asChild>
            <Button
              variant="ghost"
              size="icon"
              className="h-7 w-7"
              onClick={copyToClipboard}
            >
              <Copy className="h-3.5 w-3.5" />
            </Button>
          </TooltipTrigger>
          <TooltipContent>Copy to clipboard</TooltipContent>
        </Tooltip>

        <Tooltip>
          <TooltipTrigger asChild>
            <Button
              variant="ghost"
              size="icon"
              className="h-7 w-7"
              onClick={shareToWhatsApp}
            >
              <MessageCircle className="h-3.5 w-3.5" />
            </Button>
          </TooltipTrigger>
          <TooltipContent>Share to WhatsApp</TooltipContent>
        </Tooltip>

        <Tooltip>
          <TooltipTrigger asChild>
            <Button
              variant="ghost"
              size="icon"
              className="h-7 w-7"
              onClick={shareToTwitter}
            >
              <Twitter className="h-3.5 w-3.5" />
            </Button>
          </TooltipTrigger>
          <TooltipContent>Share to X/Twitter</TooltipContent>
        </Tooltip>

        <Tooltip>
          <TooltipTrigger asChild>
            <Button
              variant="ghost"
              size="icon"
              className="h-7 w-7"
              onClick={shareToLinkedIn}
            >
              <Linkedin className="h-3.5 w-3.5" />
            </Button>
          </TooltipTrigger>
          <TooltipContent>Share to LinkedIn</TooltipContent>
        </Tooltip>
      </div>
    </TooltipProvider>
  );
};
