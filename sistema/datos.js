/* Datos de ejemplo del sistema. El nombre, el logo y los colores salen de Ajustes > Tu marca (o de empresa.js).
   Cambia aquí los servicios, precios, páginas y textos de ejemplo por los de tu empresa. */
const EMPRESA = { empresa:CFG.marca, nit:CFG.nit||'', representante:CFG.representante||'', documento:CFG.documento||'', direccion:CFG.direccion||'', ciudad:CFG.ciudad, correo:CFG.correo, telefono:CFG.telefono, rnt:CFG.rnt||'', banco:'' };
const WEB = CFG.web ? CFG.web.replace(/\/?$/,'/') : '../', WEB_LOCAL = '../';

/* Páginas para anuncios. Viven en la carpeta paginas/ y se arman solas con estos datos. */
const PAGINAS = [
  { id:'oficial', n:'Página principal', ruta:'paginas/index.html?p=oficial', estado:'Lista', para:'Quien ya conoce la agencia y quiere ver todo', cta:'Escribir por WhatsApp' },
  { id:'tours', n:'Tours y experiencias', ruta:'paginas/index.html?p=tours', estado:'Lista', para:'Viajeros que buscan qué hacer en el destino', cta:'Reservar el tour' },
  { id:'traslados', n:'Traslados', ruta:'paginas/index.html?p=traslados', estado:'Lista', para:'Quien llega al aeropuerto o necesita moverse con conductor', cta:'Pedir el traslado' },
  { id:'paquetes', n:'Paquetes completos', ruta:'paginas/index.html?p=paquetes', estado:'Lista', para:'Familias y grupos que quieren el viaje armado', cta:'Armar mi viaje' },
];

/* Cliente ideal, excusas y ganchos por página (método BEmarca) */
const CLIENTES = {
  tours:{ promesa:'Un día que no tienes que planear.', de:'Comparar tours en grupos de WhatsApp sin saber cuál es serio', a:'Un plan confirmado, con hora y punto de encuentro', quien:'Pareja, familia o grupo de amigos de 25 a 55 años que ya tiene el viaje y busca qué hacer. Reserva desde el celular, muchas veces la noche antes.', duele:'Que el tour no se parezca a las fotos, que cancelen o que los dejen esperando.', aspira:'Volver con las mejores fotos del viaje y sin estrés.', si:['Prefiere grupos pequeños o privados','Valora la puntualidad','Quiere que alguien responda rápido'], no:['Solo busca el tour más barato','No tiene fecha definida'], excusas:[['Lo reservo cuando llegue.','Puedes, pero en temporada se llena. Con el anticipo te guardo el cupo y si cambias de fecha te la muevo.'],['En la playa me lo dejan más barato.','Puede ser. Aquí sabes quién te recoge, qué incluye y tienes a quién escribirle si algo cambia.']], cree:[['Todos los tours son iguales.','La diferencia está en la hora, el grupo y quién te acompaña.']], ganchos:['Te recogemos en el hotel. Tú solo disfrutas.','Grupos pequeños, horarios reales.','Confirmado hoy, sin sorpresas mañana.'], publico:'Viajeros con intereses en playas, tours y viajes en familia. 25 a 55 años. Ciudades de origen de tus turistas.' },
  traslados:{ promesa:'Que el viaje empiece bien desde el aeropuerto.', de:'Salir a buscar un taxi con las maletas', a:'Ver su nombre en un letrero y subirse', quien:'Viajero, familia o ejecutivo que llega al destino y quiere llegar tranquilo al hotel. Viaja con equipaje y a veces de noche.', duele:'No saber quién lo recoge ni si el precio va a cambiar.', aspira:'Que todo esté resuelto antes de aterrizar.', si:['Llega con maletas o con niños','Llega de noche','Quiere el mismo conductor varios días'], no:['Solo necesita un trayecto corto sin atención'], excusas:[['Pido un taxi al llegar.','Con maletas y de noche, mejor que alguien ya te esté esperando con tu nombre.'],['El hotel me manda carro.','Perfecto. Si quieres, también te movemos el resto del viaje con el mismo conductor.']], cree:[['Un traslado es solo un carro.','La llegada define cómo se siente todo el viaje.']], ganchos:['Tu vuelo aterriza. Nosotros ya estamos ahí.','Tu nombre en el letrero, el precio cerrado.','Del avión al hotel sin filas.'], publico:'Personas que viajan al destino en las próximas semanas. 30 a 60 años.' },
  paquetes:{ promesa:'Todo el viaje resuelto en un solo mensaje.', de:'Cotizar hotel, traslados y tours por separado', a:'Un plan completo con un solo precio', quien:'Familia, grupo o pareja que organiza un viaje de 3 a 7 noches. Uno organiza y paga, los demás preguntan.', duele:'Adelantar plata a varios proveedores y quedar mal con el grupo si algo falla.', aspira:'Que todos digan que fue el mejor viaje.', si:['Viaja en grupo o en familia','Quiere un solo contacto','Prefiere pagar por un plan cerrado'], no:['Ya compró todo por su cuenta'], excusas:[['Lo armo yo por internet.','Claro. Nosotros te ahorramos las veinte conversaciones y te respondemos si algo cambia en el viaje.'],['Déjame consultarlo con el grupo.','Te mando el plan en un mensaje listo para reenviar al grupo.']], cree:[['Un paquete sale más caro.','Muchas veces sale igual, y con alguien que responde por todo.']], ganchos:['Hotel, traslados y tours en un solo mensaje.','Tú escoges las fechas. Nosotros armamos el resto.','Un solo precio, un solo contacto.'], publico:'Familias y grupos que planean vacaciones. 28 a 55 años.' },
};

