import React, { useContext } from 'react';
import { ThemeContext } from './CreateContext';

const Consumer = () => {
  const { theme, setTheme } = useContext(ThemeContext);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };
  

  return (
    <div style={{ background: theme === 'dark' ? '#333' : '#fff', color: theme === 'dark' ? '#fff' : '#000', height: '100vh' }}>
      <h1>Theme:{theme}</h1>
      <button onClick={toggleTheme}>Theme Button</button>
    </div>
  );
};

export default Consumer;