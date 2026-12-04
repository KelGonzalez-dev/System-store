// Navegación interna. Los destinos pueden escribirse como '#/menu/boscan', '/menu/boscan' o '#sedes' (sección de inicio).
export const go = (target) => window.dispatchEvent(new CustomEvent('jb:go', { detail: target }));

/** '#/menu/boscan' -> '/menu/boscan' · '#sedes' -> '/#sedes' · '#inicio' -> '/' */
export const toUrl = (t) => {
  if (!t) return '/';
  if (t.startsWith('#/')) return t.slice(1);
  if (t.startsWith('/')) return t;
  if (t === '#inicio' || t === '#') return '/';
  return '/' + t;
};

export const link = (target, after) => ({
  href: toUrl(target),
  onClick: (e) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.button === 1) return; // abrir en pestaña nueva
    e.preventDefault();
    go(target);
    after?.();
  },
});
