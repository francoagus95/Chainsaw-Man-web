# Aplicación Web Chainsaw Man (Node.js, Express y MongoDB)

## 1. Descripción del proyecto

Esta aplicación web está desarrollada con **Node.js, Express y MongoDB**, y está tematizada sobre personajes del manga **Chainsaw Man**. La aplicación permite visualizar información detallada de cada personaje de forma individual, almacenando los datos en una base de datos NoSQL.

Es una aplicación **web dinámica**, desplegada mediante **Docker Compose**, lo que facilita su ejecución y portabilidad.

---

## 2. Tecnologías utilizadas

- Node.js
- Express.js
- MongoDB
- Mongoose
- HTML5 y CSS3
- Docker
- Docker Compose

---

## 3. Funcionalidades

- Listado de personajes de Chainsaw Man
- Vista individual de cada personaje
- Persistencia de datos en MongoDB
- API REST para gestión de personajes
- Arquitectura clara y modular

---

## 4. Estructura del proyecto

```text
chainsaw-app/
│
├── server.js
├── package.json
├── docker-compose.yml
│
├── models/
│   └── Personaje.js
│
├── routes/
│   └── personajes.js
│
├── views/
│   ├── index.html
│   └── personaje.html
│
├── public/
│   └── styles.css
│
└── Dockerfile
```

---

## 5. Base de datos

La base de datos utilizada es **MongoDB**, donde se almacena la información de los personajes:

- Nombre
- Introducción
- Contratos con demonios
- Número de manga de primera aparición
- Popularidad

---

## 6. Ejecución con Docker

### Requisitos

- Docker
- Docker Compose

### Puesta en marcha

Desde la raíz del proyecto:

```bash
docker-compose up --build
```

La aplicación estará disponible en:

```
http://localhost:3000
```

---

## 7. Consideraciones

- Los datos se almacenan de forma persistente en MongoDB mediante volúmenes Docker.
- El proyecto es fácilmente ampliable para incluir CRUD completo o autenticación.

---

## 8. Objetivo académico

Este proyecto demuestra el uso de:

- Backend con Node.js y Express
- Bases de datos NoSQL
- Contenedores Docker
- Comunicación cliente-servidor
- Buenas prácticas de organización

Proyecto orientado a un entorno educativo y evaluable.

