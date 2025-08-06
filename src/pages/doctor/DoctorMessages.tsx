import React from "react";

const patient = {
  name: "Paul Dupont",
  age: 34,
  email: "paul@patient.com",
  phone: "06 12 34 56 78",
  lastVisit: "2025-07-30",
  notes: "Patient suivi pour hypertension. Dernière visite sans complication.",
};

export default function PatientDetails() {
  return (
    <div className="p-8 bg-gray-50 min-h-screen">
      <h1 className="text-2xl font-bold mb-6 text-blue-900">
        Détails du patient
      </h1>
      <div className="bg-white rounded shadow p-6 max-w-lg">
        <div className="mb-4">
          <span className="font-semibold">Nom :</span> {patient.name}
        </div>
        <div className="mb-4">
          <span className="font-semibold">Âge :</span> {patient.age}
        </div>
        <div className="mb-4">
          <span className="font-semibold">Email :</span> {patient.email}
        </div>
        <div className="mb-4">
          <span className="font-semibold">Téléphone :</span> {patient.phone}
        </div>
        <div className="mb-4">
          <span className="font-semibold">Dernière visite :</span>{" "}
          {patient.lastVisit}
        </div>
        <div className="mb-4">
          <span className="font-semibold">Notes :</span>
          <div className="mt-2 text-gray-700">{patient.notes}</div>
        </div>
      </div>
    </div>
  );
}
