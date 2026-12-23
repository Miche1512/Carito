const dias = document.querySelectorAll(".dia");

const ventanaSorpresa = document.getElementById("ventana-sorpresa");
const tituloSorpresa = document.getElementById("titulo-sorpresa");
const contenidoSorpresa = document.getElementById("contenido-sorpresa");
const cerrarSorpresa = document.getElementById("cerrar-sorpresa");

const indicacionCorazon = document.getElementById("indicacion-corazon");
const botonCorazonRevelar = document.getElementById("boton-corazon-revelar");

const mensajeBloqueado = document.getElementById("mensaje-bloqueado");
const cerrarMensaje = document.getElementById("cerrar-mensaje");

const musicaDia2 = document.getElementById("musica-dia2");
const musicaDia5 = document.getElementById("musica-dia5");
const musicaDia11 = document.getElementById("musica-dia11");
const musicaDia14 = document.getElementById("musica-dia14");
const musicaDia21 = document.getElementById("musica-dia21");
const musicaDia23 = document.getElementById("musica-dia23");
const musicaDia24 = document.getElementById("musica-dia24");

const imagenDia11 = document.getElementById("imagen-dia11");
const botonDescargarDia11 = document.getElementById("boton-descargar-dia11");
const imagenDia13 = document.getElementById("imagen-dia13");
const imagenDia14 = document.getElementById("imagen-dia14");

const galeriaDia23 = document.getElementById("galeria-dia23");
const galeriaDia24 = document.getElementById("galeria-dia24");
const textoDia23Dibujos = document.getElementById("texto-dia23-dibujos");
const textoDia24Fotos = document.getElementById("texto-dia24-fotos");

const botonPlaylistDia6 = document.getElementById("boton-playlist-dia6");
const botonPlaylistDia22 = document.getElementById("boton-playlist-dia22");

const imagenCuponDia9 = document.getElementById("imagen-cupon-dia9");
const textoCuponDia9 = document.getElementById("texto-cupon-dia9");
const botonDescargarCupon = document.getElementById("boton-descargar-cupon");

const musica = document.getElementById("musica-fondo");
const botonMusicaFondo = document.getElementById("boton-musica-fondo");

let cancionActual = null;
let mensajeRevelado = false;
let diaActual = null;
let reanudarMusicaFondo = false;


