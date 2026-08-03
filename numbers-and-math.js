// ==========================================
// JavaScript Numbers, Math & Logic Operations
// ==========================================

// Basics of Math:
2 + 2;
10 - 3;
10 * 3;
10 / 2;

2 + 2 + 2;
2.2 + 2.2;

10.9 * 2 + 20.95;
10.9 * 2 + 20.95 + 4.99;

// Order of operations:
1 + 1 * 3;
(1 + 1) * 3;

20.95 + 7.99 * 2;
36.93 * 0.1;
(20.95 + 7.99 * 2) * 0.1;

// Inaccuracies with Floats:
0.1 + 0.2;
20.95 + 7.99;
(2095 + 799) / 100;

// How to round numbers:
Math.round(2.2);
Math.round(2.8);

// Arithmetic Calculations & Percentage Logic
((2095 + 799) * 0.1) / 100;
Math.round((2095 + 799) * 0.1) / 100;

console.log(10 + 3 * 8 + 5); // 39

console.log((10 + 3 * 8 + 5) / 3); // 13

console.log(18.5 + 2 * 7.5); // 33.5

console.log((18.5 + 2 * 7.5) * 0.1); // 3.35

console.log((18.5 + 2 * 7.5) * 0.2); // 6.7

console.log((2095 + 799 + 1899) / 100); // 47.93

console.log((2095 + 799 + 1899 + 499) / 100); // 52.92

console.log(Math.round((2095 + 799 + 1899 + 499) * 0.1) / 100); // 5.29

console.log((5292 + 529) / 100); // 58.21

// Temperature Converter
// Formula: Fahrenheit = (Celsius * 9/5) + 32
// Formula: Celsius = (Fahrenheit - 32) * 5/9

// Convert 25°C to Fahrenheit
console.log((25 * 9) / 5 + 32); // 77

// Convert 86°F to Celsius
console.log(((86 - 32) * 5) / 9); // 30

// Convert -5°C to Fahrenheit
console.log((-5 * 9) / 5 + 32); // 23
