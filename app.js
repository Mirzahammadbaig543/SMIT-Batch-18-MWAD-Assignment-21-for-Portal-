console.log("===== REST OPERATOR =====");
// 1
function sumAll(...numbers) {
    return numbers.reduce((total, num) => total + num, 0);
}
console.log("1) Sum:", sumAll(10, 20, 30, 40));

// 2
function findMax(...nums) {
    return Math.max(...nums);
}
console.log("2) Max:", findMax(5, 12, 8, 25, 3));

// 3
function greetUsers(message, ...names) {
    return `${message}: ${names.join(", ")}`;
}
console.log("3)", greetUsers("Hello", "Ali", "Ahmed", "Sara"));

// 4
let arr = [10, 20, 30, 40, 50];
let [first, second, ...restArr] = arr;
console.log("4) First:", first);
console.log("Second:", second);
console.log("Remaining:", restArr);

// 5
let student = { name: "Ali", age: 23, class: "MWAD", city: "Karachi" };
let { name, ...restObj } = student;
console.log("5) Name:", name);
console.log("Remaining Properties:", restObj);

// 6
function storeFirst(firstItem, ...others) {
    return { firstItem, others };
}
console.log("6)", storeFirst(1, 2, 3, 4, 5));

// 7
function filterEven(...nums) {
    return nums.filter(num => num % 2 === 0);
}
console.log("7) Even Numbers:", filterEven(1, 2, 3, 4, 5, 6));

// 8
console.log("8) Rest parameter must always be the LAST parameter.");
console.log("   Otherwise it gives SyntaxError.");

// 9
function makeSentence(...words) {
    return words.join(" ");
}
console.log("9) Sentence:", makeSentence("This", "is", "my", "assignment"));

// 10
function multiplyFirst(first, ...others) {
    return {
        firstMultiplied: first * 2,
        remaining: others
    };
}
console.log("10)", multiplyFirst(5, 10, 15, 20));


console.log("\n=====  SPREAD OPERATOR =====");

// 1
let original = [1, 2, 3];
let copy = [...original];
copy.push(4);
console.log("1) Original:", original);
console.log("   Copy:", copy);

// 2
let arr1 = [1, 2, 3];
let arr2 = [4, 5, 6];
let merged = [...arr1, ...arr2];
console.log("2) Merged:", merged);

// 3
let numbers = [1, 2, 6, 7];
let updated = [1, 2, ...[3, 4, 5], 6, 7];
console.log("3) Inserted in middle:", updated);

// 4
function addThree(a, b, c) {
    return a + b + c;
}
let nums = [10, 20, 30];
console.log("4) Sum using spread:", addThree(...nums));

// 5
let obj1 = { name: "Ali", age: 20 };
let objCopy = { ...obj1, city: "Karachi" };
console.log("5) Object Copy with new property:", objCopy);

// 6
let objOverride = { ...obj1, age: 25 };
console.log("6) Override Property:", objOverride);

// 7 (Shallow Copy)
let nested = { user: "Ali", address: { city: "Karachi" } };
let nestedCopy = { ...nested };
nestedCopy.address.city = "Lahore";
console.log("7) Original after shallow copy change:", nested.address.city);
console.log("   (Shows shallow copy behavior)");

// 8
let duplicates = [1, 2, 2, 3, 4, 4, 5];
let unique = [...new Set(duplicates)];
console.log("8) Unique Values:", unique);

// 9
let arrRev = [1, 2, 3, 4];
let reversed = [...arrRev].reverse();
console.log("9) Original:", arrRev);
console.log("   Reversed:", reversed);

// 10
function combineData(objA, objB) {
    return { ...objA, ...objB };
}
let data1 = { name: "Ali", age: 20 };
let data2 = { age: 25, city: "Karachi" };
console.log("10) Combined Objects:", combineData(data1, data2));
