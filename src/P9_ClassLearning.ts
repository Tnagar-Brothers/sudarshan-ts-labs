class Car {
    brand: string;
    model: string;

    constructor(brand: string,model: string){
        this.brand = brand;
        this.model = model;
    }

    public getInfo(): void {
        console.log(`Brand Name  is ${this.brand} and Model is ${this.model}`);
    }

    public getMaxCarSpeed(speed: number) {
        console.log(`The model name ${this.model} will go maximum speed of ${speed}`);
    }
}

const car1 = new Car('Toyota','Innova ICross');
car1.getInfo();
car1.getMaxCarSpeed(180);

const car2 = new Car('Tata','Altroz');
car2.getInfo();
car2.getMaxCarSpeed(180);