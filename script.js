const startTime = Date.now();

window.addEventListener("load", function () {

    const loader = document.getElementById("loader");

    const minTime = 5000;
    const elapsed = Date.now() - startTime;

    const remaining = minTime - elapsed;

    setTimeout(function () {
        loader.style.opacity = "0";

        setTimeout(() => {
            loader.style.display = "none";
        }, 500);

    }, remaining > 0 ? remaining : 0);

});