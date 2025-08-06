import React, { useState } from "react";

type Message = {
  id: number;
  sender: string;
  subject: string;
  content: string;
  date: string;
  read: boolean;
};

const mockMessages: Message[] = [
  {
    id: 1,
    sender: "Paul Dupont",
    subject: "Résultats d'analyse",
    content: "Bonjour docteur, pouvez-vous m'envoyer mes résultats ?",
    date: "2025-08-05 09:12",
    read: false,
  },
  {
    id: 2,
    sender: "Marie Curie",
    subject: "Rendez-vous",
    content: "Je souhaite prendre rendez-vous la semaine prochaine.",
    date: "2025-08-04 18:22",
    read: true,
  },
];

export default function DoctorMessages() {
  const [messages, setMessages] = useState<Message[]>(mockMessages);

  const handleMarkRead = (id: number) => {
    setMessages((msgs) =>
      msgs.map((m) => (m.id === id ? { ...m, read: true } : m))
    );
  };

  return (
    <div className="p-8 bg-gray-50 min-h-screen">
      <h1 className="text-2xl font-bold mb-6 text-blue-900">Messages reçus</h1>
      <div className="bg-white rounded shadow p-6">
        <table className="w-full">
          <thead>
            <tr className="bg-blue-100">
              <th className="text-left px-3 py-2">Expéditeur</th>
              <th className="text-left px-3 py-2">Sujet</th>
              <th className="text-left px-3 py-2">Date</th>
              <th className="text-left px-3 py-2">Statut</th>
              <th className="text-left px-3 py-2">Action</th>
            </tr>
          </thead>
          <tbody>
            {messages.length === 0 ? (
              <tr>
                <td colSpan={5} className="text-center py-4 text-gray-400">
                  Aucun message.
                </td>
              </tr>
            ) : (
              messages.map((m) => (
                <tr key={m.id} className="border-b last:border-b-0">
                  <td className="px-3 py-2">{m.sender}</td>
                  <td className="px-3 py-2">{m.subject}</td>
                  <td className="px-3 py-2">{m.date}</td>
                  <td className="px-3 py-2">
                    {m.read ? (
                      <span className="text-green-600 font-semibold">Lu</span>
                    ) : (
                      <span className="text-red-600 font-semibold">Non lu</span>
                    )}
                  </td>
                  <td className="px-3 py-2">
                    {!m.read && (
                      <button
                        className="text-blue-600 hover:underline"
                        onClick={() => handleMarkRead(m.id)}
                      >
                        Marquer comme lu
                      </button>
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
