// src/components/Navbar.jsx

import { VscAccount } from "react-icons/vsc";
import { FiSearch } from "react-icons/fi";
import { useState } from "react";
import "./Navbar.css";
import { Link, useNavigate } from "react-router-dom"; // <-- 1. Import Link and useNavigate
import { useAuth } from "../context/AuthContext.jsx"; // <-- 2. Import useAuth

export default function Navbar({ onSearch }) {
    const [inputValue, setInputValue] = useState('');
    const [isDropdownOpen, setIsDropdownOpen] = useState(false);
    const { token, logout } = useAuth(); // <-- 3. Get token and logout function
    const navigate = useNavigate();

    const handleInputChange = (event) => {
        setInputValue(event.target.value);
    };

    const handleSearchClick = () => {
        onSearch(inputValue);
    }

    const handleKeyPress = (event) => {
        if (event.key === 'Enter') {
            onSearch(inputValue);
        }
    };

    const handleAccountClick = (event) => {
        setIsDropdownOpen(!isDropdownOpen);
    };

    const handleLogout = () => {
        logout();
        setIsDropdownOpen(false); // Close dropdown
        navigate('/'); // Navigate to home
    }

    return (
        <header className="nav">
            <div className="nav-container">
                <div className="logo">
                    {/* Use Link for client-side routing */}
                    <Link to="/" className="logo-name">MindFeed</Link>
                </div>
                {/* right section */}
                <div className="right-section">
                    <div className="search-bar">
                        <button className="search-button" onClick={handleSearchClick}>
                            <FiSearch size={20} />
                        </button>
                        <input type="text"
                            placeholder="Search for News..."
                            className="search-input"
                            value={inputValue}
                            onChange={handleInputChange}
                            onKeyDown={handleKeyPress}
                        />
                    </div>
                    {/* account dropdown */}
                    <div className="account-menu">
                        <button className="account-button" onClick={handleAccountClick}>
                            <VscAccount size={20} />
                        </button>

                        {isDropdownOpen && (
                            <div className="dropdown">
                                {/* 4. Conditionally render links */}
                                {token ? (
                                    <>
                                        <Link to="/profile" onClick={() => setIsDropdownOpen(false)}>Profile</Link>
                                        <Link to="/settings" onClick={() => setIsDropdownOpen(false)}>Settings</Link>
                                        <a href="#" onClick={handleLogout}>Logout</a>
                                    </>
                                ) : (
                                    <>
                                        <Link to="/login" onClick={() => setIsDropdownOpen(false)}>Login</Link>
                                        <Link to="/register" onClick={() => setIsDropdownOpen(false)}>Register</Link>
                                    </>
                                )}
                            </div>
                        )}
                    </div>
                </div>

            </div>
        </header>
    );
}