/**
 * Abstract Class:
 * An Abtract class can have Abstract method and Concrete method (Method will Definition)
 * Abstract Method --> A Method without having definition or an implementation.
 * Abstract method should be implmented in the child class.
 * Abstract class can have any modifiers like public,private and protected.
 * Abstract class can have a constructor
 * We can not instantiate an abstract class.But we can create a reference for it.
 * When we have one abstract method in a class then the class should be an abstract
 * 
 */

/**
 * Class Room Exe:
 * ==============
 * Create an Abstract class called EmployeeAbstract with 2 Concrete method and 2 abstract method
 * Create a child class called HDFC and have 2 impl method and 1 one method belongs to child alone.
 * Create a 2 ways of object and invoke all the possible methods
 */

  abstract class RBIAbstract {

    constructor(public rbiId: number,public rbiLocation: string){

    }

    public homeLoanPercentage(): number{
        return 8.2;
    }

    public carLoanPercentage(): number{
        return 8.9;
    }

    public landLoanPercentage(): number{
        return 8.7;
    }

    public abstract creditCardPercentage(): number;

    public abstract maintenanceChargers(): number;
}

class HDFCBank extends RBIAbstract {

    constructor(public rbiId: number,public rbiLocation: string,public bankName:string,public bankBranch: string ){
        super(rbiId,rbiLocation);
    }

    public savingAccPercentage(): number {
        return 6.5;
    }

    public creditCardPercentage(): number {
        return 15.8;
    }
    
    public maintenanceChargers(): number {
        return 580;
    }

    public getBankInfo(): void {
        console.log(`Bank name is ${this.bankName} and Bank Branch is ${this.bankBranch}.`)
    }
} 


console.log("***************Creating the Ref and Object for Child Class*****************");
/**
 * When creating the Ref and Object for Child Class,
 *  - Child Properties and Methods
 *  - Parent Properties and Methods
 */

const hdfc = new HDFCBank(11,"Chennai","HDFC Bank","Besant Nagar");
hdfc.getBankInfo();
console.log(`Saving account % is ${hdfc.savingAccPercentage()}.`);
console.log(`Home Loan % is ${hdfc.homeLoanPercentage()}`);
console.log(`Car Loan % is ${hdfc.carLoanPercentage()}`);
console.log(`Land Loan % is ${hdfc.landLoanPercentage()}`);
console.log(`Credit Card Loan % is ${hdfc.creditCardPercentage()}`);
console.log(`Bank Maintanace charges is ${hdfc.maintenanceChargers()}`);

/**
 * When creating the Ref for parent and Object for Child Class,
 *  - Child Class Contructor and Parent class Constructor.
 *  - Parent Properties and Methods
 *  - In Child class only Override methods
 * 
 * Runtime Polymorphism
 * ====================
 * When creating the Ref for parent and Object for Child Class and invoking override methods is called as Runtime Polymorphism
 */

const rbi: RBIAbstract = new HDFCBank(22,"Chennai","HDFC RBI Bank","Adayar");
console.log(`Home Loan % is ${rbi.homeLoanPercentage()}`);
console.log(`Car Loan % is ${rbi.carLoanPercentage()}`);
console.log(`Land Loan % is ${rbi.landLoanPercentage()}`);
console.log(`Credit Card Loan % is ${rbi.creditCardPercentage()}`); // Runtime Polymorphism
console.log(`Bank Maintanace charges is ${rbi.maintenanceChargers()}`); // Runtime Polymorphism