// MENSAJES DE LAS SORPRESAS
const sorpresas = {

    1: "Holi cariño mio, ¡feliz inicio de mes corazón! prepare esto para ti para que cada dia que vayas abriendo cada mensaje sientas todo mi amor hacia a ti, esta carta va a ser un tipo SE QUE ESTAS DORMIDA PERO... pero quiero que sepas lo mucho k te amo y que en todo momento estas en mi mente amor mio, me encanta escucharte dormir, te escuchas tan linda para mi es una forma de sentirte cerca de mi, cada llamada que hacemos por las noches por alguna razon me ayuda a dormir, pq cuando no hacemos llamada no puedo dormir o se me dificulta dormirme luego, necesito saber que estas conmigo atravez de la llamada, pero meno jsjs prepare todo esto para ti, pq quiero que te sientas amada cada dia por mi, porque no todos los dias puedo estar contigo, haci que busque una forma de poder hacer especial este mes y encontre esto,empece a crear la pagina sabiendo k se me iba a dificultar un poco pero eso no va a ser obstaculo para poder hacer especial estos dias, creeme que ahorita k son las 12 de la noche ando peleandome para que esto salga a la perfeccion, quiero hacer de todos estos dias algo especial, amor mio quiero k te des cuenta k nadie te va a amar como yo lo hago, yo voy a esforzarme cada dia para poder demostrarte todo mi amor, pq no quiero k llegues a aburrirte de mi y puede k se escuche un poco obsesivo? (no recuerdo la palabra correcta jajaj) quiero k te des cuenta k ndie mas podra amarte tanto como yo lo hago, en fin cada casilla se abrira de acuerdo al dia haci k no puedes abrir todas de un jalón jaja te va a tocar abrir cada casilla durante los 24 dias, espero te guste cada pequeña cosa que prepare para ti, te amo cariño mio, nos vemos en el dia 2 ",

    2: "Recuerdas la canción? es obvio k si jaja bno esta canción se me hizo algo especial para nosotras dos, se como empezo todo lo nuestro y de alguna u otra forma estuvo mal lo que hicimos, aun haci no me arrepiento pq todo eso me llevo a estar con el amor de mi vida osea tu, bno en ese momento eramos Secreto de Amor jsjs y... para ser sincera en esa epoca no me gustaba del todo estar escondiendonos pq yo queria k todos se enteraran de que estabamos juntas, para haci yo poder tenerte para mi sola y como ya sabes tambien en ese tiempo la vdd no me creia nd de lo k estaba pasando para mi era un sueño, mas bien sigue siendo un sueño, si yo pudiera contarle todo lo k pasamos a mi yo de ese momento, un momento antes de k me hablaras, no me creeria absolutamente nd, pq para mi eras alguien inalcanzable, alguien que jamas se iba a fijar en alguien como yo, tambien en ese entonces solo podia verte de lejos y te veias de una manera tan seria y ruda, pero una vez conociendote y pasar mis dias a tu lado me di cuenta k de seria y ruda no tienes nd, puede k si un poco pero conmigo no, eres absolutamnete lo contrario, eres una niña tan adorable y tan tierna, me encanto descubrir esa parte de ti, buenoo regresando al tema jaja esta cancion cada que la escucho siempre terminas en mi mente, tambien se vienen esos recuerdos de cuando estabas aun en la uni y aqui en xico, cuando te admiraba a lo lejos deseando poder besarte delante de todos, cuando cruzabamos miradas y yo con una pequeña mirada tuya me ponia nerviosa (aun me pones nerviosa) y pues nose esta canción me hace recordar muchas cosas pero todos esos pensamientos te pertenencen y me alegra tanto de que ya no seas mi Secreto de Amor. Nos vemos en el siguiente dia cariño, Te amo amor mio ",

    3: "Si me preguntaran cuál es mi lugar favorito, diria rapidamente que eres tu porque mi lugar favorito es estar contigo me encata abrazarte, tomar tu mano, mirarte, me encanta mirarte es k realmente eres tan hermosa y estoy completamente enamorada de ti, me gusta sentir que por unos momentos no necesito preocuparme por nada más. Ojalá pudiera guardar esos momentos en pequeños frascos y abrirlos cada vez que te extraño, pero por ahora me conformo con recordarlos y con saber que todavía nos esperan muchísimos más, quiero seguir encontrando mi lugar en tus brazos y se que muy pronto tu y yo compartiremos todos nuestros dias juntas. Te amo corazón. Nos vemos mñn.",

    4: "Cariño: No sé si alguna vez te he agradecido lo suficiente por llegar a mi vida. Por quedarte, por permitirme conocerte de tantas maneras, por compartir conmigo tus días, tus pensamientos, tus sueños y hasta esas pequeñas cosas que quizá para ti no significan mucho, pero para mí terminan siendo recuerdos que guardo con muchísimo cariño. Me gusta saber que, entre tantas personas, coincidimos tú y yo. Que hoy puedo llamarte mi novia, mi amor y mi compañera. Gracias por existir y por hacer que mi vida tenga tantas cosas bonitas que antes ni siquiera imaginaba. Te amo muchísimo. Nos vemos mñn cariño",

    5: "TE QUIERO - HOMBRES G ahhhhhhh amo esta canción sabes pq? esta canción fue cuando te escuche casi por primera vez cantar y sabes perfectamente k yo amo demaciado escucharte cantar, tienes una voz tan dulce y hermosa, me encanta el tono de tu voz y cuando cantas ahhhh te amooo, muero de amor por ti, es k amor mio eres tan perfectaaaa, tan pero tan perfecta k por eso me enojo cuando dices k no pq realmente eres tan perfecta, tan extraordinaria y absolutamente hermosa, quien no podria enamorarse de ti? me encantas, ya hazme un cover de ti cantando esta canci'on por favor, lo necesito con urgenciaa, TE AMOOOOOOOOOOOOOOO. Nos vemos en el siguiente dia.",

    6: "Esta vez tengo una sorpresa para ti, hice esta pequeña playlist con canciones k me recuerdan a ti, podemos hacer nuestra playlist mientras pasen los dias y tomar una de esas canciones como nuestra. Espero te guste, Te amoooooo. Nos vemos mñn",

    7: "Hay tantas cosas que quiero vivir contigo que a veces no sé por dónde comenzar. Quiero conocer lugares a tu lado, tomar fotografías de nuestros días, probar comidas nuevas, reírnos por cosas tontas, acompañarte en tus logros y estar contigo cuando las cosas no salgan como esperábamos. Quiero que tengamos historias que dentro de muchos años podamos recordar y decir: ¿te acuerdas de cuando hicimos aquello? No espero que todos nuestros días sean perfectos, pero sí deseo que podamos seguir eligiéndonos, aprendiendo y construyendo algo bonito. Tengo muchos sueños, y qué bonito es que en tantos de ellos aparezcas tú.",

    8: "Hoy quiero contarte algo, sabias que eres la primera en llamarme Cariño? bno ese apodo le tome mucho cariño jsjs nc pero para mi se escucha tan bonito y me encanta, me encanta saber que eres tu quien me llama haci y realmente quisiera que solamente seas tu quien me llame haci, el futuro no esta del todo planeado, pero ay algo de lo k estoy segura quiero que tu permanezcas en mi futuro y en mi presente, contigo eh aprendido muchas cosas me has enseñado tanto y realmente estoy agradecida de que estes en mi vida, Contigo realmente quiero k funcione y quiero formar una familia, pero por ahora si somos una familia, una familia pequeña en la que consiste en nosotras dos y la niña, aun haci yo soy inmensamente feliz. Te amo cariño",

    9: "",

    10: "Bienvenida al dia 10, hoy paso a decirte unas cositas, bien te confieso k es la primera vez k siento muchas emociones con una persona, es la primera vez k realmente siento k estoy amando y recibiendo mucho mucho amor, por primera vez me siento tan amada y haci como yo me siento amada espero k tu tambien te sientas amada por mi. Me encanta probar muchas cosas contigo, incluso cuando hacemos el aloviu jsjs es k amoor, lo haces tan bieeen y tu te vez taan bien, cada que c me vienen todos los flashback de lo k hemos hecho me hace sentir cositas de mujer JAJA, a lo k voy es k solo contigo siento una gran conexión y un gran amor, no importa en la situacion k estemos en todo momento siento todo tu amor hacia a mi, ya sea comiendo, mientras caminamos, cuando solo estamos acostadas, cuando estamos durmiendo, cuando estamos haciendo el aloviu e incluso sin estar haciendo nd, me siento tan protegida y amada por ti. Gracias por amarme tanto.",

    11: "Dibujito para mi bonita, quise hacer k fueramos nosotras, espero te guste. Te amoooo",

    12: "Holi mi vida, hasta ahora solo te digo lo mucho k te amo y demas, hoy quiero decirte Gracias, Gracias por estar conmigo en mis momento donde aveces siento k mi mundo c me va abajo, gracias por todo el apoyo k me das, por ser tan atenta conmigo y por siempre darme mi lugar, gracias por todo el amor k me das, pq me sigues amando con tanta intensidad todos los dias, no importa si uno de esos dias haya sido muy agotador, me sigues amando con tanta intensidad, gracias por querer siempre solucionar las cosas entre nosotras cada que tenemos un mal entendido y no solo hacer como si nd, gracias por siempre comunicarte conmigo, gracias por cada detalle k me das, gracias por siempre consentirme, gracias por presentarme a tu familia y hacerme parte de ella. Simplemente Gracias amor mio, Gracias por compartir tu vida con la mia, Te amooo.",

    13: "Para este dia vas a tener un deseo, Me vas a decir una cosa que quieras de mi para ti, no importa k sea amor yo lo hare, lo prometo, solo pidemelo.\n\nEsto deseo solo es para el dia de hoy, haci k me lo tienes k decir justamente hoy.",

    14: "Mañana hacemos un año, un año de ser novias y no sabes lo mucho k me emociona, esta es la primera foto k tenemos siendo pareja, recuerdas el dia? ese dia se nos acercaron unas niñas y nos empezaron a hacer burla, despues les pediste k nos tomaran una foto, talvez ese dia no fue como lo planeaste, pero aun haci para mi fue algo sumamente especial, pq por fin nos convertimos en nosotras, porfin podia presumirte y decirle a todos k tu y yo somos novias, ese dia sinceramente queria llorar y estaba muy muy nerviosa, pero todos esos nervios se fueron poco a poco cuando me besaste, al menos no sucedio como nuestro primer beso jsjs que ese dia si estaba super nerviosa y no me salia ni una sola palabra, segun tu para k se me fueran los nervios me besaste pero solo me puse mucho mas nerviosa, pero bno para mi ese dia fue tan especial y tan lindo, ese dia me la pase muy muy bien contigo (todos los dias) y pues nd solo te doy las gracias por elegirme como tu novia",

    15: "HOLI MI VIDA HERMOSA estamos haciendo UN AÑO ahhh no sabes lo feliz k soy. Un año de ser novias, un año de poder llamarte mi amor y de tener la dicha de compartir contigo tantas cosas que la vdd jamás pensé que llegaría a significar tanto para mí. No sé exactamente cómo comenzar esta carta, porque siento que un año puede parecer poco cuando lo comparas con toda una vida, pero para mí ha sido suficiente para descubrir lo mucho que puedo amar a una persona, lo mucho que puede significar su presencia y lo bonito que es encontrar a alguien con quien deseas compartir tus días. A veces recuerdo cómo comenzó todo, como solo nos podiamos ver de lejos, como nuestras vidas fueron tomando caminos que de alguna manera terminaron acercándonos. Y aunque nuestra historia no comenzo de una manera más sencilla, hoy no quiero quedarme unicamente en como llegamos aqui, sino en todo lo que hemos decidido construir desde que somos nosotras y aoesar de que también hemos tenido momentos difíciles, días en los que la distancia pesa, momentos en los que hemos tenido que aprender a entendernos, a hablar, a escucharnos y a encontrar la manera de resolver las cosas juntas, también hemos tenido tantos momentos bonitos que quisiera poder guardarlos todos en un lugar donde nunca se pierdan. Gracias amor mio por permitirme amarte, gracias por cada abrazo, cada beso, cada risa, cada detalle y cada momento en el que me has permitido formar parte de tu vida, gracias por confiar en mi, por compartir tus dias conmigo y por hacerme sentir que este amor tambien puede convertirse en un hogar, gracias por todo amor mio. Quiero seguir siendo tu novia y en un futuro ser tu esposa, tambien quiero formar una familia, deseotanto eso contigo, nose como expresarme correctamente y como demostrarte lo mucho que te amo, pero espero que con todas mis palabras te des cuenta de todo el amor que siento por ti. Haci mismo quiero que sepas que estoy muy orgullosa de ti, estoy tan orgullosa de la mujer que eres. me creerias si te dijera que en este momento en el que estoy escribiendo esto estoy llorando? pues haci es estuve llorando, pq me haces tan feliz, Carol, Carolina realmente me haces muy feliz, nose como poder explicarte lo mucho k me haces feliz y te amo con toda mi alma, quisiera k hubiera otra forma de demostrarte mi amor k con un simple 'Te amo'. Quiero que contigo funcione, quiero formar mi futuro a tu lado, pq tu ya eres mi familia. Te amo muchas gracias por este increible año a tu lado ",

    16: "Holi amor mioooo, ya tenemos un añito y un día jsjsjs. ¿Puedes creerlo? Un año juntas, amor. La verdad es que todavía me emociona mucho pensar en todo lo que hemos vivido y en que seguimos aquí, eligiéndonos y queriéndonos cada día más. Me hace muy feliz poder compartir mi vida contigo y saber que todavía nos quedan muchísimas cosas por vivir.\n\nY por cierto, cuando nos veamos vas a tener un regalito de mi parte, espero que te guste mucho porque lo preparé pensando en ti y con mucho cariño. No te voy a decir qué es porque ya lo descubrirás JAJAJA.\n\nNos vemos alratito cuando llegue a México, ya quiero verte, abrazarte y llenarte de besitos. Te amo muchísimo, mi niña bonita. ❤️",

    17: "Holi, mi amorrr. Oyeee, ¿te gustó el regalito que hice para ti? Fue algo muy pequeño, pero todo lo hice con mucho, mucho amor. Sé que quizás no fue la gran cosa, pero de verdad espero que te haya gustado, porque lo hice pensando en ti y en lo bonito que es poder darte aunque sea un detallito.\n\nNo sabes lo feliz que me hace poder estar contigo estos días. Me encanta tenerte cerquita, abrazarte, dormir contigo y sentirte calientita a mi lado. Son cositas que para mí significan muchísimo y que quisiera poder repetir todos los días.\n\nGracias por recibir mis detallitos y sobre todo por hacerme tan feliz. Te amo, cariño mío. ❤️",

    18: "Holaaa, mi amor. ¿Sabes qué es algo que me gusta mucho de estar contigo? Que hasta las cosas más sencillas se vuelven especiales. Me gusta caminar contigo, comer contigo, molestarte, hacerte reír y hasta quedarnos sin hacer nada. Me gusta observarte cuando estás distraída y pensar lo bonita que eres.\n\nA veces quisiera detener un ratito el tiempo, especialmente cuando estamos juntas, porque siento que las horas pasan demasiado rápido. Quisiera tener más tiempo para abrazarte, acariciarte y llenarte de todo el amor que te tengo. Gracias por hacerme sentir tan feliz y por convertir momentos tan simples en recuerdos que quiero conservar siempre. Te amo muchísimo, cariño.",

    19: "Mi niña, espero que estés disfrutando tanto estos días juntas como yo. No sabes lo mucho que me gusta tenerte cerquita, poder tomarte de la mano sin tener que pensar en cuándo será la próxima vez que lo hagamos, darte un beso cuando se me antoje y abrazarte cada que quiera.\n\nMe encanta sentir que contigo puedo ser yo, que puedo estar toda despeinada, hacer tonterías, reírme por cualquier cosa y aun así sentirme la persona más querida del mundo. Quiero que sepas que valoro muchísimo cada ratito que pasamos juntas, porque para mí no son cualquier momento, son de esas cositas que hacen que me enamore todavía más de ti. Ojalá nos queden muchísimos días así, amor mío. ❤️",

    20: "Estoy algo triste porque ya estoy nuevamente lejos de ti después de que pasé casi 4 días a tu lado. La verdad no quería que se terminaran tan rápido, me acostumbré a tenerte cerquita, a dormir contigo, abrazarte y poder darte besitos cada que quisiera. Ahora voy a extrañar muchísimo todo eso.\n\nAdemás, sé que nos vamos a ver hasta el otro año, pero esta vez yo ya estaré en Querétaro. Aun así, sabes que yo haré lo posible por verte, amor mío. La distancia no va a impedir que yo vaya a verte, porque si algo tengo claro es que quiero seguir compartiendo mi tiempo contigo, aunque a veces tengamos que hacer un poquito más de esfuerzo para estar juntas.\n\nNo sabes lo mucho que te voy a extrañar, amor mío. Ya quiero que llegue el día en que pueda volver a abrazarte y no tener que despedirme de ti tan pronto. Te amo muchísimo, gracias por estos días tan bonitos. ❤️",

    21: "Holi, mi amor. ❤️\n\nNo sabes cuánto te extraño estos días, me haces tanta falta, cariño, que a veces quisiera que la distancia no existiera y simplemente poder estar contigo. Extraño muchísimo dormir a tu lado, acomodarme entre tus brazos y quedarme ahí toda la noche, sintiéndome cerquita de ti. Extraño tus besitos, tus abrazos, tus caricias y hasta esas pequeñas cositas que hacemos cuando estamos juntas. Si pudiera pedir algo ahorita, sería estar acostadita contigo, abrazándote y sin tener que preocuparme por cuándo nos volveremos a ver.\n\nTambién quería decirte que me la pasé súper bien contigo el día de la posada. Disfruté muchísimo ese ratito a tu lado, tambien me gusto el como lo hicimos esa noche, aunque estuvo mal pq fue en casa ajena jaja pero me gusto bastante hacerlo contigo luego emm llegamos a un punto en el que ni yo se como te quite toda emm la ropa... pero ahhh k bien te veias cariño mio, te veias tan hermosa y eso k estaba obscuro, jsjs mi cosita fue la pasiva todo un dia jaja, meno te amo mucho mi vida hermosa,gracias por ese fin de semana tan increible, Te amo ❤️",

    22: "Holi, mi amorrr. Esta vez quise prepararte algo diferente. Elegí ocho canciones que tienen un estilo que me gusta mucho y que, además, esconden algo muy especial: si juntas sus iniciales, forman tu nombre, CAROLINA. ¿Bonito, no? JAJAA.\n\nQuise elegirlas pensando en ti, porque me gusta encontrar pequeñas maneras de recordarte lo mucho que te quiero. Cada una tiene su propio encanto y ahora tienen algo más en común: todas llevan un pedacito de tu nombre.\n\nTe dejé estas canciones en nuestra playlist de Spotify porque son de esas que me recuerdan mucho a ti. Quería que estuvieran ahí para que puedas escucharlas cuando quieras y, quién sabe, quizá alguna también te haga pensar en mí. ❤️\n\nEspero que te gusten mucho, cariño. Quería que tu nombre estuviera presente de una manera diferente y que, cada vez que escuches estas canciones, recuerdes que las elegí especialmente para ti.\n\nTe amo muchísimo, mi Carolina bonita. ❤️",

    23: "Qué bonito es coincidir contigo en esta vida. ❤️\n\nHoli, mi amor. Ya casi llegamos al final de este pequeño calendario y no quería dejar pasar este día sin recordarte algo: si pudiera volver al momento en el que nuestras vidas se cruzaron, volvería a elegirte. Volvería a querer conocerte, a descubrir cada parte de ti y a enamorarme de todas esas cositas que te hacen ser tú. No sé qué nos tenga preparado el futuro, pero sí sé que quiero seguir compartiéndolo contigo. Quiero seguir eligiéndote en los días bonitos y también en los difíciles, seguir aprendiendo de ti y construyendo nuestra historia juntas. Te amo muchísimo, mi Carolina bonita. ❤️",

    24: "Y llegamos al último día de este pequeño calendario. Si estás leyendo esto significa k hemos llegado a Navidad y aunque me encantaría estar contigo, abrazarte, darte un beso y pasar este día a tu lado, esta vez nos toca vivirlo a la distancia. No quiero k esta carta sea solamente para decirte cuanto me duele no poder estar contigo, porque aunque si te extraño y desearia tenerte cerquita, tambien quiero k hoy recuerdes algo mucho más importante, no estas sola en este dia, pq mi amor por ti tambien este contigo me gustaria que pudieras imaginar k mientras lees esto estoy abrazándote por detrás, acomodando mi cabeza cerquita de ti y diciéndote lo mucho k te amo, que por un ratito olvides que hay kilómetros entre nosotras y sientas k estoy ahi acompañándote, sonriendo contigo y disfrutando de verte feliz. Esta Navidad es especial para mí porque es una de las tantas que quiero compartir contigo en el futuro. Quiero que algún día podamos pasar estas fechas juntas sin tener k despedirnos, sin contar los días para volver a vernos, sin que un abrazo tenga que esperar. Quiero k podamos decorar nuestro espacio, elegir qué vamos a cenar, hacer tonterías, tomarnos fotografías y crear nuestras propias tradiciones. Pero mientras ese momento llega, quiero que sepas que agradezco profundamente tenerte en mi vida. Que incluso a la distancia, eres una de las personas más importantes para mí. Que no necesito estar a tu lado físicamente para sentir todo lo k significas, aunque sí necesite tus abrazos en este momento y de vez en cuando porque, siendo sincera no hay nada k me guste más k tenerte entre mis brazos. Gracias por este año, por nuestro primer aniversario, por cada momento compartido y por todos los k todavía nos esperan. Espero k hoy tengas un día bonito, k sonrías mucho, que te sientas querida, k recibas abrazos y que nunca olvides que hay alguien que te ama profundamente y k tiene muchísimas ganas de compartir una vida contigo. Si pudiera pedir un regalo esta Navidad, pediría estar contigo. Pero si no puedo tenerlo hoy, entonces pediría que el tiempo nos permita cumplir todos esos sueños que hemos hablado, que podamos seguir creciendo juntas y k nunca nos falten motivos para elegirnos. Feliz Navidad, amorcito. Te mando el abrazo más grande que tengo, muchos besitos como puedas imaginar y todo mi amor, que hoy como todos los días, es tuyo. Te amo mi niña bonita. Feliz Navidad, y ojalá que la próxima podamos abrazarnos mientras nos decimos esto en persona."
};


