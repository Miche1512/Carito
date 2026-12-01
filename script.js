
const dias = document.querySelectorAll(".dia");

const ventanaSorpresa = document.getElementById("ventana-sorpresa");
const tituloSorpresa = document.getElementById("titulo-sorpresa");
const contenidoSorpresa = document.getElementById("contenido-sorpresa");
const cerrarSorpresa = document.getElementById("cerrar-sorpresa");

const mensajeBloqueado = document.getElementById("mensaje-bloqueado");
const cerrarMensaje = document.getElementById("cerrar-mensaje");

const botonCancionDia2 = document.getElementById("boton-cancion-dia2");
const musicaDia2 = document.getElementById("musica-dia2");

const botonCancionDia5 = document.getElementById("boton-cancion-dia5");
const musicaDia5 = document.getElementById("musica-dia5");

const botonPlaylistDia6 = document.getElementById("boton-playlist-dia6");

const musica = document.getElementById("musica-fondo");
const botonMusica = document.getElementById("boton-musica");

let reanudarMusicaFondo = false;
let cancionActual = null;
let botonActual = null;

// MENSAJES DE LAS SORPRESAS
const sorpresas = {
    1: "Holi cariño mio, ¡feliz inicio de mes corazon! prepare esto para ti para que cada dia que vayas abriendo cada mensaje sientas mi amor hacia a ti, esta carta va a ser un tipo SE QUE ESTAS DORMIDA PERO... quiero que sepas lo mucho k te amo y que en todo momento estas en mi mente amor mio, me encanta escucharte dormir, te escuchas tan linda ademas de que es una forma de sentirte cerca de mi, ademas de que cada llamada que hacemos por alguna razon me ayuda a dormir pq cuando no hacemos llamada no puedo dormir o c me dificulta dormir luego, necesito saber que estas conmigo atravez de la llamada, pero meno jsjs prepare todo esto para ti, pq quiero que te sientas amada cada dia por mi, ademas de que no todos los dias puedo estar contigo, busque una forma de poder hacer especial este mes y encontre esto, ademas de que la vdd c me dificulta un poco crear esta pagina creeme que ahorita k son las 12 de la noche ando peleandome para que esto salga a la perfeccion, pq quiero hacer de todos estos dias algo especial, ademas amor mio quiero k te des cuenta k nadie te va a amar como yo lo hago, yo voy a esforzarme cada dia para poder demostrarte todo mi amor, pq no quiero k llegues a aburrirte de mi y puede k se escuche un poco obsesivo? (no recuerdo la palabra correcta jajaj) quiero k te des cuenta k ndie mas podra amarte tanto como yo lo hago, en fin cada casilla se abrira de acuerdo al dia haci k no puedes abrir todas de un jalón jaja te va a tocar abrir cada casilla durante los 24 dias, espero te guste cada pequeña cosa que prepare para ti, te amo cariño mio, nos vemos en el dia 2 ",

    2: "Recuerdas la canción? es obvio k si jaja bno esta canción se me hizo algo especial para nosotras dos, se como empezo todo lo nuestro y de alguna u otra forma estuvo mal lo que hicimos, aun haci no me arrepiento pq todo eso me llevo a estar con el amor de mi vida osea tu, bno en ese momento eramos Secreto de Amor jsjs y... para ser sincera en esa epoca no me gustaba del todo estar escondiendonos pq yo queria k todos se enteraran de que estabamos juntas, para haci yo poder tenerte para mi sola y como ya sabes tambien en ese tiempo la vdd no me creia nd, si yo pudiera contarle todo lo k pasamos a mi yo de ese momento, un momento antes de k me hablaras, no me creeria absolutamente nd, pq para mi eras alguien inalcanzable, alguien que jamas se iba a fijar en alguien como yo, tambien en ese entonces solo podia verte de lejos y te veias de una manera tan seria y ruda, pero una vez conociendote y pasar mis dias a tu lado me di cuenta k de seria y ruda no tienes nd, puede k si un poco pero conmigo no, eres absolutamnete lo contrario, eres una niña tan adorable y tan tierna, me encanto descubrir esa parte de ti, buenoo regresando al tema jaja esta cancion cada que la escucho siempre terminas en mi mente, tambien se vienen esos recuerdos de cuando estabas aun en la uni y aqui en xico, cuando te admiraba a lo lejos deseando poder besarte delante de todos, cuando cruzabamos miradas y yo con una pequeña mirada me ponia nerviosa (aun me pones nerviosa) y pues nc esta canción me hace recordar muchas cosas pero todos esos pensamientos te pertenencen. Nos vemos en el siguiente dia cariño, Te amo amor mio ",

    3: "Si me preguntaran cuál es mi lugar favorito, diria rapidamente que eres tu porque mi lugar favorito es estar contigo me encata abrazarte, tomar tu mano, mirarte, me encanta mirarte es k realmente eres tan hermosa y estoy completamente enamorada de ti, me gusta sentir que por unos momentos no necesito preocuparme por nada más. Ojalá pudiera guardar esos momentos en pequeños frascos y abrirlos cada vez que te extraño, pero por ahora me conformo con recordarlos y con saber que todavía nos esperan muchísimos más, quiero seguir encontrando mi lugar en tus brazos y se que muy pronto tu y yo compartiremos todos nuestros dias juntas. Te amo corazón. Nos vemos mñn.",

    4: "Cariño: No sé si alguna vez te he agradecido lo suficiente por llegar a mi vida. Por quedarte, por permitirme conocerte de tantas maneras, por compartir conmigo tus días, tus pensamientos, tus sueños y hasta esas pequeñas cosas que quizá para ti no significan mucho, pero para mí terminan siendo recuerdos que guardo con muchísimo cariño. Me gusta saber que, entre tantas personas, coincidimos tú y yo. Que hoy puedo llamarte mi novia, mi amor y mi compañera. Gracias por existir y por hacer que mi vida tenga tantas cosas bonitas que antes ni siquiera imaginaba. Te amo muchísimo. Nos vemos mñn cariño",

    5: "TE QUIERO - HOMBRES G ahhhhhhh amo esta canción sabes pq? esta canción fue cuando te escuche casi por primera vez cantar y sabes perfectamente k yo amo demaciado escucharte cantar, tienes una voz tan dulce y hermosa, me encanta el tono de tu voz y cuando cantas ahhhh te amooo, muero de amor por ti, es k amor mio eres tan perfectaaaa, tan pero tan perfecta k por eso me enojo cuando dices k no pq realmente eres tan perfecta, tan extraordinaria y absolutamente hermosa, quien no podria enamorarse de ti? me encantas, ya hazme un cover de ti cantando esta canci'on por favor, lo necesito con urgenciaa, TE AMOOOOOOOOOOOOOOO. Nos vemos en el siguiente dia.",

    6: "Esta vez tengo una sorpresa para ti, hice esta pequeña playlist con canciones k me recuerdan a ti, podemos hacer nuestra playlist mientras pasen los dias y tomar una de esas canciones como nuestra. Espero te guste, Te amoooooo. Nos vemos mñn",

    7: "",

    8: "Hoy quiero contarte algo, sabias que eres la primera en llamarme Cariño? bno ese apodo le tome mucho cariño jsjs nc pero para mi se escucha tan bonito y me encanta, me encanta saber que eres tu quien me llama haci y realmente quisiera que solamente seas tu quien me llame haci, el futuro no esta del todo planeado, pero ay algo de lo k estoy segura quiero que tu permanezcas en mi futuro y en mi presente, contigo eh aprendido muchas cosas me has enseñado tanto y realmente estoy agradecida de que estes en mi vida, Contigo realmente quiero k funcione y quiero formar una familia, pero por ahora si somos una familia, una familia pequeña en la que consiste en nosotras dos y la niña, aun haci yo soy inmensamente feliz. Te amo cariño",

    9: "",

    10: "Hoy quiero recordarte que no solamente te amo, también te admiro, admiro tu esfuerzo, tus ganas de salir adelante, la manera en que persigues tus objetivos y esa parte de ti que quizá no siempre muestras, pero que sé que existe y que lucha incluso cuando las cosas no son sencillas, no necesitas ser perfecta, ni tener todo resuelto, ni demostrarme constantemente que puedes con todo, para mí eres valiosa incluso en tus días difíciles, incluso cuando estás cansada, incluso cuando no sabes qué hacer, cuando sientes que tu dia a sido estresante o k te sientas decaida, quiero k recuerdes k yo aqui siempre estare apoyandote y k hay una personita que siempre te tiene en mente y siempre va a estar preocupada por ti, quiero tambien que tengas en cuenta que estoy inmensamente orgullosa de ti y que me encanta la mujer que eres y la que estás construyendo. Te amo amorcito",

    11: "",
    12: "",
    13: "Me encanta ser tu persona.",
    14: "Cada día encuentro una razón más para amarte.",
    15: "",
    16: "Eres mi regalo favorito.",
    17: "Quiero vivir muchísimas Navidades contigo.",

    18: "YA TENEMOS UN AÑO SIENDO NOVIAAAAS Te amo te amo te amo te amo te amo te mao te amo te amo te amo te amooooooooo jsjsjs, bno hoy paso a recordarte algunas cositas que me gustan muchísimo de ti. Para empezar me gustan, me encantaaaan tus pecas, tus manos, tu sonrisa, tu manera de mirarme con esos hermosos ojos k tienes, la manera en que buscas cada momento para ponerme nerviosa, me encanta verte cuando estas emocionada por algo k te gusta, cuando me cuentas cosas y hasta cuando haces alguna tontería y terminas haciéndome reír, me encantan tu labios y lo suabes k son mientras me besas, realmente aveces me cuestiono pq me tienes k gustar tanto, despues recuerdo todo lo que haces por mi y todo el amor que me das y amo realmente amo estar enamorada de ti, me gusta abrazarte mientras dormimos y k tu me abraces, me siento tan segura en tus brazos, es tan comodo estar entre tus brazos k me quedo dormida completamente en un instante, me gusta mucho tu aroma y eso lo sabes perfectamente, me encanta la suavidad de tu piel, me encanta cuando me haces cosquillas aunque aveces ya no aguante, me gusta estar haci contigo y pasar mi tiempo a tu lado, gracias por todo amor mio, Te amo",

    19: "",
    20: "",
    21: "Gracias por cada abrazo, beso y sonrisa.",
    22: "",
    23: "Qué bonito es coincidir contigo en esta vida.",
    24: ""
};

