import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";

import {
  STATUS_LABELS,
  TICKET_STATUSES,
} from "../constants/ticketConstants.js";

const STATUS_CLASSES = {
  [TICKET_STATUSES.OPEN]: "status-select--open",
  [TICKET_STATUSES.IN_PROGRESS]: "status-select--progress",
  [TICKET_STATUSES.CLOSED]: "status-select--closed",
};

function TicketStatusSelect({ value, onChange, disabled = false }) {
  const [position, setPosition] = useState(null);

  const triggerRef = useRef(null);
  const menuRef = useRef(null);

  const isOpen = position !== null;

  function handleToggle() {
    if (isOpen) {
      setPosition(null);
      return;
    }

    const rect = triggerRef.current.getBoundingClientRect();
    const menuWidth = 140;
    const menuHeight = 124;

    const hasSpaceBelow = window.innerHeight - rect.bottom >= menuHeight + 12;

    setPosition({
      left: Math.max(
        8,
        Math.min(rect.right - menuWidth, window.innerWidth - menuWidth - 8),
      ),
      top: hasSpaceBelow
        ? rect.bottom + 4
        : Math.max(8, rect.top - menuHeight - 4),
    });
  }

  function handleSelect(status) {
    setPosition(null);
    triggerRef.current?.focus();

    if (status !== value) {
      onChange(status);
    }
  }

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    function handleOutsideClick(event) {
      if (
        !triggerRef.current?.contains(event.target) &&
        !menuRef.current?.contains(event.target)
      ) {
        setPosition(null);
      }
    }

    function handleKeyDown(event) {
      if (event.key === "Escape") {
        setPosition(null);
        triggerRef.current?.focus();
      }
    }

    function handleViewportChange() {
      setPosition(null);
    }

    menuRef.current?.querySelector('[aria-pressed="true"]')?.focus();

    document.addEventListener("pointerdown", handleOutsideClick);
    document.addEventListener("keydown", handleKeyDown);
    window.addEventListener("resize", handleViewportChange);
    window.addEventListener("scroll", handleViewportChange, true);

    return () => {
      document.removeEventListener("pointerdown", handleOutsideClick);
      document.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("resize", handleViewportChange);
      window.removeEventListener("scroll", handleViewportChange, true);
    };
  }, [isOpen]);

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        className={`status-select ${STATUS_CLASSES[value] || ""}`}
        onClick={handleToggle}
        disabled={disabled}
        aria-expanded={isOpen}
        aria-label={`עדכון סטטוס: ${STATUS_LABELS[value]}`}
      >
        <span>{STATUS_LABELS[value] || value}</span>

        <svg
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="m6 9 6 6 6-6" />
        </svg>
      </button>

      {isOpen &&
        createPortal(
          <div
            ref={menuRef}
            className="status-menu"
            style={position}
            dir="rtl"
            role="group"
            aria-label="בחירת סטטוס"
            onBlur={(event) => {
              const nextFocusedElement = event.relatedTarget;

              if (
                !event.currentTarget.contains(nextFocusedElement) &&
                !triggerRef.current?.contains(nextFocusedElement)
              ) {
                setPosition(null);
              }
            }}
          >
            {Object.entries(STATUS_LABELS).map(([status, label]) => (
              <button
                key={status}
                type="button"
                className={`status-menu__option${
                  status === value ? " status-menu__option--selected" : ""
                }`}
                aria-pressed={status === value}
                onClick={() => handleSelect(status)}
              >
                {label}
              </button>
            ))}
          </div>,
          document.body,
        )}
    </>
  );
}

export default TicketStatusSelect;
