const preguntas = [
    {pregunta: "¿Cómo se llama el Personaje Principal de la pelicula?", respuesta: "Harry Potter"},
    {pregunta: "¿En cuál casa de Howards queda Harry Potter?", respuesta: "Gryffindor"},
    {pregunta: "¿Cual es el nombre del modelo de la escoba que le regalan a Harry es su primer año?", respuesta: "Nimbus 2000"}
]

const inicio = document.getElementById("inicio"); 
const juego = document.getElementById("juego"); 
const preguntaDom = document.getElementById("preguntas");
const respuestaDom = document.getElementById("respuestas");
const enviar = document.getElementById("enviar");
const feedback = document.getElementById("mensaje");
const puntajeDom = document.getElementById("puntaje");
const reiniciar = document.getElementById("reinicio");
const cursor = document.getElementById("cursor");


document.addEventListener("mousemove", (e) => {
      gsap.to(cursor, { 
        x: e.clientX, 
        y: e.clientY, 
        duration: 0.2, 
        ease: "power2.out" 
      });
    });

 
let i = 0;
let puntaje = 0;

inicio.addEventListener( "click", () => {

    inicio.style.display = "none" ;
    juego.style.display = "block"; 

    trivia();
})

function trivia() {

if ( i < preguntas.length )
    {preguntaDom.textContent = preguntas[i].pregunta;
    respuestaDom.value = "";
    feedback.textContent = "";
    respuestaDom.focus();}

    else {
        finalizarJuego();
    }

}

function verificacion() {

const respuestaUsuario = respuestaDom.value.toLowerCase().trim();
const respuestaCorrecta = preguntas[i].respuesta.toLowerCase().trim();

if (respuestaUsuario === respuestaCorrecta) {

    puntaje++;
    feedback.textContent = "Respuesta correcta!" ;
}
else{
    feedback.textContent = `incorrecto, la respuesta correcta es : ${respuestaCorrecta} ` ;
}

i++;
actualizacionPuntaje();
guardarEnLocalStorage();

setTimeout (trivia, 500);

}

function actualizacionPuntaje() {
    puntajeDom.textContent = ` ${puntaje} / ${preguntas.length} `;
}

function guardarEnLocalStorage(){

    localStorage.setItem("puntajee de la triviaa", puntaje);

}


function finalizarJuego() {
    preguntaDom.textContent = "Juego finalizado!🪄";
    respuestaDom.style.display = "none";
    enviar.style.display = "none";
    feedback.textContent = `Tu puntaje fue de ${puntaje} / ${preguntas.length} ` ;
    puntajeDom.style.display = "none";
    enviar.style.display = "none";
    reiniciar.style.display = "inline-block";
    
}




enviar.addEventListener ("click", () => {

    verificacion();
} );

reiniciar.addEventListener ("click", () => {

    i = 0;
    puntaje = 0;
    respuestaDom.style.display = "inline-block";
    enviar.style.display = "inline-block";
    puntajeDom.style.display = "inline-block";  
    reiniciar.style.display = "none";
    trivia();
    actualizacionPuntaje();
})


trivia();
actualizacionPuntaje();
guardarEnLocalStorage();



