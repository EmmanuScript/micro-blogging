import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import AuthForm from "../components/AuthForm";

const SignUp = ({ onRegister }) => {
  const navigate = useNavigate();
  const [error, setError] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleSignUp = async (formData) => {
    setError(null);
    setIsLoading(true);
    try {
      await onRegister(
        formData.username,
        formData.email,
        formData.password,
        formData.confirmPassword
      );
      navigate("/");
    } catch (err) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <AuthForm
      onSubmit={handleSignUp}
      isLogin={false}
      isLoading={isLoading}
      error={error}
    />
  );
};

export default SignUp;
