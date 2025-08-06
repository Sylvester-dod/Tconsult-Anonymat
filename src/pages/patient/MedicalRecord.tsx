import React, { useState } from 'react';
import { mockMedicalRecords } from '../../services/mockData';
import { FaFileAlt, FaDownload, FaEye, FaCalendar, FaUserMd, FaSearch } from 'react-icons/fa';

interface MedicalRecord {
  id: string;
  patientId: string;
  doctorId: string;
  date: string;
  type: string;
  diagnosis: string;
  treatment: string;
  notes: string;
  attachments: string[];
}

const MedicalRecord: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedRecord, setSelectedRecord] = useState<MedicalRecord | null>(null);
  const [showModal, setShowModal] = useState(false);

  const filteredRecords = mockMedicalRecords.filter(record =>
    record.diagnosis.toLowerCase().includes(searchTerm.toLowerCase()) ||
    record.treatment.toLowerCase().includes(searchTerm.toLowerCase()) ||
    record.notes.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleViewRecord = (record: MedicalRecord) => {
    setSelectedRecord(record);
    setShowModal(true);
  };

  const handleDownloadRecord = (recordId: string) => {
    // In a real app, this would trigger a download
    console.log('Downloading record:', recordId);
  };

  const getRecordTypeColor = (type: string) => {
    switch (type) {
      case 'consultation':
        return 'bg-blue-100 text-blue-800';
      case 'bilan':
        return 'bg-green-100 text-green-800';
      case 'urgence':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Mon dossier médical</h1>
        <p className="text-gray-600">Consultez votre historique médical et vos documents</p>
      </div>

      {/* Search and Stats */}
      <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div className="relative flex-1 max-w-md">
            <FaSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
            <input
              type="text"
              placeholder="Rechercher dans vos dossiers..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            />
          </div>
          
          <div className="flex items-center space-x-4 text-sm text-gray-500">
            <span>{filteredRecords.length} document(s)</span>
          </div>
        </div>
      </div>

      {/* Medical Summary */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <FaFileAlt className="h-8 w-8 text-blue-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-500">Total consultations</p>
              <p className="text-2xl font-semibold text-gray-900">
                {mockMedicalRecords.length}
              </p>
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <FaCalendar className="h-8 w-8 text-green-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-500">Dernière consultation</p>
              <p className="text-2xl font-semibold text-gray-900">
                {new Date(mockMedicalRecords[0]?.date || Date.now()).toLocaleDateString('fr-FR', { month: 'short', day: 'numeric' })}
              </p>
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <FaUserMd className="h-8 w-8 text-purple-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-500">Médecins consultés</p>
              <p className="text-2xl font-semibold text-gray-900">
                {new Set(mockMedicalRecords.map(r => r.doctorId)).size}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Medical Records List */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200">
        <div className="px-6 py-4 border-b border-gray-200">
          <h2 className="text-lg font-semibold text-gray-900">Historique médical</h2>
        </div>
        
        <div className="divide-y divide-gray-200">
          {filteredRecords.length > 0 ? (
            filteredRecords.map((record) => (
              <div key={record.id} className="p-6 hover:bg-gray-50 transition-colors">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center space-x-3 mb-2">
                      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getRecordTypeColor(record.type)}`}>
                        {record.type}
                      </span>
                      <span className="text-sm text-gray-600">
                        {new Date(record.date).toLocaleDateString('fr-FR')}
                      </span>
                    </div>
                    
                    <h3 className="text-lg font-medium text-gray-900 mb-1">
                      {record.diagnosis}
                    </h3>
                    
                    <p className="text-sm text-gray-600 mb-2">
                      <strong>Traitement:</strong> {record.treatment}
                    </p>
                    
                    <p className="text-sm text-gray-500 line-clamp-2">
                      {record.notes}
                    </p>

                    {record.attachments.length > 0 && (
                      <div className="mt-3">
                        <p className="text-sm text-gray-500 mb-1">
                          Pièces jointes ({record.attachments.length}):
                        </p>
                        <div className="flex flex-wrap gap-2">
                          {record.attachments.map((attachment, index) => (
                            <span
                              key={index}
                              className="inline-flex items-center px-2 py-1 rounded-md text-xs bg-gray-100 text-gray-700"
                            >
                              <FaFileAlt className="h-3 w-3 mr-1" />
                              {attachment}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>

                  <div className="flex space-x-2 ml-4">
                    <button
                      onClick={() => handleViewRecord(record)}
                      className="p-2 text-gray-600 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                      title="Voir les détails"
                    >
                      <FaEye className="h-4 w-4" />
                    </button>
                    <button
                      onClick={() => handleDownloadRecord(record.id)}
                      className="p-2 text-gray-600 hover:text-green-600 hover:bg-green-50 rounded-lg transition-colors"
                      title="Télécharger"
                    >
                      <FaDownload className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div className="p-12 text-center">
              <FaFileAlt className="h-12 w-12 text-gray-400 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-gray-900 mb-2">
                {searchTerm ? 'Aucun résultat' : 'Aucun dossier médical'}
              </h3>
              <p className="text-gray-500">
                {searchTerm 
                  ? 'Aucun dossier ne correspond à votre recherche.'
                  : 'Vos consultations apparaîtront ici après vos rendez-vous.'
                }
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Modal for record details */}
      {showModal && selectedRecord && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6 border-b border-gray-200">
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-semibold text-gray-900">Détails de la consultation</h2>
                <button
                  onClick={() => setShowModal(false)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>
            </div>
            
            <div className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700">Date</label>
                <p className="text-gray-900">{new Date(selectedRecord.date).toLocaleDateString('fr-FR')}</p>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700">Type</label>
                <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getRecordTypeColor(selectedRecord.type)}`}>
                  {selectedRecord.type}
                </span>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700">Diagnostic</label>
                <p className="text-gray-900">{selectedRecord.diagnosis}</p>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700">Traitement</label>
                <p className="text-gray-900">{selectedRecord.treatment}</p>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700">Notes</label>
                <p className="text-gray-900">{selectedRecord.notes}</p>
              </div>

              {selectedRecord.attachments.length > 0 && (
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Pièces jointes</label>
                  <div className="space-y-2">
                    {selectedRecord.attachments.map((attachment, index) => (
                      <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                        <div className="flex items-center">
                          <FaFileAlt className="h-4 w-4 text-gray-500 mr-2" />
                          <span className="text-sm text-gray-900">{attachment}</span>
                        </div>
                        <button
                          onClick={() => handleDownloadRecord(selectedRecord.id)}
                          className="text-blue-600 hover:text-blue-700 text-sm font-medium"
                        >
                          Télécharger
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default MedicalRecord;