import React, { useState } from 'react';
import { mockAppointments } from '../../services/mockData';
import { toast } from 'react-toastify';
import { FaCalendar, FaClock, FaVideo, FaPhone, FaTimes, FaCheckCircle } from 'react-icons/fa';

const PatientAppointments: React.FC = () => {
  const [filter, setFilter] = useState('all');
  const [appointments, setAppointments] = useState(mockAppointments);

  const filteredAppointments = appointments.filter(appointment => {
    if (filter === 'all') return true;
    return appointment.status === filter;
  });

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'confirmed':
        return 'bg-green-100 text-green-800';
      case 'pending':
        return 'bg-yellow-100 text-yellow-800';
      case 'completed':
        return 'bg-blue-100 text-blue-800';
      case 'cancelled':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'confirmed': return 'Confirmé';
      case 'pending': return 'En attente';
      case 'completed': return 'Terminé';
      case 'cancelled': return 'Annulé';
      default: return status;
    }
  };

  const handleJoinConsultation = (appointmentId: string) => {
    toast.success('Lancement de la téléconsultation...');
    // In a real app, this would open the video consultation
  };

  const handleCancelAppointment = (appointmentId: string) => {
    if (window.confirm('Êtes-vous sûr de vouloir annuler ce rendez-vous ?')) {
      setAppointments(prev => 
        prev.map(apt => 
          apt.id === appointmentId 
            ? { ...apt, status: 'cancelled' }
            : apt
        )
      );
      toast.success('Rendez-vous annulé');
    }
  };

  const handleReschedule = (appointmentId: string) => {
    toast.info('Fonctionnalité de reprogrammation à venir');
    // In a real app, this would open a reschedule modal
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Mes rendez-vous</h1>
        <p className="text-gray-600">Gérez vos consultations et rendez-vous médicaux</p>
      </div>

      {/* Filter Tabs */}
      <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
        <div className="flex space-x-1 bg-gray-100 p-1 rounded-lg">
          {[
            { key: 'all', label: 'Tous', count: appointments.length },
            { key: 'confirmed', label: 'Confirmés', count: appointments.filter(a => a.status === 'confirmed').length },
            { key: 'pending', label: 'En attente', count: appointments.filter(a => a.status === 'pending').length },
            { key: 'completed', label: 'Terminés', count: appointments.filter(a => a.status === 'completed').length }
          ].map((tab) => (
            <button
              key={tab.key}
              onClick={() => setFilter(tab.key)}
              className={`flex-1 px-4 py-2 text-sm font-medium rounded-md transition-colors ${
                filter === tab.key
                  ? 'bg-white text-blue-600 shadow-sm'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              {tab.label} ({tab.count})
            </button>
          ))}
        </div>
      </div>

      {/* Appointments List */}
      <div className="space-y-4">
        {filteredAppointments.length > 0 ? (
          filteredAppointments.map((appointment) => (
            <div key={appointment.id} className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center space-x-3 mb-3">
                    <img
                      src={`https://images.pexels.com/photos/5215024/pexels-photo-5215024.jpeg?auto=compress&cs=tinysrgb&w=60&h=60&dpr=1`}
                      alt={appointment.doctorName}
                      className="h-12 w-12 rounded-full object-cover"
                    />
                    <div>
                      <h3 className="text-lg font-semibold text-gray-900">{appointment.doctorName}</h3>
                      <p className="text-sm text-gray-500">{appointment.reason}</p>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                    <div className="flex items-center text-sm text-gray-600">
                      <FaCalendar className="h-4 w-4 mr-2" />
                      {new Date(appointment.date).toLocaleDateString('fr-FR', {
                        weekday: 'long',
                        year: 'numeric',
                        month: 'long',
                        day: 'numeric'
                      })}
                    </div>
                    <div className="flex items-center text-sm text-gray-600">
                      <FaClock className="h-4 w-4 mr-2" />
                      {appointment.time} ({appointment.duration} min)
                    </div>
                    <div className="flex items-center text-sm text-gray-600">
                      {appointment.type === 'teleconsultation' ? (
                        <>
                          <FaVideo className="h-4 w-4 mr-2" />
                          Téléconsultation
                        </>
                      ) : (
                        <>
                          <FaPhone className="h-4 w-4 mr-2" />
                          Consultation physique
                        </>
                      )}
                    </div>
                  </div>

                  <div className="flex items-center justify-between">
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(appointment.status)}`}>
                      {getStatusText(appointment.status)}
                    </span>

                    <div className="flex space-x-2">
                      {appointment.status === 'confirmed' && appointment.type === 'teleconsultation' && (
                        <button
                          onClick={() => handleJoinConsultation(appointment.id)}
                          className="inline-flex items-center px-3 py-1 border border-transparent text-sm font-medium rounded-md text-white bg-green-600 hover:bg-green-700"
                        >
                          <FaVideo className="h-3 w-3 mr-1" />
                          Rejoindre
                        </button>
                      )}
                      
                      {appointment.status === 'confirmed' && (
                        <button
                          onClick={() => handleReschedule(appointment.id)}
                          className="inline-flex items-center px-3 py-1 border border-gray-300 text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50"
                        >
                          Reprogrammer
                        </button>
                      )}

                      {(appointment.status === 'confirmed' || appointment.status === 'pending') && (
                        <button
                          onClick={() => handleCancelAppointment(appointment.id)}
                          className="inline-flex items-center px-3 py-1 border border-red-300 text-sm font-medium rounded-md text-red-700 bg-white hover:bg-red-50"
                        >
                          <FaTimes className="h-3 w-3 mr-1" />
                          Annuler
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))
        ) : (
          <div className="bg-white p-12 rounded-lg shadow-sm border border-gray-200 text-center">
            <FaCalendar className="h-12 w-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">Aucun rendez-vous</h3>
            <p className="text-gray-500 mb-4">
              {filter === 'all' 
                ? 'Vous n\'avez aucun rendez-vous programmé.'
                : `Vous n'avez aucun rendez-vous ${filter === 'confirmed' ? 'confirmé' : filter === 'pending' ? 'en attente' : 'terminé'}.`
              }
            </p>
            <button
              onClick={() => window.location.href = '/app/patient/book-appointment'}
              className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700"
            >
              <FaCalendar className="h-4 w-4 mr-2" />
              Prendre rendez-vous
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default PatientAppointments;