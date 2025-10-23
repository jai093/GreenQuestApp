
import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-white border-t border-brown-light/50 mt-12">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col md:flex-row justify-between items-center text-center md:text-left space-y-4 md:space-y-0">
          <div className="flex space-x-6 text-brown-dark/80">
            <a href="#" className="hover:text-green-dark">About</a>
            <a href="#" className="hover:text-green-dark">Contact</a>
            <a href="#" className="hover:text-green-dark">Privacy Policy</a>
            <a href="#" className="hover:text-green-dark">Terms</a>
          </div>
          <p className="text-brown-dark font-semibold">
            Together, we grow a greener tomorrow 🌱
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;