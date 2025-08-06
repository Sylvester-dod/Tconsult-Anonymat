import React, { useState } from "react";

type Log = {
  id: number;
  user: string;
  action: string;
  date: string;
  details?: string;
};

const mockLogs: Log[] = [
  {
    id: 1,
    user: "Dr. Martin",
    action: "Connexion",
    date: "2025-08-05 09:12",
    details: "Connexion réussie depuis Paris",
  },
  {
    id: 2,
    user: "Admin",
    action: "Suppression d'utilisateur",
    date: "2025-08-04 18:22",
    details: "Utilisateur 'Paul Dupont' supprimé",
  },
  {
    id: 3,
    user: "Dr. Leroy",
    action: "Modification du profil",
    date: "2025-08-04 15:47",
    details: "Changement de numéro de téléphone",
  },
  {
    id: 4,
    user: "Admin",
    action: "Export des logs",
    date: "2025-08-03 11:30",
    details: "Export CSV téléchargé",
  },
];

export default function ActivityLogs() {
  const [search, setSearch] = useState("");

  const filteredLogs = mockLogs.filter(
    (log) =>
      log.user.toLowerCase().includes(search.toLowerCase()) ||
      log.action.toLowerCase().includes(search.toLowerCase()) ||
      log.details?.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="p-8 bg-gray-50 min-h-screen">
      <h1 className="text-2xl font-bold mb-6 text-blue-900">Logs d'activité</h1>
      <div className="mb-6">
        <input
          type="text"
          placeholder="Rechercher par utilisateur ou action..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="border rounded px-4 py-2 w-full max-w-md"
        />
      </div>
      <div className="bg-white rounded shadow p-6">
        <table className="w-full">
          <thead>
            <tr className="bg-blue-100">
              <th className="text-left px-3 py-2">Date</th>
              <th className="text-left px-3 py-2">Utilisateur</th>
              <th className="text-left px-3 py-2">Action</th>
              <th className="text-left px-3 py-2">Détails</th>
            </tr>
          </thead>
          <tbody>
            {filteredLogs.length === 0 ? (
              <tr>
                <td colSpan={4} className="text-center py-4 text-gray-400">
                  Aucun log trouvé.
                </td>
              </tr>
            ) : (
              filteredLogs.map((log) => (
                <tr key={log.id} className="border-b last:border-b-0">
                  <td className="px-3 py-2">{log.date}</td>
                  <td className="px-3 py-2">{log.user}</td>
                  <td className="px-3 py-2">{log.action}</td>
                  <td className="px-3 py-2">{log.details}</td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
