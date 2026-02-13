import React, { useEffect } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import routes from './routes.js';

const App = () => {
  useEffect(() => {
    document.title = 'Flutter Migration Demo';
  }, []);

  return (
    <BrowserRouter>
      <Routes>
        {Object.entries(routes).map(([path, Component]) => (
          <Route key={path} path={path} element={<Component />} />
        ))}
      </Routes>
    </BrowserRouter>
  );
};

export default App;