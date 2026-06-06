/**
 * Function without parameter and return type
 */

function greetMe(): void {
    console.log('Welcome to Typescript world....')
}

greetMe();

/**
 * Function with parameter and return type
 */

function addNumbers(a: number,b: number): number{
    return a+b;
}

console.log("Addition of 2 numbers are : "+addNumbers(15,35));
//console.log("Addition of 2 numbers are : "+addNumbers());


/**
 * Optional Paramter(?)
 * It should be the last param or it can be one and only param
 */

function greetNewUser(userName: string,greeting?:string){
    if(greeting){
        console.log(`${greeting}, ${userName}`);
    }else{
        console.log(`Welcome, ${userName} `);
    }
}

greetNewUser("Mathan");
greetNewUser("HariLakshmi","Hello");

/**
 * Paramter with Default Value
 */

function parchaseProduct(productName: string,productPrice: number,discount: number = .2){
    console.log(`Product Name is ${productName} and Prodict price is ${productPrice} and discount % is ${discount*100}
        and Total price of the product after discount is ${productPrice - (discount * productPrice)}`);
}

parchaseProduct("T-Shirt",550);
parchaseProduct("T-Shirt",550,.4);
parchaseProduct("T-Shirt",550,.6);

/**
 * Optional Arguments
 */

function bookTicket(...friends: string[]): void {
    if(friends.length > 0){
        console.log(friends);
    }else{
        console.log("You have no friends");
    }
}

bookTicket("Vijay","Arun","Sanjay");
bookTicket();