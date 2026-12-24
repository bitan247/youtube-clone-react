function Navbar() {
  return (
    <nav className="h-16 bg-black text-white flex items-center px-6">
      {/*Logo*/}
      <div className="text-xl font-bold text-red-600">YouTube Clone</div>

      {/*Search*/}
      <div className="flex items-center gap-2">
        <input
          type="text"
          placeholder="Search"
          className="border rounded-full px-4 py-2 w-80"
        />
        <button className="bg-gray-200 px-5 py-2 rounded-full">Search</button>
      </div>

      {/* User actions */}
      <div>
        <button className="bg-black text-white px-4 py-2 rounded-full">
          Sign in
        </button>
      </div>
    </nav>
  );
}
export default Navbar;
