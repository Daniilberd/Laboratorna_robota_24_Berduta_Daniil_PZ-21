function Shape() {}

Shape.prototype.draw = function() {
  console.log('Малюємо фігуру');
};

function Circle() {}

Circle.prototype = Object.create(Shape.prototype);
Circle.prototype.constructor = Circle;

Circle.prototype.draw = function() {
  console.log('Малюємо коло');
};

const shape = new Shape();
const circle = new Circle();

shape.draw();
circle.draw();
