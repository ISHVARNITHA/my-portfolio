import { useState } from "react";

function Navbar({ theme, onThemeToggle }) {

    const [isNavOpen, setIsNavOpen] = useState(false);

    const closeMenu = () => {
        setIsNavOpen(false);
    };

    return (
        <nav className="navbar">

            {/* Logo */}
            <a href="#home" className="navbar-logo" onClick={closeMenu}>
                Ishvarnitha<span>.</span>
            </a>

            {/* Navigation Links */}
            <div className={`navbar-links ${isNavOpen ? "active" : ""}`}>

                <a href="#home" onClick={closeMenu}>Home</a>
                <a href="#about" onClick={closeMenu}>About</a>
                <a href="#skills" onClick={closeMenu}>Skills</a>
                <a href="#projects" onClick={closeMenu}>Projects</a>
                <a href="#education" onClick={closeMenu}>Education</a>
                <a href="#contact" onClick={closeMenu}>Contact</a>

            </div>

            {/* Navbar Actions */}
            <div className="navbar-actions">

                <button
                    className="theme-toggle"
                    onClick={onThemeToggle}
                    aria-label="Toggle theme"
                >
                    <i className={`bi ${theme === "dark" ? "bi-sun" : "bi-moon"}`}></i>
                </button>

                <button
                    className="menu-toggle"
                    onClick={() => setIsNavOpen(!isNavOpen)}
                    aria-label="Toggle navigation menu"
                    aria-expanded={isNavOpen}
                >
                    <i className={`bi ${isNavOpen ? "bi-x-lg" : "bi-list"}`}></i>
                </button>

            </div>

        </nav>
    );
}

export default Navbar;
