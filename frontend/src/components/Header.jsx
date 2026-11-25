function Header() {
  return (
    <header className="app-header">
      <svg
        className="app-header__icon"
        width="34"
        height="34"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M3 14v-3a9 9 0 0 1 18 0v3" />
        <rect x="3" y="11" width="4" height="7" rx="2" />
        <rect x="17" y="11" width="4" height="7" rx="2" />
        <path d="M21 18c0 2-2 3-6 3" />
        <path d="M12 21h3" />
      </svg>

      <h1 className="app-header__title">מוקד שירות</h1>
    </header>
  );
}

export default Header;
