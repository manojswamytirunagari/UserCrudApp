import { useState, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import UserList from "./pages/UserList";
import UserForm from "./pages/UserForm";
import type { User } from "./types/User";
import { getUsers } from "./services/userService";

function App() {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const data = await getUsers();
        setUsers(data);
      } catch (err) {
        console.error(err);
        alert("Failed to fetch users");
      } finally {
        setLoading(false);
      }
    };
    fetchUsers();
  }, []);

  if (loading) return <p className="p-5">Loading users...</p>;

  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<UserList users={users} setUsers={setUsers} />} />
        <Route path="/add" element={<UserForm setUsers={setUsers} />} />
        <Route path="/edit/:id" element={<UserForm setUsers={setUsers} />} />
      </Routes>
    </Router>
  );
}

export default App;
