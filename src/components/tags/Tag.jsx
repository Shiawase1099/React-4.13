function Tag({ children, onClick, className = '' }) {
  return (
    <button
      type="button"
      className={`tag ${className}`}
      onClick={onClick}
    >
      {children}
    </button>
  );
}

export default Tag;