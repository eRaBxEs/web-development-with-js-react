// let Keyword

let userEmail = "ehiojee@yahoo.com";
let name = "Ehis";
let userAge = 19;

userAge = userAge + 1;

console.log(userAge);

// const keyword

const points = 100;

// cant do this : points = 50;

console.log(points);

// Currency Converter
// $AUD to $USD Formula:
// AUD = USD x 1.5

let USD = 1200;
let AUD = USD * 1.5;

console.log(AUD);

// Comparison operator
console.log(5 > 5);
console.log(5 >= 5);
console.log(5 < 5);
console.log(5 <= 5);
console.log("5" == 5); // checks for equal values
console.log("5" === 5); // checks for equal values and types
console.log("5" != 5); // checks for equal values
console.log("5" !== 5); // checks for equal values and types

let comparison = "4" === 4;
console.log(comparison);

let compare = "4" !== 4;
console.log(compare);

// Condition

let hasMembership = true;
let signedIn = true;

if (hasMembership === true) {
  console.log("show user the video");
} else if (signedIn === true) {
  console.log("tell user to upgrade their account");
} else {
  console.log("tell user to log in");
}

let age = 23;

if (age > 18) {
  console.log(`You 're ${age} years old, you may enter the club`);
} else if (age === 18) {
  console.log(`You just turned ${age}, welcome`);
} else {
  console.log(`You're ${age} years old, get outta here!`);
}

// Logical operators with AND : &&
console.log(true && true);
console.log(false && true);
console.log(true && false);
console.log(false && false);

let clubAge = 18;
let hasId = true;

if (age >= 18 && hasId) {
  console.log("You may enter the club");
}

// Logical operators with OR : ||
console.log(true || true);
console.log(false || true);
console.log(true || false);
console.log(false || false);

let clubAge2 = 18;
let hasId2 = true;

if (clubAge2 >= 18 || hasId2) {
  console.log("You may enter the club");
}

// Falsey values when converted into boolean are false: undefined, null, NaN, 0, "", false
// While every other value in Javascript is considered a truthy value when converted into boolean
// Examples of Truthy values: All numbers, All strings that aren't empty, Empty arrays and objects

// Truthy value:
if ("Henry is cool") {
  console.log("You may enter!");
}

if ("") {
  console.log("I will not run!");
}

// falsey values
console.log(Boolean(NaN));
console.log(Boolean());
console.log(Boolean(undefined));
console.log(Boolean(null));
console.log(Boolean(false));

// truthy values
console.log(Boolean(777));
console.log(Boolean("so true"));
console.log(Boolean({}));
console.log(Boolean([]));

// Ternary Operator
let isRaining = true;
isRaining ? console.log("it is raining!") : console.log("it is not raining!");

let myAge = 19;
let hasMyId = false;

let str = myAge >= 18 && hasMyId ? "You may enter" : "You may not enter";
console.log(str);

let str2 = myAge >= 18 || hasMyId ? "You may enter" : "You may not enter";
console.log(str2);

// task on ternary operator
let loggedIn = true;
let userHasMembership = true;

// "show video" : "don't show video"
let videoPermission =
  loggedIn && userHasMembership ? "show video" : "don't show video";
console.log(videoPermission);

// Loops: Save us from DRY: dont repeat Yourself
// use a while loop
let counter = 1;

while (counter <= 20) {
  console.log(counter);
  counter = counter + 1;
}

console.log("while loop finished running");

for (let i = 0; i < 5; i++) {
  console.log(i);
}

/* Write a for-loop that loops through 1 to 15.
 * If the number is odd, print "ASAP"
 * If the number is even, print "Frontend"
 * If the number is divisible by 5, print "ASAP Frontend"
 *
 * @example
 * 1 - "ASAP"
 * 2 - "Frontend"
 * 3 - "ASAP"
 * 4 - "Frontend"
 * 5 - "ASAP Frontend"
 * ...
 * 10 - "ASAP Frontend"
 * ...
 * 15 - "ASAP Frontend"
 */

for (let i = 1; i <= 15; i++) {
  if (i % 5 === 0) {
    console.log(`${i} - ASAP Frontend`);
  } else if (i % 2 !== 0) {
    console.log(`${i} - ASAP`);
  } else {
    console.log(`${i} - Frontend`);
  }
}

/** Print out all the characters from the string:
 * "ASAP Frontend"
 *
 * @example
 * "A"
 * "S"
 * "A"
 * "P"
 * ...
 * "e"
 * "n"
 * "d"
 */

strLen = "ASAP Frontend";
for (let i = 0; i < strLen.length; i++) {
  console.log(strLen[i]);
}

// Functions
// function declaration
function greetUser(name, time) {
  console.log(`Good ${time}, ${name}`);
}

// call the function
greetUser("Henry", "afternoon");
greetUser("Vicky", "morning");

function main() {
  return "ASAP Frontend";
}

main();

function sumA(num1, num2) {
  num1 + num2;
}

console.log(sumA(5, 4)); // will return undefined in the console

function sum(num1, num2) {
  return (num1, num2);
}

console.log(sum(5, 4));