// VOLUMEN DE LA MÚSICA DE FONDO
musica.volume = 0.25;

// COMPROBAR SI EL DÍA YA ESTÁ DISPONIBLE
function diaEstaDisponible(numeroDia) {
    const fechaActual = new Date();

    const mesActual = fechaActual.getMonth();
    const diaActual = fechaActual.getDate();

    // El calendario solamente funciona durante diciembre
    if (mesActual !== 11) {
        return false;
    }

    // Los días anteriores y el día actual están disponibles
    return numeroDia <= diaActual;
}

// DETENER CUALQUIER CANCIÓN ESPECIAL
function detenerCancionEspecial(reanudarFondo = true) {
    if (cancionActual) {
        cancionActual.pause();
        cancionActual.currentTime = 0;
    }

    if (botonActual) {
        botonActual.textContent = "♫ Reproducir canción";
    }

    cancionActual = null;
    botonActual = null;

    if (reanudarFondo && reanudarMusicaFondo) {
        musica.play()
            .then(() => {
                botonMusica.textContent = "♫ Pausar música";
            })
            .catch(error => {
                console.error("No se pudo reanudar la música:", error);
            });
    }

    reanudarMusicaFondo = false;
}

// ABRIR LAS SORPRESAS
dias.forEach((dia) => {
    dia.addEventListener("click", () => {

        const numeroDia = Number(dia.dataset.day);

        // REVISAR SI EL DÍA YA SE PUEDE ABRIR
        if (!diaEstaDisponible(numeroDia)) {
            mensajeBloqueado.style.display = "flex";
            return;
        }

        detenerCancionEspecial(true);

        tituloSorpresa.textContent = `🎁 Día ${numeroDia} 🎁`;
        contenidoSorpresa.textContent = sorpresas[numeroDia] ?? "";

        // OCULTAR TODOS LOS BOTONES ESPECIALES
        botonCancionDia2.style.display = "none";
        botonCancionDia5.style.display = "none";
        botonPlaylistDia6.style.display = "none";

        // MOSTRAR EL BOTÓN CORRESPONDIENTE
        if (numeroDia === 2) {
            botonCancionDia2.style.display = "inline-block";
        }

        if (numeroDia === 5) {
            botonCancionDia5.style.display = "inline-block";
        }

        if (numeroDia === 6) {
            botonPlaylistDia6.style.display = "inline-block";
        }

        ventanaSorpresa.style.display = "flex";
    });
});

