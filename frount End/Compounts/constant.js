function showPi() {
    document.getElementById("result").innerText =
        "π (Pi) = " + Math.PI;
}

function showE() {
    document.getElementById("result").innerText =
        "e (Euler's Number) = " + Math.E;
}

function showPhi() {
    const phi = (1 + Math.sqrt(5)) / 2;
    document.getElementById("result").innerText =
        "φ (Golden Ratio) = " + phi;
}
