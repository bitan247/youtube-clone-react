import { FaHome, FaFire, FaHistory, FaClock } from "react-icons/fa";
const menuItems = [
  { Name: "Home", icon: <FaHome /> },
  { Name: "Trending", icon: <FaFire /> },
  //{Name: "Subscriptions", icon:},
  //{Name: "Library", icon:},
  { Name: "History", icon: <FaHistory /> },
  { Name: "Watch Later", icon: <FaClock /> },
];
function Sidebar() {
  return (
    <aside className=" md:bloack md:w-60 h-screen border-r">
      <ul className="space-y-2 p-3">
        {menuItems.map((item) => (
          <li
            key={item.Name}
            className="flex items-center gap-4 p-2
          rounded-lg hover:bg-gray-200 cursor-pointer"
          >
            {item.icon}
            {item.Name}
          </li>
        ))}
      </ul>
    </aside>
  );
}
export default Sidebar;
