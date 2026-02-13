package src/screens/LoginScreen.jsx
import React from 'react';
import { useNavigate } from 'react-router-dom';
import PrimaryButton from '../widgets/PrimaryButton.jsx';

function LoginScreen() {
  const navigate = useNavigate();
  const onLoginPressed = () => {
    navigate('/home');
  };
  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '100vh' }}>
      <header>Login</header>
      <PrimaryButton label="Login" onPress={onLoginPressed} />
    </div>
  );
}

export default LoginScreen