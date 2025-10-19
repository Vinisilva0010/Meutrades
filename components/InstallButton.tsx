import React, { useEffect, useState } from "react";

// TypeScript interface for the BeforeInstallPromptEvent
interface BeforeInstallPromptEvent extends Event {
  readonly platforms: string[];
  readonly userChoice: Promise<{
    outcome: 'accepted' | 'dismissed';
    platform: string;
  }>;
  prompt(): Promise<void>;
}

export const InstallButton: React.FC = () => {
  const [deferredPrompt, setDeferredPrompt] = useState<BeforeInstallPromptEvent | null>(null);

  useEffect(() => {
    const handler = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e as BeforeInstallPromptEvent);
    };
    window.addEventListener("beforeinstallprompt", handler);
    return () => window.removeEventListener("beforeinstallprompt", handler);
  }, []);

  const handleInstall = () => {
    if (!deferredPrompt) return;
    deferredPrompt.prompt();
    deferredPrompt.userChoice.then(() => {
      setDeferredPrompt(null);
    });
  };

  if (!deferredPrompt) {
    return null;
  }

  return (
    <button
      onClick={handleInstall}
      className="px-2 sm:px-3 py-1 rounded-md bg-purple-600 text-white font-bold hover:bg-purple-500 transition-colors shadow-[0_0_8px_rgba(155,77,255,0.7)] whitespace-nowrap text-[10px] sm:text-xs"
    >
      📲 Instalar
    </button>
  );
};