// CERRAR MENSAJE DE DÍA BLOQUEADO
cerrarMensaje.addEventListener("click", () => {
    mensajeBloqueado.style.display = "none";
});

// CERRAR MENSAJE BLOQUEADO AL HACER CLIC FUERA
mensajeBloqueado.addEventListener("click", (evento) => {
    if (evento.target === mensajeBloqueado) {
        mensajeBloqueado.style.display = "none";
    }
});

// FUNCIÓN PARA REPRODUCIR CANCIONES
function reproducirCancion(cancion, boton) {

    if (cancionActual === cancion && !cancion.paused) {
        detenerCancionEspecial(true);
        return;
    }

    if (cancionActual) {
        detenerCancionEspecial(false);
    }

    // RECORDAR SI LA MÚSICA DE FONDO ESTABA SONANDO
    reanudarMusicaFondo = !musica.paused;

    // PAUSAR MÚSICA DE FONDO
    musica.pause();
    botonMusica.textContent = "♫ Música";

    cancionActual = cancion;
    botonActual = boton;

    cancion.play()
        .then(() => {
            boton.textContent = "♫ Pausar canción";
        })
        .catch(error => {
            console.error("No se pudo reproducir la canción:", error);
            cancionActual = null;
            botonActual = null;
            reanudarMusicaFondo = false;
            boton.textContent = "♫ Reproducir canción";
        });
}

