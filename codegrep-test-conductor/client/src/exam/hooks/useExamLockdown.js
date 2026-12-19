import { useCallback, useEffect, useState } from 'react';

/**
 * Client-side exam lockdown & anti-popup / anti-focus-loss shield (zero server calls).
 *
 * Note: Standard web browsers cannot detect OS-level screen sharing (Zoom/OBS/Meet).
 * This hook enforces everything possible inside the browser:
 * - Blocks `window.open` popups and `target="_blank"` new-window links
 * - Blocks `navigator.mediaDevices.getDisplayMedia` in-page screen capture
 * - Hides/blurs exam content immediately on `blur`, `visibilitychange`, or fullscreen exit
 * - Blocks new-window/print/devtools shortcuts and right-click/copy on exam questions
 */
export function useExamLockdown({ enabled, requireFullscreen = false }) {
  const [isShielded, setIsShielded] = useState(false);
  const [shieldReason, setShieldReason] = useState(null);
  const [violationCount, setViolationCount] = useState(0);

  const triggerShield = useCallback((reason) => {
    setIsShielded(true);
    setShieldReason(reason);
    setViolationCount((c) => c + 1);
  }, []);

  const dismissShield = useCallback(async () => {
    if (requireFullscreen && !document.fullscreenElement && document.documentElement.requestFullscreen) {
      try {
        await document.documentElement.requestFullscreen();
      } catch {
        // Non-fatal if browser blocks programmatic fullscreen
      }
    }
    setIsShielded(false);
    setShieldReason(null);
  }, [requireFullscreen]);

  useEffect(() => {
    if (!enabled) {
      return undefined;
    }

    // 1. Block window.open popups
    const originalWindowOpen = window.open;
    window.open = () => {
      triggerShield('Popup windows are disabled during the exam.');
      return null;
    };

    // 2. Block in-page getDisplayMedia screen-sharing calls
    let originalGetDisplayMedia = null;
    if (navigator.mediaDevices && navigator.mediaDevices.getDisplayMedia) {
      originalGetDisplayMedia = navigator.mediaDevices.getDisplayMedia.bind(navigator.mediaDevices);
      navigator.mediaDevices.getDisplayMedia = () => {
        triggerShield('Screen sharing is blocked during the exam.');
        return Promise.reject(new DOMException('Display capture is disabled during exam', 'NotAllowedError'));
      };
    }

    // 3. Hide exam content on tab switch, window blur, or fullscreen exit
    const onVisibilityChange = () => {
      if (document.hidden) {
        triggerShield('Tab switch or window minimize detected. Exam content hidden.');
      }
    };

    const onWindowBlur = () => {
      triggerShield('Window lost focus (possible external app or screen-share switch).');
    };

    const onFullscreenChange = () => {
      if (requireFullscreen && !document.fullscreenElement) {
        triggerShield('Fullscreen mode exited. Re-enter fullscreen to view the exam.');
      }
    };

    // 4. Block target="_blank" links & popup/print/devtools shortcuts
    const onClickCapture = (e) => {
      const anchor = e.target?.closest?.('a[target="_blank"]');
      if (anchor) {
        e.preventDefault();
        e.stopPropagation();
        triggerShield('Opening external windows or tabs is blocked during the exam.');
      }
    };

    const onKeyDown = (e) => {
      const key = (e.key || '').toLowerCase();
      const mod = e.ctrlKey || e.metaKey;

      const isBlockedShortcut =
        (mod && (key === 'n' || key === 't' || key === 'p' || key === 'w')) ||
        (mod && e.shiftKey && (key === 'n' || key === 'i' || key === 'j' || key === 'c')) ||
        key === 'f12' ||
        key === 'printscreen';

      if (isBlockedShortcut) {
        e.preventDefault();
        e.stopPropagation();
        triggerShield('Keyboard shortcuts for popups, printing, or developer tools are disabled.');
      }
    };

    const onContextMenu = (e) => {
      e.preventDefault();
    };

    const onCopyCut = (e) => {
      const tag = e.target?.tagName;
      if (tag !== 'INPUT' && tag !== 'TEXTAREA') {
        e.preventDefault();
      }
    };

    document.addEventListener('visibilitychange', onVisibilityChange);
    window.addEventListener('blur', onWindowBlur);
    document.addEventListener('fullscreenchange', onFullscreenChange);
    document.addEventListener('click', onClickCapture, true);
    window.addEventListener('keydown', onKeyDown, true);
    document.addEventListener('contextmenu', onContextMenu);
    document.addEventListener('copy', onCopyCut);
    document.addEventListener('cut', onCopyCut);

    return () => {
      window.open = originalWindowOpen;
      if (originalGetDisplayMedia && navigator.mediaDevices) {
        navigator.mediaDevices.getDisplayMedia = originalGetDisplayMedia;
      }
      document.removeEventListener('visibilitychange', onVisibilityChange);
      window.removeEventListener('blur', onWindowBlur);
      document.removeEventListener('fullscreenchange', onFullscreenChange);
      document.removeEventListener('click', onClickCapture, true);
      window.removeEventListener('keydown', onKeyDown, true);
      document.removeEventListener('contextmenu', onContextMenu);
      document.removeEventListener('copy', onCopyCut);
      document.removeEventListener('cut', onCopyCut);
    };
  }, [enabled, requireFullscreen, triggerShield]);

  return {
    isShielded: enabled && isShielded,
    shieldReason: enabled ? shieldReason : null,
    violationCount,
    dismissShield,
  };
}
