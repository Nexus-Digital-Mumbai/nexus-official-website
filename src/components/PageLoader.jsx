import { useEffect } from 'react';

/*
 * Nexus page loader.
 * Dismisses the static #boot-loader in index.html immediately on mount so
 * prerendered content and client route transitions remain instantaneous.
 */
export default function PageLoader() {
  useEffect(() => {
    const boot = document.getElementById('boot-loader');
    if (!boot) return;
    boot.classList.add('is-done');
    const removeTimer = setTimeout(() => boot.remove(), 300);
    return () => clearTimeout(removeTimer);
  }, []);

  return null;
}
