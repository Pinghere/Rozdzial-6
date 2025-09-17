let val = "1000";
(function () {
let val = "100"; // Zmienna o zasięgu lokalnym.
console.log(val);
})();
let result = (function () {
let val = "Laurence";
return val;
})();
console.log(result);
console.log(val);
(function (val) {
console.log(`Mam na imię ${val}`);
})("Laurence");