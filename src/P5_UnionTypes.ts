/**
 * Union Type
 * ==========
 * When we should use this type in variable declaration?
 * Whenever we are not sure abbout the data we will be receiving it from the server.
 */

let empId: null | string | number;
empId = "Emp100";
console.log('Type of EmpID : '+typeof empId);
console.log("Emp ID is : "+empId);

empId = 556677;
console.log('Type of EmpID : '+typeof empId);
console.log("Emp ID is : "+empId);

empId = null;
console.log('Type of EmpID : '+typeof empId);
console.log("Emp ID is : "+empId);

//empId = true;