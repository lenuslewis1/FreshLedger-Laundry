import React, { useEffect, useState } from 'react';

export default function InstallApp({ visible }) {
  const [installPrompt, setInstallPrompt] = useState(null);
  const [installed, setInstalled] = useState(() =>
    window.matchMedia('(display-mode: standalone)').matches || navigator.standalone === true
  );
  const [showInstructions, setShowInstructions] = useState(false);

  useEffect(() => {
    function rememberPrompt(event) {
      if (!window.matchMedia('(any-pointer: coarse)').matches) return;
      event.preventDefault();
      setInstallPrompt(event);
    }

    function markInstalled() {
      setInstallPrompt(null);
      setInstalled(true);
    }

    window.addEventListener('beforeinstallprompt', rememberPrompt);
    window.addEventListener('appinstalled', markInstalled);
    return () => {
      window.removeEventListener('beforeinstallprompt', rememberPrompt);
      window.removeEventListener('appinstalled', markInstalled);
    };
  }, []);

  async function install() {
    if (!installPrompt) {
      setShowInstructions((open) => !open);
      return;
    }

    setInstallPrompt(null);
    setShowInstructions(false);
    try {
      const { outcome } = await installPrompt.prompt();
      if (outcome === 'accepted') setInstalled(true);
    } catch {
      setShowInstructions(true);
    }
  }

  if (!visible || installed) return null;

  const isAppleMobile = /iPad|iPhone|iPod/.test(navigator.userAgent)
    || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);

  return (
    <div className="auth-install">
      <button
        type="button"
        onClick={install}
        aria-controls={installPrompt ? undefined : 'install-instructions'}
        aria-expanded={installPrompt ? undefined : showInstructions}
      >
        Install App
      </button>
      <p id="install-instructions" hidden={!showInstructions}>
        {isAppleMobile ? (
          <>In Safari, tap <strong>Share</strong>, then <strong>Add to Home Screen</strong>. Turn on <strong>Open as Web App</strong> if shown, then tap <strong>Add</strong>.</>
        ) : (
          <>In Chrome, open the browser menu and choose <strong>Install app</strong>. If you see <strong>Add to Home screen</strong>, open it and choose <strong>Install</strong>.</>
        )}
      </p>
    </div>
  );
}
