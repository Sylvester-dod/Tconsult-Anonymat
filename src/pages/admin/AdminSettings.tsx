import React, { useState } from "react";

export default function AdminSettings() {
  const [email, setEmail] = useState("admin@teleconsult.com");
  const [notif, setNotif] = useState(true);
  const [theme, setTheme] = useState("light");
  const [success, setSuccess] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSuccess("Paramètres enregistrés avec succès !");
    setTimeout(() => setSuccess(""), 3000);
  };

  return (
    <div className="p-8 bg-gray-50 min-h-screen">
      <h1 className="text-2xl font-bold mb-6 text-blue-900">
        Paramètres administrateur
      </h1>
      <form
        onSubmit={handleSubmit}
        className="bg-white rounded shadow p-6 max-w-lg"
      >
        <div className="mb-4">
          <label className="block mb-2 font-semibold">Email de contact</label>
          <input
            type="email"
            className="border rounded px-4 py-2 w-full"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>
        <div className="mb-4">
          <label className="block mb-2 font-semibold">Notifications</label>
          <select
            className="border rounded px-4 py-2 w-full"
            value={notif ? "on" : "off"}
            onChange={(e) => setNotif(e.target.value === "on")}
          >
            <option value="on">Activées</option>
            <option value="off">Désactivées</option>
          </select>
        </div>
        <div className="mb-6">
          <label className="block mb-2 font-semibold">Thème</label>
          <select
            className="border rounded px-4 py-2 w-full"
            value={theme}
            onChange={(e) => setTheme(e.target.value)}
          >
            <option value="light">Clair</option>
            <option value="dark">Sombre</option>
          </select>
        </div>
        <button
          type="submit"
          className="bg-blue-700 text-white px-6 py-2 rounded font-semibold hover:bg-blue-800 transition"
        >
          Enregistrer
        </button>
        {success && (
          <div className="mt-4 text-green-600 font-semibold">{success}</div>
        )}
      </form>
    </div>
  );
}
