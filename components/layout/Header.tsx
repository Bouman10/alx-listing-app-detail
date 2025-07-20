const Header = () => {
  return (
    <header className="p-4 shadow-md flex justify-between items-center">
      <div className="text-xl font-bold">🏠 Logo</div>
      <nav>
        <ul className="flex gap-4">
          <li>Rooms</li>
          <li>Mansion</li>
          <li>Countryside</li>
        </ul>
      </nav>
      <div>
        <input
          className="border px-2 py-1 rounded"
          placeholder="Search..."
        />
      </div>
    </header>
  );
};

export default Header;
