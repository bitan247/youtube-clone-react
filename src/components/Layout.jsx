import Navbar from "./Navbar";
import Sidebar from "./Sidebar";
import { useState } from "react";

function Layout({ children }) {
  const [searchTerm, setSearchTerm] = useState("");
  return (
    <div>
      <Navbar onSearch={setSearchTerm} />
      <div className="flex">
        <Sidebar />
        <main className="flex-1">{children(searchTerm)}</main>
      </div>
    </div>
  );
}
export default Layout;
