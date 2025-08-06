import React, { useState } from "react";

const initialProfile = {
  name: "Dr. Martin",
  specialty: "Cardiologie",
  email: "martin@med.com",
  phone: "06 12 34 56 78",
  bio: "Médecin cardiologue avec 10 ans d'expérience.",
};

export default function DoctorProfile() {
  const [profile, setProfile] = useState(initialProfile);
  const [success, setSuccess] = useState("");

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setProfile({ ...profile, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSuccess("Profil mis à jour !");
    setTimeout(() => setSuccess(""), 3000);
  };

  return (
    <div className="p-8 bg-gray-50 min-h-screen">
      <h1 className="text-2xl font-bold mb-6 text-blue-900">
        Profil du médecin
      </h1>
      <form
        onSubmit={handleSubmit}
        className="bg-white rounded shadow p-6 max-w-lg"
      >
        <div className="mb-4">
          <label className="block mb-2 font-semibold">Nom</label>
          <input
            type="text"
            name="name"
            value={profile.name}
            onChange={handleChange}
            className="border rounded px-4 py-2 w-full"
          />
        </div>
        <div className="mb-4">
          <label className="block mb-2 font-semibold">Spécialité</label>
          <input
            type="text"
            name="specialty"
            value={profile.specialty}
            onChange={handleChange}
            className="border rounded px-4 py-2 w-full"
          />
        </div>
        <div className="mb-4">
          <label className="block mb-2 font-semibold">Email</label>
          <input
            type="email"
            name="email"
            value={profile.email}
            onChange={handleChange}
            className="border rounded px-4 py-2 w-full"
          />
        </div>
        <div className="mb-4">
          <label className="block mb-2 font-semibold">Téléphone</label>
          <input
            type="text"
            name="phone"
            value={profile.phone}
            onChange={handleChange}
            className="border rounded px-4 py-2 w-full"
          />
        </div>
        <div className="mb-6">
          <label className="block mb-2 font-semibold">Bio</label>
          <textarea
            name="bio"
            value={profile.bio}
            onChange={handleChange}
            className="border rounded px-4 py-2 w-full"
            rows={3}
          />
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
