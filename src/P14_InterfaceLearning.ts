/**
 * Interface:
 * =========
 * - 100% Abstract class is called as an Interface
 * - An interface in TS defines the shape of an object and ensure that is implemented in the child class.
 * - An interface should have 100% Abstract method.
 * - Abstract Method --> A Method without having definition or an implementation.
 * - Abstract method should be implmented in the child class.
 * - Interface will not have a constructor
 * - We can not instantiate an interface.But we can create a reference for it.
 * - Multiple Inheritance can be achived using interface
 * - By default methods presence inside an interface is public and abstract. It is not mandatory to provide.
 */

/**
 * Below scenario is not possible in Interface
 * 
 * Create a Interface called Bank which has 3 Abstract method.
 * Create a Child1 and implement only 2 Abstract method then the child 1 will become an abstract class.
 * Create a Child2 extending Child1 and implement one Abstract method.
 * const obj1 = new Child2();
 * const obj2:Child1  = new Child2();
 * const obj3:Bank  = new Child2();
 * 
 * How to implemment the above scenario in Typescript
 * 
 *  * Create a abstract class called Bank which has 3 Abstract method and 2 concrete method.
 * Create a Child1 and extends only 2 Abstract method then the child 1 will become an abstract class.
 * Create a Child2 extending Child1 and implement one Abstract method.
 * const obj1 = new Child2();
 * const obj2:Child1  = new Child2();
 * const obj3:Bank  = new Child2();
 */

interface EmployeeInterface {
    employeeName: string;
    employeeId: number;

    noticePeriod(): void;
    doPay(amtPerHr: number,totalHrs: number): number;
}

interface EmployeeCouncil {
     noticePeriod(): void;
}

class Employee implements EmployeeInterface,EmployeeCouncil {

    constructor(public employeeName: string,public employeeId: number){

    }

    public noticePeriod(): void {
        console.log(`Contract Employee ${this.employeeName} has a notice period of 1 month`);
    }

    public doPay(amtPerHr: number,totalHrs: number): number{
        return amtPerHr * totalHrs;
    }

    public display(): void {
        console.log(`Employee Name is ${this.employeeName} annd Employee Id is ${this.employeeId}`)
    }
}

const emp1 = new Employee("Vijay",5588);
emp1.display();
emp1.noticePeriod();
console.log(`This month salary is ${emp1.doPay(2000,40)}`);

const emp2: EmployeeInterface = new Employee("Hari Lakshmi",112);
//emp2.display();
emp2.noticePeriod();
console.log(`This month salary is ${emp2.doPay(5000,50)}`);