"use client";
import { useEffect, useState } from "react";
import * as client from "./client";
export default function Users() {
  const [users, setUsers] = useState<client.LabUser[]>([]);
  const [role, setRole] = useState("");
  const [name, setName] = useState("");
  const [error, setError] = useState<string | null>(null);
  useEffect(() => {
    let ignore = false;
    client
      .findUsers("", "")
      .then((list) => {
        if (!ignore) setUsers(list);
      })
      .catch(() => {
        if (!ignore) setError("Could not load the users.");
      });
    return () => {
      ignore = true;
    };
  }, []);
  const load = async (nextRole: string, nextName: string) => {
    setError(null);
    try {
      setUsers(await client.findUsers(nextRole, nextName));
    } catch {
      setError("Could not load the users.");
    }
  };
  const filterByRole = (next: string) => {
    setRole(next);
    setName("");
    load(next, "");
  };
  const filterByName = (next: string) => {
    setName(next);
    setRole("");
    load("", next);
  };
  const createUser = async () => {
    setError(null);
    try {
      const user = await client.createUser({
        firstName: "New",
        lastName: `User ${users.length + 1}`,
        username: `newuser${Date.now()}`,
        password: "password123",
        role: "STUDENT",
      });
      setUsers([...users, user]);
    } catch {
      setError("Could not create the user.");
    }
  };
  return (
    <div id="wd-lab6-users" className="mb-6">
      <h3>Users</h3>
      <button type="button" id="wd-lab6-add-user" onClick={createUser} className="mb-2 rounded bg-red-600 px-3 py-1.5 text-white">
        + Users
      </button>
      <div className="mb-2 flex flex-wrap gap-2">
        <input
          id="wd-lab6-filter-name"
          value={name}
          placeholder="Search people"
          onChange={(e) => filterByName(e.target.value)}
          className="rounded border border-neutral-300 px-2 py-1"
        />
        <select
          id="wd-lab6-filter-role"
          value={role}
          onChange={(e) => filterByRole(e.target.value)}
          className="rounded border border-neutral-300 px-2 py-1"
        >
          <option value="">All Roles</option>
          <option value="STUDENT">Students</option>
          <option value="TA">Assistants</option>
          <option value="FACULTY">Faculty</option>
          <option value="ADMIN">Administrators</option>
        </select>
      </div>
      {error && <p className="text-red-700">{error}</p>}
      <table id="wd-lab6-users-table" className="w-full border-collapse text-left text-sm">
        <thead>
          <tr className="border-b border-neutral-300">
            <th className="p-2">Name</th>
            <th className="p-2">Role</th>
            <th className="p-2">Email</th>
          </tr>
        </thead>
        <tbody>
          {users.map((user) => (
            <tr key={user._id} className="odd:bg-neutral-50">
              <td className="p-2">
                {user.firstName} {user.lastName}
              </td>
              <td className="p-2">{user.role}</td>
              <td className="p-2">{user.email}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}