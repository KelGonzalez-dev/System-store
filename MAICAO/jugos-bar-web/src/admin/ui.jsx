import { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { Icon } from '../components/Icons';

export function Modal({ open, onClose, title, children, wide = false, footer, action }) {
  useEffect(() => {
    if (!open) return;
    const k = (e) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', k);
    document.documentElement.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', k);
      document.documentElement.style.overflow = '';
    };
  }, [open, onClose]);

  if (!open) return null;
  return createPortal(
    <div className="fixed inset-0 z-[95] flex items-center justify-center p-2 sm:p-4" role="dialog" aria-modal="true" aria-label={title}>
      <div onClick={onClose} className="lb absolute inset-0 bg-ink/60 backdrop-blur-sm" />
      <div className={`modal-in modal-box relative flex w-full flex-col overflow-hidden rounded-[1.5rem] bg-s1 text-fg shadow-2xl sm:rounded-[2rem] ${wide ? 'max-w-3xl' : 'max-w-md'}`}>
        <header className="flex shrink-0 items-center justify-between gap-3 border-b border-fg/10 px-4 py-3 sm:px-5 sm:py-4">
          <h3 className="min-w-0 truncate font-display text-xl font-extrabold uppercase sm:text-2xl">{title}</h3>
          <div className="flex shrink-0 items-center gap-2">
            {action}
            <button type="button" onClick={onClose} aria-label="Cerrar" className="grid h-10 w-10 place-items-center rounded-full border border-fg/15 hover:border-brand hover:text-acc"><Icon name="close" /></button>
          </div>
        </header>
        <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-4 py-4 sm:px-5 sm:py-5">{children}</div>
        {footer && <footer className="flex shrink-0 flex-wrap justify-end gap-3 border-t border-fg/10 px-4 py-3 sm:px-5 sm:py-4">{footer}</footer>}
      </div>
    </div>,
    document.body
  );
}

export const Switch = ({ on, onChange, label, disabled = false }) => (
  <button type="button" role="switch" aria-checked={on} aria-label={label} disabled={disabled} onClick={() => onChange(!on)} className={`relative h-7 w-12 shrink-0 rounded-full transition-colors duration-300 ${on ? 'bg-brand' : 'bg-fg/20'} ${disabled ? 'opacity-40' : ''}`}>
    <span className={`absolute left-1 top-1 h-5 w-5 rounded-full bg-white shadow transition-transform duration-300 ${on ? 'translate-x-5' : ''}`} />
  </button>
);

export function Confirm({ open, title, text, yes = 'Eliminar', onYes, onNo }) {
  return (
    <Modal open={open} onClose={onNo} title={title} footer={<><button type="button" className="btn btn-line" onClick={onNo}>Cancelar</button><button type="button" className="btn bg-red-600 text-white" onClick={onYes}>{yes}</button></>}>
      <p className="text-fg/70">{text}</p>
    </Modal>
  );
}

const ToastCtx = createContext(() => {});
export const useToast = () => useContext(ToastCtx);

/** Ejecuta una acción async: avisa con un toast de éxito o de error (nunca queda en silencio). */
export function useAct() {
  const toast = useToast();
  return useCallback(async (fn, okMsg) => {
    try {
      const r = await fn();
      if (okMsg) toast(typeof okMsg === 'function' ? okMsg(r) : okMsg);
      return { ok: true, r };
    } catch (e) {
      if (e && e.status === 401) return { ok: false, e };
      toast((e && e.message) || 'Ocurrió un error', 'err');
      return { ok: false, e };
    }
  }, [toast]);
}

export function ToastProvider({ children }) {
  const [list, setList] = useState([]);
  const push = useCallback((msg, kind = 'ok') => {
    const id = Math.random();
    setList((l) => [...l, { id, msg, kind }]);
    setTimeout(() => setList((l) => l.filter((t) => t.id !== id)), kind === 'err' ? 5200 : 2600);
  }, []);
  return (
    <ToastCtx.Provider value={push}>
      {children}
      <div className="pointer-events-none fixed inset-x-0 bottom-5 z-[99] flex flex-col items-center gap-2 px-4">
        {list.map((t) => (
          <div key={t.id} role={t.kind === 'err' ? 'alert' : 'status'} className={`toast-in pointer-events-auto flex max-w-md items-center gap-2 rounded-3xl px-5 py-3 text-sm font-bold shadow-xl ${t.kind === 'err' ? 'bg-red-600 text-white' : 'bg-brand text-ink'}`}><Icon name={t.kind === 'err' ? 'close' : 'check'} className="h-4 w-4 shrink-0" />{t.msg}</div>
        ))}
      </div>
    </ToastCtx.Provider>
  );
}

export const inputCls = 'w-full rounded-xl border-2 border-fg/10 bg-fg/5 px-4 py-3 text-[16px] text-fg placeholder:text-fg/35 transition-colors focus:border-brand focus:outline-none';

export const Field = ({ label, hint, children }) => (
  <label className="block">
    <span className="mb-1.5 block text-xs font-bold uppercase tracking-[.16em] text-fg/55">{label}</span>
    {children}
    {hint && <span className="mt-1 block text-xs text-fg/45">{hint}</span>}
  </label>
);
