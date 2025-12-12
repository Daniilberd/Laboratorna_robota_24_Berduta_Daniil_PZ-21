function Person(name, age) {
  this.name = name;
  this.age = age;
}

Person.prototype.greet = function() {
  console.log(`Привіт! Моє ім'я ${this.name}, і мені ${this.age} років.`);
};

const person1 = new Person('Данііл', 17);
person1.greet();
