function getNum1() {
    return Number(document.getElementById("num1").value);
}

function getNum2() {
    return Number(document.getElementById("num2").value);
}

function inverse() {
    let x = getNum1();
    document.getElementById("result").innerText = "Result: " + (1 / x);
}

function absolute() {
    let x = getNum1();
    document.getElementById("result").innerText = "Result: " + Math.abs(x);
}

function modulus() {
    let x = getNum1();
    let y = getNum2();
    document.getElementById("result").innerText = "Result: " + (x % y);
}

function factorial() {
    let x = getNum1();
    let fact = 1;

    if (x < 0) {
        document.getElementById("result").innerText = "Result: Invalid input";
        return;
    }

    for (let i = 1; i <= x; i++) {
        fact *= i;
    }

    document.getElementById("result").innerText = "Result: " + fact;
}

function permutation() {
    let n = getNum1();
    let r = getNum2();

    document.getElementById("result").innerText =
        "Result: " + (factorialCalc(n) / factorialCalc(n - r));
}

function combination() {
    let n = getNum1();
    let r = getNum2();

    document.getElementById("result").innerText =
        "Result: " + (factorialCalc(n) / (factorialCalc(r) * factorialCalc(n - r)));
}

function factorialCalc(num) {
    let fact = 1;
    for (let i = 1; i <= num; i++) {
        fact *= i;
    }
    return fact;
}

function floorVal() {
    let x = getNum1();
    document.getElementById("result").innerText = "Result: " + Math.floor(x);
}

function ceilVal() {
    let x = getNum1();
    document.getElementById("result").innerText = "Result: " + Math.ceil(x);
}

function randomNum() {
    document.getElementById("result").innerText =
        "Result: " + Math.random();
}
