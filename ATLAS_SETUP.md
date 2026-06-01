# Configurar MongoDB Atlas

## URL para MongoDB Compass y backend

Usa una URL con este formato:

```txt
mongodb+srv://USUARIO:PASSWORD@CLUSTER.mongodb.net/receta-medica?retryWrites=true&w=majority&appName=recetas
```

La base de datos del proyecto se llama:

```txt
receta-medica
```

Colecciones usadas por la app:

```txt
users
recetas
```

## Pasos en MongoDB Atlas

1. Entra a MongoDB Atlas y crea un proyecto.
2. Crea un cluster gratuito M0.
3. En Database Access crea un usuario con password.
4. En Network Access agrega tu IP actual, o usa `0.0.0.0/0` para pruebas.
5. En Database pulsa Connect.
6. Elige Drivers y copia el connection string.
7. Reemplaza `<password>` por tu password real.
8. Asegurate de que la URL tenga `/receta-medica` antes de los parametros.

## Backend

En `backend/.env` coloca:

```txt
PORT=4000
MONGODB_URI=mongodb+srv://USUARIO:PASSWORD@CLUSTER.mongodb.net/receta-medica?retryWrites=true&w=majority&appName=recetas
JWT_SECRET=una_clave_segura
CORS_ORIGIN=http://localhost:5173
```

Despues ejecuta:

```bash
cd backend
npm run db:setup
npm start
```

## Frontend

En `frontend/.env` coloca la URL de tu API:

```txt
VITE_API_URL=http://localhost:4000/api
```

Si subes el backend a Render, Railway u otro hosting, cambia esa URL por la URL publica:

```txt
VITE_API_URL=https://tu-backend.onrender.com/api
```

Despues ejecuta:

```bash
cd frontend
npm run build
```
