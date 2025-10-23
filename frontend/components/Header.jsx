import React from 'react';
import './Header.css';

const Header = () => {
    return (
        <header className="header">
            <h1 className="header-title">DSA Complexity Analyzer</h1>
            <nav className="header-nav">
                {/* You can add navigation links here if needed */}
                <a href="/" className="nav-link">Reset</a>
            </nav>
        </header>
    );
};

export default Header;