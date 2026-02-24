# Practica 1: Implementación de identidad de un usuario

Actividad 1: Implementación de una estrategia para gestionar la identidad de un usuario en aplicaciones web utilizando **JWT (JSON Web Tokens)** — autenticación basada en tokens y sin estado.

---

## Descripción

Esta actividad implementa un sistema básico de autenticación usando **Node.js** y **Express**, donde:

- Se validan credenciales de usuario
- Se genera un JWT firmado
- Se protegen rutas mediante middleware
- Se verifica la expiración del token
- Se utilizan variables de entorno para proteger información sensible
- Usuario simulado en memoria `(no se usa base de datos)`.

---

## Características

- Login con validación de usuario y contraseña
- Encriptación de contraseña con bcrypt
- Generación de JWT con expiración de 1 hora
- Middleware `verifyToken` para proteger rutas
- Uso de `.env` para variables sensibles

---

## Tecnologías utilizadas

- Node.js  
- Express  
- jsonwebtoken  
- bcryptjs  
- cors  
- dotenv  
- HTML, CSS, JavaScript  

---

## Instalación

### 1️. Clonar el repositorio

```bash
git clone <url-del-repositorio>
cd nombre-del-proyecto
```

### 2️. Instalar dependencias

```bash
npm install
```

### 3️. Crear archivo `.env`

En la raiz del proyecto se encuentra un archivo `.env.example` con las variables de referencia para el uso del proyecto.

```env
JWT_SECRET=
PORT=3000
```

Renombrelo como `.env` solamente.

Ahi mismo puede agregar su Json Web Token como en la siguiente referencia.

```env
JWT_SECRET=Clave_Super_Secreta
PORT=3000
```


---

##  Ejecutar el servidor

En la terminal del proyecto ejecute:

```bash
node server.js
```

Servidor disponible en:

```
http://localhost:3000
```

---

##  Variables de entorno

Este proyecto utiliza variables de entorno para proteger información sensible.

| Variable     | Descripción                          |
|--------------|--------------------------------------|
| JWT_SECRET   | Clave secreta para firmar los tokens |
| PORT         | Puerto donde corre el servidor       |

---

## Seguridad

- El archivo `.env` está incluido en `.gitignore`
- Se incluye `.env.example` para indicar qué variables son necesarias
- Las contraseñas están hasheadas con bcrypt
- Los tokens expiran en 1 hora
- Se valida la existencia de `JWT_SECRET` al iniciar el servidor

---

## Rutas disponibles

### POST /login

Body:

```json
{
    "username": "jesus angel",
    "password": "123456"
}
```

Respuesta:

```json
{
    "token": "jwt_token"
}
```

---

### GET /dashboard

Requiere header:

```
Authorization: Bearer <token>
```

Respuesta:

```json
{
    "message": "Bienvenido al dashboard",
    "user": {
        "id": 1,
        "username": "jesus angel",
        "iat": "",
        "exp": ""
    }
}
```

---
