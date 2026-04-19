import React from 'react';
import AuthForm from '../components/AuthForm';

const Login = () => {
  return (
    <div className="min-h-[80vh] flex items-center justify-center p-4">
      <AuthForm isSignup={false} />
    </div>
  );
};

export default Login;
