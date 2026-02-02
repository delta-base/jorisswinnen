
# Update Share Buttons: Replace Twitter & WhatsApp with Mastodon & GitHub

## Overview
Modify the ShareButtons component to change the social sharing options:
- **Remove**: Twitter/X and WhatsApp
- **Keep**: Copy to clipboard and LinkedIn  
- **Add**: Mastodon and GitHub (Gist)

---

## Changes Required

### File: `src/components/ShareButtons.tsx`

#### 1. Update Imports
Replace `MessageCircle` and `Twitter` with `Github` icon. For Mastodon, use a generic share icon since lucide-react doesn't have a native Mastodon icon.

```typescript
// Before
import { Copy, MessageCircle, Twitter, Linkedin } from 'lucide-react';

// After  
import { Copy, Linkedin, Github, Share2 } from 'lucide-react';
```

#### 2. Remove Unused Functions
- Delete `shareToWhatsApp()` function
- Delete `shareToTwitter()` function

#### 3. Add New Share Functions

**Mastodon Share:**
```typescript
const shareToMastodon = () => {
  // Mastodon uses a share intent URL that prompts user for their instance
  const mastodonUrl = `https://mastodonshare.com/?text=${encodeURIComponent(formattedContent)}`;
  window.open(mastodonUrl, '_blank');
};
```

**GitHub Gist Share:**
```typescript
const shareToGitHub = () => {
  // GitHub Gist - opens gist creation page with content pre-filled
  const gistUrl = `https://gist.github.com/?filename=kpi-insight.md&value=${encodeURIComponent(formattedContent)}`;
  window.open(gistUrl, '_blank');
};
```

#### 4. Update Button Order in JSX

New button order:
1. **Copy** - Copy to clipboard (keep as-is)
2. **LinkedIn** - Share to LinkedIn (keep as-is)
3. **Mastodon** - Share to Mastodon (new)
4. **GitHub** - Create GitHub Gist (new)

---

## Visual Layout

```text
[Copy] [LinkedIn] [Mastodon] [GitHub]
  📋      💼         🐘         🐙
```

---

## Technical Details

### Mastodon Sharing
Mastodon is decentralized, so there's no single share URL. Using `mastodonshare.com` which is a common bridge that lets users pick their instance:
- URL: `https://mastodonshare.com/?text={content}`
- Alternative: `https://toot.kytta.dev/?text={content}` (another popular option)

### GitHub Gist
GitHub Gist doesn't have a direct pre-fill API via URL, so we'll link to the gist creation page:
- URL: `https://gist.github.com/` 
- User can paste content after copying

For better UX, the GitHub button will copy content first, then open the Gist page.

---

## Files to Modify
- `src/components/ShareButtons.tsx` - Update imports, functions, and buttons
