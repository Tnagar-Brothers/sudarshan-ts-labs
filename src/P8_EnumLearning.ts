/**
 * Enum:
 * =====
 *  - Enum is a named constant
 *  - As per Enum standard the constant shold be provided in the capital letter.
 *  - We can have a constant definition for each value
 */

enum Direction {
    EAST,
    WEST,
    NORTH,
    SOUTH
}

console.log("Reading the data from Enum based on its definition is : "+Direction.EAST);
console.log("Reading the data from Enum based on its definition is : "+Direction.WEST);
const plotDirection: Direction = Direction.WEST;
console.log("Reading the value of the Enum based on Default definition is : "+Direction[plotDirection]);

enum Plan {
    PLAN199 = "UnLimited Voice",
    PLAN299 = "UnLimited Voice + 10 GB Data",
    PLAN399 = "UnLimited Voice + 1 GB Data Per Day",
    PLAN499 = "UnLimited Voice + 2 GB Data Per Day"
}
// const PLAN199 = new Plan();
console.log("My Play is : "+Plan.PLAN399);