/* Publicaciones de ejemplo: [días desde hoy, tipo, tema, para qué] */
const CONTENIDO = [
  [0,'Reel','Un tour contado en nueve tomas','Deseo'],[1,'Historia','Encuesta: ¿playa o ciudad?','Conversación'],[2,'Carrusel','Qué llevar a tu primer tour','Guardar'],[4,'Reel','Así recogemos a un viajero en el aeropuerto','Confianza'],[5,'Foto','Atardecer del destino','Marca'],
  [7,'Historia','Lo que hay en el carro para el viajero','Cuidado'],[8,'Carrusel','Tres planes para tres días','Guardar'],[9,'Reel','El fundador cuenta por qué este destino','Confianza'],[11,'Reel','Reseña de un viajero','Prueba social'],[12,'Foto','Detalle del tour','Marca'],
];

/* PRECIOS DE MUESTRA. [nombre, precio venta, costo, unidad] */
const CATALOGO = [['Tour de día completo',250000,0,'persona'],['Tour privado',900000,0,'servicio'],['Traslado aeropuerto - hotel',90000,0,'servicio'],['Carro con conductor',450000,0,'día'],['Alojamiento',380000,0,'noche'],['Paquete completo',2500000,0,'persona'],['Guía bilingüe',300000,0,'día']];

