function Vehicle() {}

Vehicle.prototype.start = function() {
  console.log('Транспортний засіб запущено');
};

Vehicle.prototype.stop = function() {
  console.log('Транспортний засіб зупинено');
};

function Car() {
  Vehicle.call(this);
}

Car.prototype = Object.create(Vehicle.prototype);
Car.prototype.constructor = Car;

function ElectricCar() {
  Car.call(this);
}

ElectricCar.prototype = Object.create(Car.prototype);
ElectricCar.prototype.constructor = ElectricCar;

ElectricCar.prototype.charge = function() {
  console.log('Електромобіль заряджається');
};

const myElectricCar = new ElectricCar();
myElectricCar.start();
myElectricCar.charge();
myElectricCar.stop();