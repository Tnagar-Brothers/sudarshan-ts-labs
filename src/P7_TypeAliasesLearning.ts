/**
 * Type Aliases in TypeScript
 * Type aliases allow you to create a new name for a type. This can be useful for simplifying complex types, 
 * improving code readability, and creating more meaningful names for types.
 * Type aliases can be used for primitive types, union types, intersection types, tuples, and more.
 * Type aliases will increase the reusability of the code and make it more maintainable.
 * In this example, we will define a type alias for the trainer details object and use it in our code.
 * 
 */

type instituteName = string;
let studentInstitute: instituteName;
studentInstitute = "KV Info";

type orderStatus = "Ordered" | "Delivered" | "Pending" | "Cancelled";

function getOrderStatus(status: orderStatus){
    console.log("Current Order status is : "+status);
}

getOrderStatus("Pending");

type MovieDetails = {
    title: string,
    year: number,
    credits: {
        hero: string,
        heroin: string,
        director: string,
        producer: string
    }
}

function getMovieDetails(movieInfo: MovieDetails){
    console.log(`Title of the movie is ${movieInfo.title} year is ${movieInfo.year} and 
        special thanks to ${movieInfo.credits.director}.`)
}

const movie = {
    title: 'Thalapathy',
    year: 1998,
    credits: {
        hero: "Rajinikanth",
        heroin: "Banupriya",
        director: "Manirathanam",
        producer: "AVM"
    }
}

getMovieDetails(movie);