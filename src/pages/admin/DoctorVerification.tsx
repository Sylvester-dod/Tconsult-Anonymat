import React, { useState } from "react";

type Doctor = {
  id: number;
  name: string;
  specialty: string;
  email: string;
  verified: boolean;
};

const mockDoctors: Doctor[] = [
  {
    id: 1,
    name: "Dr. Martin",
    specialty: "Cardiologie",
    email: "martin@med.com",
    verified: false,
  },
  {
    id: 2,
    name: "Dr. Leroy",
    specialty: "Dermatologie",
    email: "leroy@med.com",
    verified: false,
  },
  {
    id: 3,
    name: "Dr. Dubois",
    specialty: "Pédiatrie",
    email: "dubois@med.com",
    verified: true,
  },
];

export default function DoctorVerification() {
  const [doctors, setDoctors] = useState<Doctor[]>(mockDoctors);
  const [success, setSuccess] = useState("");

  const handleVerify = (id: number) => {
    setDoctors((doctors) =>
      doctors.map((doc) => (doc.id === id ? { ...doc, verified: true } : doc))
    );
    setSuccess("Médecin vérifié avec succès !");
    setTimeout(() => setSuccess(""), 3000);
  };
  return (
    <div className="p-8 bg-gray-50 min-h-screen">
      <h1 className="text-2xl font-bold mb-6 text-blue-900">
        Vérification des médecins
      </h1>
      {success && (
        <div className="mb-4 text-green-600 font-semibold">{success}</div>
      )}
      <div className="bg-white rounded shadow p-6">
        <table className="w-full">
          <thead>
            <tr className="bg-blue-100">
              <th className="text-left px-3 py-2">Nom</th>
              <th className="text-left px-3 py-2">Spécialité</th>
              <th className="text-left px-3 py-2">Email</th>
              <th className="text-left px-3 py-2">Statut</th>
              <th className="text-left px-3 py-2">Action</th>
            </tr>
          </thead>
          <tbody>
            {doctors.map((doc) => (
              <tr key={doc.id} className="border-b last:border-b-0">
                <td className="px-3 py-2">{doc.name}</td>
                <td className="px-3 py-2">{doc.specialty}</td>
                <td className="px-3 py-2">{doc.email}</td>
                <td className="px-3 py-2">
                  {doc.verified ? (
                    <span className="text-green-600 font-semibold">
                      Vérifié
                    </span>
                  ) : (
                    <span className="text-yellow-600 font-semibold">
                      En attente
                    </span>
                  )}
                </td>
                <td className="px-3 py-2">
                  {!doc.verified && (
                    <button
                      onClick={() => handleVerify(doc.id)}
                      className="bg-blue-600 text-white px-4 py-1 rounded hover:bg-blue-700 transition"
                    >
                      Vérifier
                    </button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
