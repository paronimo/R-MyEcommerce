function Register(){
    return (
        <div className="register-page">
            <h2>Registrarse</h2>
            <div className="home-content"></div>
            <form>
                <input type="text" placeholder="Nombre de usuario" />

                <input type="email" placeholder="Correo electrónico" />
                <input type="password" placeholder="Contraseña" />
                <button type="submit">Registrarse</button>
            </form>
            <nav className="login-link">
                <p>Ya tenes cuenta? <a href="/login">Inicia sesión</a></p>
            </nav>
        </div>
    );
}

export default Register;