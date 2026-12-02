const canvas = document.getElementById("miLienzo");
const ctx = canvas.getContext("2d");

var saliva = [];
var gotasSaliva = 6;
var gravedadSaliva = 0.10;

var xSaliva = 1400;
var ySaliva = 0;

var sueloSaliva = 350;
var tamanoCharco = 0;
var crecimientoCharco = 0.5;
var limiteCharco = 40;

var charcoSaliva = false;
//----------------------------------------------- 

var xEstrella = 0;
var yEstrella = 0;
var tamano = 0;
var amplitudLatidoEstrella = 0.5;
var velocidadLatidoEstrella = 0.05;

var Estrellas = [];


//--------------------------------------------------------------------
//Funciones para dibujar las estrellas
//--------------------------------------------------------------------
function generarEstrellas(){
    for(var i=0; i<25; i++){ // Variable de control, Condicional, Suma un 1 a la i
        var Estrella={
            xEstrella: Math.random() * canvas.width,
            yEstrella: Math.random() * canvas.height,
            tamano: Math.random() * 2 + 1,
            anguloLatdio: Math.random() * Math.PI * 2,
            velocidadLatido: Math.random() * velocidadLatidoEstrella + 0.01
        };
        Estrellas.push(Estrella);
    }
}

function dibujarEstrella(){
    for(var i=0; i<Estrellas.length; i++){
        var nuevoRadioEstrella = Estrellas[i].tamano + Math.sin(Estrellas[i].anguloLatdio) * amplitudLatidoEstrella;

        Estrellas[i].anguloLatdio += Estrellas[i].velocidadLatido;

        ctx.fillStyle = "#fffffff4";
        ctx.beginPath();
        ctx.arc(Estrellas[i].xEstrella, Estrellas[i].yEstrella, nuevoRadioEstrella, 0, Math.PI*2);
        ctx.fill();
        ctx.closePath();

        ctx.fillStyle = "#82e0db51";
        ctx.beginPath();
        ctx.arc(Estrellas[i].xEstrella, Estrellas[i].yEstrella, nuevoRadioEstrella + 2, 0, Math.PI*2);
        ctx.fill();
        ctx.closePath();
    }
}


//--------------------------------------------------------------------
//Funciones para dibujar la saliva
//--------------------------------------------------------------------
function generarSaliva(){
    for (var i=0; i<gotasSaliva; i++){
        var gota={
            x: xSaliva,
            y: ySaliva,
            longitud: 5,
            velocidad: Math.random() * 10
        };
        saliva.push(gota);
    }
}

function dibujarSaliva(){
    ctx.strokeStyle = "#46ff13f9";
    ctx.lineWidth = 2;

    for (var i=0; i<saliva.length; i++){
        var gota = saliva[i];
        ctx.beginPath();
        ctx.moveTo(gota.x - camaraX,gota.y);
        ctx.lineTo(gota.x - camaraX,gota.y + gota.longitud);
        ctx.stroke();
    }
}

function animarSaliva(){
    for (var i=0; i<saliva.length; i++){
        
        var gota = saliva[i];

        gota.velocidad += gravedadSaliva;
        gota.y += gota.velocidad;

        if(gota.y + gota.longitud >= sueloSaliva){
            charcoSaliva = true;

            tamanoCharco += crecimientoCharco;

            if(tamanoCharco > limiteCharco){
                tamanoCharco = limiteCharco;
            }

            gota.y = ySaliva;
            gota.velocidad = Math.random() * 3;
        }
    }
}

function dibujarCharco(){
    if(charcoSaliva == true){
        ctx.fillStyle = "#46ff13f9";
        ctx.beginPath();
        ctx.ellipse(xSaliva - camaraX, sueloSaliva, tamanoCharco, tamanoCharco / 5, 0, 0, Math.PI*2);
        ctx.fill();
        ctx.closePath();
    }
}
//------------------------------------------------------------------


//Array de escenas
// 0 = Hangar
// 1 = Pasillo
// 2 = Cápsula de escape
// 3 = Hipersueño

const escena =[ //Sistema de escenas

    {
        nombre: "hangar",
        dibujar: dibujarHangar
    },
    {
        nombre: "pasillo",
        dibujar: dibujarPasillo
    },
    {
        nombre: "capsula",
        dibujar: dibujarCapsula
    },
    {
        nombre:"hipersueño",
        dibujar: dibujarHipersueno
    }
];

//POV
let camaraX = 900; //Posición default del POV

const mundoAncho = 2500; //Mundo entero
const vistaAncho = 700; //Campo visual que captura solo una región del Mundo entero

const esfera = {x: 900, y: 300,radio: 40};
const esfera2 = {x: 300, y: 148,radio: 20};
const esfera3 = {x: 1349, y: 234,radio: 80};

let escenaActual = 0; //Variable de estado que indica cual esta activa
//let estado = escena[escenaActual]; 



//Llamada de vectrores Escenarios

//Escenario - hangar
const hangarCapa1 = new Image();
const hangarCapa2 = new Image();
const hangarCapa3 = new Image();
const hangarCapa4 = new Image();

