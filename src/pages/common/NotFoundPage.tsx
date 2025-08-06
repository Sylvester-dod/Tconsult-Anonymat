import React from "react";
import { Link } from "react-router-dom";
import { FaHome, FaStethoscope } from "react-icons/fa";

const NotFoundPage: React.FC = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full space-y-8 text-center">
        <div>
          <div className="mx-auto h-16 w-16 flex items-center justify-center rounded-full bg-red-100">
            <FaStethoscope className="h-8 w-8 text-red-600" />
          </div>
          <h1 className="mt-6 text-6xl font-extrabold text-gray-900">404</h1>
          <h2 className="mt-2 text-3xl font-bold text-gray-900">
            Page introuvable
          </h2>
          <p className="mt-2 text-lg text-gray-600">
            Désolé, nous n'avons pas pu trouver la page que vous recherchez.
          </p>
        </div>

        <div className="mt-8 space-y-4">
          <Link
            to="/"
            className="inline-flex items-center justify-center w-full px-4 py-2 border border-transparent text-base font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
          >
            <FaHome className="h-5 w-5 mr-2" />
            Retour à l'accueil
          </Link>

          <div className="text-sm text-gray-500">
            <p>Si vous pensez que c'est une erreur, contactez-nous :</p>
            <a
              href="mailto:support@teleconsult.fr"
              className="text-blue-600 hover:text-blue-500"
            >
              support@teleconsult.fr
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NotFoundPage;
