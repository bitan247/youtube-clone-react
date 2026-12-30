import {
  FaBars,
  FaYoutube,
  FaSearch,
  FaMicrophone,
  FaBell,
  FaUserCircle,
} from "react-icons/fa";
import { MdVideoCall } from "react-icons/md";
function Navbar({ onSearch }) {
  return (
    <nav className="h-16 bg-black text-white flex items-center px-6">
      <FaBars className="text-xl cursor-pointer" />
      <div className="flex items-center gap-1 text-red-600 text-xl font-bold">
        <FaYoutube />
        YouTube
      </div>

      {/*Search*/}
      <div className="sticky top-0 z-50 flex items-center gap-2 flex-1 max-w-2xl mx-auto">
        <input
          type="text"
          placeholder="Search"
          onChange={(e) => onSearch(e.target.value)}
          className="flex-1 border-gray-300 border rounded-1-full px-5 py-2 outline-none"
        />
        <button className="border border-gray-300 bg-gray-100 px-5 py-2 rounded-1-full flex items-center justify-center">
          <FaSearch />
        </button>
        <FaMicrophone className="text-xl cursor-pointer" />
      </div>

      {/* User actions */}
      <div className="flex item-center gap-4">
        <FaBell className="text-xl cursor-pointer" />
        <FaUserCircle className="text-2xl cursor-pointer" />
      </div>
    </nav>
  );
}
export default Navbar;
