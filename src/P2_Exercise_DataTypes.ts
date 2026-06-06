/*
- It will define the type of data which is stored in the variable
- Type:
- - Primitive (7 Types)
- - Number (Decimal and whole Number)
- String
- Boolean
- Nul1
- Symbol
- BigInt
- undefined

- Non-Primitive
- Arrays
- Objects
- Enum
- Any Type
- Union Type
- Type Aliases
- Tuples

- We have 2 ways to declaring a variable.
- - Type Annotation
_ Type Inferences
*/

// =============================================================
// PRIMITIVE TYPES
// =============================================================

// --- 1. Number ---
let age: number = 25;                  // Type Annotation (whole number)
let price: number = 9.99;             // Type Annotation (decimal)
let score = 100;                       // Type Inference → TS infers: number

// --- 2. String ---
let firstName: string = "Sudarshan";  // Type Annotation
let greeting = "Hello, World!";       // Type Inference → TS infers: string
let message: string = `Hi ${firstName}, your score is ${score}`; // Template literal

// --- 3. Boolean ---
let isLoggedIn: boolean = true;        // Type Annotation
let hasPermission = false;             // Type Inference → TS infers: boolean

// --- 4. Null ---
let selectedItem: null = null;         // Type Annotation
// Note: TS infers `null` literal type, so annotation is usually preferred here

// --- 5. Undefined ---
let notAssigned: undefined = undefined; // Type Annotation
let unset = undefined;                  // Type Inference → TS infers: undefined

// --- 6. Symbol ---
let id: symbol = Symbol("userId");     // Type Annotation
let key = Symbol("key");               // Type Inference → TS infers: typeof key (unique symbol)

// --- 7. BigInt ---
let bigNumber: bigint = 9007199254740991n;  // Type Annotation
let anotherBig = 12345678901234567890n;     // Type Inference → TS infers: bigint


// =============================================================
// NON-PRIMITIVE TYPES
// =============================================================

// --- 8. Arrays ---
let fruits: string[] = ["apple", "banana", "mango"];   // Type Annotation (string array)
let scores: number[] = [95, 87, 100];                  // Type Annotation (number array)
let flags = [true, false, true];                        // Type Inference → boolean[]

// Generic array syntax (alternate way to annotate)
let cities: Array<string> = ["Mumbai", "Delhi", "Bangalore"];

// --- 9. Objects ---
// Type Annotation using an inline object type
let user: { name: string; age: number; isActive: boolean } = {
    name: "Sudarshan",
    age: 25,
    isActive: true,
};

// Type Inference — TS infers the shape from the value
let product = {
    title: "Laptop",
    price: 999.99,
    inStock: true,
};

// --- 10. Enum ---
// Numeric enum (default: starts at 0)
enum Direction {
    Up,     // 0
    Down,   // 1
    Left,   // 2
    Right,  // 3
}
let move: Direction = Direction.Up;

// String enum (explicit values)
enum Status {
    Active = "ACTIVE",
    Inactive = "INACTIVE",
    Pending = "PENDING",
}
let userStatus: Status = Status.Active;

// --- 11. Any Type ---
// Opt out of type checking — use sparingly!
let data: any = 42;
data = "now a string";   // no error
data = true;             // no error

// --- 12. Union Type ---
// A variable that can hold more than one type
let id2: number | string = 101;       // Type Annotation
id2 = "USR-101";                      // also valid

let input: string | number | boolean = "hello";

// --- 13. Type Aliases ---
// Give a reusable name to a type
type UserID = number | string;
type Point = { x: number; y: number };

let userId: UserID = 42;
userId = "abc-123";                   // valid — both are allowed

let startPoint: Point = { x: 0, y: 0 };

// --- 14. Tuples ---
// Fixed-length array where each position has a specific type
let person: [string, number] = ["Sudarshan", 25];  // Type Annotation
// person[0] is always string, person[1] is always number

// Tuple with optional element
let config: [string, number, boolean?] = ["dark", 14];  // third is optional

// Named tuple (improves readability)
let coordinate: [x: number, y: number, z: number] = [10, 20, 30];


// =============================================================
// QUICK CONSOLE DEMO
// =============================================================
console.log("--- Primitives ---");
console.log(age, price, score);
console.log(firstName, greeting);
console.log(isLoggedIn, hasPermission);
console.log(selectedItem, notAssigned);
console.log(id.toString(), key.toString());
console.log(bigNumber, anotherBig);

console.log("\n--- Non-Primitives ---");
console.log(fruits, scores, flags);
console.log(user);
console.log(product);
console.log(Direction[move], move);
console.log(userStatus);
console.log(data);
console.log(id2, input);
console.log(userId, startPoint);
console.log(person, config, coordinate);





/**
 * 
 * 
 * Output: 
 * 
 * sudarshangovindraju@mac sudarshan-ts-labs % npx tsx src/P2_Exercise_DataTypes.ts

--- Primitives ---
25 9.99 100
Sudarshan Hello, World!
true false
null undefined
Symbol(userId) Symbol(key)
9007199254740991n 12345678901234567890n

--- Non-Primitives ---
[ 'apple', 'banana', 'mango' ] [ 95, 87, 100 ] [ true, false, true ]
{ name: 'Sudarshan', age: 25, isActive: true }
{ title: 'Laptop', price: 999.99, inStock: true }
Up 0
ACTIVE
true
USR-101 hello
abc-123 { x: 0, y: 0 }
[ 'Sudarshan', 25 ] [ 'dark', 14 ] [ 10, 20, 30 ]
 */