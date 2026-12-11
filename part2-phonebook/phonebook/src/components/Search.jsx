const Search = ({ search, setSearch }) => {
  return (
    <input
      type='search'
      placeholder='Search...'
      value={search}
      onChange={(e) => setSearch(e.target.value)}
    />
  );
};

export default Search;
