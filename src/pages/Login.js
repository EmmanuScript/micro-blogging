import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import AuthForm from "../components/AuthForm";

const Login = ({ onLogin }) => {
  const navigate = useNavigate();
  const [error, setError] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleLogin = async (formData) => {
    setError(null);
    setIsLoading(true);
    try {
      await onLogin(formData.username, formData.password);
      navigate("/");
    } catch (err) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <AuthForm
      onSubmit={handleLogin}
      isLogin={true}
      isLoading={isLoading}
      error={error}
    />
  );
};

export default Login;
