function trasladar() {
    document.getElementById("figura").style.transform = "translate(80px, 40px)";
}

function escalar() {
    document.getElementById("figura").style.transform = "scale(1.5)";
}

function rotar() {
    document.getElementById("figura").style.transform = "rotate(45deg)";
}

function sesgar() {
    document.getElementById("figura").style.transform = "skew(20deg)";
}

function reset() {
    document.getElementById("figura").style.transform = "none";
}