# 🐾 VetSystem — Sistema Veterinario CRUD

Aplicación web frontend para gestión de una clínica veterinaria. Permite administrar mascotas, propietarios y veterinarios mediante un CRUD completo, todo en el navegador sin necesidad de backend ni frameworks.

---

## 📁 Estructura del proyecto

```
veterinariaCRUD/
├── index.html      → Login + Dashboard + Templates HTML
├── css/
│   └── style.css   → Estilos de la aplicación
└── js/
    └── app.js      → Toda la lógica JavaScript (CRUD, navegación, login)
```

---

## 🚀 ¿Cómo descargar y ejecutar?

### Opción 1 — Clonar con Git
```bash
git clone https://github.com/BrayanCuervo/veterinariaCRUD.git
cd veterinariaCRUD
```

### Opción 2 — Descargar ZIP
1. Ir a [https://github.com/BrayanCuervo/veterinariaCRUD](https://github.com/BrayanCuervo/veterinariaCRUD)
2. Clic en el botón verde **Code**
3. Seleccionar **Download ZIP**
4. Descomprimir el archivo descargado

### ▶️ Ejecutar
Una vez descargado, simplemente abre el archivo `index.html` en el navegador:
- Doble clic sobre `index.html`, **o**
- Con VS Code: clic derecho → **Open with Live Server**

> No requiere instalar nada. No necesita servidor, base de datos ni internet.

---

## 🔐 Credenciales de acceso

| Campo    | Valor   |
|----------|---------|
| Usuario  | `admin` |
| Contraseña | `1234` |

---

## 📋 Funcionalidades

### Login
- Validación de campos vacíos
- Autenticación simulada con JavaScript
- Acceso al dashboard al ingresar correctamente

### Dashboard
- Menú de navegación con 3 secciones
- Carga dinámica de vistas **sin recargar la página**
- Botón de cerrar sesión

### 🐶 Gestión de Mascotas
- Campos: Nombre, Edad, Tipo (Perro/Gato/Conejo/Otro), Propietario
- Crear, listar, editar y eliminar mascotas
- Datos precargados de ejemplo

### 👤 Gestión de Propietarios
- Campos: Nombre, Teléfono, Dirección
- Crear, listar, editar y eliminar propietarios
- Datos precargados de ejemplo

### 🩺 Gestión de Veterinarios
- Campos: Nombre, Especialidad, Contacto
- Crear, listar, editar y eliminar veterinarios
- Datos precargados de ejemplo

---

## 🛠️ Tecnologías utilizadas

| Tecnología | Uso |
|---|---|
| HTML5 | Estructura y `<template>` para render dinámico |
| CSS3 | Estilos y diseño responsivo |
| JavaScript (Vanilla) | Lógica CRUD, navegación y manipulación del DOM |

> Sin frameworks. Sin librerías externas. Sin backend.

---

## 💡 Conceptos aplicados

- **`<template>`**: Se usa un template por cada entidad (vista y fila de tabla), que se clona dinámicamente con JavaScript al renderizar los datos.
- **Arrays en JS**: Los datos se almacenan en arrays (`mascotas[]`, `propietarios[]`, `veterinarios[]`) que se inicializan con datos de ejemplo.
- **Manipulación del DOM**: Las vistas se insertan y eliminan del `#contenido` sin recargar la página, simulando el comportamiento de una SPA.
- **Edición en formulario**: Al hacer clic en "Editar", los datos del registro se cargan en el formulario para ser modificados y guardados.

---

## 👨‍💻 Autor

**Brayan Cuervo**  
[github.com/BrayanCuervo](https://github.com/BrayanCuervo)
