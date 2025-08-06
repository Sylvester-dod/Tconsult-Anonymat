import React from "react";

const stats = [
  { label: "Patients suivis", value: 42 },
  { label: "Consultations à venir", value: 5 },
  { label: "Messages non lus", value: 2 },
  { label: "Demandes de rendez-vous", value: 3 },
];

export default function DoctorDashboard() {
  return (
    <div className="p-8 bg-gray-50 min-h-screen">
      <h1 className="text-2xl font-bold mb-8 text-blue-900">
        Tableau de bord Médecin
      </h1>
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-10">
        {stats.map((stat) => (
          <div
            key={stat.label}
            className="bg-white rounded-lg shadow p-6 text-center"
          >
            <div className="text-4xl font-bold text-blue-700">{stat.value}</div>
            <div className="text-gray-600 mt-2">{stat.label}</div>
          </div>
        ))}
      </div>
      <div className="bg-white rounded shadow p-6">
        <h2 className="text-xl font-semibold mb-4 text-blue-800">
          Bienvenue sur votre espace médecin
        </h2>
        <p className="text-gray-700">
          Consultez vos patients, gérez vos rendez-vous et répondez aux messages
          directement depuis ce tableau de bord.
        </p>
      </div>
    </div>
  );
}
