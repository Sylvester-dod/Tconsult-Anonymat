import React from 'react';
import { Link } from 'react-router-dom';
import { mockStats, mockAppointments } from '../../services/mockData';
import { FaCalendar, FaFileAlt, FaEnvelope, FaClock, FaCheckCircle, FaExclamationTriangle } from 'react-icons/fa';

const PatientDashboard: React.FC = () => {
  const stats = mockStats.patient;
  const upcomingAppointments = mockAppointments.filter(apt => apt.status === 'confirmed').slice(0, 3);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Tableau de bord</h1>
        <p className="text-gray-600">Bienvenue dans votre espace personnel</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <FaCalendar className="h-8 w-8 text-blue-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-500">RDV Total</p>
              <p className="text-2xl font-semibold text-gray-900">{stats.appointments}</p>
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <FaCheckCircle className="h-8 w-8 text-green-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-500">Consultations</p>
              <p className="text-2xl font-semibold text-gray-900">{stats.completedConsultations}</p>
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <FaClock className="h-8 w-8 text-yellow-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-500">En attente</p>
              <p className="text-2xl font-semibold text-gray-900">{stats.pendingAppointments}</p>
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <FaEnvelope className="h-8 w-8 text-purple-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-500">Messages</p>
              <p className="text-2xl font-semibold text-gray-900">{stats.messages}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Actions rapides</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Link
            to="/app/patient/book-appointment"
            className="flex items-center p-4 border border-gray-200 rounded-lg hover:border-blue-500 hover:shadow-md transition-all"
          >
            <div className="flex-shrink-0">
              <FaCalendar className="h-6 w-6 text-blue-600" />
            </div>
            <div className="ml-3">
              <p className="font-medium text-gray-900">Prendre RDV</p>
              <p className="text-sm text-gray-500">Réserver une consultation</p>
            </div>
          </Link>

          <Link
            to="/app/patient/medical-record"
            className="flex items-center p-4 border border-gray-200 rounded-lg hover:border-blue-500 hover:shadow-md transition-all"
          >
            <div className="flex-shrink-0">
              <FaFileAlt className="h-6 w-6 text-green-600" />
            </div>
            <div className="ml-3">
              <p className="font-medium text-gray-900">Dossier médical</p>
              <p className="text-sm text-gray-500">Consulter mon historique</p>
            </div>
          </Link>

          <Link
            to="/app/patient/messages"
            className="flex items-center p-4 border border-gray-200 rounded-lg hover:border-blue-500 hover:shadow-md transition-all"
          >
            <div className="flex-shrink-0">
              <FaEnvelope className="h-6 w-6 text-purple-600" />
            </div>
            <div className="ml-3">
              <p className="font-medium text-gray-900">Messages</p>
              <p className="text-sm text-gray-500">Contacter un médecin</p>
            </div>
          </Link>
        </div>
      </div>

      {/* Upcoming Appointments */}
      <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold text-gray-900">Prochains rendez-vous</h2>
          <Link to="/app/patient/appointments" className="text-blue-600 hover:text-blue-700 text-sm font-medium">
            Voir tout
          </Link>
        </div>
        
        {upcomingAppointments.length > 0 ? (
          <div className="space-y-4">
            {upcomingAppointments.map((appointment) => (
              <div key={appointment.id} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                <div className="flex items-center">
                  <div className="flex-shrink-0">
                    <div className="h-10 w-10 bg-blue-100 rounded-full flex items-center justify-center">
                      <FaCalendar className="h-5 w-5 text-blue-600" />
                    </div>
                  </div>
                  <div className="ml-4">
                    <p className="font-medium text-gray-900">{appointment.doctorName}</p>
                    <p className="text-sm text-gray-500">{appointment.reason}</p>
                    <p className="text-sm text-gray-500">
                      {new Date(appointment.date).toLocaleDateString('fr-FR')} à {appointment.time}
                    </p>
                  </div>
                </div>
                <div className="flex items-center">
                  <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                    appointment.status === 'confirmed' 
                      ? 'bg-green-100 text-green-800'
                      : appointment.status === 'pending'
                      ? 'bg-yellow-100 text-yellow-800'
                      : 'bg-gray-100 text-gray-800'
                  }`}>
                    {appointment.status === 'confirmed' && 'Confirmé'}
                    {appointment.status === 'pending' && 'En attente'}
                    {appointment.status === 'completed' && 'Terminé'}
                  </span>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-8">
            <FaExclamationTriangle className="h-12 w-12 text-gray-400 mx-auto mb-3" />
            <p className="text-gray-500">Aucun rendez-vous à venir</p>
            <Link
              to="/app/patient/book-appointment"
              className="mt-2 inline-block text-blue-600 hover:text-blue-700 font-medium"
            >
              Prendre un rendez-vous
            </Link>
          </div>
        )}
      </div>
    </div>
  );
};

export default PatientDashboard;