function Header({ search, setSearch }) {
  return (
    <div className="header">
      <input
        type="text"
        placeholder="Search books..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />
      <button>Add Book</button>
    </div>
  );
}

export default Header;