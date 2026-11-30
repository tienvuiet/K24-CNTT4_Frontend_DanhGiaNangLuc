import { useEffect, useRef } from 'react';

export default function ConfirmDialog({ product, deleting, error, onCancel, onConfirm }) {
  const dialogRef = useRef(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    dialog.showModal();
    return () => dialog.close();
  }, []);

  return (
    <dialog
      ref={dialogRef}
      className="confirm-dialog"
      data-testid="confirm-dialog"
      role="alertdialog"
      aria-labelledby="delete-title"
      aria-describedby="delete-description"
      onCancel={(event) => {
        event.preventDefault();
        onCancel();
      }}
    >
      <h2 id="delete-title">Xoá sản phẩm?</h2>
      <p id="delete-description">Bạn có muốn xoá “{product.name}”?</p>
      {error && <p className="error-text" role="alert">{error}</p>}
      <div className="form-actions">
        <button className="button" type="button" data-testid="confirm-no" disabled={deleting} onClick={onCancel} autoFocus>
          Huỷ
        </button>
        <button className="button button-primary" type="button" data-testid="confirm-yes" disabled={deleting} onClick={onConfirm}>
          {deleting ? 'Đang xoá…' : 'Đồng ý'}
        </button>
      </div>
    </dialog>
  );
}
