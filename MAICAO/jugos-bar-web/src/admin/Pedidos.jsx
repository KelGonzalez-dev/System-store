import { useCallback, useEffect, useState } from 'react';
import { cop } from '../data/content';
import { get, patch } from '../api';
import { useStore } from '../hooks/useStore';
import { Modal, useAct } from './ui';

const ESTADOS = { nuevo: ['Nuevo', 'bg-amber-400 text-ink'], enviado_whatsapp: ['Enviado por WhatsApp', 'bg-sky-400 text-ink'], confirmado: ['Confirmado', 'bg-brand text-ink'], entregado: ['Entregado', 'bg-fg/20 text-fg'], cancelado: ['Cancelado', 'bg-red-500/80 text-white'] };
const fecha = (t) => new Date(t).toLocaleString('es-CO', { day: '2-digit', month: 'short', hour: '2-digit', minute: '2-digit' });

export default function Pedidos() {
  const { sedes, me } = useStore();
  const act = useAct();
  const [estado, setEstado] = useState('');
  const [sede, setSede] = useState('');
  const [page, setPage] = useState(1);
  const [data, setData] = useState(null);
  const [open, setOpen] = useState(null);
  const [err, setErr] = useState('');
  const canManage = me?.permisos?.includes('pedidos.gestionar');

  const load = useCallback(async () => {
    try {
      const q = new URLSearchParams({ pagina: page, por_pagina: 20, ...(estado ? { estado } : {}), ...(sede ? { sede } : {}) });
      setData(await get(`/admin/pedidos?${q}`));
      setErr('');
    } catch (e) { setErr(e.message); }
  }, [estado, sede, page]);

  // Actualiza cada 10 segundos (solo si la pestaña está visible, para no gastar datos ni batería) y al volver a la pestaña
  useEffect(() => {
    load();
    const t = setInterval(() => { if (!document.hidden) load(); }, 10000);
    const onVis = () => { if (!document.hidden) load(); };
    document.addEventListener('visibilitychange', onVis);
    return () => { clearInterval(t); document.removeEventListener('visibilitychange', onVis); };
  }, [load]);

  const detail = async (codigo) => { const r = await act(() => get(`/admin/pedidos/${codigo}`)); if (r.ok) setOpen(r.r); };
  const change = async (codigo, to) => {
    const r = await act(() => patch(`/admin/pedidos/${codigo}/estado`, { estado: to }), `Pedido ${ESTADOS[to][0].toLowerCase()}`);
    if (r.ok) { setOpen(null); load(); } // al cambiar el estado se cierra la ventana
  };

  return (
    <div>
      <h2 className="font-display text-4xl font-extrabold uppercase sm:text-5xl">Pedidos</h2>
      <p className="mt-1 max-w-2xl text-fg/60">Cada pedido que hacen los clientes desde el carrito queda registrado aquí con su total real. Se actualiza solo cada 10 segundos.</p>

      <div className="mt-5 flex flex-wrap gap-2">
        <select value={estado} onChange={(e) => { setEstado(e.target.value); setPage(1); }} aria-label="Filtrar por estado" className="rounded-xl border-2 border-fg/10 bg-fg/5 px-4 py-2.5 font-bold">
          <option value="">Todos los estados</option>
          {Object.entries(ESTADOS).map(([k, [l]]) => <option key={k} value={k}>{l}</option>)}
        </select>
        {sedes.length > 1 && (
          <select value={sede} onChange={(e) => { setSede(e.target.value); setPage(1); }} aria-label="Filtrar por sede" className="rounded-xl border-2 border-fg/10 bg-fg/5 px-4 py-2.5 font-bold">
            <option value="">Todas las sedes</option>
            {sedes.map((s) => <option key={s.id} value={s.id}>{s.name}</option>)}
          </select>
        )}
      </div>

      {err && <p className="mt-4 rounded-xl bg-red-500/15 px-4 py-3 text-sm font-bold text-red-500" role="alert">{err}</p>}
      <ul className="mt-5 space-y-3">
        {(data?.datos || []).map((p) => (
          <li key={p.codigo}>
            <button type="button" onClick={() => detail(p.codigo)} className="flex w-full flex-wrap items-center gap-x-4 gap-y-2 rounded-2xl border border-fg/10 bg-card p-4 text-left transition-[transform,border-color] duration-300 hover:-translate-y-0.5 hover:border-brand">
              <span className="font-mono text-sm font-bold text-fg/60">#{p.codigo}</span>
              <span className="min-w-0 flex-1 basis-40 truncate font-bold">{p.cliente || 'Cliente sin nombre'} <span className="font-normal text-fg/55">· {p.sedeName}</span></span>
              <span className="text-sm text-fg/55">{fecha(p.creado)}</span>
              <span className="font-display text-2xl font-extrabold tabular-nums text-acc">{cop(p.total)}</span>
              <span className={`rounded-full px-3 py-1 text-xs font-bold uppercase tracking-wider ${ESTADOS[p.estado][1]}`}>{ESTADOS[p.estado][0]}</span>
            </button>
          </li>
        ))}
        {data && data.datos.length === 0 && <li className="rounded-2xl border border-dashed border-fg/20 py-14 text-center text-fg/50">No hay pedidos con este filtro</li>}
      </ul>
      {data && data.paginas > 1 && (
        <div className="mt-5 flex items-center justify-center gap-3 text-sm font-bold">
          <button type="button" className="btn btn-line px-4 py-2" disabled={page <= 1} onClick={() => setPage(page - 1)}>Anterior</button>
          <span>Página {data.pagina} de {data.paginas}</span>
          <button type="button" className="btn btn-line px-4 py-2" disabled={page >= data.paginas} onClick={() => setPage(page + 1)}>Siguiente</button>
        </div>
      )}

      <Modal open={!!open} onClose={() => setOpen(null)} title={open ? `Pedido #${open.codigo}` : ''}>
        {open && (
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className={`rounded-full px-3 py-1 text-xs font-bold uppercase tracking-wider ${ESTADOS[open.estado][1]}`}>{ESTADOS[open.estado][0]}</span>
              <span className="text-sm text-fg/60">{open.sedeName} · {fecha(open.creado)}</span>
            </div>
            <ul className="divide-y divide-fg/10 rounded-2xl border border-fg/10">
              {open.items.map((i, n) => <li key={n} className="flex justify-between gap-3 px-4 py-3"><span>{i.qty}× {i.name}</span><b className="tabular-nums">{cop(i.subtotal)}</b></li>)}
              <li className="flex justify-between px-4 py-3 font-display text-xl font-extrabold uppercase"><span>Total</span><span className="text-acc">{cop(open.total)}</span></li>
            </ul>
            <dl className="grid gap-1 text-sm">
              {open.cliente && <div><dt className="inline font-bold">Cliente: </dt><dd className="inline text-fg/75">{open.cliente}</dd></div>}
              {open.telefono && <div><dt className="inline font-bold">Teléfono: </dt><dd className="inline text-fg/75">{open.telefono}</dd></div>}
              {open.pago && <div><dt className="inline font-bold">Pago: </dt><dd className="inline text-fg/75">{open.pago === 'transferencia' ? 'Transferencia' : 'Efectivo'}</dd></div>}
              {open.direccion && <div><dt className="inline font-bold">Dirección: </dt><dd className="inline text-fg/75">{open.direccion}</dd></div>}
              {open.notas && <div><dt className="inline font-bold">Notas: </dt><dd className="inline text-fg/75">{open.notas}</dd></div>}
            </dl>
            {canManage && open.siguientes.length > 0 && (
              <div className="flex flex-wrap gap-2 border-t border-fg/10 pt-4">
                {open.siguientes.map((s) => <button key={s} type="button" onClick={() => change(open.codigo, s)} className={s === 'cancelado' ? 'btn bg-red-600 text-white' : 'btn btn-green'}>{s === 'cancelado' ? 'Cancelar pedido' : `Marcar ${ESTADOS[s][0].toLowerCase()}`}</button>)}
              </div>
            )}
          </div>
        )}
      </Modal>
    </div>
  );
}
