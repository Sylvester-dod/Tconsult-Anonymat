import React, { useState } from "react";

type Appointment = {
  id: number;
  patient: string;
  date: string;
  time: string;
  status: "à venir" | "terminé";
};

const mockAppointments: Appointment[] = [
  {
    id: 1,
    patient: "Paul Dupont",
    date: "2025-08-10",
    time: "10:00",
    status: "à venir",
  },
  {
    id: 2,
    patient: "Marie Curie",
    date: "2025-08-11",
    time: "14:30",
    status: "à venir",
  },
  {
    id: 3,
    patient: "Jean Valjean",
    date: "2025-08-05",
    time: "09:00",
    status: "terminé",
  },
];

export default function DoctorSchedule() {
  const [appointments] = useState<Appointment[]>(mockAppointments);

  return (
    <div className="p-8 bg-gray-50 min-h-screen">
      <h1 className="text-2xl font-bold mb-6 text-blue-900">
        Planning des rendez-vous
      </h1>
      <div className="bg-white rounded shadow p-6">
        <table className="w-full">
          <thead>
            <tr className="bg-blue-100">
              <th className="text-left px-3 py-2">Patient</th>
              <th className="text-left px-3 py-2">Date</th>
              <th className="text-left px-3 py-2">Heure</th>
              <th className="text-left px-3 py-2">Statut</th>
            </tr>
          </thead>
          <tbody>
            {appointments.length === 0 ? (
              <tr>
                <td colSpan={4} className="text-center py-4 text-gray-400">
                  Aucun rendez-vous.
                </td>
              </tr>
            ) : (
              appointments.map((a) => (
                <tr key={a.id} className="border-b last:border-b-0">
                  <td className="px-3 py-2">{a.patient}</td>
                  <td className="px-3 py-2">{a.date}</td>
                  <td className="px-3 py-2">{a.time}</td>
                  <td className="px-3 py-2">
                    {a.status === "à venir" ? (
                      <span className="text-blue-600 font-semibold">
                        À venir
                      </span>
                    ) : (
                      <span className="text-gray-600 font-semibold">
                        Terminé
                      </span>
                    )}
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
