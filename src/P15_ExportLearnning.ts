/**
 * Export:
 * =====
 *      - It is the keyword  used to export the variables,function and class
 *      - There is feature called default export with default keyword. There should be only one default export for a file.
 *      - We can give a alise name as part of Export
 * 
 */

export let companyName = "Cognizant";

export function carrierDetails(currentCompany: string) {
    console.log(`I am working for a company called ${currentCompany}.`);
}

function withOutExporting(){
    console.log("This function can not be exported");
}

export class LoadProfile {

    constructor(public userName: string,public designation: string) {

    }

    public displayProfile(){
        console.log(`User name is ${this.userName} and current designation is ${this.designation}.`)
    }
}

export default class MyCharacter {

    myCharacterDefinition(){
        console.log('I am always give respect for others, Like to learn new things.')
    }
}

export const namedClass = class ExportWithName {
    display(){
        console.log("Expoerting the class with named constant")
    }
}