# Tic Tac Toe vs IA

Juego de Ta-Te-Ti en el navegador donde el jugador humano enfrenta a una inteligencia artificial entrenada con TensorFlow.js.

---

## Descripción general

El proyecto consiste en un único archivo HTML autocontenido que carga un modelo de red neuronal preentrenado y permite jugar al Ta-Te-Ti contra la máquina. La IA usa el modelo para predecir el mejor movimiento en cada turno; si el modelo no está disponible, cae automáticamente a movimientos aleatorios.

---

## Estructura de archivos

```
proyecto/
├── index.html          # Juego completo (HTML + CSS + JS)
└── model/
    ├── ttt_model.json  # Arquitectura del modelo (TensorFlow.js)
    └── *.bin           # Pesos del modelo
```

---

## Tecnologías utilizadas

| Tecnología | Rol |
|---|---|
| HTML/CSS/JS puro | Interfaz y lógica del juego |
| TensorFlow.js 3.0 | Carga y ejecución del modelo en el navegador |
| Modelo de red neuronal | Decide los movimientos de la IA |

---

## Cómo funciona el juego

### Representación del tablero

El tablero es un array de 9 posiciones:

```
[0, 1, 2]
[3, 4, 5]
[6, 7, 8]
```

Cada celda puede tener tres valores:
- `1` → jugador humano (X)
- `-1` → máquina (O)
- `0` → vacío

### Flujo de turnos

```
Jugador hace click
      ↓
Se registra la jugada (board[i] = 1)
      ↓
¿Ganó el jugador? → Fin
      ↓
¿Tablero lleno? → Empate
      ↓
machineMove() — la IA elige una celda
      ↓
¿Ganó la máquina? → Fin
      ↓
Se devuelve el turno al jugador
```

### Decisión de la IA

1. El array de 9 valores del tablero se convierte en un tensor de forma `[1, 9]`.
2. El modelo devuelve un vector de 9 probabilidades, una por celda.
3. Se selecciona la celda vacía con mayor probabilidad.
4. Si el modelo no carga, se elige una celda vacía al azar.

```javascript
const t = tf.tensor([board], [1, 9]);
const pred = model.predict(t);
const data = await pred.data();
// elegir la celda vacía con mayor data[i]
```

---

## El modelo

El modelo fue entrenado externamente (fuera del navegador) y exportado en formato TensorFlow.js.

- **Entrada:** vector de 9 valores (estado del tablero)
- **Salida:** vector de 9 valores (probabilidad de jugar en cada celda)
- **Formato de archivo:** `ttt_model.json` + archivos `.bin` de pesos

Para generar el modelo, se puede entrenar una red en Python con Keras y exportarla:

```python
import tensorflowjs as tfjs
tfjs.converters.save_keras_model(modelo, "model/")
```

---

## Cómo ejecutar

Por seguridad, los navegadores bloquean la carga de archivos locales con `fetch`. El proyecto debe servirse desde un servidor HTTP, no abriéndolo directamente como archivo.

**Opción rápida con Python:**

```bash
python -m http.server 8000
# Abrir http://localhost:8000
```

**Opción con Node.js:**

```bash
npx serve .
```

---

## Lógica de detección de ganador

Se verifican las 8 combinaciones ganadoras posibles:

```javascript
const wins = [
  [0,1,2], [3,4,5], [6,7,8],  // filas
  [0,3,6], [1,4,7], [2,5,8],  // columnas
  [0,4,8], [2,4,6]             // diagonales
];
```

---

## Estadísticas

El juego lleva un conteo de victorias, derrotas y empates en memoria durante la sesión.

---

## Notas de desarrollo

- La variable `active` bloquea las celdas mientras la IA "piensa", evitando que el jugador haga doble click o interrumpa el turno de la máquina.
- `tf.tensor()` y `model.predict()` devuelven tensors que deben liberarse manualmente con `.dispose()` para evitar pérdidas de memoria en GPU/WebGL.
- El delay de 500ms antes del movimiento de la IA es intencional: da feedback visual de que la máquina está "pensando".
