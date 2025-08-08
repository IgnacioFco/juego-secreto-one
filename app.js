// JUEGO SECRETO

let numeroSecreto = 0;
let intentos = 0;
let listaNumerosSorteados = [];
let numeroMaximo = 10;

function asignarTextoElemento(elemento, texto){

    let elementoHTML = document.querySelector(elemento);
    elementoHTML.innerHTML = texto; 
    return;
}

function verificarIntento() {
    let numeroUsuario = parseInt(document.getElementById('valorUsuario').value);
    
            console.log(intentos)

    if(numeroUsuario === numeroSecreto){
        asignarTextoElemento('p', `Acertaste el numero en ${intentos} ${(intentos ===1) ? 'vez.' : 'veces.'}`);
        document.getElementById('reiniciar').removeAttribute('disabled');

    }else{
        //El usuario no acerto
        if(numeroUsuario>numeroSecreto){
            asignarTextoElemento('p', 'menor')
        }else{
            asignarTextoElemento('p', 'mayor')
        }
        intentos++;
        limpiarCaja();
    }

    return;
}


function limpiarCaja(){
    document.querySelector('#valorUsuario').value = '';
}


function generarNumeroSecreto(){
    let numeroGenerado = Math.floor(Math.random()*numeroMaximo)+1;
    
    console.log(listaNumerosSorteados);
    //Si ya sorteamos todos los numeros
    if(listaNumerosSorteados.length == numeroMaximo){
        asignarTextoElemento('p','Ya se sortearon todos los numeros posibles');
    }else{

    // Si el numero generado esta incluido en la lista

    if(listaNumerosSorteados.includes(numeroGenerado) ){
        return generarNumeroSecreto();
    } else{
        //
        listaNumerosSorteados.push(numeroGenerado);
        return numeroGenerado;
        }
    }

}

function condicionesIniciales(){
    asignarTextoElemento('h1', 'Juego del num secc');
    asignarTextoElemento('p', `Indica un num del 1 al ${numeroMaximo}!`);
    numeroSecreto = generarNumeroSecreto();
    intentos = 1;

}

function reinicarJuego() {
    //limpiar caja
    limpiarCaja();
    //Indicar mensaje de intervalo d enuimeroos
    //Generar ek numero aleratoirio
    //Inicializar el numero de intentos
    condicionesIniciales();
    //desahiblitart el boton de nuevo juego
    document.querySelector('#reiniciar').setAttribute('disabled', 'true')
    
}

condicionesIniciales();







// 

/* let num1;
let num2;
num1 = parseInt(prompt('Numero1:'));
num2 = parseInt(prompt('Numero2:'));

let resultado= num1 + num2;

function suma(){
    alert(resultado)
} */


/* let parrafo = document.querySelector('p');
parrafo.innerHTML = 'Indica un num del 1 al 10';
 */




/* let numerosSorteados = [];

numerosSorteados.push(5);
console.log(numerosSorteados)
numerosSorteados.push(8);
numerosSorteados.push(9);
console.log(numerosSorteados.length);

console.log(numerosSorteados[1])

numerosSorteados.push(3);

console.log(numerosSorteados[numerosSorteados.length-1]) */
