import mongoose = require("mongoose");
import Joi = require("joi");
const { Schema , model } = mongoose

export const MoviesSchemaValidate = Joi.object({
    title: Joi.string().required(),
    genre: Joi.string().required(),
    synopsis: Joi.string().required(),
});

interface IMovies {
    title: string,
    genre: string,
    synopsis: string
}

const moviesSchema = new Schema<IMovies>({
    title: {
        type: String,
        required: true,
    },
    genre: {
        type: String,
        required: true,
    },
    synopsis: {
        type: String,
        required: true,
    },
});

export const Movie = model<IMovies>('Movies', moviesSchema )