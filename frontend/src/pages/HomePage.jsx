import { useAuth } from '../context/AuthContext';
import { Link } from 'react-router-dom';
import './HomePage.css';

const HomePage = () => {
  const { isAuthenticated, user } = useAuth();

  return (
    <div className="home-page">
      <div className="home-container">
        <h1 className="home-title">
          Bienvenido a JWT Auth App
        </h1>

        {isAuthenticated ? (
          <div className="home-content">
            <p className="home-text">
              ¡Hola, {user?.name}! 👋
            </p>
            <p className="home-text">
              Ya has iniciado sesión correctamente.
            </p>
            <Link to="/hello" className="home-button">
              Ir a Hello Protegido
            </Link>
          </div>
        ) : (
          <div className="home-content">
            <p className="home-text">
              Esta es una aplicación de demostración de autenticación con JWT
            </p>
            <div className="home-buttons">
              <Link to="/login" className="home-button">
                Iniciar Sesión
              </Link>
              <Link to="/signup" className="home-button home-button-secondary">
                Registrarse
              </Link>
            </div>
          </div>
        )}
 
      </div>
    </div>
  );
};

export default HomePage;