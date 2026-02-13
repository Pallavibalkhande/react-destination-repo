import React from 'react';
import './primary-button.css';

function PrimaryButton({ label, onClick }) {
  return (
    <button type="button" className="primary-button" onClick={onClick}>
      {label}
    </button>
  );
}

export default PrimaryButton;