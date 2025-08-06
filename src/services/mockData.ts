export const mockUsers = [
  {
    id: '1',
    name: 'Dr. Marie Dubois',
    email: 'marie.dubois@medicenter.fr',
    password: 'password123',
    role: 'doctor' as const,
    phone: '+33 1 23 45 67 89',
    specialty: 'Cardiologie',
    verified: true,
    avatar: 'https://images.pexels.com/photos/5215024/pexels-photo-5215024.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&dpr=1'
  },
  {
    id: '2',
    name: 'Dr. Pierre Martin',
    email: 'pierre.martin@medicenter.fr',
    password: 'password123',
    role: 'doctor' as const,
    phone: '+33 1 98 76 54 32',
    specialty: 'Médecine générale',
    verified: true,
    avatar: 'https://images.pexels.com/photos/6749778/pexels-photo-6749778.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&dpr=1'
  },
  {
    id: '3',
    name: 'Jean Dupont',
    email: 'jean.dupont@email.fr',
    password: 'password123',
    role: 'patient' as const,
    phone: '+33 6 12 34 56 78',
    avatar: 'https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&dpr=1'
  },
  {
    id: '4',
    name: 'Sophie Bernard',
    email: 'sophie.bernard@email.fr',
    password: 'password123',
    role: 'patient' as const,
    phone: '+33 6 87 65 43 21',
    avatar: 'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&dpr=1'
  },
  {
    id: '5',
    name: 'Admin Système',
    email: 'admin@medicenter.fr',
    password: 'admin123',
    role: 'admin' as const,
    phone: '+33 1 00 00 00 00',
    avatar: 'https://images.pexels.com/photos/1040880/pexels-photo-1040880.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&dpr=1'
  }
];

export const mockAppointments = [
  {
    id: '1',
    patientId: '3',
    doctorId: '1',
    patientName: 'Jean Dupont',
    doctorName: 'Dr. Marie Dubois',
    date: '2024-01-15',
    time: '14:30',
    type: 'consultation',
    status: 'confirmed',
    reason: 'Consultation cardiologie',
    duration: 30
  },
  {
    id: '2',
    patientId: '4',
    doctorId: '2',
    patientName: 'Sophie Bernard',
    doctorName: 'Dr. Pierre Martin',
    date: '2024-01-16',
    time: '10:00',
    type: 'teleconsultation',
    status: 'pending',
    reason: 'Suivi médical',
    duration: 20
  },
  {
    id: '3',
    patientId: '3',
    doctorId: '2',
    patientName: 'Jean Dupont',
    doctorName: 'Dr. Pierre Martin',
    date: '2024-01-18',
    time: '16:00',
    type: 'teleconsultation',
    status: 'completed',
    reason: 'Consultation générale',
    duration: 25
  }
];

export const mockMessages = [
  {
    id: '1',
    senderId: '3',
    receiverId: '1',
    senderName: 'Jean Dupont',
    receiverName: 'Dr. Marie Dubois',
    subject: 'Question sur mon traitement',
    message: 'Bonjour Docteur, j\'ai une question concernant mon traitement...',
    timestamp: '2024-01-14T10:30:00Z',
    read: false,
    type: 'patient_to_doctor'
  },
  {
    id: '2',
    senderId: '1',
    receiverId: '3',
    senderName: 'Dr. Marie Dubois',
    receiverName: 'Jean Dupont',
    subject: 'Re: Question sur mon traitement',
    message: 'Bonjour M. Dupont, concernant votre traitement...',
    timestamp: '2024-01-14T14:45:00Z',
    read: true,
    type: 'doctor_to_patient'
  }
];

export const mockMedicalRecords = [
  {
    id: '1',
    patientId: '3',
    doctorId: '1',
    date: '2024-01-10',
    type: 'consultation',
    diagnosis: 'Hypertension artérielle légère',
    treatment: 'Amlodipine 5mg, 1 fois par jour',
    notes: 'Patient en bonne forme générale. Surveillance tension artérielle.',
    attachments: []
  },
  {
    id: '2',
    patientId: '3',
    doctorId: '2',
    date: '2024-01-05',
    type: 'bilan',
    diagnosis: 'Bilan de santé annuel',
    treatment: 'Vitamines D3, supplémentation recommandée',
    notes: 'Tous les paramètres dans la normale. Continuer activité physique.',
    attachments: ['bilan_sanguin_2024.pdf']
  }
];

export const mockStats = {
  patient: {
    appointments: 3,
    completedConsultations: 2,
    pendingAppointments: 1,
    messages: 2
  },
  doctor: {
    patients: 15,
    todayAppointments: 4,
    weeklyAppointments: 18,
    monthlyRevenue: 2400
  },
  admin: {
    totalUsers: 1250,
    totalDoctors: 85,
    totalPatients: 1160,
    pendingVerifications: 5
  }
};