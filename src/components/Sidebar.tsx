import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { 
  FaHome, 
  FaUser, 
  FaCalendar, 
  FaFileAlt, 
  FaEnvelope,
  FaUsers,
  FaCog,
  FaClipboardList,
  FaUserCheck,
  FaChartBar
} from 'react-icons/fa';

const Sidebar: React.FC = () => {
  const { user } = useAuth();
  const location = useLocation();

  const getMenuItems = () => {
    switch (user?.role) {
      case 'patient':
        return [
          { icon: FaHome, label: 'Tableau de bord', path: '/app/patient/dashboard' },
          { icon: FaUser, label: 'Mon profil', path: '/app/patient/profile' },
          { icon: FaCalendar, label: 'Prendre RDV', path: '/app/patient/book-appointment' },
          { icon: FaClipboardList, label: 'Mes RDV', path: '/app/patient/appointments' },
          { icon: FaFileAlt, label: 'Dossier médical', path: '/app/patient/medical-record' },
          { icon: FaEnvelope, label: 'Messages', path: '/app/patient/messages' }
        ];
      case 'doctor':
        return [
          { icon: FaHome, label: 'Tableau de bord', path: '/app/doctor/dashboard' },
          { icon: FaUser, label: 'Mon profil', path: '/app/doctor/profile' },
          { icon: FaUsers, label: 'Mes patients', path: '/app/doctor/patients' },
          { icon: FaCalendar, label: 'Planning', path: '/app/doctor/schedule' },
          { icon: FaEnvelope, label: 'Messages', path: '/app/doctor/messages' }
        ];
      case 'admin':
        return [
          { icon: FaHome, label: 'Tableau de bord', path: '/app/admin/dashboard' },
          { icon: FaUsers, label: 'Utilisateurs', path: '/app/admin/users' },
          { icon: FaUserCheck, label: 'Vérifications', path: '/app/admin/doctor-verification' },
          { icon: FaCog, label: 'Paramètres', path: '/app/admin/settings' },
          { icon: FaChartBar, label: 'Logs d\'activité', path: '/app/admin/logs' }
        ];
      default:
        return [];
    }
  };

  const menuItems = getMenuItems();

  return (
    <div className="bg-white w-64 shadow-lg h-screen">
      <div className="p-6 border-b border-gray-200">
        <h2 className="text-lg font-semibold text-gray-800">
          {user?.role === 'patient' && 'Espace Patient'}
          {user?.role === 'doctor' && 'Espace Médecin'}
          {user?.role === 'admin' && 'Administration'}
        </h2>
      </div>
      
      <nav className="mt-6">
        <ul className="space-y-1">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.path;
            
            return (
              <li key={item.path}>
                <Link
                  to={item.path}
                  className={`flex items-center space-x-3 px-6 py-3 text-sm font-medium transition-colors ${
                    isActive
                      ? 'text-blue-600 bg-blue-50 border-r-2 border-blue-600'
                      : 'text-gray-600 hover:text-blue-600 hover:bg-gray-50'
                  }`}
                >
                  <Icon className="h-5 w-5" />
                  <span>{item.label}</span>
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    </div>
  );
};

export default Sidebar;