hangarCapa1.src = "Hangar A.svg";
hangarCapa2.src = "Hangar B.svg";
hangarCapa3.src = "Hangar C.svg";
hangarCapa4.src = "Hangar Filtro.svg";



//Funciones de escenarios  ------------------------------------------------------
function dibujarHangar(){
    ctx.fillStyle = "#131317";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.beginPath();
    ctx.moveTo(120,40);
    ctx.lineTo(125, 65);
    ctx.lineTo(200, 35);
    ctx.closePath();

    ctx.fill();
    ctx.fillStyle = "#dacf92";

    dibujarEstrella();

    //Capas del fondo del Hangar//
    //Capa 1 = Fondo Lejano
    ctx.drawImage(hangarCapa1,-camaraX,0, mundoAncho,400);
    //Capa 2 = Plano Lejano
    ctx.drawImage(hangarCapa2,-camaraX,0, mundoAncho,400);
    //Capa 3 = Plano Medio
    ctx.drawImage(hangarCapa3,-camaraX,0, mundoAncho,400);

    //Animacion de la saliva
    animarSaliva();
    dibujarCharco();
    dibujarSaliva();

    //Capa 4 = Primer Plano
    ctx.drawImage(hangarCapa4,-camaraX,0, mundoAncho,400);

    ctx.fillStyle = "white";
    ctx.font = "20px Arial";
    ctx.fillText("Camara: " + camaraX,20,40);

    //POV();
}


//Escenario - pasillo
const pasilloCapa1 = new Image();
const pasilloCapa2 = new Image();
const pasilloCapa3 = new Image();
const pasilloCapa4 = new Image();

pasilloCapa1.src = "Pasillo Capas/Pasillo A.svg";
pasilloCapa2.src = "Pasillo Capas/Pasillo B.svg";
pasilloCapa3.src = "Pasillo Capas/Pasillo C.svg";
pasilloCapa4.src = "Pasillo Capas/Pasillo Filtro.svg";

function dibujarPasillo(){
    ctx.fillStyle = "#131317";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    //Capas de fondo del pasillo//
    //Capa 1 = Fondo Lejano
    ctx.drawImage(pasilloCapa1,-camaraX, 0, mundoAncho, 400);

    //Capa 2 = Plano Medio
    ctx.drawImage(pasilloCapa2,-camaraX, 0, mundoAncho, 400);

    //Capa 3 = Primer Plano
    ctx.drawImage(pasilloCapa3,-camaraX, 0, mundoAncho, 400);

    //Capa 4 = Filtro
    ctx.drawImage(pasilloCapa4,-camaraX, 0, mundoAncho, 400);


    //POV();
}


function dibujarCapsula(){
    ctx.fillStyle = "rgb(17, 28, 55)";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.beginPath();
    ctx.arc(esfera2.x - camaraX,esfera2.y,30,0,Math.PI*2);
    ctx.fillStyle = "#89c521";
    ctx.fill();

    //POV();
}

function dibujarHipersueno(){
    ctx.fillStyle = "#421749";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.beginPath();
    ctx.arc(esfera3.x - camaraX,esfera3.y,30,0,Math.PI*2);
    ctx.fillStyle = "#2101a0";
    ctx.fill();

    //POV();
}


//function POV(){
    /*ctx.fillStyle = "#303030";
    ctx.fillRect(0,150,canvas.width,100);

    for(let x = 0; x < mundoAncho; x += 100){
        ctx.strokeStyle = "#555";
        ctx.beginPath();
        ctx.moveTo(x - camaraX,150);
        ctx.lineTo(x - camaraX,250);
        ctx.stroke();*/
        /*camaraX = Math.max(0,camaraX);
        camaraX = Math.min(camaraX,mundoAncho - vistaAncho);*/
    //}
//}


function renderizarEscena(){
    ctx.clearRect(0,0, canvas.width, canvas.height);
    escena[escenaActual].dibujar();
    requestAnimationFrame(renderizarEscena);
}


//Evento Mouse - Cambio de página -----------------------------------------
canvas.addEventListener("dblclick", cambioPagina);
function cambioPagina(event){
    if(escenaActual < escena.length - 1){
        escenaActual++;
    }
}


//Eventos Teclas - POV de protagonista -----------------------------------------------------------
window.addEventListener("keydown", presionarTecla);
function presionarTecla(event) {

    //Evento Tecla R - Restart
    if (event.key === "r") {
        location.reload();
    }

    //Evento Tecla Der - Mov a la derecha
    if(event.key === "ArrowRight"){
        camaraX += 20;

        if (camaraX > mundoAncho - vistaAncho){
            camaraX = mundoAncho - vistaAncho;
        }
    }

    //Evento Tecla Izq - Mov a la izquierda
    if(event.key === "ArrowLeft"){
        camaraX -= 20;

        if(camaraX <0){
            camaraX = 0;
        }
    }
}


generarEstrellas();
generarSaliva();
renderizarEscena();