const SEMILLA = {
  reservas:[], eventos:[], gastos:[],
  proveedores:[
    { n:'Hotel aliado de ejemplo', tipo:'Hotel', estado:'Por contactar', zona:'Centro', contacto:'', nota:'Cámbialo por tu primer hotel aliado.' },
    { n:'Operador de botes de ejemplo', tipo:'Bote', estado:'Por contactar', zona:'Muelle', contacto:'', nota:'Pide matrícula, seguros y licencia del capitán antes de subir clientes.' },
    { n:'Empresa de transporte especial', tipo:'Transporte', estado:'Por contactar', zona:'', contacto:'', nota:'Debe estar habilitada por el Ministerio de Transporte.' },
    { n:'Restaurante aliado de ejemplo', tipo:'Restaurante', estado:'Por contactar', zona:'Centro', contacto:'', nota:'' },
  ],
  flota:[ { n:'Vehículo principal', color:'', placa:'', estado:'Listo', soat:'', tecno:'', poliza:'', nota:'Borra esta línea si no tienes vehículos propios.' } ],
  tareas:[
    { n:'Poner el logo y los colores en Tu marca', area:'Marca', quien:CFG.dueno, estado:'Pendiente', prioridad:'Alta' },
    { n:'Cambiar los tours, traslados y precios de ejemplo por los reales', area:'Ventas', quien:CFG.dueno, estado:'Pendiente', prioridad:'Alta' },
    { n:'Revisar que el Registro Nacional de Turismo esté vigente', area:'Legal', quien:CFG.dueno, estado:'Pendiente', prioridad:'Alta' },
    { n:'Firmar el código de conducta contra la explotación de menores con todo el equipo', area:'Legal', quien:CFG.dueno, estado:'Pendiente', prioridad:'Alta' },
    { n:'Pedir los papeles de cada bote y transportador aliado', area:'Proveedores', quien:CFG.equipo, estado:'Pendiente', prioridad:'Alta' },
    { n:'Revisar los documentos legales con un abogado', area:'Legal', quien:CFG.dueno, estado:'Pendiente', prioridad:'Media' },
    { n:'Grabar fotos y videos propios de los tours', area:'Contenido', quien:CFG.equipo, estado:'Pendiente', prioridad:'Media' },
    { n:'Publicar la página principal', area:'Web', quien:CFG.equipo, estado:'Pendiente', prioridad:'Media' },
  ],
  cuentas:[
    { n:'Instagram', para:'Vitrina de la marca', estado:CFG.instagram?'Activa':'Por crear', link:CFG.instagram?'https://www.instagram.com/'+CFG.instagram:'https://www.instagram.com', usuario:CFG.instagram?'@'+CFG.instagram:'', quien:CFG.dueno },
    { n:'WhatsApp Business', para:'Atención y ventas', estado:'Activa', link:'https://wa.me/'+CFG.telefono.replace(/\D/g,''), usuario:CFG.telefono, quien:CFG.dueno },
    { n:'Correo', para:'Contacto oficial', estado:'Activa', link:'mailto:'+CFG.correo, usuario:CFG.correo, quien:CFG.dueno },
    { n:'Página web', para:'Sitio oficial', estado:CFG.web?'Activa':'Por crear', link:CFG.web||'https://pages.github.com', usuario:'', quien:CFG.equipo },
    { n:'Google Business Profile', para:'Aparecer en Maps y recibir reseñas', estado:'Por crear', link:'https://business.google.com', usuario:'', quien:CFG.equipo },
    { n:'Meta Business Suite', para:'Anuncios e Instagram', estado:'Por crear', link:'https://business.facebook.com', usuario:'', quien:CFG.equipo },
    { n:'TikTok', para:'Videos cortos', estado:'Por crear', link:'https://www.tiktok.com', usuario:'', quien:CFG.equipo },
    { n:'Dominio propio', para:'Web y correos con el nombre de la marca', estado:'Por crear', link:'https://www.namecheap.com', usuario:'', quien:CFG.equipo },
    { n:'Tripadvisor', para:'Reseñas de viajeros', estado:'Por crear', link:'https://www.tripadvisor.com/Owners', usuario:'', quien:CFG.equipo },
    { n:'Google Calendar', para:'Agenda de tours y traslados del equipo', estado:'Por crear', link:'https://calendar.google.com', usuario:'', quien:CFG.equipo },
    { n:'Pasarela de pago', para:'Cobrar con tarjeta', estado:'Por crear', link:'https://wompi.com', usuario:'', quien:CFG.dueno },
    { n:'Gestor de contraseñas', para:'Guardar todas las claves en un solo sitio', estado:'Por crear', link:'https://1password.com', usuario:'', quien:CFG.dueno },
    { n:'Canva', para:'Piezas rápidas con la marca', estado:'Por crear', link:'https://www.canva.com', usuario:'', quien:CFG.equipo },
  ],
};

