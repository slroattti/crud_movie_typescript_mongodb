import express from 'express';
import type { Request, Response } from 'express'
import { connectDB } from './dbConnection.js';
import movieRoutes from './routes/main.route.js';

const app = express();
const port = process.env.PORT || 3000

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

//route movies
app.use("/", movieRoutes);

connectDB.then(() => {
    app.listen(port, () => console.log(`server running at http://localhost:${port}`));
});