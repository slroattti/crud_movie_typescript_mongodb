import mongoose = require('mongoose');
import dotenv = require('dotenv');

dotenv.config();

const urimongo = process.env.URI_MONGODB;

if(!urimongo) throw new Error("URI Mongodb is missing.");

export const connectDB = mongoose.connect(urimongo)
    .then(res => {
        if(res){
            console.log("Connect db success.");
        }
    }).catch(err => {
        console.log(err, urimongo);
    });