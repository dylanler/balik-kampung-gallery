import { useEffect } from 'react';
import { X } from 'lucide-react';

interface KeyboardGuideModalProps {
  open: boolean;
  onClose: () => void;
}

const SHORTCUTS = [
  { keys: ['←', '→'], description: 'Previous / next artwork in lightbox' },
  { keys: ['Space'], description: 'Play or pause 8-second Zen slideshow' },
  { keys: ['C'], description: 'Inspect JavaScript drawing source code' },
  { keys: ['L'], description: 'Switch between Artwork Print & Paint Live' },
  { keys: ['R'], description: 'Repaint live p5.brush canvas with new seed' },
  { keys: ['D'], description: 'Download high-res 1200×1200 PNG' },
  { keys: ['I'], description: 'Toggle Museum Placard & Style DNA drawer' },
  { keys: ['+', '-'], description: 'Zoom in / out on artwork (0 resets)' },
  { keys: ['H'], description: 'Zen Mode — hide all UI chrome' },
  { keys: ['F'], description: 'Toggle distraction-free Fullscreen' },
  { keys: ['S'], description: 'Toggle Tropical Rain & Dusk soundscape' },
  { keys: ['/'], description: 'Focus gallery search bar' },
  { keys: ['?'], description: 'Open or close this keyboard guide' },
  { keys: ['Esc'], description: 'Close lightbox or active dialog' },
];

export function KeyboardGuideModal({ open, onClose }: KeyboardGuideModalProps) {
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Keyboard shortcuts"
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-4 backdrop-blur-sm animate-zen-in"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="max-h-[88vh] w-full max-w-md overflow-y-auto rounded-2xl border border-hairline bg-elevated p-6 shadow-2xl"
      >
        <div className="flex items-center justify-between border-b border-hairline pb-4">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-bata">
              Quiet Navigation
            </p>
            <h2 className="mt-1 font-serif text-2xl font-medium text-ink">
              Keyboard Guide
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close keyboard guide"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-hairline text-stone transition-colors hover:text-ink"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <ul className="mt-4 space-y-2.5">
          {SHORTCUTS.map((item) => (
            <li
              key={item.description}
              className="flex items-center justify-between gap-4 text-xs"
            >
              <span className="text-stone">{item.description}</span>
              <span className="flex shrink-0 items-center gap-1">
                {item.keys.map((k) => (
                  <kbd
                    key={k}
                    className="min-w-[26px] rounded-md border border-hairline bg-surface px-1.5 py-0.5 text-center font-mono text-[11px] text-ink"
                  >
                    {k}
                  </kbd>
                ))}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
