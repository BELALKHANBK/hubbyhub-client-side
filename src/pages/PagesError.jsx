import React from 'react';
import { Link } from 'react-router';


const PagesError= () => {
  return (
    <div className="min-h-screen flex flex-col justify-center items-center text-center px-4">
      <h1 className="text-6xl font-bold text-red-500">404</h1>
      <p className="text-xl mt-4">Oops! Page not found.</p>
      <Link to="/" className="mt-6 btn btn-primary">Go to Home</Link>
    </div>
  );
};

export default PagesError;
