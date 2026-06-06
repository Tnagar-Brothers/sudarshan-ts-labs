/**
 * Exception Handling:
 * ==================
 * 
 * Exception Handling is the mechanism to handle any unexpected runtime exception without breaking the execution.
 * We can handle the exception using try block,catch block,finally block and throw keyword
 * 
 * try block --> Try block contains the code which may fail to execute or throw any exception
 * catch block --> Catch block will get executed only when try block fails. It contain the code to be handled when
 *                  try block is failed
 * finally block 
 *  --> Finally block will be getting executed irrespective of the result from try block.
 *  --> Usually the finally block will be holding the important code like closing of DB,
 * 
 * 
 */

const userDetails = '{"UserName": "HariLakshmi",Profile: "Student","Experience": 2}';

function getUseerDetails(jsonData: string){
    try{
        const parsedData = JSON.parse(jsonData);
        console.log(parsedData);
    }catch(error){
        console.log(`Error in Parsing the Json Data...`);
    }
    console.log("Rest of the code")
}

//getUseerDetails(userDetails);

/**
 * Finally Block
 */

function getUserDetailsUsingFinallyBlock(jsonData: string){
    try{
        const parsedData = JSON.parse(jsonData);
        console.log(parsedData);
    }catch(error){
        console.log(`Error in Parsing the Json Data...`+error);
    }finally{
        console.log("I am inside the finally block.")
    }
    console.log("Rest of the code")
}

//getUserDetailsUsingFinallyBlock(userDetails);

/**
 * Throw Keyword
 *  -> Throw keyword is used to throw any custom exception.
 */

function withDrawMoney(amount: number){
    if(amount <= 0){
        throw new Error("Withdraw amount should be greaterthan Zero");
    }
    console.log("Withdrawal is success")
}

//withDrawMoney(0);
//withDrawMoney(100);

/**
 * Creating the Custom Error Class
 */

class AmazonLoginError extends Error {

    constructor(message:string){
        super(message);
        this.name = "Error in Login";
    }
}

class AmazonPaymentError extends Error {

    constructor(message:string){
        super(message);
        this.name = "Error in Payment Processing";
    }
}

function loginInAmazon(userName: string,password: string){
    if(userName != 'Mathan' || password != 'Testing@123'){
        throw new AmazonLoginError("Invalid Username and Password combinations");
    }
    console.log("amazon login is Successful");
}

function makeThePayment(payment: number){
    if(payment <= 0){
        throw new AmazonPaymentError("Payment should be greaterthan zero.");
    }
    console.log('Amazon Payment is successful')
}

function purchaseProductInAmazon(){
    try{
        loginInAmazon('Mathan','Testing@123');
        makeThePayment(0);
    }catch(error){
        if(error instanceof AmazonLoginError){
            console.log(error);
        }

         if(error instanceof AmazonPaymentError){
            console.log(error);
        }
    }
}

purchaseProductInAmazon();