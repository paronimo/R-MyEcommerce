import { useState } from 'react';
import { Link } from 'react-router-dom';
import Header from './home/header.jsx';
import { useAuth } from '../context/AuthContext.js';

function Login() {
    const { setIsUserLoggedIn } = useAuth();
    const [username, setUsername] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        setIsUserLoggedIn(true);
    };

    return (
        <div className="home-page">
            <Header user={username} />
            <h1>Login Page</h1>
            <div className="home-content">
            <form onSubmit={handleSubmit}>
                <label htmlFor="username">Username:</label>
                <input type="text" id="username" name="username" value={username} onChange={(e) => setUsername(e.target.value)} />
                <br />
                <label htmlFor="password">Password:</label>
                <input type="password" id="password" name="password" />
                <br />
                <button type="submit">Login</button>
            </form>
            </div>
            <nav className="cuadroReconocmiento">
                <div className="register-link">
                    <p>No tenes cuenta? <Link to="/register">Registrate</Link></p>
                </div>
                <div className="login-link">
                    <p>Olvidaste tu contraseña? <a href="/reset-password">Recuperala</a></p>
                </div>
            </nav>
        </div>
    );
}

export default Login;