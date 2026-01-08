const API_URL = '/api/personajes';
const tabla = document.getElementById('tablaPersonajes');
const form = document.getElementById('personajeForm');

async function cargarPersonajes() {
  const res = await fetch(API_URL);
  const personajes = await res.json();

  tabla.innerHTML = '';
  personajes.forEach(p => {
    tabla.innerHTML += `
      <tr>
        <td>${p.nombre}</td>
        <td>${p.poderes}</td>
        <td>${p.primera_aparicion}</td>
        <td>${p.popularidad}</td>
        <td>
          <button onclick="editar('${p._id}')">Editar</button>
          <button onclick="eliminar('${p._id}')">Eliminar</button>
        </td>
      </tr>
    `;
  });
}

form.addEventListener('submit', async e => {
  e.preventDefault();

  const personaje = {
    nombre: nombre.value,
    introduccion: introduccion.value,
    poderes: poderes.value,
    primera_aparicion: primera_aparicion.value,
    popularidad: popularidad.value
  };

  if (id.value) {
    await fetch(`${API_URL}/${id.value}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(personaje)
    });
  } else {
    await fetch(API_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(personaje)
    });
  }

  resetForm();
  cargarPersonajes();
});

async function editar(idPersonaje) {
  const res = await fetch(`${API_URL}/${idPersonaje}`);
  const p = await res.json();

  id.value = p._id;
  nombre.value = p.nombre;
  introduccion.value = p.introduccion;
  poderes.value = p.poderes;
  primera_aparicion.value = p.primera_aparicion;
  popularidad.value = p.popularidad;
}

async function eliminar(idPersonaje) {
  if (confirm('¿Eliminar personaje?')) {
    await fetch(`${API_URL}/${idPersonaje}`, { method: 'DELETE' });
    cargarPersonajes();
  }
}

function resetForm() {
  form.reset();
  id.value = '';
}

cargarPersonajes();
