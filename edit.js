/* definimos las variables del html
las que vamos a querer que cambien */
const boton = document.getElementById('interruptor');
const cuerpo = document.body;
const sol = document.getElementById('icono-sol');
const luna = document.getElementById('icono-luna');
const mensaje = document.getElementById('mensaje');

// "addEventListener" sirve para detectar cuando se da click al boton
boton.addEventListener('click', () => {
    
    // "classList.toggle" agrega o quita la clase "modo-noche"
    cuerpo.classList.toggle('modo-noche');

    // "if" revisa si esta activa la clase modo-noche
    if (cuerpo.classList.contains('modo-noche')) {
        // "add" agrega la clase oculto
        sol.classList.add('oculto');
        // "remove" quita la clase oculto
        luna.classList.remove('oculto');
        
        // cambia el texto del boton
        boton.innerText = "Hacer de Dia"; 
        // cambia el mensaje
        mensaje.innerText = "Te ha hablado Dross y te deseo Buenas Noches";
        // muestra un mensaje en la consola
        console.log("Iniciando transición al anochecer..."); 
    } else {
        
        sol.classList.remove('oculto');
        luna.classList.add('oculto');
        
        boton.innerText = "Hacer de Noche";
        mensaje.innerText = "¡Buenos dias estrellitas, la tierra les dice hola!";
        console.log("Iniciando transición al amanecer...");
    }
});