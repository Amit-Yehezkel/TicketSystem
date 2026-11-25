import { useEffect, useState } from "react";

import TicketFilters from "../components/TicketFilters.jsx";
import TicketTable from "../components/TicketTable.jsx";
import CreateTicketModal from "../components/CreateTicketModal.jsx";
import DeleteTicketModal from "../components/DeleteTicketModal.jsx";

import {
  getTickets,
  createTicket,
  updateTicketStatus,
  deleteTicket,
} from "../services/ticketService.js";

function TicketsPage() {
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("");
  const [priority, setPriority] = useState("");

  const [tickets, setTickets] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");

  const [updatingTicketId, setUpdatingTicketId] = useState(null);
  const [actionError, setActionError] = useState("");

  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [isCreating, setIsCreating] = useState(false);
  const [createError, setCreateError] = useState("");

  const [ticketToDeleteId, setTicketToDeleteId] = useState(null);
  const [isDeleting, setIsDeleting] = useState(false);
  const [deleteError, setDeleteError] = useState("");

  const isActionInProgress =
    updatingTicketId !== null || isCreating || isDeleting;

  useEffect(() => {
    const controller = new AbortController();

    async function loadTickets() {
      try {
        const data = await getTickets({
          status,
          priority,
          signal: controller.signal,
        });

        if (!controller.signal.aborted) {
          setTickets(data);
        }
      } catch (error) {
        if (!controller.signal.aborted) {
          setError(error.message);
        }
      } finally {
        if (!controller.signal.aborted) {
          setIsLoading(false);
        }
      }
    }

    loadTickets();

    return () => controller.abort();
  }, [status, priority]);

  function handleStatusFilterChange(value) {
    if (value === status || isActionInProgress) {
      return;
    }

    setIsLoading(true);
    setError("");
    setActionError("");
    setStatus(value);
  }

  function handlePriorityFilterChange(value) {
    if (value === priority || isActionInProgress) {
      return;
    }

    setIsLoading(true);
    setError("");
    setActionError("");
    setPriority(value);
  }

  function handleOpenCreateModal() {
    setCreateError("");
    setActionError("");
    setIsCreateModalOpen(true);
  }

  function handleCloseCreateModal() {
    if (isCreating) {
      return;
    }

    setIsCreateModalOpen(false);
    setCreateError("");
  }

  async function handleCreateTicket(ticketData) {
    if (isActionInProgress) {
      return;
    }

    setIsCreating(true);
    setCreateError("");

    try {
      const createdTicket = await createTicket(ticketData);

      setSearch("");

      if (status || priority) {
        setIsLoading(true);
        setError("");
        setStatus("");
        setPriority("");
      } else {
        setTickets((currentTickets) => [createdTicket, ...currentTickets]);
      }

      setIsCreateModalOpen(false);
    } catch (error) {
      setCreateError(error.message);
    } finally {
      setIsCreating(false);
    }
  }

  async function handleStatusChange(ticketId, newStatus) {
    if (isActionInProgress || isLoading) {
      return;
    }

    setUpdatingTicketId(ticketId);
    setActionError("");

    try {
      const updatedTicket = await updateTicketStatus(ticketId, newStatus);

      setTickets((currentTickets) =>
        currentTickets
          .map((ticket) =>
            ticket.id === updatedTicket.id ? updatedTicket : ticket,
          )
          .filter(
            (ticket) =>
              (!status || ticket.status === status) &&
              (!priority || ticket.priority === priority),
          ),
      );
    } catch (error) {
      setActionError(error.message);
    } finally {
      setUpdatingTicketId(null);
    }
  }

  function handleOpenDeleteModal(ticketId) {
    if (isActionInProgress || isLoading) {
      return;
    }

    setDeleteError("");
    setActionError("");
    setTicketToDeleteId(ticketId);
  }

  function handleCloseDeleteModal() {
    if (isDeleting) {
      return;
    }

    setTicketToDeleteId(null);
    setDeleteError("");
  }

  async function handleDeleteTicket() {
    if (ticketToDeleteId === null || isActionInProgress) {
      return;
    }

    setIsDeleting(true);
    setDeleteError("");

    try {
      await deleteTicket(ticketToDeleteId);

      setTickets((currentTickets) =>
        currentTickets.filter((ticket) => ticket.id !== ticketToDeleteId),
      );

      setTicketToDeleteId(null);
    } catch (error) {
      setDeleteError(error.message);
    } finally {
      setIsDeleting(false);
    }
  }

  const normalizedSearch = search.trim().toLowerCase();

  const filteredTickets = tickets.filter((ticket) =>
    ticket.title.toLowerCase().includes(normalizedSearch),
  );

  return (
    <section className="tickets-page" aria-labelledby="tickets-page-title">
      <div className="page-header">
        <div className="page-heading">
          <h2 id="tickets-page-title" className="page-title">
            קריאות שירות
          </h2>

          <p className="page-subtitle">ניהול ומעקב קריאות שירות</p>
        </div>

        <button
          type="button"
          className="button button--primary create-ticket-button"
          onClick={handleOpenCreateModal}
          disabled={isLoading || Boolean(error) || isActionInProgress}
        >
          פתיחת קריאה
          <svg
            width="22"
            height="22"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            aria-hidden="true"
          >
            <path d="M12 5v14M5 12h14" />
          </svg>
        </button>
      </div>

      <TicketFilters
        search={search}
        status={status}
        priority={priority}
        onSearchChange={setSearch}
        onStatusChange={handleStatusFilterChange}
        onPriorityChange={handlePriorityFilterChange}
        disabled={isActionInProgress}
      />

      {actionError && (
        <p className="status-action-error" role="alert">
          {actionError}
        </p>
      )}

      <TicketTable
        tickets={filteredTickets}
        isLoading={isLoading}
        error={error}
        onStatusChange={handleStatusChange}
        onDelete={handleOpenDeleteModal}
        updatingTicketId={updatingTicketId}
      />

      {isCreateModalOpen && (
        <CreateTicketModal
          onClose={handleCloseCreateModal}
          onSubmit={handleCreateTicket}
          isSubmitting={isCreating}
          error={createError}
        />
      )}

      {ticketToDeleteId !== null && (
        <DeleteTicketModal
          onConfirm={handleDeleteTicket}
          onClose={handleCloseDeleteModal}
          isDeleting={isDeleting}
          error={deleteError}
        />
      )}
    </section>
  );
}

export default TicketsPage;