/** Create a function that converts $USD into $AUD
 *
 * $AUD to $USD Formula:
 * AUD = USD x 1.5
 *
 * @example
 * convertUsdToAud(1000) -> 1500
 * convertUsdToAud(500) -> 750
 * convertUsdToAud(200) -> 300
 *  */

function convertUsdToAud(usd) {
  return usd * 1.5;
}

console.log(convertUsdToAud(1000));
console.log(convertUsdToAud(500));
console.log(convertUsdToAud(200));

// second way of creating functions: Arrow function
const convertUsdToAud2 = (dollars) => {
  return dollars * 1.5;
};

console.log(convertUsdToAud2(1000));

// arrays in javascript
let array = ["apples", "bananas", "eggs", "milk"];
console.log(array);

// elements of an array
console.log(array[0]);

// last element of an array
console.log(array[array.length - 1]);

// array method
// push: mutatating method
array.push("bread");
console.log(array); // javascript executes code line by line

// filter: non-mutatting method
array.filter((element) => {
  console.log(element);
});

let filteredArray = array.filter((element) => {
  console.log(element); // here the filtered array as defined is not returning any value
});

console.log(filteredArray);

let filterArray = array.filter((element) => {
  console.log(element);
  return true;
});

console.log(filterArray);
// more examples using filter method
let arrayNums = [20, 15, 10, 30];

let filterNums = arrayNums.filter((element) => {
  console.log(element);
  if (element <= 15) {
    // filter out only elements that are greater than 15
    return true;
  }
});

console.log(filterNums);

let filterNums2 = arrayNums.filter((element) => {
  return element <= 15;
});
console.log(filterNums2);

let filterNums3 = arrayNums.filter((element) => element <= 15);
console.log(filterNums3);

/** Night Club Exercise
 *
 * Filter out all the people who are not 18+years old
 *
 * @example
 *
 * [18, 20, 16, 15, 21] -> [18, 20, 21]
 * [16, 17, 14, 15, 19] -> [19]
 * [20, 22, 26, 20] -> [20, 22, 26, 20]
 */

// : use a function
function adultAge(arrayAge) {
  let adultAge = arrayAge.filter((element) => {
    return element >= 18;
  });
  return adultAge;
}

console.log(adultAge([18, 20, 16, 15, 21]));
console.log(adultAge([16, 17, 14, 15, 19]));
console.log(adultAge([20, 22, 26, 20]));

// looping through the elements in an array
let people = [18, 20, 16, 15, 21];

for (let i = 0; i < people.length; i++) {
  console.log(people[i]);
}

// solve using for loop and push
let allowedAge = [];
for (let i = 0; i < people.length; i++) {
  if (people[i] >= 18) {
    allowedAge.push(people[i]);
  }
}

console.log(allowedAge);

let arrayNum = [1, 2, 3, 4, 5];

let = newArray = arrayNum.map((element) => {
  // using a call back function
  // map method is also a non-mutating method
  console.log(element);
  return null;
});

console.log(newArray);

/** Currency Converter Exercise
 *
 * Turn each element in an array from USD to AUD
 *
 * USD to AUD formula:
 * AUD * USD x 1.5
 *
 * @example
 * [10, 20, 30, 40] -> [15, 30, 45, 60]
 * [100, 150, 35] -> [150, 225, 52.5]
 *
 */

let usDollars = [10, 20, 30, 40];

let auDollars = usDollars.map((element) => {
  return element * 1.5;
});

console.log(auDollars);

/** Currency Converter Exercise
 *
 * Turn each element in an array from USD to AUD
 * without using the .map method
 *
 * USD to AUD formula:
 * AUD * USD x 1.5
 *
 * @example
 * [10, 20, 30, 40] -> [15, 30, 45, 60]
 * [100, 150, 35] -> [150, 225, 52.5]
 *
 */

let ausDollars = [];
for (let i = 0; i < usDollars.length; i++) {
  ausDollars.push(usDollars[i] * 1.5);
}
console.log(ausDollars);

// Objects
let user = {
  email: "example@gmail.com",
  password: "test1234",
  name: "John Doe",
  discord: "examplediscord",
  subscription: "VIP+",
  lessonCompleted: [1, 2, 3],
};

console.log(user);
console.log(user.email);

let users = [
  {
    email: "example@gmail.com",
    password: "test1234",
    name: "John Doe",
    discord: "examplediscord",
    subscription: "VIP+",
    lessonCompleted: [1, 2, 3],
  },
  {
    email: "henryerabor@gmail.com",
    password: "test1234",
    name: "Henry Erabor",
    discord: "ehisdiscord",
    subscription: "VIP+",
    lessonCompleted: [1, 2, 3, 4, 5],
  },
];

console.log(users[0].lessonCompleted);
console.log(users[0].lessonCompleted.map((element) => element * 3));

/** Sign Up for Challenge
 *
 * Create a function that accepts the parameters
 * email
 * password
 * name
 * discord
 * subscription
 * lessonCompleted
 *
 * Inside the Sign Up function:
 * Use those parameters to create a user object
 * Push that object onto the 'users' array
 */

function signUp(user) {
  users.push(user);
}

signUp({
  email: "jamesjack@gmail.com",
  password: "pass777",
  name: "james jack",
  discord: "jamesdiscord",
  subscription: "VIP",
  lessonCompleted: [1, 2, 3],
});

console.log(users);
