import { useState } from "react";

import {
  TICKET_PRIORITIES,
  PRIORITY_LABELS,
} from "../constants/ticketConstants.js";

function TicketForm({ onSubmit, onCancel, isSubmitting = false, error = "" }) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [priority, setPriority] = useState(TICKET_PRIORITIES.MEDIUM);

  const [errors, setErrors] = useState({});

  function validateForm() {
    const validationErrors = {};

    if (!title.trim()) {
      validationErrors.title = "יש להזין כותרת לקריאה.";
    }

    if (!description.trim()) {
      validationErrors.description = "יש להזין תיאור לבעיה.";
    }

    if (!Object.values(TICKET_PRIORITIES).includes(priority)) {
      validationErrors.priority = "יש לבחור דחיפות תקינה.";
    }

    return validationErrors;
  }

  function clearFieldError(field) {
    setErrors((currentErrors) => {
      if (!currentErrors[field]) {
        return currentErrors;
      }

      return {
        ...currentErrors,
        [field]: "",
      };
    });
  }

  function handleSubmit(event) {
    event.preventDefault();

    if (isSubmitting) {
      return;
    }

    const validationErrors = validateForm();

    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    onSubmit({
      title: title.trim(),
      description: description.trim(),
      priority,
    });
  }

  return (
    <form
      className="ticket-form"
      onSubmit={handleSubmit}
      noValidate
      aria-busy={isSubmitting}
    >
      <fieldset className="ticket-form__fields" disabled={isSubmitting}>
        <div className="form-field">
          <label htmlFor="ticket-form-title">
            כותרת הקריאה
            <span className="form-required"> *</span>
          </label>

          <input
            id="ticket-form-title"
            type="text"
            className={`form-control${
              errors.title ? " form-control--invalid" : ""
            }`}
            placeholder="הזינו את כותרת הקריאה"
            value={title}
            required
            aria-invalid={Boolean(errors.title)}
            aria-describedby={errors.title ? "ticket-title-error" : undefined}
            onChange={(event) => {
              setTitle(event.target.value);
              clearFieldError("title");
            }}
          />

          {errors.title && (
            <span
              id="ticket-title-error"
              className="form-field-error"
              role="alert"
            >
              {errors.title}
            </span>
          )}
        </div>

        <div className="form-field">
          <label htmlFor="ticket-form-description">
            תיאור הבעיה
            <span className="form-required"> *</span>
          </label>

          <textarea
            id="ticket-form-description"
            className={`form-control${
              errors.description ? " form-control--invalid" : ""
            }`}
            placeholder="תארו את הבעיה..."
            rows={4}
            value={description}
            required
            aria-invalid={Boolean(errors.description)}
            aria-describedby={
              errors.description ? "ticket-description-error" : undefined
            }
            onChange={(event) => {
              setDescription(event.target.value);
              clearFieldError("description");
            }}
          />

          {errors.description && (
            <span
              id="ticket-description-error"
              className="form-field-error"
              role="alert"
            >
              {errors.description}
            </span>
          )}
        </div>

        <div className="form-field">
          <label htmlFor="ticket-form-priority">
            דחיפות
            <span className="form-required"> *</span>
          </label>

          <select
            id="ticket-form-priority"
            className={`form-control${
              errors.priority ? " form-control--invalid" : ""
            }`}
            value={priority}
            required
            aria-invalid={Boolean(errors.priority)}
            aria-describedby={
              errors.priority ? "ticket-priority-error" : undefined
            }
            onChange={(event) => {
              setPriority(event.target.value);
              clearFieldError("priority");
            }}
          >
            {Object.entries(PRIORITY_LABELS).map(([value, label]) => (
              <option key={value} value={value}>
                {label}
              </option>
            ))}
          </select>

          {errors.priority && (
            <span
              id="ticket-priority-error"
              className="form-field-error"
              role="alert"
            >
              {errors.priority}
            </span>
          )}
        </div>
      </fieldset>

      {error && (
        <p className="ticket-form__error" role="alert">
          {error}
        </p>
      )}

      <div className="ticket-form__actions">
        <button
          type="submit"
          className="button button--primary"
          disabled={isSubmitting}
        >
          פתיחת קריאה
        </button>

        <button
          type="button"
          className="button button--secondary"
          onClick={onCancel}
          disabled={isSubmitting}
        >
          ביטול
        </button>
      </div>
    </form>
  );
}

export default TicketForm;
