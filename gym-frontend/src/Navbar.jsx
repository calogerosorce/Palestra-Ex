import { useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from './AuthContext';
import './Navbar.css';

export function Navbar() {
    const { user, logout } = useContext(AuthContext);
    const navigate = useNavigate();

    const handleLogout = async () => {
        await logout();
        navigate('/login');
    };

    if (!user) return null;

    return (
        <nav className="navbar">
            <div className="nav-brand">🏋️ Gym Tracker</div>
            <div className="nav-links">
                <Link to="/dashboard">Dashboard</Link>
                <Link to="/progress">Progressi</Link>
                <Link to="/timer">Timer</Link>
                <span className="nav-user">{user.name}</span>
                <button onClick={handleLogout} className="btn-logout">
                    Logout
                </button>
            </div>
        </nav>
    );
}