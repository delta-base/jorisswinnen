import { Copy, Linkedin, Github, Share2 } from 'lucide-react';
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

  const shareToLinkedIn = () => {
    const url = `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(window.location.href)}&summary=${encodeURIComponent(formattedContent)}`;
    window.open(url, '_blank');
  };

  const shareToMastodon = () => {
    // Mastodon uses a share intent URL that prompts user for their instance
    const mastodonUrl = `https://mastodonshare.com/?text=${encodeURIComponent(formattedContent)}`;
    window.open(mastodonUrl, '_blank');
  };

  const shareToGitHub = async () => {
    // Copy content first for better UX, then open Gist page
    try {
      await navigator.clipboard.writeText(formattedContent);
      toast.success('Content copied! Paste it in GitHub Gist');
      window.open('https://gist.github.com/', '_blank');
    } catch (err) {
      window.open('https://gist.github.com/', '_blank');
    }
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
              onClick={shareToLinkedIn}
            >
              <Linkedin className="h-3.5 w-3.5" />
            </Button>
          </TooltipTrigger>
          <TooltipContent>Share to LinkedIn</TooltipContent>
        </Tooltip>

        <Tooltip>
          <TooltipTrigger asChild>
            <Button
              variant="ghost"
              size="icon"
              className="h-7 w-7"
              onClick={shareToMastodon}
            >
              <Share2 className="h-3.5 w-3.5" />
            </Button>
          </TooltipTrigger>
          <TooltipContent>Share to Mastodon</TooltipContent>
        </Tooltip>

        <Tooltip>
          <TooltipTrigger asChild>
            <Button
              variant="ghost"
              size="icon"
              className="h-7 w-7"
              onClick={shareToGitHub}
            >
              <Github className="h-3.5 w-3.5" />
            </Button>
          </TooltipTrigger>
          <TooltipContent>Create GitHub Gist</TooltipContent>
        </Tooltip>
      </div>
    </TooltipProvider>
  );
};
