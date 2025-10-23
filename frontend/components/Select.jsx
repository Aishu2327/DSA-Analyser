import React from 'react';
import './Select.css';

const Select = ({ value, onChange, options }) => {
    return (
        <div className="select-container">
            <select value={value} onChange={onChange} className="select-dropdown">
                {options.map(option => (
                    <option key={option.value} value={option.value}>
                        {option.label}
                    </option>
                ))}
            </select>
        </div>
    );
};

export default Select;