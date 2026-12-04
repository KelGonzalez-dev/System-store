import { useStore } from '../hooks/useStore';
import { Icon } from '../components/Icons';

const time = (t) => new Date(t).toLocaleTimeString('es-CO', { hour: '2-digit', minute: '2-digit' });

export default function Dashboard({ go }) {
  const { items, cats, gallery, reviews, sedes, log, summary, me } = useStore();
  const can = (p) => me?.permisos?.includes(p);
  const visible = reviews.filter((r) => r.status === 'publicada');
  const avg = visible.length ? (visible.reduce((a, r) => a + r.stars, 0) / visible.length).toFixed(1).replace('.', ',') : '0';
  const stats = [
    ['Productos', items.length, 'menu', 'tag'],
    ['Categorías', cats.length, 'categorias', 'list'],
    ['Fotos en galería', gallery.length, 'galeria', 'image'],
    [`Reseñas · ${avg} de 5`, visible.length, 'resenas', 'star'],
  ];
  return (
    <div>
      <h2 className="font-display text-4xl font-extrabold uppercase sm:text-5xl">Resumen</h2>
      <p className="mt-1 text-fg/60">Estado general del negocio y últimos cambios del equipo.</p>

      {summary?.pedidos && (
        <div className="mt-6 grid grid-cols-3 gap-3 sm:gap-4">
          {[['Pedidos nuevos', summary.pedidos.nuevos, 'pedidos'], ['Últimas 24 h', summary.pedidos.ultimas_24h, 'pedidos'], ['Ventas 30 días', '$' + summary.pedidos.ventas_30d.toLocaleString('es-CO'), 'pedidos']].map(([l, v, to]) => (
            <button key={l} type="button" onClick={() => go(to)} className="rounded-2xl border border-fg/10 bg-card p-4 text-left transition-[transform,border-color] duration-300 hover:-translate-y-1 hover:border-brand">
              <p className="font-display text-3xl font-extrabold tabular-nums sm:text-4xl">{v}</p>
              <p className="text-sm font-bold text-fg/55">{l}</p>
            </button>
          ))}
        </div>
      )}
      {summary?.resenas?.pendientes > 0 && can('resenas.moderar') && (
        <button type="button" onClick={() => go('resenas')} className="mt-4 w-full rounded-2xl border-2 border-amber-400/70 bg-amber-400/10 p-4 text-left font-bold">Tienes {summary.resenas.pendientes} {summary.resenas.pendientes === 1 ? 'reseña por aprobar' : 'reseñas por aprobar'} · <span className="text-acc">Revisar</span></button>
      )}

      <div className="mt-6 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
        {stats.map(([l, v, to, ic], i) => (
          <button key={l} type="button" onClick={() => go(to)} className="pop-in group rounded-2xl border border-fg/10 bg-card p-4 text-left transition-[transform,border-color] duration-300 hover:-translate-y-1 hover:border-brand sm:p-5" style={{ '--d': `${i * 70}ms` }}>
            <span className="grid h-10 w-10 place-items-center rounded-xl bg-brand/15 text-acc transition-colors group-hover:bg-brand group-hover:text-ink"><Icon name={ic} className="h-5 w-5" /></span>
            <p className="mt-4 font-display text-5xl font-extrabold tabular-nums">{v}</p>
            <p className="text-sm font-bold text-fg/55">{l}</p>
          </button>
        ))}
      </div>

      <div className="mt-6 grid gap-4 lg:grid-cols-5">
        <section className="rounded-2xl border border-fg/10 bg-card p-5 lg:col-span-3">
          <h3 className="font-display text-2xl font-extrabold uppercase">Menú por sede</h3>
          <ul className="mt-4 space-y-4">
            {sedes.map((s) => {
              const on = items.filter((i) => i.avail[s.id] && i.avail[s.id].on).length;
              const pct = items.length ? Math.round((on / items.length) * 100) : 0;
              return (
                <li key={s.id}>
                  <button type="button" onClick={() => go('menu', s.id)} className="group block w-full text-left">
                    <div className="flex items-baseline justify-between text-sm"><span className="font-bold transition-colors group-hover:text-acc">{s.name}</span><span className="text-fg/55">{on} de {items.length} productos · <span className="font-bold text-acc">Editar menú</span></span></div>
                    <div className="mt-1.5 h-2.5 overflow-hidden rounded-full bg-fg/10"><div className="h-full rounded-full bg-brand transition-[width] duration-1000 ease-out" style={{ width: `${pct}%` }} /></div>
                  </button>
                </li>
              );
            })}
          </ul>
        </section>

        <section className="rounded-2xl border border-fg/10 bg-card p-5 lg:col-span-2">
          <h3 className="font-display text-2xl font-extrabold uppercase">Actividad reciente</h3>
          {log.length === 0 ? (
            <p className="mt-4 text-sm text-fg/50">Aún no hay actividad registrada.</p>
          ) : (
            <ul className="mt-4 space-y-3">
              {log.map((l) => (
                <li key={l.id} className="fade-up flex items-start gap-3 text-sm"><span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-brand" /><span className="flex-1">{l.msg}</span><span className="text-fg/40 tabular-nums">{time(l.t)}</span></li>
              ))}
            </ul>
          )}
        </section>
      </div>

      <div className="mt-6 flex flex-wrap gap-3">
        {(can('menu.gestionar') || can('precios.gestionar')) && <button type="button" onClick={() => go('menu')} className="btn btn-green"><Icon name="plus" className="h-4 w-4" />Editar un menú</button>}
        {can('galeria.gestionar') && <button type="button" onClick={() => go('galeria')} className="btn btn-line"><Icon name="upload" className="h-4 w-4" />Subir fotos</button>}
        {can('sedes.gestionar') && <button type="button" onClick={() => go('sedes')} className="btn btn-line"><Icon name="phone" className="h-4 w-4" />Teléfonos y WhatsApp</button>}
        {can('redes.gestionar') && <button type="button" onClick={() => go('redes')} className="btn btn-line"><Icon name="link" className="h-4 w-4" />Redes sociales</button>}
      </div>
    </div>
  );
}
