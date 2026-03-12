/*
Solo validaciones:

campos obligatorios

    año de 4 cifras
    rango entre 1800 y año actual
    URL válida si quieres añadir un extra
*/
/*
VALIDACIÓN + LÓGICA DE LA APP

- obtener datos del formulario
- validar campos
- mostrar películas en la tabla
- añadir película al array
- filtrar por género
- filtrar por texto
*/
//añades, editas, borras y filtras

// Referencias HTML -> obtener datos del formulario
const formulario = document.getElementById("movie-form");
const tbody = document.getElementById("movies-tbody");
const filtroGenero = document.getElementById("filter-genero");
const filtroTexto = document.getElementById("filter-texto");
const formTitle = document.getElementById("form-title");
const submitBtn = document.getElementById("submit-btn");
const cancelEditBtn = document.getElementById("cancel-edit-btn");

const tituloInput = document.getElementById("titulo");
const anioInput = document.getElementById("anio");
const descripcionInput = document.getElementById("descripcion");
const urlFotoInput = document.getElementById("urlFoto");
const generoInput = document.getElementById("genero");

// Esta variable te dira si estas editando o creando.
// Y si vale un id → estás editando esa película.
let peliculaEnEdicion = null;// Este caso te dice que si vale null → estás añadiendo una nueva

// Mostrar películas en la tabla
function mostrarPeliculas(listaPeliculas) {

    //Vaciamos la tabla
    tbody.innerHTML = "";

    //Si no hay películas, mostrar mensaje
    if (listaPeliculas.length === 0) {
        tbody.innerHTML = `
            <tr>
                <td colspan="6">No hay películas para mostrar</td>
            </tr>
        `;
        return;
    }

    //Si hay películas, recorrerlas
    for (const pelicula of listaPeliculas) {
        tbody.innerHTML += `
        <tr>
            <td>
                <img src="${pelicula.urlFoto}" alt="${pelicula.titulo}">
            </td>
            <td>${pelicula.titulo}</td>
            <td>${pelicula.anio}</td>
            <td>${pelicula.descripcion}</td>
            <td>${formatearGenero(pelicula.genero)}</td>
            <td>
                <button onclick="editarPelicula(${pelicula.id})">Editar</button>
                <button onclick="borrarPelicula(${pelicula.id})">Borrar</button>
            </td>
        </tr>`;
    }
}

// Convertir género para mostrar bonito
function formatearGenero(genero) {
    switch (genero) {
        case "terror":
            return "Terror";
        case "accion":
            return "Acción";
        case "comedia":
            return "Comedia";
        case "romantica":
            return "Romántica";
        default:
            return genero;
    }
}

// Mostrar películas al cargar la página
mostrarPeliculas(peliculas);

// Obtener datos del formulario
function obtenerDatosFormulario() {
    return {
        titulo: tituloInput.value.trim(),
        anio: anioInput.value.trim(),
        descripcion: descripcionInput.value.trim(),
        urlFoto: urlFotoInput.value.trim(),
        genero: generoInput.value
    };
}

// Evento del formulario
formulario.addEventListener("submit", function (e) {
    //evitar que se recargue la página
    e.preventDefault();

    //recoger los datos
    const datos = obtenerDatosFormulario();

    //validarlos
    let esValido = validarFormulario(datos);

    //si todo está bien, añadir la película
    if (esValido) {

        //esto es que si no esta editando ya que es null y para editar debería ser un número/id
        //crea un objeto nuevo y lo mete en peliculas
        if (peliculaEnEdicion === null) {
            // añadir película nueva
            const nuevaPelicula = {
                id: Date.now(), /*peliculas.length + 1, Lo malo de esto es que si borras una peli se podría repetir el id*/
                titulo: datos.titulo,
                anio: Number(datos.anio),
                descripcion: datos.descripcion,
                urlFoto: datos.urlFoto,
                genero: datos.genero
            };

            //añade un elemento al final del array
            peliculas.push(nuevaPelicula);
            //Si antes pulsaste un botón editar, tu función --> peliculaEnEdicion = id;
        } else {
            // editar película existente
            for (const pelicula of peliculas) {
                if (pelicula.id === peliculaEnEdicion) {
                    pelicula.titulo = datos.titulo;
                    pelicula.anio = Number(datos.anio);
                    pelicula.descripcion = datos.descripcion;
                    pelicula.urlFoto = datos.urlFoto;
                    pelicula.genero = datos.genero;
                }
            }
        }

        //llamamos a la funcion
        resetearFormulario();

        aplicarFiltros();
    }
});

// Limpiar errores
function limpiarErrores() {
    document.getElementById("error-titulo").textContent = "";
    document.getElementById("error-anio").textContent = "";
    document.getElementById("error-descripcion").textContent = "";
    document.getElementById("error-urlFoto").textContent = "";
    document.getElementById("error-genero").textContent = "";
}

