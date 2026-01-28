import { Router } from "express";
import { insertMoive, Movie, Update, Delete } from "../controllers/movie.route.js";

const movieRouter = Router();

movieRouter.post("/insertMovies", insertMoive);
movieRouter.get("/", Movie);
movieRouter.patch("/updateMovie", Update);
movieRouter.delete("/deleteMovie", Delete);

export default movieRouter;