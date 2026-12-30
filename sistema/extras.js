/* BE SYSTEM · áreas a la medida del cliente.
   Aquí Claude agrega lo que la agencia necesite (por ejemplo: Guías, Grupos, Temporadas). Cada área sale en el menú
   dentro de un grupo con el nombre del cliente y su título dice "BE SYSTEM · <cliente>". No se pueden quitar ni
   reemplazar las áreas de BE SYSTEM, ni tocar la marca de BeGrow Team.

   Cómo agregar un área:
   beArea({ id:'guias', n:'Guías', icono:'compass', d:'Guías de turismo y su disponibilidad.',
     vista:()=>`<section class="caja"><h2>Hola</h2></section>` });

   Datos del área (se guardan en este navegador y salen en la copia de seguridad):
   beDato('guias')            -> lee la lista guardada
   beDato('guias', lista)     -> la guarda
   Íconos: https://lucide.dev/icons (nombre en minúscula con guiones). */
window.BE_AREAS = window.BE_AREAS || [];
function beArea(a) { window.BE_AREAS.push(a) }
function beDato(id, v) { const k = 'be-extra-' + id; try { if (v === undefined) return JSON.parse(localStorage.getItem(k) || '[]'); localStorage.setItem(k, JSON.stringify(v)); return v } catch { return [] } }

/* ---- áreas del cliente: escribir debajo de esta línea ---- */
