import React, { useState } from "react";

type Patient = {
  id: number;
  name: string;
  age: number;
  email: string;
  lastVisit: string;
};

const mockPatients: Patient[] = [
  {
    id: 1,
    name: "Paul Dupont",
    age: 34,
    email: "paul@patient.com",
    lastVisit: "2025-07-30",
  },
  {
    id: 2,
    name: "Marie Curie",
    age: 28,
    email: "marie@patient.com",
    lastVisit: "2025-08-01",
  },
  {
    id: 3,
    name: "Jean Valjean",
    age: 45,
    email: "jean@patient.com",
    lastVisit: "2025-07-28",
  },
];

export default function PatientsList() {
  const [search, setSearch] = useState("");

  const filteredPatients = mockPatients.filter(
    (p) =>
      p.name.toLowerCase().includes(search.toLowerCase()) ||
      p.email.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="p-8 bg-gray-50 min-h-screen">
      <h1 className="text-2xl font-bold mb-6 text-blue-900">
        Liste des patients
      </h1>
      <div className="mb-6">
        <input
          type="text"
          placeholder="Rechercher par nom ou email..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="border rounded px-4 py-2 w-full max-w-md"
        />
      </div>
      <div className="bg-white rounded shadow p-6">
        <table className="w-full">
          <thead>
            <tr className="bg-blue-100">
              <th className="text-left px-3 py-2">Nom</th>
              <th className="text-left px-3 py-2">Âge</th>
              <th className="text-left px-3 py-2">Email</th>
              <th className="text-left px-3 py-2">Dernière visite</th>
            </tr>
          </thead>
          <tbody>
            {filteredPatients.length === 0 ? (
              <tr>
                <td colSpan={4} className="text-center py-4 text-gray-400">
                  Aucun patient trouvé.
                </td>
              </tr>
            ) : (
              filteredPatients.map((p) => (
                <tr key={p.id} className="border-b last:border-b-0">
                  <td className="px-3 py-2">{p.name}</td>
                  <td className="px-3 py-2">{p.age}</td>
                  <td className="px-3 py-2">{p.email}</td>
                  <td className="px-3 py-2">{p.lastVisit}</td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
