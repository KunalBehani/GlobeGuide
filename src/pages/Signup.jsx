import React from 'react';
import AuthForm from '../components/AuthForm';

const Signup = () => {
  return (
    <div className="min-h-[80vh] flex items-center justify-center p-4">
      <AuthForm isSignup={true} />
    </div>
  );
};

export default Signup;
