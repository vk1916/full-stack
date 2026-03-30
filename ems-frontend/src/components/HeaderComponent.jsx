import React from 'react'
import { useNavigate } from 'react-router-dom'

const HeaderComponent = ({ theme, toggleTheme }) => {
    const navigator = useNavigate();

    return (
        <header>
            <nav className='navbar navbar-expand-md navbar-dark bg-dark px-4 shadow-sm'>
                <div className='container-fluid'>
                    {/* Brand Name */}
                    <a 
                        className='navbar-brand fw-bold' 
                        href="/" 
                        onClick={(e) => { e.preventDefault(); navigator('/'); }}
                    >
                        🚀 Employee Management System
                    </a>

                    <div className='ms-auto d-flex align-items-center'>
                        {/* 🌟 Dark Mode Toggle Button */}
                        <button 
                            className={`btn ${theme === 'light' ? 'btn-outline-light' : 'btn-warning'} btn-sm fw-bold me-3`} 
                            onClick={toggleTheme}
                            style={{ borderRadius: '20px', transition: '0.3s' }}
                        >
                            {theme === 'light' ? '🌙 Dark Mode' : '☀️ Light Mode'}
                        </button>

                        {/* Logout Button (Optional but useful) */}
                        <button 
                            className='btn btn-danger btn-sm fw-bold' 
                            onClick={() => { localStorage.clear(); navigator('/login'); }}
                            style={{ borderRadius: '20px' }}
                        >
                            Logout
                        </button>
                    </div>
                </div>
            </nav>
        </header>
    )
}

export default HeaderComponent