import { createPortal, g } from 'react-dom';

function ConfirmDialog({ title, message, onConfirm, onCancel }) {
  return createPortal(
    <div className="modal-backdrop-custom">
      <div className="confirm-modal">
        <h4>{title}</h4>
        <p>{message}</p>
        <div className="modal-actions">
          <button className="btn-secondary-custom" onClick={onCancel}>No</button>
          <button className="btn-danger-custom" onClick={onConfirm}>Yes, Cancel</button>
        </div>
      </div>
    </div>,
    document.body
  );
}

export default ConfirmDialog;
