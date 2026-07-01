setInterval(() => {

    let heart = document.createElement("div");

    heart.innerHTML = "❤️";

    heart.style.position = "absolute";
    heart.style.left = Math.random() * window.innerWidth + "px";
    heart.style.top = "-20px";
    heart.style.fontSize = "30px";

    document.body.appendChild(heart);

    let turun = 0;

    let animasi = setInterval(() => {

        turun += 5;

        heart.style.top = turun + "px";

        if (turun > window.innerHeight) {
            clearInterval(animasi);
            heart.remove();
        }

    }, 50);

}, 500);