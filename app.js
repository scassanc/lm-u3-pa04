"use strict";

/*
  ==========================================================
  Gestor de calificaciones - Arrays
  Archivo: app.js (A COMPLETAR)
  ==========================================================
*/

/* ==========================================================
   1) ESTADO (array principal)
   ========================================================== */

/**
 * Array principal donde se almacenan todas las notas introducidas.
 * @type {number[]}
 */
const notas = [];
/**
 * Duración del mensaje de error
 * @type {number}
 */
const ERROR_MESSAGE_TIMEOUT = 2000;
/**
 * ID del timeout
 * @type {number | null}
 */
let timeoutId = null;

/* ==========================================================
   2) REFERENCIAS AL DOM
   ========================================================== */

/**
 * Referencia al input numérico donde se introduce la nota.
 * @type {HTMLInputElement}
 */
const $input = document.querySelector("#notaInput");
/**
 * Botón para añadir una nota.
 * @type {HTMLButtonElement}
 */
const $buttonAdd = document.querySelector("#btnAgregar");
/**
 * Botón para ordenar de menor a mayor.
 * @type {HTMLButtonElement}
 */
const $buttonOrderAsc = document.querySelector("#btnOrdenAsc");
/**
 * Botón para ordenar de mayor a menor.
 * @type {HTMLButtonElement}
 */
const $buttonOrderDesc = document.querySelector("#btnOrdenDesc");
/**
 * Botón para limpiar todas las notas.
 * @type {HTMLButtonElement}
 */
const $buttonClean = document.querySelector("#btnLimpiar");
/**
 * Lista (ul) donde se mostrarán las notas.
 * @type {HTMLUListElement}
 */
const $list = document.querySelector("#listaNotas");
/**
 * Párrafo donde se mostrará el resumen.
 * @type {HTMLParagraphElement}
 */
const $resume = document.querySelector("#txtResumen");
/**
 * Párrafo donde se mostrarán mensajes de error.
 * @type {HTMLParagraphElement}
 */
const $error = document.querySelector("#mensaje");

/* ==========================================================
   3) INICIALIZACIÓN (eventos)
   ========================================================== */

/**
 * Función principal de inicio: registra eventos y pinta el estado inicial.
 * @returns {void}
 */
function init() {
	// Registrar eventos de los botones
	$buttonAdd.addEventListener("click", agregarNota);
	$buttonOrderAsc.addEventListener("click", ordenarAsc);
	$buttonOrderDesc.addEventListener("click", ordenarDesc);
	$buttonClean.addEventListener("click", limpiarTodo);

	// Añadir evento al input para añadir en "Enter"
	$input.addEventListener("keydown", (event) => {
		if (event.key === "Enter") {
			agregarNota();
		}
	});
	// TODO: pintar el estado inicial (lista + resumen)
}

init();

/* ==========================================================
   4) FUNCIONALIDADES PRINCIPALES
   ========================================================== */

/**
 * Lee el valor del input, lo valida y si es correcto lo añade al array.
 * Después debe actualizar la interfaz.
 * @returns {void}
 */
function agregarNota() {
	// Leer el valor del input
	const markValue = $input.value;

	// Convertir el valor a numero
	const mark = Number(markValue);

	// Validar nota
	if (mark < 0 || mark > 10) {
		mostrarMensaje("Error: Debes de introducir una nota válida");
		return;
	}

	notas.push(mark);

	// Limpiar el input y devolver foco
	$input.value = "";
	$input.focus();

	render();
}

/**
 * Ordena el array de notas de menor a mayor y actualiza la interfaz.
 * @returns {void}
 */
function ordenarAsc() {
	notas.sort((a, b) => a - b);

	render();
}

/**
 * Ordena el array de notas de mayor a menor y actualiza la interfaz.
 * @returns {void}
 */
function ordenarDesc() {
	notas.sort((a, b) => b - a);

	render();
}

/**
 * Elimina todas las notas, reinicia la interfaz y deja el estado vacío.
 * @returns {void}
 */
function limpiarTodo() {
	notas.length = 0;

	render();
}

/* ==========================================================
   5) PINTADO DE LA INTERFAZ (render)
   ========================================================== */

/**
 * Actualiza completamente la interfaz:
 * - lista de notas
 * - resumen
 * @returns {void}
 */
function render() {
	pintarLista();
	pintarResumen();
}

/**
 * Pinta el contenido del array en la lista <ul>.
 * @returns {void}
 */
function pintarLista() {
	$list.textContent = "";

	const fragment = document.createDocumentFragment();

	for (const mark of notas) {
		const li = document.createElement("li");
		li.textContent = mark.toString();
		fragment.appendChild(li);
	}

	$list.appendChild(fragment);
}

/**
 * Pinta el resumen en txtResumen:
 * - total
 * - media
 * - máximo
 * - mínimo
 * - aprobados
 * - suspensos
 * @returns {void}
 */
function pintarResumen() {
	if (notas.length === 0) {
		$resume.textContent = "Aún no hay notas";
		return;
	}

	const total = notas.reduce((prev, mark) => prev + mark, 0);
	const average = total / notas.length;
	const max = Math.max(...notas);
	const min = Math.min(...notas);
	const passed = notas.reduce((prev, mark) => (mark >= 5 ? prev + 1 : prev), 0);
	const failed = notas.length - passed;
	// TODO: construir un texto resumen y asignarlo a txtResumen.textContent

	$resume.innerHTML = `
    Tienes un total de ${total}/${notas.length * 10}<br />
    Tienes una nota media de ${average}/10<br />
    Tu nota máxima es un ${max}/10<br />
    Tu nota mínima es un ${min}/10<br />
    Has aprobado ${passed} exámenes<br />
    Has suspendido ${failed} exámenes
  `;
}

/* ==========================================================
   7) MENSAJES DE ERROR (sin alert)
   ========================================================== */

/**
 * Muestra un mensaje temporal en la web.
 * Debe desaparecer automáticamente después de unos segundos.
 * @param {string} texto Mensaje a mostrar.
 * @returns {void}
 */
function mostrarMensaje(texto) {
	$error.textContent = texto;
	clearTimeout(timeoutId);
	timeoutId = setTimeout(limpiarMensaje, ERROR_MESSAGE_TIMEOUT);
}

/**
 * Borra el mensaje actual de error.
 * @returns {void}
 */
function limpiarMensaje() {
	$error.textContent = "";
}
