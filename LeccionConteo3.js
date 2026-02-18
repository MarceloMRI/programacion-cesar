// LeccionConteo3.js
document.addEventListener('DOMContentLoaded', function() {
  // busca el primer <button> y le asigna el manejador de click
  document.querySelector('button').onclick = count;
});

let counter = 0;

function count() {
  counter++;                              // incrementa en 1 la variable counter
  document.querySelector('#counter').textContent = counter; // mejor usar textContent
  if (counter % 10 === 0) {               // si el resto de dividir por 10 es 0
    alert(`El conteo es ${counter}!`);
  }
}