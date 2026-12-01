
const dias = document.querySelectorAll(".dia");

const ventanaSorpresa = document.getElementById("ventana-sorpresa");
const tituloSorpresa = document.getElementById("titulo-sorpresa");
const contenidoSorpresa = document.getElementById("contenido-sorpresa");
const cerrarSorpresa = document.getElementById("cerrar-sorpresa");

const sorpresas = {
    1: "Holi cariño mio, ¡feliz inicio de mes corazon! prepare esto para ti para que cada dia que vayas abriendo cada mensaje sientas mi amor hacia a ti, espero con ansias k puedas llegar al final y k todo salga muy bien, te amo y te amo como no tienes idea, eres todo un sueño, mi sueño hecho realidad soy tan feliz de estar a tu lado y espero seguir cumpliendo muchos mas años a tu lado, te amo espero te guste.",
    2: "Me encanta cada momento que comparto contigo.",
    3: "Si me preguntaran cuál es mi lugar favorito, diria rapidamente que eres tu porque mi lugar favorito es estar contigo me encata abrazarte, tomar tu mano, mirarte, me encanta mirarte es k realmente eres tan hermosa y estoy completamente enamorada de ti, me gusta sentir que por unos momentos no necesito preocuparme por nada más. Ojalá pudiera guardar esos momentos en pequeños frascos y abrirlos cada vez que te extraño, pero por ahora me conformo con recordarlos y con saber que todavía nos esperan muchísimos más, quiero seguir encontrando mi lugar en tus brazos y se que muy pronto tu y yo compartiremos todos nuestros dias juntas. Te amo, corazón.",
    4: "Cariño: No sé si alguna vez te he agradecido lo suficiente por llegar a mi vida. Por quedarte, por permitirme conocerte de tantas maneras, por compartir conmigo tus días, tus pensamientos, tus sueños y hasta esas pequeñas cosas que quizá para ti no significan mucho, pero para mí terminan siendo recuerdos que guardo con muchísimo cariño. Me gusta saber que, entre tantas personas, coincidimos tú y yo. Que hoy puedo llamarte mi novia, mi amor y mi compañera. Gracias por existir y por hacer que mi vida tenga tantas cosas bonitas que antes ni siquiera imaginaba. Te amo muchísimo.",
    5: "Gracias por hacer mis días más bonitos.",
    6: "Quiero seguir creando recuerdos a tu lado.",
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
    18: "YA TENEMOS UN AÑO SIENDO NOVIAAAAS Te amo te amo te amo te amo te amo te mao te amo te amo te amo te amooooooooo jsjsjs, bno hoy paso a recordarte algunas cositas que me gustan muchísimo de ti. Para empezar me gustan, me encantaaaan tus pecas, tus manos, tu sonrisa, tu manera de mirarme con esos hermosos ojos k tienes, la manera en que buscas cada momento para ponerme nerviosa, me encanta verte cuando estas emocionada por algo k te gusta, cuando me cuentas cosas y hasta cuando haces alguna tontería y terminas haciéndome reír, me encantan tu labios y lo suabes k son mientras me besas, realmente aveces me cuestiono pq me tienes k gustar tanto, despues recuerdo todo lo que haces por mi y todo el amor k me das y amo realmente amo estar enamorada de ti, me gusta abrazarte mientras dormimos y k tu me abraces, me siento tan segura en tus brazos, es tan comodo estar entre tus brazos k me quedo dormida completamente en un instante, me gusta mucho tu aroma y eso lo sabes perfectamente, me encanta la suavidad de tu piel, me encanta cuando me haces cosquillas aunque aveces ya no aguante, me gusta estar haci contigo y pasar mi tiempo a tu lado, gracias por todo amor mio, Te amo",
    19: "",
    20: "",
    21: "Gracias por cada abrazo, beso y sonrisa.",
    22: "",
    23: "Qué bonito es coincidir contigo en esta vida.",
    24: ""
};

// ABRIR LAS SORPRESAS
dias.forEach((dia) => {
    dia.addEventListener("click", () => {
        const numeroDia = dia.dataset.day;

        tituloSorpresa.textContent = `🎁 Día ${numeroDia} 🎁`;
        contenidoSorpresa.textContent = sorpresas[numeroDia];

        ventanaSorpresa.style.display = "flex";
    });
});

// CERRAR LA VENTANA DE SORPRESAS
cerrarSorpresa.addEventListener("click", () => {
    ventanaSorpresa.style.display = "none";
});

// CERRAR AL HACER CLIC FUERA DE LA VENTANA
ventanaSorpresa.addEventListener("click", (evento) => {
    if (evento.target === ventanaSorpresa) {
        ventanaSorpresa.style.display = "none";
    }
});

// MÚSICA DE FONDO
const musica = document.getElementById("musica-fondo");
const botonMusica = document.getElementById("boton-musica");

// VOLUMEN BAJITO
musica.volume = 0.25;

// REPRODUCIR Y PAUSAR
botonMusica.addEventListener("click", () => {
    if (musica.paused) {
        musica.play()
            .then(() => {
                botonMusica.textContent = "♫ Pausar música";
            })
            .catch((error) => {
                console.error("No se pudo reproducir la música:", error);
            });
    } else {
        musica.pause();
        botonMusica.textContent = "♫ Música";
    }
});
