/*He mirado como podriamos acceder con javascript a llamar a las animaciones de
css con keyframes y he decidido usar el añadir una clase como classList() y darle como
parametro el nombre que tiene en el css*/

/* VARIABLES */
const rueda1 = document.getElementById("rueda1");
const rueda_defectuosa = document.getElementById("rueda_defectuosa");
const rueda2 = document.getElementById("rueda2");
const control = document.getElementById("control_calidad");


/* MOVIMIENTOS */
function mover_a_control(rueda){
    control.style.borderTopColor = "#101D3D";
    /*Usamos el añadir la clase, para poder darle unos valores y poder llamar a su CSS*/
    rueda.classList.add("mover_a_control");
}

function mover_rueda(rueda, destino){
    /*Eliminamos la clase y añadimos la nueva, ademas pasamos el destino como parametro
    para reutilizar la funcion*/
    rueda.classList.remove("mover_a_control");
    rueda.classList.add(destino);
}


/* CONTROL DE CALIDAD */
function control_calidad(rueda){
    /*Si la rueda es defectuosa, pasa a revision*/
    if(rueda == rueda_defectuosa){
        control.style.borderTopColor = "#CF0819";
        mover_rueda(rueda, "mover_a_revision");
    }
    /*Si es viable, pasa a montaje*/
    else{
        control.style.borderTopColor = "#2ECC71";
        mover_rueda(rueda, "mover_a_montaje");
    }
}


/* RECORRIDO DE UNA RUEDA */
function recorrido(rueda){
    /*Primero la hacemos visible */
    rueda.classList.add("visible");
    /*La movemos a control de calidad y luego comprobamos si es valida o no */
    setTimeout(() => mover_a_control(rueda), 1000);
    setTimeout(() => control_calidad(rueda), 6000);
}


/* REINICIAR RUEDAS */
function reiniciar_rueda(rueda){
    /*Eliminamos todos los valores/clases que le hayamos podido dar para reiniciar el bucle */
    rueda.classList.remove(
        "visible",
        "mover_a_control",
        "mover_a_montaje",
        "mover_a_revision"
    );
}

/*Reiniciamos las 3 ruedas y el borde */
function reiniciar(){
    reiniciar_rueda(rueda1);
    reiniciar_rueda(rueda_defectuosa);
    reiniciar_rueda(rueda2);
    control.style.borderTopColor = "#101D3D";
    setTimeout(bucle, 1000);
}

/* BUCLE DE ANIMACION */
function bucle(){
    /*Los tres recorridos de las ruedas*/
    recorrido(rueda1);
    setTimeout(() => recorrido(rueda_defectuosa), 10000);
    setTimeout(() => recorrido(rueda2), 20000);
    /*Para poder reiniciar */
    setTimeout(reiniciar, 32000);
}

/* INICIAR ANIMACION */
bucle();