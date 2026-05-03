// ===== Session 04 - Exercise 1 =====
// Create a person object and access its properties

const person = {
  name: "Ahmed Mohamed",
  age: 25,
  job: "Frontend Developer",
  city: "Cairo",
  greet: function () {
    return `Hi, I'm ${this.name}, a ${this.job} from ${this.city}.`;
  },
};

console.log(person.name);
console.log(person.age);
console.log(person.greet());

// Update a property
person.city = "Alexandria";
console.log("Updated city:", person.city);
