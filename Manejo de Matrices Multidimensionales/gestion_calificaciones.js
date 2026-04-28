/**
 * =====================================================
 * SISTEMA DE GESTIÓN DE CALIFICACIONES
 * =====================================================
 *
 * Estructura de datos: Una matriz (lista) que contiene a todos los alumnos
 * Cada alumno es una lista con: [nombre, lista de materias]
 * Cada materia es una lista con: [nombre de materia, nota]
 *
 * Ejemplo visual:
 * [
 *   ["Juan", [["Matematicas", 8], ["Lengua", 9]]],
 *   ["Ana",  [["Lengua", 10], ["Matematicas", 9]]]
 * ]
 */

// =====================================================
// 1. DATOS INICIALES
// =====================================================
// Matriz multidimensional con los datos de los alumnos
let baseDatos = [
  [
    "Juan",
    [
      ["Matematicas", 8],
      ["Lengua", 9],
      ["Sociales", 7],
      ["Naturales", 7],
    ],
  ],
  [
    "Ana",
    [
      ["Lengua", 9],
      ["Matematicas", 10],
      ["Sociales", 8],
      ["Naturales", 6],
    ],
  ],
  [
    "Luis",
    [
      ["Lengua", 6],
      ["Sociales", 8],
      ["Matematicas", 7],
      ["Naturales", 6],
    ],
  ],
  [
    "María",
    [
      ["Lengua", 9],
      ["Sociales", 10],
      ["Naturales", 10],
      ["Matematicas", 9],
    ],
  ],
];

// =====================================================
// 2. FUNCIONES SIMPLES
// =====================================================

/**
 * Busca un alumno por su nombre
 * @param {string} nombre - Nombre del alumno a buscar
 * @returns {object} - {encontrado: boolean, posicion: number, datos: array}
 */
function buscarAlumno(nombre) {
  for (let i = 0; i < baseDatos.length; i++) {
    if (baseDatos[i][0].toLowerCase() === nombre.toLowerCase()) {
      return { encontrado: true, posicion: i, datos: baseDatos[i] };
    }
  }
  return { encontrado: false, posicion: -1, datos: null };
}

/**
 * Busca una materia en la lista de un alumno
 * @param {array} listaMaterias - Lista de materias del alumno
 * @param {string} materia - Nombre de la materia a buscar
 * @returns {number} - Posición de la materia o -1 si no existe
 */
function buscarMateria(listaMaterias, materia) {
  for (let i = 0; i < listaMaterias.length; i++) {
    if (listaMaterias[i][0].toLowerCase() === materia.toLowerCase()) {
      return i;
    }
  }
  return -1;
}

// =====================================================
// 3. FUNCIONES PRINCIPALES
// =====================================================

/**
 * Muestra todos los alumnos con sus materias y notas
 */
function mostrarTodos() {
  console.log("\n=== LISTADO DE ALUMNOS ===\n");

  for (let i = 0; i < baseDatos.length; i++) {
    let alumno = baseDatos[i];
    let nombre = alumno[0];
    let materias = alumno[1];

    console.log(`📌 ${nombre}:`);

    for (let j = 0; j < materias.length; j++) {
      console.log(`   - ${materias[j][0]}: ${materias[j][1]}`);
    }
    console.log("");
  }
}

/**
 * Agrega un nuevo alumno al sistema
 */
function agregarNuevoAlumno() {
  const readline = require("readline");
  const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
  });

  rl.question("Nombre del alumno: ", function (nombre) {
    // Verificar si ya existe
    let resultado = buscarAlumno(nombre);

    if (resultado.encontrado) {
      console.log(`\n⚠️ El alumno "${nombre}" ya existe.`);
      console.log("1. Modificar una materia");
      console.log("2. Agregar una materia nueva");

      rl.question("Opción: ", function (opcion) {
        if (opcion === "1") {
          modificarNota(nombre);
        } else if (opcion === "2") {
          agregarNuevaMateria(nombre);
        }
        rl.close();
        menu();
      });
      return;
    }

    // Si no existe, pedir materias
    console.log("\nIngrese las materias (nombre y nota).");
    console.log('Escriba "fin" en el nombre para terminar.\n');

    let nuevasMaterias = [];

    pedirMateriaRecursivo(rl, nuevasMaterias, 0, function () {
      baseDatos.push([nombre, nuevasMaterias]);
      console.log(`\n✅ Alumno "${nombre}" agregado.\n`);
      rl.close();
      menu();
    });
  });
}

/**
 * Función auxiliar para pedir materias una por una
 */
function pedirMateriaRecursivo(rl, materias, indice, callback) {
  rl.question(`Materia ${indice + 1}: `, function (nomMateria) {
    if (nomMateria.toLowerCase() === "fin") {
      callback();
      return;
    }

    rl.question(`Nota de ${nomMateria}: `, function (nota) {
      let notaNum = parseFloat(nota);

      if (isNaN(notaNum) || notaNum < 0 || notaNum > 10) {
        console.log("⚠️ Nota inválida. Debe ser entre 0 y 10.");
      } else {
        materias.push([nomMateria, notaNum]);
      }

      pedirMateriaRecursivo(rl, materias, indice + 1, callback);
    });
  });
}

