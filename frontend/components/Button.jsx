import React from 'react';
import './Button.css';

const Button = ({ onClick, children, disabled, className }) => {
    return (
        <button
            className={`button ${className}`}
            onClick={onClick}
            disabled={disabled}
        >
            {children}
        </button>
    );
};

export default Button;

