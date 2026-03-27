let mascotas = [
{ nombre:"Luna", edad:"2", tipo:"Perro", propietario:"Carlos" },
{ nombre:"Michi", edad:"1", tipo:"Gato", propietario:"Laura" }
];

let propietarios = [
{ nombre:"Carlos", telefono:"3001234567", direccion:"Bogotá" },
{ nombre:"Laura", telefono:"3109876543", direccion:"Medellín" }
];

let veterinarios = [
{ nombre:"Dr Juan", especialidad:"Cirugía", contacto:"3201112233" },
{ nombre:"Dra Ana", especialidad:"General", contacto:"3009998888" }
];

let editandoMascota = -1;
let editandoPropietario = -1;
let editandoVeterinario = -1;

function ingresar() {
let u = document.getElementById("u").value.trim();
let p = document.getElementById("p").value.trim();

if (!u || !p) {
document.getElementById("error-login").textContent = "Complete campos";
return;
}

if (u === "admin" && p === "1234") {
document.getElementById("login").style.display = "none";
document.getElementById("dashboard").style.display = "block";
mostrar("mascotas");
} else {
document.getElementById("error-login").textContent = "Datos incorrectos";
}
}

function salir() {
document.getElementById("login").style.display = "flex";
document.getElementById("dashboard").style.display = "none";
}

function mostrar(vista) {
let tpl = document.getElementById("vista-" + vista);
let contenido = document.getElementById("contenido");

contenido.innerHTML = "";
contenido.appendChild(tpl.content.cloneNode(true));

if (vista === "mascotas") renderMascotas();
if (vista === "propietarios") renderPropietarios();
if (vista === "veterinarios") renderVeterinarios();
}

function guardarMascota() {
let nombre = document.getElementById("m-nombre").value.trim();
let edad = document.getElementById("m-edad").value.trim();
let tipo = document.getElementById("m-tipo").value;
let propietario = document.getElementById("m-propietario").value.trim();

if (!nombre || !edad || !tipo || !propietario) {
document.getElementById("err-m").textContent = "Complete campos";
return;
}

if (editandoMascota === -1) {
mascotas.push({ nombre, edad, tipo, propietario });
} else {
mascotas[editandoMascota] = { nombre, edad, tipo, propietario };
editandoMascota = -1;
}

limpiarMascota();
renderMascotas();
}

function renderMascotas() {
let tbody = document.getElementById("body-mascotas");
if (!tbody) return;

tbody.innerHTML = "";

mascotas.forEach((m, i) => {
let fila = document.getElementById("fila-mascota").content.cloneNode(true);

fila.querySelector(".num").textContent = i + 1;
fila.querySelector(".nombre").textContent = m.nombre;
fila.querySelector(".edad").textContent = m.edad;
fila.querySelector(".tipo").textContent = m.tipo;
fila.querySelector(".propietario").textContent = m.propietario;

let btnEditar = fila.querySelector(".btn-editar");
let btnEliminar = fila.querySelector(".btn-eliminar");

btnEditar.onclick = () => editarMascota(i);
btnEliminar.onclick = () => eliminarMascota(i);

tbody.appendChild(fila);
});
}

function editarMascota(i) {
document.getElementById("m-nombre").value = mascotas[i].nombre;
document.getElementById("m-edad").value = mascotas[i].edad;
document.getElementById("m-tipo").value = mascotas[i].tipo;
document.getElementById("m-propietario").value = mascotas[i].propietario;
editandoMascota = i;
}

function eliminarMascota(i) {
mascotas.splice(i, 1);
renderMascotas();
}

function limpiarMascota() {
document.getElementById("m-nombre").value = "";
document.getElementById("m-edad").value = "";
document.getElementById("m-tipo").value = "";
document.getElementById("m-propietario").value = "";
}

function guardarPropietario() {
let nombre = document.getElementById("p-nombre").value.trim();
let telefono = document.getElementById("p-telefono").value.trim();
let direccion = document.getElementById("p-direccion").value.trim();

if (!nombre || !telefono || !direccion) {
document.getElementById("err-p").textContent = "Complete campos";
return;
}

if (editandoPropietario === -1) {
propietarios.push({ nombre, telefono, direccion });
} else {
propietarios[editandoPropietario] = { nombre, telefono, direccion };
editandoPropietario = -1;
}

limpiarPropietario();
renderPropietarios();
}

function renderPropietarios() {
let tbody = document.getElementById("body-propietarios");
if (!tbody) return;

tbody.innerHTML = "";

propietarios.forEach((p, i) => {
let fila = document.getElementById("fila-propietario").content.cloneNode(true);

fila.querySelector(".num").textContent = i + 1;
fila.querySelector(".nombre").textContent = p.nombre;
fila.querySelector(".telefono").textContent = p.telefono;
fila.querySelector(".direccion").textContent = p.direccion;

let btnEditar = fila.querySelector(".btn-editar");
let btnEliminar = fila.querySelector(".btn-eliminar");

btnEditar.onclick = () => editarPropietario(i);
btnEliminar.onclick = () => eliminarPropietario(i);

tbody.appendChild(fila);
});
}

function editarPropietario(i) {
document.getElementById("p-nombre").value = propietarios[i].nombre;
document.getElementById("p-telefono").value = propietarios[i].telefono;
document.getElementById("p-direccion").value = propietarios[i].direccion;
editandoPropietario = i;
}

function eliminarPropietario(i) {
propietarios.splice(i, 1);
renderPropietarios();
}

function limpiarPropietario() {
document.getElementById("p-nombre").value = "";
document.getElementById("p-telefono").value = "";
document.getElementById("p-direccion").value = "";
}

function guardarVeterinario() {
let nombre = document.getElementById("v-nombre").value.trim();
let especialidad = document.getElementById("v-especialidad").value.trim();
let contacto = document.getElementById("v-contacto").value.trim();

if (!nombre || !especialidad || !contacto) {
document.getElementById("err-v").textContent = "Complete campos";
return;
}

if (editandoVeterinario === -1) {
veterinarios.push({ nombre, especialidad, contacto });
} else {
veterinarios[editandoVeterinario] = { nombre, especialidad, contacto };
editandoVeterinario = -1;
}

limpiarVeterinario();
renderVeterinarios();
}

function renderVeterinarios() {
let tbody = document.getElementById("body-veterinarios");
if (!tbody) return;

tbody.innerHTML = "";

veterinarios.forEach((v, i) => {
let fila = document.getElementById("fila-veterinario").content.cloneNode(true);

fila.querySelector(".num").textContent = i + 1;
fila.querySelector(".nombre").textContent = v.nombre;
fila.querySelector(".especialidad").textContent = v.especialidad;
fila.querySelector(".contacto").textContent = v.contacto;

let btnEditar = fila.querySelector(".btn-editar");
let btnEliminar = fila.querySelector(".btn-eliminar");

btnEditar.onclick = () => editarVeterinario(i);
btnEliminar.onclick = () => eliminarVeterinario(i);

tbody.appendChild(fila);
});
}

function editarVeterinario(i) {
document.getElementById("v-nombre").value = veterinarios[i].nombre;
document.getElementById("v-especialidad").value = veterinarios[i].especialidad;
document.getElementById("v-contacto").value = veterinarios[i].contacto;
editandoVeterinario = i;
}

function eliminarVeterinario(i) {
veterinarios.splice(i, 1);
renderVeterinarios();
}

function limpiarVeterinario() {
document.getElementById("v-nombre").value = "";
document.getElementById("v-especialidad").value = "";
document.getElementById("v-contacto").value = "";
}