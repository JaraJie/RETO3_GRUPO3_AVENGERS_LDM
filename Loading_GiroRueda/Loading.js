window.addEventListener("load", function() {

    const loader = document.querySelector(".loading");

    if (loader) {

        //La pantalla de carga dura 1.5s
        setTimeout(function() {
            loader.classList.add("ocultar");
        }, 1500);

    }

});