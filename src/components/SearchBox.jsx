const SearchBox = ({ searchTerm, setSearchTerm }) => {
  return (
    <div className="mx-3 py-4">
      <input
        type="text"
        placeholder="Search your Lists"
        className="border border-stone-600 px-2 py-1 rounded-lg w-full focus:outline-0 focus:ring focus:ring-white/50"
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
      />
    </div>
  );
};

export default SearchBox;
