import { useState, useEffect, memo } from "react";

function SearchBar({ onSearch }) {
  const [query, setQuery] = useState("");

  useEffect(() => {
    const timer = setTimeout(() => {
      onSearch(query);
    }, 300); // Typing rukne ke 300ms baad hi App ko update karega

    return () => clearTimeout(timer); // Agla letter type hote hi purana timer cancel
  }, [query, onSearch]);

  return (
    <input
      type="text"
      className="search-input"
      placeholder="🔍 Search tasks..."
      value={query}
      onChange={(e) => setQuery(e.target.value)}
    />
  );
}

export default memo(SearchBar);