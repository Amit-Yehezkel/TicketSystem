export const TICKET_STATUSES = {
  OPEN: "Open",
  IN_PROGRESS: "InProgress",
  CLOSED: "Closed",
};

export const TICKET_PRIORITIES = {
  LOW: "Low",
  MEDIUM: "Medium",
  HIGH: "High",
};

export const STATUS_LABELS = {
  [TICKET_STATUSES.OPEN]: "פתוח",
  [TICKET_STATUSES.IN_PROGRESS]: "בטיפול",
  [TICKET_STATUSES.CLOSED]: "סגור",
};

export const PRIORITY_LABELS = {
  [TICKET_PRIORITIES.LOW]: "נמוכה",
  [TICKET_PRIORITIES.MEDIUM]: "בינונית",
  [TICKET_PRIORITIES.HIGH]: "גבוהה",
};