// VOLUMEN DE LA MÚSICA DE FONDO
musica.volume = 0.25;


// DESBLOQUEAR LAS CASILLAS DE ACUERDO CON EL DÍA ACTUAL
function diaEstaDisponible(numeroDia) {
    const fechaActual = new Date();
    const mesActual = fechaActual.getMonth();
    const diaDelMes = fechaActual.getDate();

    // En diciembre, solo se desbloquean los días correspondientes.
    if (mesActual === 11) {
        return numeroDia <= diaDelMes;
    }

    // Fuera de diciembre, todas las casillas están disponibles.
    return true;
}


// ACTUALIZAR BOTÓN DE MÚSICA DE FONDO
function actualizarBotonMusicaFondo() {
    botonMusicaFondo.textContent = musica.paused
        ? "♫ Música de fondo: reproducir"
        : "♫ Música de fondo: pausar";
}


// CONTROL MANUAL DE LA MÚSICA DE FONDO
botonMusicaFondo.addEventListener("click", () => {

    if (musica.paused) {
        musica.play()
            .then(actualizarBotonMusicaFondo)
            .catch(error => {
                console.error("No se pudo reproducir la música de fondo:", error);
            });
    } else {
        musica.pause();
        actualizarBotonMusicaFondo();
    }
});


// ACTUALIZAR LA APARIENCIA DEL CORAZÓN PRINCIPAL
function actualizarCorazon() {

    if (cancionActual && !cancionActual.paused) {
        botonCorazonRevelar.classList.add("musica-activa");
        botonCorazonRevelar.title = "Pausar canción";
    } else {
        botonCorazonRevelar.classList.remove("musica-activa");
        botonCorazonRevelar.title = "Reproducir canción";
    }
}


