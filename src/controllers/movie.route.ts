import { createMoives, getMoives, updateMoives, deleteMoives } from "./service.js";
import { MoviesSchemaValidate } from "../model/schema.js";
import type { Request, Response } from "express"

export async function insertMoive(req: Request, res: Response) {
    const data = {
        title: req.body.title,
        genre: req.body.genre,
        synopsis: req.body.synopsis,
    }

    const {error, value} = await MoviesSchemaValidate.validate(data);
    if(error){
        res.send(error.message);
    }
    const service = await createMoives(value);
    res.status(201).send(service);
}

export async function Movie(req: Request, res: Response) {
    const service = await getMoives();
    res.status(201).send(service);
}

export async function Update(req: Request, res: Response) {
    const id = req.body.id;
    const service = await updateMoives(id, req.body);
    res.status(201).send(service);
}

export async function Delete(req: Request, res: Response) {
    const id = req.body.id;
    const service = await deleteMoives(id);
    res.status(201).send(service);
}