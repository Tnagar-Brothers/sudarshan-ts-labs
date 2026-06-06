/**
 * Public parameter Properties
 *  - We have to provide the constructor paramter as public modifier and it is not neccesary to assign it to class variables.
 */

class Bike {


    constructor(public brand: string,public model: string){

    }

    public getInfo(): void {
        console.log(`Brand Name  is ${this.brand} and Model is ${this.model}`);
    }

    public getMaxCarSpeed(speed: number) {
        console.log(`The model name ${this.model} will go maximum speed of ${speed}`);
    }
}

const bike1 = new Bike('Royal Enfield','Classic 500');
bike1.getInfo();
bike1.getMaxCarSpeed(180);

const bike2 = new Bike('Honda','Activa');
bike2.getInfo();
bike2.getMaxCarSpeed(100);