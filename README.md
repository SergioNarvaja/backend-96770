# 🐾 AdoptMe - Backend III

Proyecto desarrollado para la entrega final de Backend III - CoderHouse.

El proyecto implementa una API REST para la gestión de adopciones de mascotas utilizando Node.js, Express y MongoDB. Para esta entrega se incorporaron pruebas funcionales, dockerización de la aplicación y documentación completa.

---

# Tecnologías utilizadas

- Node.js
- Express
- MongoDB (Mongoose)
- Mocha
- Chai
- Sinon
- Supertest
- Docker

---

# Estructura del proyecto

```
.
├── src
│   ├── controllers
│   ├── dao
│   ├── models
│   ├── router
│   ├── services
│   ├── app.js
│   └── server.js
├── test
│   └── adoption.test.js
├── Dockerfile
├── package.json
└── README.md
```

---

# Instalación

Clonar el repositorio:

```bash
git clone https://github.com/SergioNarvaja/backend-96770.git
```

Ingresar al proyecto:

```bash
cd backend-96770
```

Instalar dependencias:

```bash
npm install
```

---

# Variables de entorno

Crear un archivo `.env` con la siguiente variable:

```env
MONGO_URL=mongodb://localhost:27017/adoptme
```

Si la base de datos no se encuentra disponible, el servidor iniciará igualmente mostrando un mensaje informativo.

---

# Ejecutar el proyecto

Modo desarrollo:

```bash
npm run dev
```

Modo producción:

```bash
npm start
```

---

# Ejecutar los tests

```bash
npm test
```

Los tests fueron desarrollados utilizando:

- Mocha
- Chai
- Sinon
- Supertest

Se cubren todos los endpoints del router `adoption.router.js`, incluyendo casos exitosos y de error mediante mocks y fakes.

---

# Docker

Construir la imagen:

```bash
docker build -t sergio8916/narvaja-96770:latest .
```

Ejecutar el contenedor:

```bash
docker run -p 8080:8080 sergio8916/narvaja-96770:latest
```

---

# Imagen en Docker Hub

Repositorio público:

https://hub.docker.com/r/sergio8916/narvaja-96770

---

# Endpoints principales

## Obtener todas las adopciones

```
GET /api/adoptions
```

## Obtener una adopción por ID

```
GET /api/adoptions/:aid
```

## Crear una adopción

```
POST /api/adoptions/:uid/:pid
```

---

# Evidencias

La documentación de la entrega incluye:

- Ejecución de los tests.
- Construcción de la imagen Docker.
- Publicación de la imagen en Docker Hub.
- Ejecución del contenedor.
- Logs correspondientes.

---

# Autor

Sergio Narvaja

Entrega Final - Backend III

CoderHouse