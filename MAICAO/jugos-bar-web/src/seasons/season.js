// Temporadas del sitio. Hoy: 'navidad' (1 de diciembre al 6 de enero, automático).
// Se puede forzar con la configuración `tema` (auto | navidad | ninguno) o con ?tema=navidad / ?tema=off en la URL (para pruebas).
export function currentSeason(tema) {
  let force = tema;
  try {
    const q = new URLSearchParams(window.location.search).get('tema');
    if (q) { force = q === 'off' ? 'ninguno' : q; sessionStorage.setItem('jb-tema', force); }
    else if (sessionStorage.getItem('jb-tema')) force = sessionStorage.getItem('jb-tema');
  } catch (e) { /* ignorar */ }
  if (force === 'ninguno') return '';
  if (force === 'navidad') return 'navidad';
  const d = new Date(); const m = d.getMonth(); const day = d.getDate();
  return m === 11 || (m === 0 && day <= 6) ? 'navidad' : '';
}

export function applySeason(tema) {
  const s = currentSeason(tema);
  const el = document.documentElement;
  if (s) el.dataset.season = s; else delete el.dataset.season;
  return s;
}

applySeason(); // al cargar, antes de pintar
