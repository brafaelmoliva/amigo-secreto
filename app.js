// El principal objetivo de este desafío es fortalecer tus habilidades en lógica de programación. Aquí deberás desarrollar la lógica para resolver el problema.

let amigos = [];

// funcion para agregar un amigo a la lista
function agregarAmigo() {
    // tomo el valor que escribio el usuario en el input
    const input = document.getElementById('amigo');
    const nombre = input.value.trim();
    // valido que no este vacio, si esta aviso y corto la funcion y mando el mensajito de alerta
    if (nombre === '') {
        alert('Por favor, inserte un nombre.');
        return;
    }
    // agrego el nombre al arreglo amigos
    amigos.push(nombre);
    // limpio el input para que puedan seguir agregando
    input.value = '';
    // actualizo la lista para que se vea el nuevo amigo
    actualizarLista();
}

// funcion para mostrar todos los amigos en pantalla
function actualizarLista() {
    const lista = document.getElementById('listaAmigos');
    // limpio la lista para no duplicar los nombres
    lista.innerHTML = '';
    // recorro el arreglo y creo un elemento li por cada amigo
    for (let i = 0; i < amigos.length; i++) {
        const li = document.createElement('li');
        li.textContent = amigos[i];
        lista.appendChild(li);
    }
}

// funcion para sortear un amigo de manera aleatoria
function sortearAmigo() {
    const resultado = document.getElementById('resultado');

    // si no hay amigos, mando el mensaje y no hago el sorteo
    if (amigos.length === 0) {
        resultado.innerHTML = '<li>No hay suficientes amigos para sortear.</li>';
        return;
    }
    // genero un indice random para elegir un amigo
    const indiceAleatorio = Math.floor(Math.random() * amigos.length);
    // tomo el nombre que corresponde a ese indice
    const nombreSorteado = amigos[indiceAleatorio];
    // muestro en pantalla quien fue el elegido
    resultado.innerHTML = `<li>El amigo secreto es: <strong>${nombreSorteado}</strong></li>`;
}
