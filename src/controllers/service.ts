import { Movie } from "../model/schema.js";

export async function createMoives(data: any) {
    try {
        const newMovies = await Movie.create(data);
        console.log("New Movies: " + newMovies);
        return {
            status: "Success",
            data: newMovies
        }
    } catch (error) {
        return {
            status: "Failed",
            data: error
        }
    }
}

export async function getMoives() {
    try {
        const movie = await Movie.find();
        return movie
    } catch (error) {
        return {
            status: "Failed",
            data: error
        }
    }
}

export async function updateMoives(id: string, data: any) {
    try {
        const movie = await Movie.findByIdAndUpdate({"_id":id}, data, {new: true});
        if(!movie) {
            return {
                status: "Failed",
                data: "Update Failed"
            } 
        }
        return {
            status: "Success",
            data: movie
        } 
        
    } catch (error) {
        return {
            status: "Failed",
            data: error
        }
    }
}

export async function deleteMoives(id: string) {
    try {
        const movie = await Movie.findByIdAndDelete({"_id":id});
        if(!movie) {
            return {
                status: "Failed",
                data: "Delete Failed"
            } 
        }
        return {
            status: "Success",
            data: movie
        } 
    } catch (error) {
        return {
            status: "Failed",
            data: error
        }
    }
}