/* Permisos para operar en Colombia: [id, nombre, entidad, nota]. Revísalos con tu contador. */
const PERMISOS = [
  ['rut','RUT','DIAN','Registro de la persona o de la empresa ante la DIAN.'],
  ['empresa','Sociedad y NIT','Cámara de Comercio','Separa los bienes de la empresa de los personales.'],
  ['rnt','Registro Nacional de Turismo','Cámara de Comercio','Obligatorio para vender planes turísticos. Se renueva entre el 1 de enero y el 31 de marzo.'],
  ['fontur','Contribución parafiscal al turismo','Fontur','Se liquida y paga cada trimestre.'],
  ['transporte','Forma legal de mover pasajeros','Ministerio de Transporte','El Decreto 431 de 2017 dice que el transporte especial lo prestan empresas habilitadas. Definir con un abogado: habilitarse o contratar una empresa habilitada.'],
  ['seguros','Pólizas de responsabilidad civil','Aseguradora','Que cubran pasajeros y la actividad real de la agencia.'],
  ['botes','Papeles de cada bote aliado','Capitanía de Puerto (DIMAR)','Matrícula, certificados, seguro y licencia del capitán antes de subir un cliente.'],
  ['factura','Facturación electrónica','DIAN','Necesaria para cobrar a empresas, hoteles y agencias.'],
  ['datos','Política de datos publicada','SIC','Ley 1581 de 2012. El texto está en Documentos.'],
  ['conducta','Código contra la explotación sexual de menores','Ministerio de Comercio','Ley 679 de 2001, obligatorio para prestadores turísticos. El texto está en Documentos.'],
  ['marca','Registro de la marca','SIC','Revisar primero si el nombre está libre en las clases de turismo y transporte.'],
  ['empleo','Contratos y seguridad social del equipo','UGPP','Un conductor o guía con sueldo y horario suele ser un contrato laboral.'],
];

/* Protocolos: lo que hace el equipo en cada servicio, en orden */
const PROTOCOLOS = [
  { id:'aeropuerto', n:'Llegada al aeropuerto', pasos:['El día antes: confirmar vuelo, pasajeros, maletas y hotel','Dos horas antes: carro limpio, agua fría y aire listo','Al aterrizar: escribir "Ya estamos en la salida, con tu nombre"','Letrero con el nombre a la altura del pecho','Recibir las maletas y ofrecer agua','Dejar al viajero en la puerta del hotel y confirmar el próximo servicio'] },
  { id:'tour', n:'Día de tour', pasos:['Tres días antes: confirmar operador, cupos, seguro y clima','El día antes: lista de pasajeros, alergias y punto de recogida','Recoger en el hotel a la hora exacta','Charla de seguridad antes de empezar','Foto del grupo al salir y al volver','Llevar a cada viajero de vuelta a su hotel'] },
  { id:'bote', n:'Salida en bote', pasos:['Revisar matrícula, seguro y licencia del capitán','Confirmar con la capitanía que se puede navegar','Chalecos puestos antes de zarpar','Nunca superar la capacidad autorizada','El capitán decide si se zarpa o se regresa','Contar a los pasajeros al subir y al bajar'] },
  { id:'problema', n:'Cuando algo falla', pasos:['Responder en menos de cinco minutos, aunque no haya solución','Decir qué pasó en una frase, sin culpar a nadie','Ofrecer dos salidas concretas','Resolver primero y hablar de dinero después','Anotar la novedad en la reserva','Escribir al viajero al día siguiente'] },
  { id:'cierre', n:'Despedida y reseña', pasos:['Mensaje el último día con la hora del traslado','Cobrar el saldo antes de salir al aeropuerto','Dos días después: pedir la reseña con el link','A los 30 días: mandar una foto del viaje','Guardar gustos y fechas especiales para el próximo viaje'] },
];

const VOZ = { es:['Describe lo que se vive, no solo lo que cuesta','Frases cortas y claras','Trata al viajero de tú, con calma','Promete solo lo que el equipo controla'], no:['Palabras vacías como el mejor o el número uno','Urgencia falsa o "últimos cupos" que no son verdad','Muchos emojis en piezas oficiales','Precios escondidos'], frases:['Tú llegas. Nosotros ya estamos ahí.','Un día que no tienes que planear.','Una persona real te atiende.','Lo que prometemos, lo cumplimos.'] };

/* Piezas de marca: [id, nombre, medida y material, generador en el brand book] */
const PIEZAS = [
  ['tarjetas','Tarjetas','90 × 50 mm, papel grueso','tarjeta'],['bandera','Bandera o pendón','150 × 100 cm, impresión por los dos lados','bandera'],['manillas','Manillas o cintas','15 × 350 mm, tejidas','manilla'],['letrero','Letrero con nombre','A3 horizontal, con el nombre del cliente','letrero'],
  ['bienvenida','Sobre y tarjeta de agradecimiento','Sobre C6, tarjeta A6',''],['uniforme','Uniforme','Camiseta o camisa con el logo bordado de 45 mm',''],['papeleria','Carpeta y papel membrete','Carta, papel de 120 g',''],
  ['equipaje','Empaque o bolsa','Bolsa de papel o tela con el logo',''],['camioneta','Marca en el vehículo','Logo de 18 cm en la puerta, vinilo mate',''],
];

