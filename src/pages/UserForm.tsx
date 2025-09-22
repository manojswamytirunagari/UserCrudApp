import { useEffect, useState } from "react";
import { useNavigate, useLocation, useParams } from "react-router-dom";
import { addUser, updateUser } from "../services/userService";
import type { User } from "../types/User";

interface UserFormProps {
  setUsers: React.Dispatch<React.SetStateAction<User[]>>;
}

export default function UserForm({ setUsers }: UserFormProps) {
  const navigate = useNavigate();
  const location = useLocation();
  const params = useParams<{ id: string }>();
  const editingUserFromState = location.state as User | undefined;

  const [user, setUser] = useState({ name: "", username: "", email: "" });
  const [errors, setErrors] = useState<{ [key: string]: string }>({});

  useEffect(() => {
    if (editingUserFromState) {
      setUser({
        name: editingUserFromState.name,
        username: editingUserFromState.username,
        email: editingUserFromState.email,
      });
    }
  }, [editingUserFromState]);

  const validate = () => {
    const newErrors: { [key: string]: string } = {};
    if (!user.name.trim()) newErrors.name = "Name is required";
    if (!user.username.trim()) newErrors.username = "Username is required";
    if (!user.email.trim()) newErrors.email = "Email is required";
    else if (!/\S+@\S+\.\S+/.test(user.email))
      newErrors.email = "Email is invalid";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setUser({ ...user, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    try {
      if (editingUserFromState && params.id) {
        const updated = await updateUser(Number(params.id), user);
        setUsers((prev) =>
          prev.map((u) => (u.id === Number(params.id) ? updated : u))
        );
        alert("User updated successfully!");
      } else {
        const newUser = await addUser(user);
        setUsers((prev) => [...prev, newUser]);
        alert("User added successfully!");
      }
      navigate("/");
    } catch (err) {
      console.error(err);
      alert("Failed to save user");
    }
  };

  return (
    <div className="p-5 max-w-md mx-auto">
      <h2 className="text-2xl font-bold mb-4">
        {editingUserFromState ? "Edit User" : "Add User"}
      </h2>
      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <div>
          <label className="block mb-1">Name</label>
          <input
            type="text"
            name="name"
            value={user.name}
            onChange={handleChange}
            className="w-full border px-3 py-2 rounded"
          />
          {errors.name && (
            <p className="text-red-500 text-sm">{errors.name}</p>
          )}
        </div>

        <div>
          <label className="block mb-1">Username</label>
          <input
            type="text"
            name="username"
            value={user.username}
            onChange={handleChange}
            className="w-full border px-3 py-2 rounded"
          />
          {errors.username && (
            <p className="text-red-500 text-sm">{errors.username}</p>
          )}
        </div>

        <div>
          <label className="block mb-1">Email</label>
          <input
            type="email"
            name="email"
            value={user.email}
            onChange={handleChange}
            className="w-full border px-3 py-2 rounded"
          />
          {errors.email && (
            <p className="text-red-500 text-sm">{errors.email}</p>
          )}
        </div>

        <div className="flex gap-2">
          <button
            type="submit"
            className="bg-blue-500 text-white px-4 py-2 rounded"
          >
            {editingUserFromState ? "Update User" : "Add User"}
          </button>
          <button
            type="button"
            onClick={() => navigate("/")}
            className="bg-gray-300 px-4 py-2 rounded"
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
}
