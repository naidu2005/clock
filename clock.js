function updateClock() {
    let now = new Date();
    document.querySelector(".hour").textContent = String(now.getHours()).padStart(2, "0");
    document.querySelector(".minute").textContent = String(now.getMinutes()).padStart(2, "0");
    document.querySelector(".second").textContent = String(now.getSeconds()).padStart(2, "0");
}
setInterval(updateClock, 1000);

let isFirst = true;

function changebg() {
    if (isFirst) {
        document.body.style.backgroundImage =
            "url('159Z_2107.w026.n002.628B.p1.628.jpg')";
    } else {
        document.body.style.backgroundImage =
            "url('painting-mountain-lake-with-mountain-background.jpg')";
    }

    isFirst = !isFirst;
}