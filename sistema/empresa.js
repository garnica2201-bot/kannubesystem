/* Datos de la empresa. Lo más fácil es llenarlos dentro del sistema (Ajustes > Tu marca).
   Si prefieres dejarlos fijos para todos los computadores, cámbialos aquí y guarda el archivo. */
const EMPRESA_BASE = {
  marca: 'Kannu',            // nombre que sale en el logo y en todo el sistema
  lema: 'Turismo y Eventos',  // segunda línea del logo completo
  ciudad: 'Cartagena, Colombia',
  correo: 'comercialcaribbeancompany@gmail.com',
  telefono: '+57 300 243 3310',   // WhatsApp con indicativo
  web: 'https://kannu.com.co',                        // dirección de la página, si ya la tienes
  instagram: '',                  // usuario sin @
  nit: '901516214-3',                        // NIT de la empresa
  rnt: '101841',                        // Registro Nacional de Turismo
  representante: 'Edgar Johan Garnica Silva',              // representante legal
  documento: '',                  // cédula del representante
  direccion: '',                  // dirección para notificaciones
  dueno: 'Edgar',                 // quien dirige la empresa
  equipo: 'Equipo',               // la otra persona que hace tareas
  color: '#00A9CE',               // color principal de la marca
  claro: '#F3F0E9',               // color claro (papel, fondos)
  logoConNombre: true,           // true si el logo ya trae el nombre escrito
  moneda: '$',                    // símbolo de la moneda en precios y cuentas
  logo: 'marca-cliente/logo-sin-fondo.png',                       // archivo del logo dentro de sistema/marca-cliente/, por ejemplo 'marca-cliente/logo.png'
  configurado: true              // Claude lo pone en true cuando ya llenó estos datos con el cliente
};
