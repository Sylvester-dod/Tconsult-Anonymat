import React from "react";

const stats = [
  { label: "Utilisateurs inscrits", value: 1200 },
  { label: "Médecins vérifiés", value: 85 },
  { label: "Consultations réalisées", value: 340 },
  { label: "Demandes en attente", value: 12 },
];

const recentActivities = [
  { id: 1, activity: "Nouveau médecin vérifié", date: "2025-08-04" },
  { id: 2, activity: "Utilisateur supprimé", date: "2025-08-03" },
  { id: 3, activity: "Consultation terminée", date: "2025-08-02" },
  { id: 4, activity: "Paramètres modifiés", date: "2025-08-01" },
];

const adminShortcuts = [
  { label: "Gestion des utilisateurs", link: "/admin/users" },
  { label: "Vérification des médecins", link: "/admin/verification" },
  { label: "Paramètres", link: "/admin/settings" },
  { label: "Logs d'activité", link: "/admin/logs" },
];

export default function AdminDashboard() {
  return (
    <div className="p-8 bg-gray-50 min-h-screen">
      <h1 className="text-3xl font-bold mb-8 text-blue-900">
        Tableau de bord Administrateur
      </h1>

      {/* Statistiques */}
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

      {/* Raccourcis admin */}
      <div className="mb-10">
        <h2 className="text-xl font-semibold mb-4 text-blue-800">
          Raccourcis administrateur
        </h2>
        <div className="flex flex-wrap gap-4">
          {adminShortcuts.map((shortcut) => (
            <a
              key={shortcut.label}
              href={shortcut.link}
              className="bg-blue-100 hover:bg-blue-200 text-blue-900 px-5 py-3 rounded shadow transition"
            >
              {shortcut.label}
            </a>
          ))}
        </div>
      </div>

      {/* Activités récentes */}
      <div className="bg-white rounded-lg shadow p-6">
        <h2 className="text-xl font-semibold mb-4 text-blue-800">
          Activités récentes
        </h2>
        <ul>
          {recentActivities.map((item) => (
            <li
              key={item.id}
              className="flex justify-between py-2 border-b last:border-b-0"
            >
              <span>{item.activity}</span>
              <span className="text-gray-400">{item.date}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
