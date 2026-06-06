class Institute {

    constructor(public instituteName: string,public instituteAddress: string){

    }

    public getInstituteDetails(): void {
        console.log(`Institute name is ${this.instituteName} and insttitute address is ${this.instituteAddress}.`);
    }

    public trainingMode(modeOfTraining: string) : void {
        console.log(`Training mode for the current batch is ${modeOfTraining}.`)
    }
}

class KVInfo extends Institute {
    constructor(public instituteName: string,public instituteAddress: string,public placement: string){
        super(instituteName,instituteAddress);
    }

    public displayDetails(){
        console.log(`My Insititue Name is ${this.instituteName} and Address is ${this.instituteAddress}
            and Placement assistance is ${this.placement}.`)
    }

}

const inst1 = new KVInfo("KV Info Trainin","Chennai","Placement is based on Industry Need");
inst1.displayDetails();
inst1.getInstituteDetails();
inst1.trainingMode("Online");