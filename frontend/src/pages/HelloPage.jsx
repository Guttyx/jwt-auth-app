import { useState } from 'react';
import authService from '../services/authService';
import './HelloPage.css';

const HelloPage = () => {
  const [response, setResponse] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleCallHello = async () => {
    setLoading(true);
    setError('');
    setResponse(null);

    try {
      const data = await authService.getHello();
      setResponse(data);
    } catch (err) {
      setError(err.message || 'Error al llamar al endpoint');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="hello-page">
      <div className="hello-container">
        <h1 className="hello-title">Endpoint Protegido 🔒</h1>
        <p className="hello-subtitle">
          Este endpoint solo es accesible con un token JWT válido
        </p>

        <button 
          onClick={handleCallHello} 
          className="hello-button"
          disabled={loading}
        >
          {loading ? 'Llamando...' : 'Llamar a /hello'}
        </button>

        {error && (
          <div className="hello-error">
            ❌ {error}
          </div>
        )}

        {response && (
          <div className="hello-response">
            <h2 className="response-title">✅ Respuesta del Servidor:</h2>
            
            <div className="response-message">
              <strong>Mensaje:</strong> {response.message}
            </div>

            {response.data && (
              <>
                <div className="response-section">
                  <h3>Datos del Usuario (del Token JWT):</h3>
                  <div className="response-data">
                    <p><strong>ID:</strong> {response.data.user.id}</p>
                    <p><strong>Email:</strong> {response.data.user.email}</p>
                    <p><strong>Nombre:</strong> {response.data.user.name}</p>
                  </div>
                </div>

                <div className="response-section">
                  <h3>Información del Token:</h3>
                  <div className="response-data">
                    <p><strong>Emitido:</strong> {new Date(response.data.user.iat * 1000).toLocaleString()}</p>
                    <p><strong>Expira:</strong> {new Date(response.data.user.exp * 1000).toLocaleString()}</p>
                    <p><strong>Timestamp:</strong> {new Date(response.data.timestamp).toLocaleString()}</p>
                  </div>
                </div>
              </>
            )}

            <details className="response-raw">
              <summary>Ver JSON completo</summary>
              <pre>{JSON.stringify(response, null, 2)}</pre>
            </details>
          </div>
        )}

        
      </div>
    </div>
  );
};

export default HelloPage;