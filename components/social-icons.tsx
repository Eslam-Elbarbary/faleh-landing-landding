import type { SocialKey } from "./site-data";

type GlyphProps = { className?: string };

/**
 * Brand glyphs drawn locally (lucide ships no brand marks) so the section needs
 * no extra icon dependency. Each one is paired with a visible or assistive
 * label, never used as the only identifier.
 */

export function FacebookGlyph({ className = "size-5" }: GlyphProps) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden className={`fill-current ${className}`}>
      <path d="M22 12.06C22 6.5 17.52 2 12 2S2 6.5 2 12.06c0 5.02 3.66 9.18 8.44 9.94v-7.03H7.9v-2.91h2.54V9.85c0-2.52 1.49-3.91 3.78-3.91 1.1 0 2.24.2 2.24.2v2.46h-1.26c-1.24 0-1.63.78-1.63 1.57v1.89h2.78l-.45 2.91h-2.33V22c4.78-.76 8.43-4.92 8.43-9.94Z" />
    </svg>
  );
}

export function TikTokGlyph({ className = "size-5" }: GlyphProps) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden className={`fill-current ${className}`}>
      <path d="M16.5 2h-3.2v13.2a2.5 2.5 0 1 1-2.1-2.47V9.44a5.9 5.9 0 1 0 5.3 5.87V9.06a7.2 7.2 0 0 0 4 1.26V7.07a4.07 4.07 0 0 1-2.9-1.2A4.1 4.1 0 0 1 16.5 2Z" />
    </svg>
  );
}

export function InstagramGlyph({ className = "size-5" }: GlyphProps) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden className={className} fill="none" stroke="currentColor" strokeWidth="1.9">
      <rect x="2.9" y="2.9" width="18.2" height="18.2" rx="5.3" />
      <circle cx="12" cy="12" r="4.1" />
      <circle cx="17.3" cy="6.7" r="1.15" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function YouTubeGlyph({ className = "size-5" }: GlyphProps) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden className={`fill-current ${className}`}>
      <path d="M23.5 6.9a3.02 3.02 0 0 0-2.12-2.14C19.5 4.25 12 4.25 12 4.25s-7.5 0-9.38.51A3.02 3.02 0 0 0 .5 6.9C0 8.79 0 12 0 12s0 3.21.5 5.1a3.02 3.02 0 0 0 2.12 2.14c1.88.51 9.38.51 9.38.51s7.5 0 9.38-.51a3.02 3.02 0 0 0 2.12-2.14c.5-1.89.5-5.1.5-5.1s0-3.21-.5-5.1ZM9.55 15.57V8.43L15.82 12l-6.27 3.57Z" />
    </svg>
  );
}

export function SnapchatGlyph({ className = "size-5" }: GlyphProps) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden className={`fill-current ${className}`}>
      <path d="M12 2.2c3.05 0 5.2 2.14 5.2 5.2 0 1.06-.08 1.92-.08 2.6 0 .48.4.75.95.56l.86-.3c.5-.18.98.1.98.6 0 .58-.58.88-1.25 1.17-.77.33-1.5.63-1.5 1.2 0 .87 1.54 2.3 3.44 2.78.37.1.56.38.46.74-.2.68-1.32 1.07-2.46 1.26-.28.05-.37.2-.45.5-.1.4-.2.86-.6.86-.37 0-.85-.2-1.52-.2-.86 0-1.5.2-2.26.77-.75.57-1.4.86-2.17.86-.77 0-1.42-.29-2.17-.86-.76-.57-1.4-.77-2.26-.77-.67 0-1.15.2-1.52.2-.4 0-.5-.46-.6-.86-.08-.3-.17-.45-.45-.5-1.14-.19-2.26-.58-2.46-1.26-.1-.36.09-.64.46-.74C4.1 15.53 5.64 14.1 5.64 13.23c0-.57-.73-.87-1.5-1.2-.67-.29-1.25-.59-1.25-1.17 0-.5.48-.78.98-.6l.86.3c.55.19.95-.08.95-.56 0-.68-.08-1.54-.08-2.6 0-3.06 2.15-5.2 5.2-5.2Z" />
    </svg>
  );
}

export function WhatsAppGlyph({ className = "size-5" }: GlyphProps) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden className={`fill-current ${className}`}>
      <path d="M12.04 2C6.6 2 2.2 6.4 2.2 11.84c0 1.73.45 3.4 1.32 4.89L2.1 22l5.42-1.4a9.84 9.84 0 0 0 4.52 1.1h.01c5.43 0 9.84-4.4 9.84-9.85C21.89 6.41 17.47 2 12.04 2Zm0 17.84h-.01a8.2 8.2 0 0 1-4.16-1.13l-.3-.18-3.1.8.83-3.01-.2-.31a8.14 8.14 0 0 1-1.25-4.34 8.2 8.2 0 1 1 8.19 8.17Zm4.48-6.11c-.24-.12-1.45-.72-1.67-.8-.22-.08-.39-.12-.55.12-.16.24-.63.8-.77.96-.14.17-.28.18-.52.06-.25-.12-1.04-.38-1.97-1.22a7.4 7.4 0 0 1-1.37-1.7c-.14-.24-.01-.37.11-.49.11-.11.24-.28.37-.43.12-.14.16-.24.24-.4.08-.17.04-.31-.02-.43-.06-.12-.55-1.33-.76-1.82-.2-.47-.4-.41-.55-.42h-.47c-.16 0-.43.06-.65.3-.22.24-.86.84-.86 2.05s.88 2.37 1 2.54c.12.16 1.73 2.64 4.2 3.7.58.26 1.04.41 1.4.52.59.19 1.13.16 1.55.1.47-.07 1.45-.59 1.66-1.17.2-.57.2-1.06.14-1.16-.06-.1-.22-.16-.46-.28Z" />
    </svg>
  );
}

export const socialGlyphs: Record<SocialKey, (p: GlyphProps) => React.ReactElement> = {
  facebook: FacebookGlyph,
  tiktok: TikTokGlyph,
  instagram: InstagramGlyph,
  youtube: YouTubeGlyph,
  snapchat: SnapchatGlyph,
  whatsapp: WhatsAppGlyph,
};
