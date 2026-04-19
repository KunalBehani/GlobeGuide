import React, { useState, useRef } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate, Link } from 'react-router-dom';

const AuthForm = ({ isSignup }) => {
  const emailRef = useRef();
  const passwordRef = useRef();
  const passwordConfirmRef = useRef();
  const { signup, login } = useAuth();
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (isSignup && passwordRef.current.value !== passwordConfirmRef.current.value) {
      return setError("Passwords do not match");
    }

    try {
      setError("");
      setLoading(true);
      if (isSignup) {
        await signup(emailRef.current.value, passwordRef.current.value);
      } else {
        await login(emailRef.current.value, passwordRef.current.value);
      }
      navigate("/dashboard");
    } catch (err) {
      setError(`Failed to ${isSignup ? "create account" : "log in"}. ${err.message}`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full max-w-md mx-auto mt-10 p-8 glass rounded-2xl shadow-xl">
      <h2 className="text-3xl font-bold mb-6 text-center text-slate-800">
        {isSignup ? "Create Account" : "Log In"}
      </h2>
      {error && <div className="bg-red-100 text-red-700 p-3 text-sm rounded mb-4">{error}</div>}
      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <div>
          <label className="block text-slate-700 mb-1 text-sm font-medium">Email</label>
          <input 
            type="email" 
            ref={emailRef} 
            required 
            className="w-full p-3 rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-primary-500 bg-white/70"
          />
        </div>
        <div>
          <label className="block text-slate-700 mb-1 text-sm font-medium">Password</label>
          <input 
            type="password" 
            ref={passwordRef} 
            required 
            className="w-full p-3 rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-primary-500 bg-white/70"
          />
        </div>
        {isSignup && (
          <div>
            <label className="block text-slate-700 mb-1 text-sm font-medium">Confirm Password</label>
            <input 
              type="password" 
              ref={passwordConfirmRef} 
              required 
              className="w-full p-3 rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-primary-500 bg-white/70"
            />
          </div>
        )}
        <button 
          disabled={loading} 
          className="mt-4 bg-primary-600 hover:bg-primary-500 text-white font-bold py-3 rounded-lg transition-colors disabled:opacity-50 shadow-md"
        >
          {loading ? "Loading..." : isSignup ? "Sign Up" : "Log In"}
        </button>
      </form>
      <div className="mt-6 text-center text-slate-600 text-sm">
        {isSignup ? (
          <>Already have an account? <Link to="/login" className="text-primary-600 hover:underline font-semibold">Log In</Link></>
        ) : (
          <>Need an account? <Link to="/signup" className="text-primary-600 hover:underline font-semibold">Sign Up</Link></>
        )}
      </div>
    </div>
  );
};

export default AuthForm;
