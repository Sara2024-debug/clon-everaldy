document.addEventListener("DOMContentLoaded", function(){

// TODAS LAS VISTAS
const vistas = document.querySelectorAll(".vista");

// BOTONES DEL MENU
const botones = document.querySelectorAll(".btn[data-vista]");

botones.forEach(function(boton){

boton.addEventListener("click", function(){

let destino = boton.getAttribute("data-vista");

// ocultar todas las vistas
vistas.forEach(function(vista){
vista.classList.remove("activa");
});

// mostrar la vista seleccionada
let seccion = document.getElementById("vista-" + destino);

if(seccion){
seccion.classList.add("activa");
}

});

});


// BOTONES VOLVER
const botonesVolver = document.querySelectorAll(".btn-volver");

botonesVolver.forEach(function(boton){

boton.addEventListener("click", function(){

vistas.forEach(function(vista){
vista.classList.remove("activa");
});

document.getElementById("vista-inicio").classList.add("activa");

});

});


// FORMULARIO
const formulario = document.getElementById("formulario");

if(formulario){

formulario.addEventListener("submit", function(event){

event.preventDefault();

let edad = document.getElementById("edad").value;
let contacto = document.getElementById("contacto").value;
let mensaje = document.getElementById("mensaje");

if(edad <= 12){
mensaje.textContent="Error: la edad debe ser mayor a 12";
mensaje.style.color="red";
return;
}

if(contacto.length != 10){
mensaje.textContent="Error: el contacto debe tener 10 dígitos";
mensaje.style.color="red";
return;
}

mensaje.textContent="Inscripción realizada correctamente";
mensaje.style.color="green";

});

}

});
function mostrarCafe(){

document.getElementById("info-cultivo").innerHTML = `

<h3>Café</h3>
<img src="img/cafe.jpg" width="300">
<img src="img/cafe1.jpg" width="300">
<img src="img/cafe2.jpg" width="300">

<p>
El café es uno de los cultivos más importantes de Colombia y es reconocido a nivel mundial por su calidad.
    Se cultiva principalmente en zonas montañosas donde el clima y la altura favorecen su producción.
    Además, representa una fuente importante de empleo para muchas familias campesinas.
</p>

`;

}

function mostrarCacao(){

document.getElementById("info-cultivo").innerHTML = `

<h3>Cacao</h3>
<img src="img/cacao.jpg" width="300">
<img src="img/cacao1.jpg" width="300">
<img src="img/cacao2.jpg" width="300">



<p>
    El cacao es el fruto del cual se obtiene el chocolate. Este cultivo se produce en regiones tropicales
    y es muy valorado por la industria alimentaria. En muchas regiones rurales es una fuente importante
    de ingresos para los agricultores.
</p>

`;

}

function mostrarPlatano(){

document.getElementById("info-cultivo").innerHTML = `

<h3>Plátano</h3>
<img src="img/platano.jpg" width="300">
<img src="img/platano1.jpg" width="300">
<img src="img/platano2.jpg" width="300">


<p>
 El plátano es un alimento básico en muchas regiones de Colombia. Es rico en energía y nutrientes,
    y se utiliza en diferentes preparaciones tradicionales como patacones, tajadas y sopas.
    Su cultivo es común en climas cálidos y húmedos.
</p>

`;

}

function mostrarAguacate(){

document.getElementById("info-cultivo").innerHTML = `

<h3>Aguacate</h3>
<img src="img/aguacate.jpg" width="300">
<img src="img/aguacate1.jpg" width="300">
<img src="img/aguacate2.jpg" width="300">


<p>
  El aguacate es un fruto muy nutritivo y cultivado en muchas zonas del país.
    Contiene grasas saludables, vitaminas y minerales. En los últimos años su producción
    ha aumentado debido a su alta demanda en mercados nacionales e internacionales.
</p>

`;

}

function mostrarMango(){

document.getElementById("info-cultivo").innerHTML = `

<h3>Mango</h3>
<img src="img/mango.jpg" width="300">
<img src="img/mango1.jpg" width="300">
<img src="img/mango2.jpg" width="300">



<p>
    El mango es una fruta tropical muy dulce y popular en climas cálidos.
    Se consume fresco, en jugos, postres y diferentes preparaciones.
    Además, es una buena fuente de vitamina C y antioxidantes.
</p>

`;

}