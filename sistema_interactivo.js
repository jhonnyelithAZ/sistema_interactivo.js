/**
 * SISTEMA INTERACTIVO DE MENSAJES
 * Autor: Jhonatan
 * Objetivo: Practicar variables, condicionales, prompt y alert
 */

// ===== TASK 1: CONFIGURACIÓN INICIAL =====
// Este archivo se ejecuta en navegador al abrir index.html
// También funciona en Node.js con: node sistema_interactivo.js

console.log("Sistema iniciado correctamente"); // console.log: muestra info en consola

// ===== FUNCIÓN PRINCIPAL =====
// Encerramos todo en una función para ejecutarla con el botón
function iniciarSistemaInteractivo() {
  
  // ===== TASK 2: ENTRADA DE DATOS DEL USUARIO =====
  // const: variable que no cambiará. Usamos camelCase: nombreUsuario
  const nombreUsuario = prompt("Por favor, ingresa tu nombre:"); // prompt: ventana para escribir
  
  // Validamos que el nombre no esté vacío
  if (!nombreUsuario || nombreUsuario.trim() === "") {
    console.error("Error: El nombre no puede estar vacío."); // console.error: muestra error en rojo
    alert("Error: Debes ingresar un nombre válido.");
    return; // return: corta la función aquí
  }
  
  // let: variable que sí puede cambiar. Pedimos edad como texto
  let edadUsuarioTexto = prompt(`Hola ${nombreUsuario}, ingresa tu edad:`);
  
  // Convertimos el texto a número con parseInt
  const edadUsuario = parseInt(edadUsuarioTexto); // parseInt: "18" → 18
  
  // ===== TASK 3: VALIDACIÓN DE LA EDAD =====
  // isNaN: "is Not a Number". True si NO es número
  if (isNaN(edadUsuario) || edadUsuario < 0) {
    // Si la edad no es número o es negativa, mostramos error
    console.error("Error: Por favor, ingresa una edad válida en números.");
    alert("Error: Por favor, ingresa una edad válida en números.");
    return; // Detenemos el programa
  }
  
  // Si llegamos aquí, los datos son válidos
  console.log(`Datos correctos: Nombre=${nombreUsuario}, Edad=${edadUsuario}`);
  
  // ===== TASK 4: CONDICIONALES Y MENSAJES DINÁMICOS =====
  // if / else if / else: ejecuta código según condiciones
  if (edadUsuario < 18) {
    // Template string con `` permite meter variables con ${}
    const mensajeMenor = `Hola ${nombreUsuario}, eres menor de edad. ¡Sigue aprendiendo y disfrutando del código!`;
    console.log(mensajeMenor); // Muestra en consola
    alert(mensajeMenor); // Muestra ventana emergente
  } else if (edadUsuario >= 18 && edadUsuario <= 65) {
    const mensajeAdulto = `Hola ${nombreUsuario}, eres mayor de edad. ¡Prepárate para grandes oportunidades en el mundo de la programación!`;
    console.log(mensajeAdulto);
    alert(mensajeAdulto);
  } else {
    // else: si no cumple ninguna condición anterior
    const mensajeMayor = `Hola ${nombreUsuario}, ¡qué genial que sigas interesado en programar! La edad es solo un número.`;
    console.log(mensajeMayor);
    alert(mensajeMayor);
  }
}

// ===== CONECTAR CON EL BOTÓN =====
// getElementById: busca el botón en el HTML
const botonIniciar = document.getElementById("btnIniciar");

// addEventListener: escucha el click y ejecuta la función
botonIniciar.addEventListener("click", iniciarSistemaInteractivo);

// Mensaje inicial en consola para verificar que cargó
console.log("Archivo sistema_interactivo.js cargado. Esperando click...");
