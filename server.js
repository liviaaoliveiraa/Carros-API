import express from 'express';
import dorenv from 'dotenv';
import carrosRoutes from './src/routes/carrosRoutes.js';

const app = express();
app.use (express.json());

const serverPort=3000;

app.get("/", (req, res) => {
    res.send ("A corrida vai comecar!!...Servidor funcionando 🚗⚡");
});

app.use ("/carros", carrosRoutes);

app.listen(serverPort, () => {
    console.log (`Servidor Funcionando 🚀! http://localhost:${serverPort}`)
});