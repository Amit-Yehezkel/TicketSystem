import { useState } from "react";

import TicketRow from "./TicketRow.jsx";

function TicketTable({
  tickets = [],
  isLoading = false,
  error = "",
  onStatusChange,
  onDelete,
  updatingTicketId = null,
}) {
  const [expandedTicketId, setExpandedTicketId] = useState(null);

  function handleToggle(ticketId) {
    setExpandedTicketId((currentId) =>
      currentId === ticketId ? null : ticketId,
    );
  }

  return (
    <div className="ticket-table-container">
      <div className="ticket-table-scroll">
        <table
          className="ticket-table"
          aria-label="טבלת קריאות שירות"
          aria-busy={isLoading}
        >
          <thead>
            <tr>
              <th scope="col" className="ticket-column-id">
                מזהה
              </th>

              <th scope="col" className="ticket-column-title">
                כותרת הקריאה
              </th>

              <th scope="col" className="ticket-column-priority">
                דחיפות
              </th>

              <th scope="col" className="ticket-column-status">
                סטטוס
              </th>

              <th scope="col" className="ticket-column-date">
                תאריך פתיחה
              </th>

              <th
                scope="col"
                className="ticket-column-expand"
                aria-label="פרטי קריאה"
              />
            </tr>
          </thead>

          <tbody>
            {isLoading ? (
              <tr>
                <td colSpan={6} className="ticket-table-empty">
                  <span role="status">טוען קריאות שירות...</span>
                </td>
              </tr>
            ) : error ? (
              <tr>
                <td colSpan={6} className="ticket-table-empty">
                  <span role="alert">{error}</span>
                </td>
              </tr>
            ) : tickets.length === 0 ? (
              <tr>
                <td colSpan={6} className="ticket-table-empty">
                  אין קריאות שירות להצגה
                </td>
              </tr>
            ) : (
              tickets.map((ticket) => (
                <TicketRow
                  key={ticket.id}
                  ticket={ticket}
                  isExpanded={expandedTicketId === ticket.id}
                  onToggle={() => handleToggle(ticket.id)}
                  onStatusChange={onStatusChange}
                  onDelete={onDelete}
                  isUpdating={updatingTicketId !== null}
                />
              ))
            )}
          </tbody>
        </table>
      </div>

      <div className="ticket-table-footer">
        {!isLoading && !error && <>מציג {tickets.length} קריאות שירות</>}
      </div>
    </div>
  );
}

export default TicketTable;
