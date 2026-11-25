import {
  PRIORITY_LABELS,
  TICKET_PRIORITIES,
} from "../constants/ticketConstants.js";

import { formatDate } from "../utils/dateUtils.js";

import TicketStatusSelect from "./TicketStatusSelect.jsx";

function TicketRow({
  ticket,
  isExpanded,
  onToggle,
  onStatusChange,
  onDelete,
  isUpdating = false,
}) {
  const detailsId = `ticket-details-${ticket.id}`;

  function handleRowClick(event) {
    if (
      !event.currentTarget.contains(event.target) ||
      event.target.closest("button")
    ) {
      return;
    }

    onToggle();
  }

  return (
    <>
      <tr
        className={`ticket-row${isExpanded ? " ticket-row--expanded" : ""}`}
        onClick={handleRowClick}
      >
        <td className="ticket-id">#{ticket.id}</td>

        <td className="ticket-title">{ticket.title}</td>

        <td
          className={
            ticket.priority === TICKET_PRIORITIES.HIGH
              ? "ticket-priority--high"
              : ""
          }
        >
          {PRIORITY_LABELS[ticket.priority]}
        </td>

        <td>
          <TicketStatusSelect
            value={ticket.status}
            onChange={(status) => onStatusChange(ticket.id, status)}
            disabled={isUpdating}
          />
        </td>

        <td className="ticket-date">
          <span dir="ltr">{formatDate(ticket.createdAt)}</span>
        </td>

        <td>
          <button
            type="button"
            className="ticket-expand-button"
            onClick={onToggle}
            aria-expanded={isExpanded}
            aria-controls={isExpanded ? detailsId : undefined}
            aria-label={
              isExpanded
                ? `סגירת פרטי קריאה ${ticket.id}`
                : `הצגת פרטי קריאה ${ticket.id}`
            }
          >
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="m6 9 6 6 6-6" />
            </svg>
          </button>
        </td>
      </tr>

      {isExpanded && (
        <tr className="ticket-details-row" id={detailsId}>
          <td colSpan={6}>
            <div className="ticket-details">
              <h3 className="ticket-details__title">תיאור הבעיה</h3>

              <p className="ticket-details__description">
                {ticket.description}
              </p>

              <div className="ticket-details__actions">
                <button
                  type="button"
                  className="button ticket-delete-button"
                  onClick={() => onDelete(ticket.id)}
                  disabled={isUpdating || !onDelete}
                >
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M3 6h18" />
                    <path d="M8 6V4h8v2" />
                    <path d="M5 6l1 14h12l1-14" />
                    <path d="M10 10v6M14 10v6" />
                  </svg>
                  מחיקת קריאה
                </button>
              </div>
            </div>
          </td>
        </tr>
      )}
    </>
  );
}

export default TicketRow;
