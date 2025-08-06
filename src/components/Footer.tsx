import React from 'react';
import { FaStethoscope, FaFacebook, FaTwitter, FaLinkedin } from 'react-icons/fa';

const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center space-x-2 mb-4">
              <FaStethoscope className="h-8 w-8 text-blue-400" />
              <span className="text-xl font-bold">TéléConsult</span>
            </div>
            <p className="text-gray-300 mb-4 max-w-md">
              Votre plateforme de téléconsultation médicale de confiance. 
              Consultez vos médecins à distance en toute sécurité.
            </p>
            <div className="flex space-x-4">
              <FaFacebook className="h-6 w-6 text-gray-300 hover:text-blue-400 cursor-pointer transition-colors" />
              <FaTwitter className="h-6 w-6 text-gray-300 hover:text-blue-400 cursor-pointer transition-colors" />
              <FaLinkedin className="h-6 w-6 text-gray-300 hover:text-blue-400 cursor-pointer transition-colors" />
            </div>
          </div>
          
          <div>
            <h3 className="text-lg font-semibold mb-4">Services</h3>
            <ul className="space-y-2 text-gray-300">
              <li><a href="#" className="hover:text-white transition-colors">Téléconsultation</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Dossier médical</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Ordonnances</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Suivi médical</a></li>
            </ul>
          </div>
          
          <div>
            <h3 className="text-lg font-semibold mb-4">Support</h3>
            <ul className="space-y-2 text-gray-300">
              <li><a href="#" className="hover:text-white transition-colors">Centre d'aide</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Contact</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Confidentialité</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Conditions</a></li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-300">
          <p>&copy; 2024 TéléConsult. Tous droits réservés.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;