// DETENER LA CANCIÓN ESPECIAL
function detenerCancionEspecial(reanudarFondo = true) {

    if (cancionActual) {
        cancionActual.pause();
        cancionActual.currentTime = 0;
    }

    cancionActual = null;
    actualizarCorazon();

    if (reanudarFondo && reanudarMusicaFondo) {
        musica.play()
            .then(actualizarBotonMusicaFondo)
            .catch(error => {
                console.error("No se pudo reanudar la música de fondo:", error);
            });
    }

    reanudarMusicaFondo = false;
}


// INICIAR LA CANCIÓN ESPECIAL DEL DÍA
function iniciarCancionEspecial(cancion) {

    reanudarMusicaFondo = !musica.paused;

    musica.pause();
    actualizarBotonMusicaFondo();

    cancionActual = cancion;

    cancion.play()
        .then(actualizarCorazon)
        .catch(error => {

            console.error("No se pudo reproducir la canción especial:", error);

            cancionActual = null;
            actualizarCorazon();

            if (reanudarMusicaFondo) {
                musica.play()
                    .then(actualizarBotonMusicaFondo)
                    .catch(() => {});
            }

            reanudarMusicaFondo = false;
        });
}


// CONTROLAR EL CORAZÓN PRINCIPAL
function controlarCorazon() {

    if (!mensajeRevelado) {

        mensajeRevelado = true;

        indicacionCorazon.style.display = "none";
        contenidoSorpresa.classList.remove("contenido-oculto");

        if (diaActual === 9) {
            contenidoSorpresa.style.display = "none";
            imagenCuponDia9.style.display = "block";
            textoCuponDia9.style.display = "block";
            botonDescargarCupon.style.display = "inline-block";
        }

        if (diaActual === 23) {
            galeriaDia23.style.display = "block";
            textoDia23Dibujos.style.display = "block";
            iniciarCancionEspecial(musicaDia23);
            return;
        }

        if (diaActual === 24) {
            galeriaDia24.style.display = "block";
            textoDia24Fotos.style.display = "block";
            iniciarCancionEspecial(musicaDia24);
            return;
        }

        if (diaActual === 2) {
            iniciarCancionEspecial(musicaDia2);
            return;
        }

        if (diaActual === 5) {
            iniciarCancionEspecial(musicaDia5);
            return;
        }

        if (diaActual === 11) {
            imagenDia11.style.display = "block";
            botonDescargarDia11.style.display = "inline-block";
            iniciarCancionEspecial(musicaDia11);
            return;
        }

        if (diaActual === 13) {
            imagenDia13.style.display = "block";
        }

        if (diaActual === 14) {
            imagenDia14.style.display = "block";
            iniciarCancionEspecial(musicaDia14);
            return;
        }

        if (diaActual === 21) {
            iniciarCancionEspecial(musicaDia21);
            return;
        }

        if (diaActual === 6) {
            botonPlaylistDia6.style.display = "inline-block";
        }

        if (diaActual === 22) {
            botonPlaylistDia22.style.display = "inline-block";
        }

        if (musica.paused) {
            musica.play()
                .then(actualizarBotonMusicaFondo)
                .catch(error => {
                    console.error("No se pudo reproducir la música de fondo:", error);
                });
        }

        return;
    }

    const cancionesEspeciales = {
        2: musicaDia2,
        5: musicaDia5,
        11: musicaDia11,
        14: musicaDia14,
        21: musicaDia21,
        23: musicaDia23,
        24: musicaDia24
    };

    const cancionEspecial = cancionesEspeciales[diaActual];

    if (cancionEspecial) {

        if (!cancionEspecial.paused) {

            cancionEspecial.pause();
            actualizarCorazon();

            if (reanudarMusicaFondo) {
                musica.play()
                    .then(actualizarBotonMusicaFondo)
                    .catch(() => {});
            }

            reanudarMusicaFondo = false;
            return;
        }

        reanudarMusicaFondo = !musica.paused;

        musica.pause();
        actualizarBotonMusicaFondo();

        cancionEspecial.play()
            .then(actualizarCorazon)
            .catch(error => {
                console.error("No se pudo reanudar la canción:", error);
            });

        return;
    }

    if (musica.paused) {
        musica.play()
            .then(actualizarBotonMusicaFondo)
            .catch(error => {
                console.error("No se pudo reproducir la música:", error);
            });
    } else {
        musica.pause();
        actualizarBotonMusicaFondo();
    }
}