// BOTÓN DE LA CANCIÓN DEL DÍA 2
botonCancionDia2.addEventListener("click", () => {
    reproducirCancion(musicaDia2, botonCancionDia2);
});

// BOTÓN DE LA CANCIÓN DEL DÍA 5
botonCancionDia5.addEventListener("click", () => {
    reproducirCancion(musicaDia5, botonCancionDia5);
});

// CUANDO TERMINA LA CANCIÓN DEL DÍA 2
musicaDia2.addEventListener("ended", () => {
    if (cancionActual === musicaDia2) {
        detenerCancionEspecial(true);
    }
});

// CUANDO TERMINA LA CANCIÓN DEL DÍA 5
musicaDia5.addEventListener("ended", () => {
    if (cancionActual === musicaDia5) {
        detenerCancionEspecial(true);
    }
});

// CERRAR LA VENTANA DE SORPRESAS
function cerrarVentanaSorpresa() {
    detenerCancionEspecial(true);
    ventanaSorpresa.style.display = "none";
}

cerrarSorpresa.addEventListener("click", cerrarVentanaSorpresa);

// CERRAR AL HACER CLIC FUERA DE LA VENTANA
ventanaSorpresa.addEventListener("click", (evento) => {
    if (evento.target === ventanaSorpresa) {
        cerrarVentanaSorpresa();
    }
});

// MÚSICA DE FONDO
botonMusica.addEventListener("click", () => {

    // EVITAR REPRODUCIR LA MÚSICA DE FONDO
    // MIENTRAS SUENA UNA CANCIÓN ESPECIAL
    if (cancionActual && !cancionActual.paused) {
        return;
    }

    if (musica.paused) {
        musica.play()
            .then(() => {
                botonMusica.textContent = "♫ Pausar música";
            })
            .catch(error => {
                console.error("No se pudo reproducir la música:", error);
            });
    } else {
        musica.pause();
        botonMusica.textContent = "♫ Música";
    }
});