/**
 * Modifica la nota de una materia existente
 */
function modificarNota(nombre) {
  const readline = require("readline");
  const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
  });

  let resultado = buscarAlumno(nombre);
  let alumno = resultado.datos;
  let materias = alumno[1];

  console.log(`\nMaterias de ${nombre}:`);
  for (let i = 0; i < materias.length; i++) {
    console.log(`${i + 1}. ${materias[i][0]}: ${materias[i][1]}`);
  }

  rl.question("\nNombre de la materia a modificar: ", function (materia) {
    let pos = buscarMateria(materias, materia);

    if (pos === -1) {
      console.log(`⚠️ La materia "${materia}" no existe.`);
      rl.close();
      menu();
      return;
    }

    rl.question(`Nueva nota para ${materias[pos][0]}: `, function (nuevaNota) {
      let notaNum = parseFloat(nuevaNota);

      if (notaNum >= 0 && notaNum <= 10) {
        materias[pos][1] = notaNum;
        console.log(`\n✅ Nota actualizada: ${materias[pos][0]} = ${notaNum}`);
      } else {
        console.log("⚠️ Nota inválida.");
      }

      rl.close();
      menu();
    });
  });
}

/**
 * Agrega una nueva materia a un alumno
 */
function agregarNuevaMateria(nombre) {
  const readline = require("readline");
  const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
  });

  let resultado = buscarAlumno(nombre);
  let materias = resultado.datos[1];

  rl.question("Nombre de la nueva materia: ", function (materia) {
    let pos = buscarMateria(materias, materia);

    if (pos !== -1) {
      console.log(`⚠️ La materia "${materia}" ya existe.`);
      rl.close();
      menu();
      return;
    }

    rl.question(`Nota de ${materia}: `, function (nota) {
      let notaNum = parseFloat(nota);

      if (notaNum >= 0 && notaNum <= 10) {
        materias.push([materia, notaNum]);
        console.log(`\n✅ Materia "${materia}" agregada.`);
      } else {
        console.log("⚠️ Nota inválida.");
      }

      rl.close();
      menu();
    });
  });
}

// =====================================================
// 4. BONUS: PROMEDIOS
// =====================================================

/**
 * Muestra los alumnos ordenados por promedio
 */
function mostrarPromedios() {
  console.log("\n=== PROMEDIOS ===\n");

  // Calcular promedio de cada alumno
  let promedios = [];

  for (let i = 0; i < baseDatos.length; i++) {
    let nombre = baseDatos[i][0];
    let materias = baseDatos[i][1];

    let suma = 0;
    for (let j = 0; j < materias.length; j++) {
      suma += materias[j][1];
    }

    let promedio = suma / materias.length;
    promedios.push({ nombre: nombre, promedio: promedio });
  }

  // Ordenar por promedio (mayor a menor)
  promedios.sort(function (a, b) {
    return b.promedio - a.promedio;
  });

  // Mostrar
  for (let i = 0; i < promedios.length; i++) {
    console.log(
      `${i + 1}. ${promedios[i].nombre}: ${promedios[i].promedio.toFixed(2)}`,
    );
  }

  // Mejor promedio
  console.log(
    `\n🏆 Mejor promedio: ${promedios[0].nombre} (${promedios[0].promedio.toFixed(2)})\n`,
  );
}

// =====================================================
// 5. MENÚ PRINCIPAL
// =====================================================

function menu() {
  const readline = require("readline");
  const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
  });

  console.log("\n=== MENÚ ===");
  console.log("1. Ver todos los alumnos");
  console.log("2. Agregar nuevo alumno");
  console.log("3. Modificar nota");
  console.log("4. Ver promedios");
  console.log("5. Salir");

  rl.question("\nOpción: ", function (opcion) {
    rl.close();

    switch (opcion) {
      case "1":
        mostrarTodos();
        menu();
        break;
      case "2":
        agregarNuevoAlumno();
        break;
      case "3":
        const rl3 = readline.createInterface({
          input: process.stdin,
          output: process.stdout,
        });
        rl3.question("Nombre del alumno: ", function (nombre) {
          let resultado = buscarAlumno(nombre);
          if (resultado.encontrado) {
            modificarNota(nombre);
          } else {
            console.log(`⚠️ Alumno "${nombre}" no encontrado.`);
            menu();
          }
        });
        break;
      case "4":
        mostrarPromedios();
        menu();
        break;
      case "5":
        console.log("\n👋 Hasta luego!");
        break;
      default:
        console.log("⚠️ Opción inválida.");
        menu();
    }
  });
}

// Iniciar el programa
console.log("=== SISTEMA DE GESTIÓN DE CALIFICACIONES ===");
menu();
