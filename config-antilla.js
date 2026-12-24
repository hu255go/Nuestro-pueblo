// Datos editables. Rutas relativas a dist. Usa texto plano.
const C={
ella:'Lola',el:'Hugo',inicio:'2026-10-02T04:00:00+02:00', // AAAA-MM-DDTHH:mm:ss
caras:['',''], // Lola, Hugo
fotos:[ // {src:'photos/gallery/01.jpg',titulo:'',fecha:'',texto:'',grupo:'Viajes'}
],
eventos:[
{fecha:'2026-10-02',titulo:'Día de Baku',icono:'♥',anual:true,texto:'Un día de muchos cubatas, pocos recuerdos y un Joseto muy borracho'},
{fecha:'2026-10-02',titulo:'Biblioteca, cine y sushi',icono:'📚',texto:'Nuestra primera cita, pero vaya coñazo de película, menos mal que no le echamos cuenta'},
{fecha:'2026-10-10',titulo:'Flores',icono:'💐',texto:'Si pudiera guardar las flores de aquel día entre las páginas de este álbum, las pondría aquí.'},
{fecha:'2026-10-24',titulo:'La pizza fallida',icono:'🍕',texto:'La pizza nos salió mal. Menos mal que no nos rendimos.'},
{fecha:'2026-10-31',titulo:'¡A la tercera va la vencida!',icono:'🍕',texto:'Una semana después, por fin nos salió la pizza casera. Esta sí, Lola.'},
{fecha:'2026-11-07',titulo:'Mi cumple en Sevilla',icono:'🎂',texto:'Lola, aún me acuerdo del globo de «Te quiero», de la carta y de esa mesa llena de tacos. Gracias por celebrar mi cumple conmigo.'},
{fecha:'2026-11-13',titulo:'Nuestro primer día de gym',icono:'🏋️',texto:'Nuestro primer entrenamiento juntos y los dos con la camiseta de Delaossa. Menos mal que había un espejo en el ascensor.'},
{fecha:'2026-11-28',titulo:'Cumple de Hugo en La Antilla',icono:'🎉',lugar:0,texto:'Un buen día amigos, cerveza y el amor de mi vida, además de nuestra primera vez durmiendo juntos'},
{fecha:'2026-12-20',titulo:'Juntos en la Macarena',icono:'✨',texto:'El 20 de diciembre fuimos juntos a la Macarena, a unos días de Navidad.'},
 // {fecha:'AAAA-MM-DD',titulo:'',texto:'',fotos:[0],anual:true,icono:'♡'}
],
lugares:[
{lat:37.2080388,lon:-7.2205201,titulo:'La Antilla',url:'https://maps.app.goo.gl/faWpwLdS3Waze59M6'},
 // {lat:0,lon:0,titulo:'',fecha:'',texto:'',fotos:[0]}
],
clave:'muérdago',pista:'Una planta bajo la que se dan besos. Lleva tilde.',
final:'Si pudiera guardar un momento de esta Navidad, elegiría verte abrir esta carta.\n\nMe hace ilusión pensar en todos los sitios que todavía nos quedan por conocer y en todos los días normales que quiero pasar contigo.\n\nFeliz Navidad, mi amor. Este pequeño universo siempre será nuestro.',
mensajes:'Me gustas hasta cuando me ganas.|Mi plan favorito sigue siendo verte.|Hoy te debo un beso.|Tú haces que diciembre sea más cálido.|Guárdame un hueco en tu próximo abrazo.|Te elegiría en todos los universos.|Quiero mil domingos contigo.|Me encanta cuando te ríes sin poder parar.|Eres mi mejor regalo.|Qué suerte coincidir contigo.|Contigo se me olvida mirar la hora.|Si lees esto, te quiero.|Vamos a inventarnos otra tradición.|Un deseo para esta noche: que seas feliz.|Gracias por ser tú.|Me quedaría un rato más contigo.|Tienes mi corazón.|Quiero verte sonreír.|Un beso por cada estrella.|A tu lado me siento en casa.'.split('|'),
regalos:['Un abrazo de los que duran un minuto entero','Una tarde para ver fotos juntos','Elige la próxima película',/* ID reservado para conservar el progreso */,'Una noche para mirar las estrellas','Hoy cocino yo'],
estrellas:[], // {texto:'',foto:0}
cartas:[
['estés triste','Hoy no tienes que poder con todo. Si quieres hablar, te escucho. Si prefieres silencio, me quedo a tu lado.'],
['estés feliz','Quiero que me cuentes hasta el detalle más pequeño. Me encanta verte así.'],
['me eches de menos','Cierra los ojos un segundo e imagina que te abrazo por la espalda. Ya queda menos para el de verdad.'],
['tengas un mal día','Un día torcido no cambia todo lo bonito que veo en ti. Mañana empezamos otra vez.'],
['necesites un abrazo','Este vale por uno largo, sin mirar el reloj y sin soltar hasta que tú quieras.'],
['no puedas dormir','Imagina que estamos contando las luces de las casitas de este pueblo. Yo seguro que pierdo la cuenta mirándote.'],
['dudes de ti misma','Ojalá pudieras verte un momento con mis ojos. Estoy orgulloso de ti, incluso los días en que te cuesta verlo.'],
['quieras saber cuánto te quiero','Hice un pueblo entero para decírtelo y aun así me han faltado casas.'],
['sea Navidad','Entre todas las luces de diciembre, mi favorita es la que se te pone en los ojos cuando algo te hace ilusión.']],
planes:'Película|Cena romántica|Cocinar juntos|Atardecer|Pícnic|Videojuegos|Excursión|Tarde de fotos|Ver estrellas|Desayuno|Un sitio nuevo|Cita sorpresa'.split('|'),
cupones:['Cena romántica','Masaje','Tarde de abrazos','Cita sorpresa','Elegir película',/* 106 retirado */,'Escapada juntos','Día de mimos','Tu comida favorita','Un beso infinito'],
quiz:[
['¿Cómo llamamos al día en que nos liamos?',['Día de Baku','Día del sushi','Día de las flores'],0,'Nuestro 2 de octubre, el Día de Baku.'],
['¿Dónde tuvimos la cita del 2 de octubre?',['En el gimnasio','En la biblioteca','En La Antilla'],1,'Y ese día también compartimos nuestra primera peli y nuestro primer sushi.'],
['¿Qué llegó el 10 de octubre?',['Nuestra primera pizza','El viaje','Las flores'],2,'Un ramo de recuerdos para el 10 de octubre.'],
['¿A qué intento nos salió la pizza?',['Al segundo','Al tercero','Al primero'],1,'¡A la tercera va la vencida! El 31 de octubre por fin nos salió.'],
['¿Dónde celebramos el cumple de Hugo el 28 de noviembre?',['En La Antilla','En la Macarena','En la biblioteca'],0,'En La Antilla, con los amigos y los pijamas de renos.'],
['¿Cuándo fuimos al gym juntos por primera vez?',['El 7 de noviembre','El 28 de noviembre','El 13 de noviembre'],2,'Nuestro primer entrenamiento juntos fue el 13 de noviembre.'],
['¿Dónde estuvimos el 20 de diciembre?',['En La Antilla','En la Macarena','En la biblioteca'],1,'En la Macarena, justo antes de Navidad.']
], // ['Pregunta',['Opción A','Opción B'],0,'Explicación']
razones:[] // 100 textos, o se usan los siguientes ejemplos
}
const ejemplos=`Tu sonrisa|Tu forma de escuchar|La tranquilidad de tus abrazos|Tu curiosidad|Tu manera de decir mi nombre|Tus ganas de aprender|Tu risa contagiosa|La ternura de tus gestos|Tu sentido del humor|Tu mirada cuando algo te ilusiona
Cómo cuidas los detalles|La confianza que me das|Tu paciencia|Tus ocurrencias|La alegría de verte llegar|Tu forma de ver lo bueno|Tu sinceridad|Tu valentía|Tus ideas inesperadas|La paz de estar a tu lado
Cómo conviertes un paseo en una cita|Tus ganas de conocer sitios nuevos|Tu cariño|Tu sensibilidad|Tu espontaneidad|Tu forma de animarme|Tus sueños|La ilusión de hacer planes contigo|Tu energía|Tu dulzura
Poder ser yo contigo|Tu manera de sorprenderme|Tu determinación|Tu imaginación|El brillo de tus ojos|Tu generosidad|Lo fácil que es hablar contigo|Tu forma de cuidar a los demás|Tus ganas de mejorar|La emoción de recibir un mensaje tuyo
La complicidad de una mirada|Tus bromas|Tu independencia|Lo bien que sienta darte la mano|La libertad de decir tonterías contigo|Tu empatía|Tus pequeños caprichos|Lo rápido que pasa el tiempo contigo|Tu forma de celebrar lo bueno|Tu autenticidad
El calor de tus manos|Tu capacidad de ilusionarte|Tu voz|Tu lado aventurero|Tus preguntas|Tus consejos|La bonita sensación de echarte de menos|Tu forma de respetar mi espacio|Tu carácter|Tu manera de despedirte
Tu lado juguetón|La magia de un beso tuyo|Tu entusiasmo|Lo que aprendo de ti|Tu manera de encontrar soluciones|Tu estilo|Tus silencios cómodos|Tu forma de compartir|Tus ganas de vivir|Tu sentido de la justicia
La ilusión de presentarte algo que me gusta|Tu lado romántico|Tus ideas para el futuro|Tu capacidad de perdonar|Tu manera de luchar por lo que quieres|Lo bonito que es reír juntos|Tu forma de soñar despierta|Tus expresiones|Tu manera de dar las gracias|Tu optimismo
La ternura de imaginarte leyendo esto|Tu creatividad|Tu forma de valorar lo sencillo|Tu lado travieso|Tu fuerza cuando las cosas cuestan|La calma de saber que estás ahí|Tu forma de pedir un beso|La ilusión de volver a verte|Tu manera de hacerme sentir querido|Tu personalidad
Lo bonito que es descubrirte poco a poco|Tus ganas de hacerme sonreír|Tu capacidad de cambiar de opinión|Tu manera de hacer especial un día cualquiera|Tu forma de confiar en mí|Las historias que aún nos quedan|Las ganas que me das de ser mejor|Lo bien que suena un nosotros|La suerte de compartir esta Navidad|Porque eres tú`.split(/[|\n]/)

