import { createPortal } from 'react-dom';
import { useAppContext } from '../context/ThemeContext';

function Toast() {
  const { toast } = useAppContext();

  if (!toast) return null;

  return createPortal(
    <div className={`toast-message ${toast.type}`}>{toast.message}</div>,
    document.body
  );
}

export default Toast;