/* Carpeta legal de la empresa: [nombre, grupo, entidad, para qué sirve o cuándo se pide] */
const PAPELES = [
  ['Documento de constitución y estatutos','Sociedad','Cámara de Comercio','Crea la empresa. El formato está en Administración.'],
  ['Certificado de existencia y representación','Sociedad','Cámara de Comercio','Bancos y clientes suelen pedirlo con menos de 30 días de expedido.'],
  ['Matrícula mercantil','Sociedad','Cámara de Comercio','Se renueva entre el 1 de enero y el 31 de marzo.'],
  ['Cédula del representante legal','Sociedad','Registraduría','Copia por los dos lados.'],
  ['Libro de actas y libro de accionistas','Sociedad','Cámara de Comercio','Se registran una vez y se mantienen al día.'],
  ['RUT de la empresa','Impuestos','DIAN','Revisar que incluya las actividades reales de la empresa.'],
  ['Firma electrónica','Impuestos','DIAN','Para declarar y firmar. Anotar aquí solo la fecha en que vence, nunca la clave.'],
  ['Autorización de facturación','Impuestos','DIAN','Tiene fecha de vencimiento y rango de números.'],
  ['Registro de industria y comercio','Impuestos','Alcaldía de tu ciudad','Impuesto por la actividad en la ciudad.'],
  ['Registro Nacional de Turismo','Turismo','Cámara de Comercio','Se renueva entre el 1 de enero y el 31 de marzo.'],
  ['Contribución al turismo','Turismo','Fontur','Se liquida cada trimestre.'],
  ['Código de conducta firmado','Turismo','Ministerio de Comercio','Ley 679 de 2001. Lo firma cada persona del equipo.'],
  ['Beneficiarios finales','Impuestos','DIAN','Dice quiénes son los dueños reales. Confirmar plazos con el contador.'],
  ['Póliza de responsabilidad civil','Seguros','Aseguradora','Debe nombrar la actividad real de la empresa.'],
  ['Afiliación a ARL','Equipo','Administradora de riesgos','Antes del primer día de trabajo.'],
  ['Afiliaciones a salud, pensión y caja','Equipo','EPS, fondo y caja','Una por trabajador.'],
  ['Sistema de seguridad y salud','Equipo','Ministerio del Trabajo','Se autoevalúa cada año.'],
  ['Solicitud de registro de marca','Marca','SIC','El registro dura 10 años y se renueva.'],
  ['Certificación bancaria','Banco','Banco','A nombre de la sociedad, para recibir pagos de clientes.'],
];
/* [qué, cada cuánto, meses (1-12), quién] · fechas exactas: según el NIT y el calendario del año */
const DEBERES = [
  ['Renovar matrícula mercantil','Cada año',[1,2,3],CFG.dueno],['Renovar el Registro Nacional de Turismo','Cada año',[1,2,3],CFG.dueno],['Contribución al turismo, Fontur','Cada trimestre',[1,4,7,10],'Contador'],['Asamblea ordinaria y aprobación de cuentas','Cada año',[1,2,3],'Socios'],
  ['Declaración de IVA','Cada dos o cuatro meses',[1,3,5,7,9,11],'Contador'],['Retención en la fuente','Cada mes',[1,2,3,4,5,6,7,8,9,10,11,12],'Contador'],
  ['Declaración de renta','Cada año',[4,5],'Contador'],['Información exógena','Cada año',[4,5,6],'Contador'],['Industria y comercio','Según calendario de la ciudad',[],'Contador'],
  ['Seguridad social y nómina electrónica','Cada mes',[1,2,3,4,5,6,7,8,9,10,11,12],'Contador'],['Prima de servicios','Dos veces al año',[6,12],CFG.dueno],['Cesantías al fondo','Cada año',[2],'Contador'],['Autoevaluación de seguridad y salud','Cada año',[12,1],CFG.dueno],
];
SEMILLA.papeles = PAPELES.map(([n,tipo,entidad,nota]) => ({ n, tipo, entidad, nota, estado:'Falta', numero:'', expedido:'', vence:'', link:'' }));
