function Animal(name) {
  this.name = name;
}

Animal.prototype.speak = function() {
  console.log('Тварина видає звук');
};

function Dog(name) {
  Animal.call(this, name);
}

Dog.prototype = Object.create(Animal.prototype);
Dog.prototype.constructor = Dog;

Dog.prototype.speak = function() {
  console.log('Собака гавкає');
};

const dog = new Dog('Барсик');
dog.speak();
