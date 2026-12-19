import { useEffect, useRef, useState } from 'react';
import { X } from 'lucide-react';
import type { AwardItem } from '../../types/award';
import { ScrollReveal } from '../animation/ScrollReveal';
import { AwardCard } from '../cards/AwardCard';
import { useLenis } from '../../hooks/useLenis';

export function AwardList({ awards }: { awards: AwardItem[] }) {
  const [selectedAward, setSelectedAward] = useState<AwardItem | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const { stopScroll, startScroll } = useLenis();

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (selectedAward) {
      stopScroll();
      if (!dialog.open) {
        dialog.showModal();
        dialog.scrollTop = 0;
      }
    } else {
      if (dialog.open) {
        dialog.close();
      }
      startScroll();
    }

    return () => {
      startScroll();
    };
  }, [selectedAward, stopScroll, startScroll]);

  return (
    <>
      <ScrollReveal staggerChildren className="space-y-6 md:space-y-8">
        {awards.map((award) => (
          <AwardCard key={award.id} award={award} onInspect={setSelectedAward} />
        ))}
      </ScrollReveal>

      {/* Native <dialog> modal for certificate/documentation inspection */}
      <dialog
        ref={dialogRef}
        data-lenis-prevent
        aria-labelledby="award-dialog-title"
        onClose={() => setSelectedAward(null)}
        onClick={(event) => {
          if (event.target === dialogRef.current) {
            setSelectedAward(null);
          }
        }}
        className="m-auto max-h-[88dvh] w-[min(92vw,720px)] overflow-y-auto overscroll-contain rounded-2xl border-2 border-[var(--color-deep-blue)] bg-[var(--color-warm-white)] p-6 text-[var(--color-ink)] shadow-2xl md:p-8"
      >
        {selectedAward ? (
          <div>
            <div className="flex items-start justify-between gap-4 border-b border-[var(--color-hairline)] pb-4">
              <div>
                <p className="font-sans text-xs font-bold tracking-[0.16em] text-[var(--color-deep-blue)] uppercase">
                  {selectedAward.number} — {selectedAward.rank}
                </p>
                <h1
                  id="award-dialog-title"
                  className="font-display mt-1 text-2xl font-bold tracking-[-0.02em] text-[var(--color-deep-blue)] md:text-3xl"
                >
                  {selectedAward.title}
                </h1>
              </div>

              <button
                type="button"
                autoFocus
                onClick={() => setSelectedAward(null)}
                aria-label="Close certificate preview"
                className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-[14px] border border-[var(--color-deep-blue)] text-[var(--color-deep-blue)] transition-colors hover:bg-[var(--color-deep-blue)] hover:text-[var(--color-warm-white)]"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div className="mt-6">
              {selectedAward.image ? (
                <img
                  src={selectedAward.image}
                  alt={selectedAward.imageAlt ?? `${selectedAward.title} certificate`}
                  className="w-full rounded-xl border border-[var(--color-hairline-strong)] object-contain"
                />
              ) : (
                <div className="flex aspect-[16/10] flex-col items-center justify-center rounded-xl border border-dashed border-[var(--color-deep-blue)]/45 bg-[var(--color-warm-surface)] p-8 text-center">
                  <p className="font-display text-lg font-bold text-[var(--color-deep-blue)]">
                    Certificate / Documentation Frame
                  </p>
                  <p className="mt-2 max-w-md font-sans text-sm text-[var(--color-ink)]/75">
                    No image has been attached yet. Set the{' '}
                    <code className="rounded bg-[var(--color-warm-white)] px-1.5 py-0.5 font-mono text-xs">
                      image
                    </code>{' '}
                    field for <strong>{selectedAward.title}</strong> in{' '}
                    <code className="rounded bg-[var(--color-warm-white)] px-1.5 py-0.5 font-mono text-xs">
                      src/data/awards.ts
                    </code>
                    .
                  </p>
                </div>
              )}
            </div>
          </div>
        ) : null}
      </dialog>
    </>
  );
}
