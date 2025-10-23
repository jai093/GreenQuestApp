import React, { useState, useEffect } from 'react';
import { useAuth } from '../../contexts/AuthContext';

// Define the UnicornStudio object on the window for TypeScript
declare global {
  interface Window {
    UnicornStudio?: {
      isInitialized: boolean;
      init: () => void;
    };
  }
}

const LoginPage: React.FC = () => {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [role, setRole] = useState<'Student' | 'Teacher' | 'NGO'>('Student');
  const [school, setSchool] = useState('');
  const [error, setError] = useState('');
  const { login, signup } = useAuth();

  useEffect(() => {
    const scriptSrc = "https://cdn.jsdelivr.net/gh/hiunicornstudio/unicornstudio.js@v1.4.33/dist/unicornStudio.umd.js";

    // This function handles the initialization, ensuring it only runs once.
    const initialize = () => {
      if (window.UnicornStudio && !window.UnicornStudio.isInitialized) {
        window.UnicornStudio.init();
        window.UnicornStudio.isInitialized = true;
      }
    };

    // If the script tag isn't on the page yet, create it.
    if (!document.querySelector(`script[src="${scriptSrc}"]`)) {
      const script = document.createElement("script");
      script.src = scriptSrc;
      script.async = true;
      script.onload = initialize; // Initialize after the script loads
      
      // Add a placeholder to avoid errors if the component re-renders quickly
      if (!window.UnicornStudio) {
        window.UnicornStudio = { isInitialized: false, init: () => {} };
      }
      
      document.head.appendChild(script);
    } else {
      // If the script tag is already there, it might have loaded, so try to initialize.
      initialize();
    }
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    let success = false;
    if (isLogin) {
      success = login(email, password);
      if (!success) setError('Invalid email or password.');
    } else {
      success = signup(name, email, password, role, school);
      if (!success) setError('An account with this email already exists.');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-brown-light p-4">
      <div className="flex w-full max-w-6xl h-auto md:h-[90vh] md:max-h-[800px] bg-white rounded-3xl shadow-2xl overflow-hidden flex-col md:flex-row">
        {/* Left Panel: Branding */}
        <div className="hidden md:flex flex-col w-full md:w-1/2 bg-black p-8 text-white text-center">
          <div className="mb-auto pt-8">
            <h1 className="text-5xl font-bold font-display leading-tight">
              <span role="img" aria-label="sapling" className="block text-6xl mb-4">🌱</span>
              Join the Quest.
            </h1>
            <p className="mt-4 text-lg max-w-md mx-auto">
              Welcome to GreenQuest, where your actions create a greener tomorrow. Learn, act, and make a real-world impact.
            </p>
          </div>
          <div className="w-full h-1/2 flex-grow">
            <div
              data-us-project="P9zNElyXc7wVcGZBiFmm"
              className="w-full h-full"
            ></div>
          </div>
        </div>

        {/* Right Panel: Form */}
        <div className="w-full md:w-1/2 p-6 sm:p-10 flex flex-col justify-center bg-white overflow-auto">
          <div className="flex justify-center items-center space-x-2 mb-8 md:hidden">
            <span role="img" aria-label="sapling" className="text-4xl">🌱</span>
            <h1 className="text-4xl font-bold text-green-dark">GreenQuest</h1>
          </div>
        
          <div className="flex border-b border-brown-light mb-6">
            <button onClick={() => {setIsLogin(true); setError('');}} className={`flex-1 py-3 text-center font-bold text-lg transition-all ${isLogin ? 'text-green-dark border-b-4 border-green-dark' : 'text-brown-dark/50 hover:text-brown-dark'}`}>
              Sign In
            </button>
            <button onClick={() => {setIsLogin(false); setError('');}} className={`flex-1 py-3 text-center font-bold text-lg transition-all ${!isLogin ? 'text-green-dark border-b-4 border-green-dark' : 'text-brown-dark/50 hover:text-brown-dark'}`}>
              Sign Up
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            {error && <p className="text-brown-dark text-sm text-center bg-brown-light/40 p-2 rounded-lg">{error}</p>}
            {!isLogin && (
              <div>
                <label htmlFor="name" className="text-sm font-medium text-brown-dark">Full Name</label>
                <input id="name" type="text" value={name} onChange={e => setName(e.target.value)} required className="mt-1 block w-full px-4 py-2.5 bg-white border border-brown-light/80 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-green-light focus:border-green-dark" />
              </div>
            )}
            <div>
              <label htmlFor="email" className="text-sm font-medium text-brown-dark">Email</label>
              <input id="email" type="email" value={email} onChange={e => setEmail(e.target.value)} required className="mt-1 block w-full px-4 py-2.5 bg-white border border-brown-light/80 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-green-light focus:border-green-dark" />
            </div>
            <div>
              <label htmlFor="password"className="text-sm font-medium text-brown-dark">Password</label>
              <input id="password" type="password" value={password} onChange={e => setPassword(e.target.value)} required className="mt-1 block w-full px-4 py-2.5 bg-white border border-brown-light/80 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-green-light focus:border-green-dark" />
            </div>
            {!isLogin && (
              <>
                 <div>
                  <label htmlFor="school" className="text-sm font-medium text-brown-dark">School / Organization Name</label>
                  <input id="school" type="text" value={school} onChange={e => setSchool(e.target.value)} required className="mt-1 block w-full px-4 py-2.5 bg-white border border-brown-light/80 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-green-light focus:border-green-dark" />
                </div>
                 <div>
                  <label className="text-sm font-medium text-brown-dark">I am a...</label>
                  <div className="flex items-center space-x-4 mt-2">
                     <label className="flex items-center">
                        <input type="radio" name="role" value="Student" checked={role === 'Student'} onChange={() => setRole('Student')} className="form-radio h-5 w-5 text-green-dark focus:ring-green-light"/>
                        <span className="ml-2 text-brown-dark font-medium">Student</span>
                     </label>
                     <label className="flex items-center">
                        <input type="radio" name="role" value="Teacher" checked={role === 'Teacher'} onChange={() => setRole('Teacher')} className="form-radio h-5 w-5 text-green-dark focus:ring-green-light"/>
                        <span className="ml-2 text-brown-dark font-medium">Teacher</span>
                     </label>
                     <label className="flex items-center">
                        <input type="radio" name="role" value="NGO" checked={role === 'NGO'} onChange={() => setRole('NGO')} className="form-radio h-5 w-5 text-green-dark focus:ring-green-light"/>
                        <span className="ml-2 text-brown-dark font-medium">NGO</span>
                     </label>
                  </div>
                </div>
              </>
            )}

            <button type="submit" className="w-full bg-gradient-green text-white font-bold py-3 px-4 rounded-lg shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 transition-all duration-300 focus:outline-none focus:ring-4 focus:ring-green-light">
              {isLogin ? 'Sign In' : 'Create Account'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;