botonCorazonRevelar.addEventListener("click", controlarCorazon);


// FLECHAS PARA RECORRER LAS GALERÍAS DE LOS DÍAS 23 Y 24
document.querySelectorAll(".galeria-flecha").forEach((boton) => {
    boton.addEventListener("click", () => {
        const galeria = boton.closest(".galeria-dia");
        const pista = galeria.querySelector(".galeria-pista");
        const direccion = boton.classList.contains("galeria-siguiente") ? 1 : -1;

        pista.scrollBy({
            left: direccion * pista.clientWidth * 0.8,
            behavior: "smooth"
        });
    });
});


// ABRIR LAS SORPRESAS
dias.forEach((dia) => {

    dia.addEventListener("click", () => {

        const numeroDia = Number(dia.dataset.day);

        // VERIFICAR SI LA CASILLA ESTÁ DESBLOQUEADA
        if (!diaEstaDisponible(numeroDia)) {
            mensajeBloqueado.style.display = "flex";
            return;
        }

        detenerCancionEspecial(true);

        diaActual = numeroDia;
        mensajeRevelado = false;

        tituloSorpresa.textContent = `🎁 Día ${numeroDia} 🎁`;

        contenidoSorpresa.textContent = numeroDia === 9
            ? ""
            : (sorpresas[numeroDia] ?? "");

        contenidoSorpresa.classList.add("contenido-oculto");
        contenidoSorpresa.style.display = "";

        imagenCuponDia9.style.display = "none";
        textoCuponDia9.style.display = "none";
        botonDescargarCupon.style.display = "none";

        imagenDia11.style.display = "none";
        botonDescargarDia11.style.display = "none";

        imagenDia13.style.display = "none";
        imagenDia14.style.display = "none";

        galeriaDia23.style.display = "none";
        galeriaDia24.style.display = "none";
        textoDia23Dibujos.style.display = "none";
        textoDia24Fotos.style.display = "none";

        document.querySelectorAll(".galeria-pista").forEach((pista) => {
            pista.scrollLeft = 0;
        });

        indicacionCorazon.style.display = "block";
        botonCorazonRevelar.style.display = "inline-block";

        botonCorazonRevelar.classList.remove("musica-activa");

        botonPlaylistDia6.style.display = "none";
        botonPlaylistDia22.style.display = "none";

        actualizarBotonMusicaFondo();

        ventanaSorpresa.style.display = "flex";
    });

});


// CUANDO TERMINA UNA CANCIÓN ESPECIAL
function terminarCancionEspecial(cancion) {

    if (cancionActual === cancion) {

        cancionActual = null;
        actualizarCorazon();

        if (reanudarMusicaFondo) {
            musica.play()
                .then(actualizarBotonMusicaFondo)
                .catch(() => {});
        }

        reanudarMusicaFondo = false;
    }
}


// FINALIZACIÓN DE CANCIONES ESPECIALES
musicaDia21.addEventListener("ended", () => {
    terminarCancionEspecial(musicaDia21);
});

musicaDia2.addEventListener("ended", () => {
    terminarCancionEspecial(musicaDia2);
});

musicaDia5.addEventListener("ended", () => {
    terminarCancionEspecial(musicaDia5);
});

musicaDia11.addEventListener("ended", () => {
    terminarCancionEspecial(musicaDia11);
});

musicaDia14.addEventListener("ended", () => {
    terminarCancionEspecial(musicaDia14);
});

musicaDia23.addEventListener("ended", () => {
    terminarCancionEspecial(musicaDia23);
});

musicaDia24.addEventListener("ended", () => {
    terminarCancionEspecial(musicaDia24);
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


// CERRAR VENTANA DE SORPRESAS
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