// Validar formulario
function validarFormulario(datos) {
    limpiarErrores();

    let esValido = true;
    let anioActual = new Date().getFullYear();
    let regexAnio = /^\d{4}$/;

    // Validar título
    if (datos.titulo === "") {
        document.getElementById("error-titulo").textContent = "El título es obligatorio";
        esValido = false;
    }

    // Validar año
    if (datos.anio === "") {
        document.getElementById("error-anio").textContent = "El año es obligatorio";
        esValido = false;
    } else if (!regexAnio.test(datos.anio)) {
        document.getElementById("error-anio").textContent = "El año debe tener 4 cifras";
        esValido = false;
    } else if (Number(datos.anio) < 1800 || Number(datos.anio) > anioActual) {
        document.getElementById("error-anio").textContent = "El año debe estar entre 1800 y el año actual";
        esValido = false;
    }

    // Validar descripción
    if (datos.descripcion === "") {
        document.getElementById("error-descripcion").textContent = "La descripción es obligatoria";
        esValido = false;
    }

    // Validar URL foto
    if (datos.urlFoto === "") {
        document.getElementById("error-urlFoto").textContent = "La URL de la foto es obligatoria";
        esValido = false;
    }

    // Validar género
    if (datos.genero === "") {
        document.getElementById("error-genero").textContent = "El género es obligatorio";
        esValido = false;
    }

    return esValido;
}

// Aplicar filtros
function aplicarFiltros() {
    let generoSeleccionado = filtroGenero.value;
    let textoBusqueda = filtroTexto.value.toLowerCase();

    let peliculasFiltradas = peliculas;

    // FILTRO POR GENERO
    if (generoSeleccionado !== "todos") {
        let resultado = [];

        for (const pelicula of peliculasFiltradas) {
            //Aquí comprobamos la palabra entera que sea exactamente igual
            if (pelicula.genero === generoSeleccionado) {
                resultado.push(pelicula);
            }
        }
        peliculasFiltradas = resultado;
    }

    // FILTRO POR TEXTO
    if (textoBusqueda !== "") {
        let resultado = [];

        for (const pelicula of peliculasFiltradas) {
            //comprobamos si el título contiene el texto escrito por ejemplo solo poniendo ti te sale todos los que empiezan por ti
            if (pelicula.titulo.toLowerCase().includes(textoBusqueda)) {
                resultado.push(pelicula);
            }
        }
        peliculasFiltradas = resultado;
    }

    mostrarPeliculas(peliculasFiltradas);
}

// Evento filtro por género --> cuando cambia el select
filtroGenero.addEventListener("change", function () {
    aplicarFiltros();
});

// Evento filtro por texto --> mientras escribes en el campo de texto
filtroTexto.addEventListener("input", function () {
    aplicarFiltros();
});

/////////////////////////////////////////////////////////////////////////////////////

// Borrar pelicula por el id
function borrarPelicula(id) {
    //en el array peliculas guardaremos el nuevo array que se crea al hacer .filter(), que son las peliculas sin la peli que hemos borrado
    //peliculas = peliculas.filter(pelicula => pelicula.id !== id);//Más rapido
    peliculas = peliculas.filter(function (pelicula) {
        //nos quedamos solo con las películas cuyo id sea distinto del que quiero borrar
        return pelicula.id !== id;
    });

    //vuelve a pintar la tabla
    aplicarFiltros();
}

function editarPelicula(id) {
    //pelicula = peliculas.find(pelicuka => pelicula.id === id);//Más rapido
    //find() devuelve el primer elemento que cumple la condición
    const pelicula = peliculas.find(function (pelicula) {
        return pelicula.id === id;
    });

    //si no encuentra nada, devuelve undefined
    if (!pelicula) {
        return;
    }

    //luego rellenas cada input con .value
    tituloInput.value = pelicula.titulo;
    anioInput.value = pelicula.anio;
    descripcionInput.value = pelicula.descripcion;
    urlFotoInput.value = pelicula.urlFoto;
    generoInput.value = pelicula.genero;

    peliculaEnEdicion = id;

    //cambios visuales modo edicion
    formTitle.textContent = "Editar película";
    submitBtn.textContent = "Guardar cambios";
    cancelEditBtn.classList.remove("hidden");
}

function resetearFormulario() {
    //vacías el formulario
    formulario.reset();
    limpiarErrores();
    
    //volvemos a dejar la variable como estaba
    peliculaEnEdicion = null;

    formTitle.textContent = "Añadir nueva película";
    submitBtn.textContent = "Guardar película";
    cancelEditBtn.classList.add("hidden");
}

//boton cancelar edicion
cancelEditBtn.addEventListener("click", function () {
    resetearFormulario();
});

