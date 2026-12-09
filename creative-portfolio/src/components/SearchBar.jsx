const CATEGORIES = ['All', 'Web Development', 'UI/UX Design', 'Branding'];

function SearchBar({
  searchQuery,
  onSearchChange,
  selectedCategory,
  onCategoryChange,
}) {
  return (
    <div className="search-filter-bar">
      <div className="search-input-wrapper">
        <label htmlFor="search-input" className="sr-only">
          Search Projects
        </label>
        <input
          id="search-input"
          type="search"
          className="search-input"
          placeholder="Search projects by title, client, or keyword..."
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
        />
      </div>

      <div className="category-pills" role="group" aria-label="Filter by category">
        {CATEGORIES.map((category) => (
          <button
            key={category}
            type="button"
            className={`pill-btn ${selectedCategory === category ? 'active' : ''}`}
            onClick={() => onCategoryChange(category)}
          >
            {category}
          </button>
        ))}
      </div>
    </div>
  );
}

export default SearchBar;
