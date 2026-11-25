import {
  STATUS_LABELS,
  PRIORITY_LABELS,
} from "../constants/ticketConstants.js";

function FilterSelect({
  label,
  placeholder,
  value,
  options,
  onChange,
  disabled,
}) {
  return (
    <div className="filter-select-wrapper">
      <select
        className="filter-control filter-select"
        aria-label={label}
        value={value}
        disabled={disabled}
        onChange={(event) => onChange(event.target.value)}
      >
        <option value="">{placeholder}</option>

        {Object.entries(options).map(([value, label]) => (
          <option key={value} value={value}>
            {label}
          </option>
        ))}
      </select>

      <svg
        className="filter-select__icon"
        width="18"
        height="18"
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
    </div>
  );
}

function TicketFilters({
  search,
  status,
  priority,
  onSearchChange,
  onStatusChange,
  onPriorityChange,
  disabled = false,
}) {
  return (
    <div className="ticket-filters">
      <div className="search-field">
        <svg
          className="search-field__icon"
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <circle cx="11" cy="11" r="7" />
          <path d="m16 16 4 4" />
        </svg>

        <input
          type="search"
          className="filter-control search-field__input"
          placeholder="חיפוש לפי כותרת..."
          aria-label="חיפוש לפי כותרת"
          value={search}
          onChange={(event) => onSearchChange(event.target.value)}
        />
      </div>

      <FilterSelect
        label="סינון לפי סטטוס"
        placeholder="כל הסטטוסים"
        value={status}
        options={STATUS_LABELS}
        onChange={onStatusChange}
        disabled={disabled}
      />

      <FilterSelect
        label="סינון לפי דחיפות"
        placeholder="כל הדחיפויות"
        value={priority}
        options={PRIORITY_LABELS}
        onChange={onPriorityChange}
        disabled={disabled}
      />
    </div>
  );
}

export default TicketFilters;
