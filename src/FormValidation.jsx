import React, { useState, useEffect } from 'react';

const FormValidation = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const [emailError, setEmailError] = useState('');
  const [passwordError, setPasswordError] = useState('');
  const [isFormValid, setIsFormValid] = useState(false);

  // Email validation regex
  const validateEmail = (email) => {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
  };

  // Validate email and password when they change
  useEffect(() => {
    let emailValid = false;
    let passwordValid = false;

    if (!email) {
      setEmailError('Email is required');
    } else if (!validateEmail(email)) {
      setEmailError('Invalid email format');
    } else {
      setEmailError('');
      emailValid = true;
    }

    if (!password) {
      setPasswordError('Password is required');
    } else {
      setPasswordError('');
      passwordValid = true;
    }

    setIsFormValid(emailValid && passwordValid);
  }, [email, password]);

  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Form submitted successfully!');
  };

  return (
    <form onSubmit={handleSubmit} noValidate>
      <div>
        <label>Email:</label><br />
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        {emailError && <div style={{ color: 'red' }}>{emailError}</div>}
      </div>

      <div style={{ marginTop: '1rem' }}>
        <label>Password:</label><br />
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        {passwordError && <div style={{ color: 'red' }}>{passwordError}</div>}
      </div>

      <button type="submit" disabled={!isFormValid} style={{ marginTop: '1rem' }}>
        Submit
      </button>
    </form>
  );
};

export default FormValidation;
