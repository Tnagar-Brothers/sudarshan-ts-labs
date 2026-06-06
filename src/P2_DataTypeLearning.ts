/**
 * It will define the type of data which is stored in the variable.
 * Type: 
 *  - Primitive (7 Types)
 *      - Number (Decimal and Whole Number)
 *      - String
 *      - Boolean
 *      - Null
 *      - Symbol
 *      - BigInt
 *      - undefined
 *  - Non-Primitive
 *      - Arrays
 *      - Objects
 *      - Enum
 *      - Any Type
 *      - Union Type
 *      - Type Aliases
 *      - Tuples
 * 
 * We have 2 ways to declaring a variable.
 *  - Type Annotation 
 *  - Type Inferences
 */
/**
 * Type Annotation
 */

let myName: string;
myName = "KV Info";
console.log("Institute Name : "+myName);

let age: number = 1;
console.log("Age of institute is "+age);

let isStudent: boolean = true;
console.log('Is Student : '+isStudent);

/**
 * Type Inference
 */

let session = "Playwright TS";
console.log("Session is : "+session);

let anyType: any = "Any String";
console.log('Type of AnyType is : '+typeof anyType);
anyType = 10;
console.log('Type of AnyType is : '+typeof anyType);

let noDataType;
console.log(noDataType);
console.log("Type of NodataType : "+typeof noDataType);

