require("dotenv").config();

const express = require("express");
const jwt = require("jsonwebtoken");
const bcrypt = require("bcryptjs");
const cors = require("cors");
const app = express();

app.use(express.json());
app.use(express.static("public"));
app.use(cors());

const JWT_SECRET = process.env.JWT_SECRET;
const PORT = process.env.PORT || 3000;

if (!JWT_SECRET) {
    console.error("ERROR: JWT_SECRET no está definida");
    process.exit(1);
}

const user = {
    id: 1,
    username: "jesus angel",
    password: bcrypt.hashSync("123456", 10)
};

app.post("/login", (req, res) => {
    const { username, password } = req.body;
    if (username !== user.username) {
        return res.status(400).json({ message: "Usuario no encontrado" });
    }

    const validPassword = bcrypt.compareSync(password, user.password);
    if (!validPassword) {
        return res.status(400).json({ message: "Contraseña incorrecta" });
    }

    const token = jwt.sign(
        { id: user.id, username: user.username },
        JWT_SECRET,
        { expiresIn: "1h" }
    );
    res.json({ token });
});

function verifyToken(req, res, next) {
    const bearerHeader = req.headers["authorization"];
    if (!bearerHeader) {
        return res.status(403).json({ message: "Token requerido" });
    }

    const token = bearerHeader.split(" ")[1];
    try {
        const decoded = jwt.verify(token, JWT_SECRET);
        req.user = decoded;
        next();
    } catch (error) {
        res.status(401).json({ message: "Token inválido o expirado" });
    }
}

app.get("/dashboard", verifyToken, (req, res) => {
    res.json({
        message: "Bienvenido al dashboard",
        user: req.user
    });
});

const server = app.listen(PORT, () => {
    console.log(`Servidor corriendo en puerto ${PORT}`);
});
process.on("SIGINT", () => {
    console.log("\nServidor cerrándose...");
    server.close(() => {
        console.log("Servidor cerrado correctamente.");
        process.exit(0);
    });
});
