import React, { useState } from 'react';
import './Tooltip.css';

const Tooltip = ({ text }) => {
    const [isVisible, setIsVisible] = useState(false);
    return (
        <span className="tooltip-wrapper">
            <span
                className="tooltip-trigger"
                onMouseEnter={() => setIsVisible(true)}
                onMouseLeave={() => setIsVisible(false)}
            >
                &#x1F6C8;
            </span>
            {isVisible && <div className="tooltip-content">{text}</div>}
        </span>
    );
};

export default Tooltip;

