# 🎬 Aplicación de Gestión de Películas

## 📌 Descripción del proyecto

Esta aplicación web permite gestionar un catálogo de películas mediante un formulario interactivo. El usuario puede **añadir, editar, eliminar y filtrar películas** dinámicamente, visualizándolas en una tabla.

El objetivo del proyecto es practicar conceptos fundamentales de **JavaScript**, especialmente:

* Manipulación del DOM
* Eventos
* Arrays y objetos
* Validación de formularios
* Renderizado dinámico
* Organización modular del código

La aplicación está desarrollada utilizando **HTML5, CSS3 y JavaScript vanilla**, sin frameworks externos.

---

# 🎯 Objetivos del ejercicio

Implementar una aplicación CRUD básica (**Create, Read, Update, Delete**) que permita:

✔ Crear películas
✔ Mostrar películas
✔ Filtrar películas
✔ Editar películas
✔ Eliminar películas

---

# 🧩 Funcionalidades implementadas

## Fase 1

### 📝 Formulario de películas

El formulario permite introducir:

* 🎬 Título
* 📅 Año
* 📄 Descripción
* 🖼 URL de la imagen
* 🎭 Género

---

### ✅ Validación de datos

Se realizan las siguientes validaciones:

| Campo       | Validación                        |
| ----------- | --------------------------------- |
| Título      | Obligatorio y mínimo 2 caracteres |
| Año         | 4 cifras obligatorias             |
| Año         | Entre 1800 y año actual           |
| Descripción | Obligatoria                       |
| URL         | Formato válido                    |
| Género      | Debe ser válido                   |

Ejemplo validación del año:

```js
const anioActual = new Date().getFullYear();

if (anio < 1800 || anio > anioActual){
   // Error
}
```

---

### 🎭 Filtro por género

Se permite filtrar por:

* Terror 👻
* Acción 💥
* Comedia 😂
* Romántica ❤️
* Todos 📚

---

### 💾 Almacenamiento de datos

Las películas se almacenan en un array:

```js
let peliculas = [];
```

Cada película sigue este modelo:

```js
{
 id: number,
 titulo: string,
 anio: number,
 descripcion: string,
 urlFoto: string,
 genero: string
}
```

---

### 📊 Visualización en tabla

Las películas se muestran usando elementos HTML semánticos:

* table
* thead
* tbody
* tr
* th
* td

Cada fila contiene:

* Imagen
* Título
* Año
* Descripción
* Género
* Acciones

---

# 🚀 Fase 2

## 🔎 Filtro por texto

Se añade un buscador que permite filtrar películas por título.

Eventos utilizados:

* onchange
* input

Método utilizado:

```js
includes()
```

Ejemplo:

```js
peliculas.filter(pelicula =>
 pelicula.titulo.toLowerCase().includes(texto)
);
```

---

## ✏ Editar película

Funcionamiento:

1. Pulsar botón editar
2. Cargar datos en el formulario
3. Modificar información
4. Guardar cambios
5. Actualizar tabla

Se reutiliza el mismo formulario para añadir y editar.

---

## 🗑 Eliminar película

Funcionamiento:

1. Pulsar botón borrar
2. Confirmar eliminación
3. Eliminar del array
4. Re-renderizar tabla

---

# 🏗 Arquitectura del proyecto

El proyecto sigue una **separación de responsabilidades** para mejorar mantenibilidad y escalabilidad.

Estructura:

```
peliculas-app/
│
├── index.html
├── README.md
│
├── css/
│   └── styles.css
│
└── js/
    ├── app.js
    ├── data.js
    ├── events.js
    ├── filters.js
    ├── ui.js
    └── validation.js
```

---

# 📂 Explicación de carpetas

## 📄 index.html

Contiene:

* Estructura base
* Formulario
* Filtros
* Tabla
* Importación de scripts

Responsabilidad:

👉 Estructura visual

---

## 🎨 css/styles.css

Contiene:

* Layout
* Estilos de tabla
* Estilos de formulario
* Botones
* Mensajes de error

Responsabilidad:

👉 Presentación visual

---

## 🗃 js/data.js

Gestiona:

* Array de películas
* Generación de IDs
* Añadir
* Editar
* Borrar

Responsabilidad:

👉 Gestión de datos (modelo)

---

## ✔ js/validation.js

Contiene:

* Validación de formulario
* Reglas de negocio

Responsabilidad:

👉 Validación de datos

---

## 🔍 js/filters.js

Contiene:

* Filtro por género
* Filtro por texto
* Filtros combinados

Responsabilidad:

👉 Filtrado de información

---

## 🖥 js/ui.js

Gestiona:

* Render de tabla
* Mostrar errores
* Limpiar formulario
* Modo edición

Responsabilidad:

👉 Interfaz de usuario

---

## ⚡ js/events.js

Gestiona:

* Eventos del formulario
* Eventos de filtros
* Click editar
* Click borrar

Responsabilidad:

👉 Controlador de eventos

---

## 🚀 js/app.js

Inicializa:

* Eventos
* Render inicial

Responsabilidad:

👉 Punto de entrada de la aplicación

---

# 🔄 Flujo de la aplicación

## Crear película

```
Usuario rellena formulario
        ↓
Validación
        ↓
Añadir al array
        ↓
Render tabla
```

---

## Editar película

```
Click editar
      ↓
Cargar datos
      ↓
Modificar
      ↓
Actualizar array
      ↓
Render tabla
```

---

## Borrar película

```
Click borrar
      ↓
Confirmación
      ↓
Eliminar del array
      ↓
Render tabla
```

---

## Filtrar películas

```
Usuario aplica filtro
        ↓
Filtrar array
        ↓
Render resultado
```

---

# 🧠 Conceptos de JavaScript trabajados

Este ejercicio aplica:

* Arrays
* Objetos
* Eventos
* addEventListener
* querySelector
* filter()
* map()
* find()
* Manipulación DOM
* Validación de formularios
* Arquitectura modular

---

# 🛠 Tecnologías utilizadas

* HTML5
* CSS3
* JavaScript ES6

---

# 📈 Posibles mejoras

Mejoras que podrían implementarse:

* Guardar datos en LocalStorage 💾
* Responsive design 📱
* Ordenar películas 🔢
* Paginación 📄
* Modal de edición 🪟
* Toast notifications 🔔
* Buscador avanzado 🔍

---

# 👨‍💻 Autor

Proyecto realizado como práctica de **JavaScript frontend** para reforzar:

* Lógica de programación
* Organización del código
* Buenas prácticas
* Manipulación del DOM

---

# ⭐ Conclusión

Este proyecto implementa una aplicación CRUD completa en JavaScript puro, aplicando buenas prácticas de organización y separación de responsabilidades, simulando la estructura de una aplicación frontend real.
