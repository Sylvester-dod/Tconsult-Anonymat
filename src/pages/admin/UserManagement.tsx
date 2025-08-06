import React, { useState } from "react";

type User = {
  id: number;
  name: string;
  email: string;
  role: "patient" | "doctor" | "admin";
  active: boolean;
};

const mockUsers: User[] = [
  {
    id: 1,
    name: "Paul Dupont",
    email: "paul@patient.com",
    role: "patient",
    active: true,
  },
  {
    id: 2,
    name: "Dr. Martin",
    email: "martin@med.com",
    role: "doctor",
    active: true,
  },
  {
    id: 3,
    name: "Admin",
    email: "admin@teleconsult.com",
    role: "admin",
    active: true,
  },
  {
    id: 4,
    name: "Dr. Leroy",
    email: "leroy@med.com",
    role: "doctor",
    active: false,
  },
];

export default function UserManagement() {
  const [users, setUsers] = useState<User[]>(mockUsers);
  const [search, setSearch] = useState("");
  const [success, setSuccess] = useState("");

  const handleToggleActive = (id: number) => {
    setUsers((users) =>
      users.map((user) =>
        user.id === id ? { ...user, active: !user.active } : user
      )
    );
    setSuccess("Statut de l'utilisateur modifié !");
    setTimeout(() => setSuccess(""), 3000);
  };
  const filteredUsers = users.filter(
    (user) =>
      user.name.toLowerCase().includes(search.toLowerCase()) ||
      user.email.toLowerCase().includes(search.toLowerCase()) ||
      user.role.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="p-8 bg-gray-50 min-h-screen">
      <h1 className="text-2xl font-bold mb-6 text-blue-900">
        Gestion des utilisateurs
      </h1>
      <div className="mb-6">
        <input
          type="text"
          placeholder="Rechercher par nom, email ou rôle..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="border rounded px-4 py-2 w-full max-w-md"
        />
      </div>
      {success && (
        <div className="mb-4 text-green-600 font-semibold">{success}</div>
      )}
      <div className="bg-white rounded shadow p-6">
        <table className="w-full">
          <thead>
            <tr className="bg-blue-100">
              <th className="text-left px-3 py-2">Nom</th>
              <th className="text-left px-3 py-2">Email</th>
              <th className="text-left px-3 py-2">Rôle</th>
              <th className="text-left px-3 py-2">Statut</th>
              <th className="text-left px-3 py-2">Action</th>
            </tr>
          </thead>
          <tbody>
            {filteredUsers.length === 0 ? (
              <tr>
                <td colSpan={5} className="text-center py-4 text-gray-400">
                  Aucun utilisateur trouvé.
                </td>
              </tr>
            ) : (
              filteredUsers.map((user) => (
                <tr key={user.id} className="border-b last:border-b-0">
                  <td className="px-3 py-2">{user.name}</td>
                  <td className="px-3 py-2">{user.email}</td>
                  <td className="px-3 py-2">{user.role}</td>
                  <td className="px-3 py-2">
                    {user.active ? (
                      <span className="text-green-600 font-semibold">
                        Actif
                      </span>
                    ) : (
                      <span className="text-red-600 font-semibold">
                        Inactif
                      </span>
                    )}
                  </td>
                  <td className="px-3 py-2">
                    <button
                      className={`px-4 py-1 rounded font-semibold transition ${
                        user.active
                          ? "bg-red-600 text-white hover:bg-red-700"
                          : "bg-green-600 text-white hover:bg-green-700"
                      }`}
                      onClick={() => handleToggleActive(user.id)}
                    >
                      {user.active ? "Désactiver" : "Activer"}
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
