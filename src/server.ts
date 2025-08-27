import { Application, request, Response } from "express"
import dot from "dotenv";
import express from "express";
import router from "./routes/country.route";
import cors from "cors";

dot.config();

const app: Application = express();
const PORT: (string | number) = process.env.APP_PORT || 3002;

app.use(cors());

app.use(express.json())

app.use('/api/countries', router);

app.listen(PORT, () => {
    console.log(`Servidor rodando na porta ${PORT}`);
});



