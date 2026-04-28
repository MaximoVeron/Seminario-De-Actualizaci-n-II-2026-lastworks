/**
 * Servidor Node.js para Suma y Multiplicación de Matrices
 * Versión Cliente-Servidor
 */

const http = require('http');
const fs = require('fs');
const path = require('path');

const PUERTO = 3000;

// ============================================
// FUNCIONES DE OPERACIONES DE MATRICES
// ============================================

function sumarMatrices(matrizA, matrizB) {
    let resultado = [];
    for (let i = 0; i < matrizA.length; i++) {
        let fila = [];
        for (let j = 0; j < matrizA[i].length; j++) {
            fila.push(matrizA[i][j] + matrizB[i][j]);
        }
        resultado.push(fila);
    }
    return resultado;
}

function multiplicarMatrices(matrizA, matrizB) {
    let filasA = matrizA.length;
    let columnasA = matrizA[0].length;
    let columnasB = matrizB[0].length;

    let resultado = [];
    for (let i = 0; i < filasA; i++) {
        let fila = [];
        for (let j = 0; j < columnasB; j++) {
            let suma = 0;
            for (let k = 0; k < columnasA; k++) {
                suma += matrizA[i][k] * matrizB[k][j];
            }
            fila.push(suma);
        }
        resultado.push(fila);
    }
    return resultado;
}

// ============================================
// RUTAS DEL SERVIDOR
// ============================================

function manejarSolicitud(req, res) {
    // Configurar headers CORS
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

    if (req.method === 'OPTIONS') {
        res.writeHead(200);
        res.end();
        return;
    }

    // Rutas API
    if (req.url.startsWith('/api/operacion')) {
        let cuerpo = '';
        req.on('data', chunk => { cuerpo += chunk; });
        req.on('end', () => {
            try {
                const datos = JSON.parse(cuerpo);
                const { operacion, matrizA, matrizB } = datos;

                let resultado;
                if (operacion === 'suma') {
                    resultado = sumarMatrices(matrizA, matrizB);
                } else if (operacion === 'multiplicacion') {
                    resultado = multiplicarMatrices(matrizA, matrizB);
                }

                res.writeHead(200, { 'Content-Type': 'application/json' });
                res.end(JSON.stringify({ success: true, resultado }));

            } catch (error) {
                res.writeHead(400, { 'Content-Type': 'application/json' });
                res.end(JSON.stringify({ success: false, error: error.message }));
            }
        });
        return;
    }

    // Servir archivo HTML estático
    let archivoHtml = path.join(__dirname, 'index.html');
    
    fs.readFile(archivoHtml, (err, contenido) => {
        if (err) {
            res.writeHead(500);
            res.end('Error al cargar la página');
            return;
        }
        res.writeHead(200, { 'Content-Type': 'text/html' });
        res.end(contenido);
    });
}

// ============================================
// INICIAR SERVIDOR
// ============================================

const servidor = http.createServer(manejarSolicitud);

servidor.listen(PUERTO, () => {
    console.log(`========================================`);
    console.log(`  Servidor Node.js - Matrices`);
    console.log(`========================================`);
    console.log(`  Puerto: http://localhost:${PUERTO}`);
    console.log(`========================================`);
});