// El número se mantiene estable aunque cambie el orden del álbum.
const coleccion=[
[35,'Pijamas de renos','A juego'],
[32,'Todo al rojo','A juego'],
[1,'Mismo equipo','A juego'],
[2,'Esa risa tuya','Besos'],
[8,'Abrazos frente al espejo','Espejos'],
[12,'Nuestra cara más seria','Risas'],
[20,'Un abrazo de peluche','Abrazos'],
[5,'Un beso y otro más','Besos'],
[25,'Así, cerquita','Abrazos'],
[28,'Mi lugar favorito','A juego'],
[6,'Un beso para la cámara','Risas'],
[21,'Por la espalda','Espejos'],
[10,'Tú sonríes, yo te beso','Besos'],
[13,'Dos alturas','Risas'],
[14,'Me tienes en tus manos','Abrazos'],
[9,'Mejilla con mejilla','Abrazos'],
[36,'Rojo Ferrari','A juego'],
[22,'Nariz con nariz','Besos'],
[11,'En el ascensor','A juego'],
[24,'Ahora me toca a mí','Risas'],
[31,'Un beso en la frente','Besos'],
[4,'Directo a la mejilla','Besos'],
[15,'Media sonrisa','Risas'],
[26,'Un abrazo más','Espejos'],
[19,'Sin soltarme','Besos'],
[3,'Con el polo azul','Risas'],
[23,'A rayas y a juego','A juego'],
[17,'De sofá','Abrazos'],
[34,'Verde y blanco','Abrazos'],
[7,'Otro beso','Besos'],
[16,'La segunda toma','Risas'],
[30,'Los dos con la misma camiseta','A juego'],
[27,'Tú y yo','Besos'],
[18,'Un poquito más cerca','Risas'],
[33,'Dos camisetas y un espejo','Espejos'],
[29,'Qué bien se está contigo','Abrazos']
]
C.fotos=coleccion.map(([id,titulo,grupo])=>{
 const base='photos/'+String(id).padStart(2,'0')
 return {titulo,grupo,src:base+'-real.webp',mini:base+'-real-mini.webp',normal:base+'-sin.webp',id}
}).concat(C.fotos)
C.caras=['photos/lola.webp','photos/hugo.webp']
function recuerdo(indice,clave,grupo,lista,video){
 const evento=C.eventos[indice]
 evento.clave=clave
 evento.video=video
 evento.fotos=lista.map(([n,titulo])=>{
  const base='photos/oct'+n
  return C.fotos.push({id:37+n,titulo,grupo,fecha:new Date(evento.fecha+'T12:00').toLocaleDateString('es-ES',{dateStyle:'long'}),texto:grupo,src:base+'.webp',mini:base+'-mini.webp'})-1
 })
}
recuerdo(0,'baku','Día de Baku',[[0,'El abrazo'],[1,'Lola con el casco verde'],[2,'El turno de Hugo']])
recuerdo(1,'cine','Cine y sushi',[[3,'Nuestro primer sushi'],[4,'Un beso en el cine'],[5,'Los dos a contraluz'],[6,'La bola negra']])
recuerdo(2,'flores','Flores',[[8,'El ramo del 10 de octubre'],[7,'Juntos en el sofá'],[9,'Hugo en el salón']])
recuerdo(3,'pizza','La pizza fallida',[],'photos/pizza')
recuerdo(4,'pizza-conseguida','Pizza conseguida',[[14,'Un poco más de queso'],[10,'Lista para el horno'],[11,'¡A la tercera!'],[13,'La pizza en la mesa'],[12,'Los dos junto a la diana']])
recuerdo(5,'sevilla','Mi cumple en Sevilla',[[22,'La carta y el globo'],[21,'Un abrazo frente al espejo'],[19,'Un beso de cumpleaños'],[15,'Hugo en el mexicano'],[17,'La mesa para dos'],[18,'Tacos para compartir'],[20,'Chilaquiles'],[16,'Enchiladas verdes']])
recuerdo(6,'gym','Primer gym juntos',[[23,'Con las camisetas de Delaossa'],[24,'Los dos en el ascensor']])
recuerdo(7,'antilla','Mi cumple en La Antilla',[[26,'Todos en el jardín'],[25,'Un asalto en la terraza'],[27,'Pijamas a juego'],[28,'Mejilla con mejilla']])
recuerdo(8,'macarena','La Macarena',[[31,'La Esperanza Macarena'],[30,'Entre velas y flores blancas'],[29,'La corona de cerca']])
