function Car(brand) {
  this.brand = brand;
}

const car1 = new Car('Toyota');
const car2 = new Car('BMW');

Car.prototype.describe = function() {
  console.log(`Це автомобіль марки ${this.brand}.`);
};

car1.describe();
car2.describe();
