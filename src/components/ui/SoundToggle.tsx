import { useEffect, useState } from 'react';
import { Volume2, VolumeX } from 'lucide-react';
import { soundEngine } from '../../lib/soundEngine';

export function SoundToggle() {
  const [muted, setMuted] = useState(() => soundEngine.isMuted());

  useEffect(() => {
    const unsubscribe = soundEngine.subscribe(setMuted);

    // Unlock calming ambient music cleanly on the user's first interaction
    const handleFirstGesture = () => {
      soundEngine.unlockAndStartAmbient();
    };

    const handleGlobalClick = (event: MouseEvent) => {
      const target = event.target as HTMLElement | null;
      if (!target) return;
      if (target.closest('[data-sound-toggle="true"]')) return;
      if (target.closest('a, button, [role="tab"], [role="button"]')) {
        soundEngine.unlockAndStartAmbient();
        soundEngine.playClick();
      }
    };

    window.addEventListener('pointerdown', handleFirstGesture, { once: true, passive: true });
    document.addEventListener('click', handleGlobalClick, true);

    return () => {
      unsubscribe();
      window.removeEventListener('pointerdown', handleFirstGesture);
      document.removeEventListener('click', handleGlobalClick, true);
    };
  }, []);

  return (
    <button
      type="button"
      data-sound-toggle="true"
      onClick={() => soundEngine.toggleMute()}
      aria-pressed={!muted}
      aria-label={muted ? 'Unmute background music and sound effects' : 'Mute background music and sound effects'}
      title={muted ? 'Turn sound on' : 'Turn sound off'}
      className="fixed right-4 bottom-4 z-40 inline-flex h-11 cursor-pointer items-center gap-2 rounded-[16px] border border-[var(--color-deep-blue)]/30 bg-[var(--color-warm-white)]/92 px-3.5 font-sans text-[11px] font-bold tracking-[0.12em] text-[var(--color-deep-blue)] uppercase shadow-[0_8px_22px_rgba(14,35,117,0.12)] backdrop-blur-sm transition-colors duration-200 hover:border-[var(--color-deep-blue)] hover:bg-[var(--color-lime-cream)] md:right-6 md:bottom-6"
    >
      {muted ? (
        <VolumeX className="h-4 w-4 shrink-0" aria-hidden="true" />
      ) : (
        <Volume2 className="h-4 w-4 shrink-0" aria-hidden="true" />
      )}
      <span className="hidden sm:inline">{muted ? 'Sound Off' : 'Sound On'}</span>
    </button>
  );
}
