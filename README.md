# JWT Auth App

Aplicación full-stack con autenticación JWT, construida con Node.js, Express, React y desplegada en Google Cloud Run.

## 🚀 Características

- ✅ Autenticación con JWT
- ✅ Backend REST API con Express
- ✅ Frontend React con Vite
- ✅ Diseño responsive
- ✅ Endpoints protegidos con middleware
- ✅ Hash de contraseñas con bcrypt
- ✅ Listo para desplegar en Cloud Run

## 📁 Estructura del Proyecto
```
jwt-auth-app/
├── backend/          # API REST con Express
│   ├── src/
│   ├── Dockerfile
│   └── package.json
├── frontend/         # App React con Vite
│   ├── src/
│   └── package.json
└── README.md
```

## 🛠️ Tecnologías

**Backend:**
- Node.js + Express
- JWT (jsonwebtoken)
- bcryptjs
- CORS

**Frontend:**
- React 18
- Vite
- Axios
- React Router

## 🏃‍♂️ Instalación Local

### Backend
```bash
cd backend
npm install
cp .env.example .env
# Edita .env con tus valores
npm run dev
```

El backend estará en: `http://localhost:8080`

### Frontend
```bash
cd frontend
npm install
cp .env.example .env
# Edita .env con la URL del backend
npm run dev
```

El frontend estará en: `http://localhost:3000`

## 📡 Endpoints de la API

| Método | Endpoint | Descripción | Protegido |
|--------|----------|-------------|-----------|
| GET | `/` | Health check | No |
| POST | `/api/auth/signup` | Registro de usuario | No |
| POST | `/api/auth/login` | Login de usuario | No |
| GET | `/api/protected/hello` | Endpoint protegido | Sí |

## 🔐 Autenticación

El token JWT se envía en el header:
```
Authorization: Bearer <token>
```

## 🌐 Despliegue

### Backend en Cloud Run
```bash
cd backend
gcloud run deploy jwt-auth-backend \
  --source . \
  --platform managed \
  --region us-central1 \
  --allow-unauthenticated
```

### Frontend en Vercel/Netlify
```bash
cd frontend
npm run build
# Seguir instrucciones de la plataforma elegida
```

## 📝 Variables de Entorno

### Backend (.env)
```
PORT=8080
JWT_SECRET=your_secret_key
JWT_EXPIRES_IN=24h
NODE_ENV=production
```

### Frontend (.env)
```
VITE_API_URL=https://tu-backend-url.com/api
```

## 👨‍💻 Autor

Tu Nombre

## 📄 Licencia

MIT