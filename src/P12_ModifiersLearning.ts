/**
 * Modifers in TypeScript
 *  -  Public
 *  -  Private
 *  -  Protected
 *  -  Static
 */

class Bank {

    static accountType: string = "Salary";
    private accountNumber: number = 0;
    protected accMobile: number = 0;

    constructor(public accName: string,public accAddress: string,public branch: string){

    }

    public getAccInfo(): void {
        console.log(`Account Number ${this.accountNumber} and Account name is ${this.accName} and branch ${this.branch}
            and Account Type is ${Bank.accountType} and mobile is ${this.accMobile}.`);
    }

    public setAccNumber(accNumber: number){
        this.accountNumber = accNumber;
    }

    public setAccountType(accType: string){
        Bank.accountType = accType;
    }
}

class HDFC extends Bank {

    constructor(public accName: string,public accAddress: string,public branch: string){
        super(accName,accAddress,branch);
    }

    public minimumAccountBlance(balance: number){
        console.log(`As part of account type ${Bank.accountType} the minimum balance is ${balance}`);
    }

    public setMobileNumber(mobile: number){
        this.accMobile = mobile;
    }

}

const bank1 = new HDFC("Mathan","Velachery","Besant Nagar");
bank1.setAccNumber(55998888);
bank1.setMobileNumber(9841140890);
bank1.getAccInfo();
bank1.minimumAccountBlance(0);
