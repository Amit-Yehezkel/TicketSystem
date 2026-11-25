import { useEffect, useRef } from "react";

function DeleteTicketModal({
  onConfirm,
  onClose,
  isDeleting = false,
  error = "",
}) {
  const dialogRef = useRef(null);
  const cancelButtonRef = useRef(null);

  useEffect(() => {
    const dialog = dialogRef.current;

    dialog.showModal();
    cancelButtonRef.current?.focus();

    return () => {
      if (dialog.open) {
        dialog.close();
      }
    };
  }, []);

  function handleClose() {
    if (!isDeleting) {
      onClose();
    }
  }

  function handleCancel(event) {
    event.preventDefault();
    handleClose();
  }

  function handleConfirm() {
    if (!isDeleting) {
      onConfirm();
    }
  }

  return (
    <dialog
      ref={dialogRef}
      className="delete-ticket-modal"
      aria-labelledby="delete-ticket-modal-title"
      aria-describedby="delete-ticket-modal-description"
      aria-busy={isDeleting}
      onCancel={handleCancel}
    >
      <h2 id="delete-ticket-modal-title" className="delete-ticket-modal__title">
        האם את/ה בטוח/ה שברצונך למחוק את הקריאה?
      </h2>

      <p
        id="delete-ticket-modal-description"
        className="delete-ticket-modal__description"
      >
        לא ניתן לבטל פעולה זו.
      </p>

      {error && (
        <p className="delete-ticket-modal__error" role="alert">
          {error}
        </p>
      )}

      <div className="delete-ticket-modal__actions">
        <button
          type="button"
          className="button button--danger"
          onClick={handleConfirm}
          disabled={isDeleting}
        >
          מחיקה
        </button>

        <button
          ref={cancelButtonRef}
          type="button"
          className="button button--secondary"
          onClick={handleClose}
          disabled={isDeleting}
        >
          ביטול
        </button>
      </div>
    </dialog>
  );
}

export default DeleteTicketModal;
