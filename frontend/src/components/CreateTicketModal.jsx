import { useEffect, useRef } from "react";

import TicketForm from "./TicketForm.jsx";

function CreateTicketModal({
  onClose,
  onSubmit,
  isSubmitting = false,
  error = "",
}) {
  const dialogRef = useRef(null);

  useEffect(() => {
    const dialog = dialogRef.current;

    dialog.showModal();

    return () => {
      if (dialog.open) {
        dialog.close();
      }
    };
  }, []);

  function handleClose() {
    if (!isSubmitting) {
      onClose();
    }
  }

  function handleCancel(event) {
    event.preventDefault();
    handleClose();
  }

  return (
    <dialog
      ref={dialogRef}
      className="create-ticket-modal"
      aria-labelledby="create-ticket-modal-title"
      aria-describedby="create-ticket-modal-description"
      onCancel={handleCancel}
    >
      <div className="create-ticket-modal__header">
        <div className="create-ticket-modal__heading">
          <h2
            id="create-ticket-modal-title"
            className="create-ticket-modal__title"
          >
            פתיחת קריאת שירות
          </h2>

          <p
            id="create-ticket-modal-description"
            className="create-ticket-modal__subtitle"
          >
            יש למלא את פרטי הקריאה החדשה
          </p>
        </div>

        <button
          type="button"
          className="modal-close-button"
          aria-label="סגירת חלון פתיחת קריאה"
          onClick={handleClose}
          disabled={isSubmitting}
        >
          <svg
            width="22"
            height="22"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            aria-hidden="true"
          >
            <path d="M18 6 6 18M6 6l12 12" />
          </svg>
        </button>
      </div>

      <TicketForm
        onSubmit={onSubmit}
        onCancel={handleClose}
        isSubmitting={isSubmitting}
        error={error}
      />
    </dialog>
  );
}

export default CreateTicketModal;
