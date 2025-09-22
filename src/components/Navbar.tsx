import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="bg-blue-600 text-white p-4 flex gap-4">
      <Link to="/" className="hover:underline">User List</Link>
      <Link to="/add" className="hover:underline">Add User</Link>
    </nav>
  );
}
