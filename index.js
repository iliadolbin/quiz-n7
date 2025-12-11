let age1 = Number(prompt(" first age:"));
let age2 = Number(prompt(" second age:"));

if (age1 === age2) {
    console.log("Same age");
} else if (age1 > age2) {
    console.log("First is older");
} else {
    console.log("Second is older");
}

let s1 = Number(prompt(" first salary:"));
let s2 = Number(prompt(" second salary:"));

if (s1 === s2) {
    console.log("Same salary");
} else if (s1 > s2) {
    console.log("First earns more");
} else {
    console.log("Second earns more");
}

let t1 = prompt(" first text:");
let t2 = prompt(" second text:");

if (t1.toLowerCase() === t2.toLowerCase()) {
    console.log("Same text (ignoring case)");
} else {
    console.log("Different text");
}

let temp = Number(prompt(" temperature in °C:"));

if (temp > 30) {
    console.log("Too hot");
} else if (temp >= 20 && temp <= 30) {
    console.log("Perfect");
} else if (temp >= 10 && temp <= 19) {
    console.log("A bit chilly");
} else {
    console.log("Cold");
}

let login = prompt("Enter login:");

if (login === "Admin") {
    let password = prompt(" password:");

    if (password === "" || password === null) {
        console.log("Canceled");
    } else if (password === "1234") {
        console.log("Welcome Admin");
    } else {
        console.log("Wrong password");
    }

} else {
    console.log("Unknown user");
}

let num = prompt(" a number:");

if (num === "" || isNaN(num)) {
    console.log("Invalid input");
} else if (num % 2 === 0) {
    console.log("Even number");
} else {
    console.log("Odd number");
}

let price = Number(prompt(" total price:"));
let discount;

if (price < 50) {
    discount = 0;
} else if (price >= 50 && price <= 100) {
    discount = 10;
} else {
    discount = 20;
}

console.log("Discount: " + discount + "%");

let color = prompt(" traffic light color:").toLowerCase();

if (color === "red") {
    console.log("Stop");
} else if (color === "yellow") {
    console.log("Wait");
} else if (color === "green") {
    console.log("Go");
} else {
    console.log("Malfunction");
}