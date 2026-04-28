"""
Servidor Python para Suma y Multiplicación de Matrices
Versión Cliente-Servidor con Flask
"""

from flask import Flask, request, jsonify, render_template
import json

app = Flask(__name__)

# ============================================
# FUNCIONES DE OPERACIONES DE MATRICES
# ============================================

def sumar_matrices(matriz_a, matriz_b):
    """Suma dos matrices del mismo tamaño"""
    resultado = []
    for i in range(len(matriz_a)):
        fila = []
        for j in range(len(matriz_a[i])):
            fila.append(matriz_a[i][j] + matriz_b[i][j])
        resultado.append(fila)
    return resultado


def multiplicar_matrices(matriz_a, matriz_b):
    """Multiplica dos matrices"""
    filas_a = len(matriz_a)
    columnas_a = len(matriz_a[0])
    columnas_b = len(matriz_b[0])

    resultado = []
    for i in range(filas_a):
        fila = []
        for j in range(columnas_b):
            suma = 0
            for k in range(columnas_a):
                suma += matriz_a[i][k] * matriz_b[k][j]
            fila.append(suma)
        resultado.append(fila)
    return resultado


# ============================================
# RUTAS DEL SERVIDOR
# ============================================

@app.route('/')
def index():
    """Serve the HTML page"""
    return render_template('index.html')


@app.route('/api/operacion', methods=['POST'])
def operacion():
    """API endpoint para operaciones de matrices"""
    try:
        datos = request.get_json()
        operacion = datos.get('operacion')
        matriz_a = datos.get('matrizA')
        matriz_b = datos.get('matrizB')

        if operacion == 'suma':
            resultado = sumar_matrices(matriz_a, matriz_b)
        elif operacion == 'multiplicacion':
            resultado = multiplicar_matrices(matriz_a, matriz_b)
        else:
            return jsonify({'success': False, 'error': 'Operación no válida'})

        return jsonify({'success': True, 'resultado': resultado})

    except Exception as e:
        return jsonify({'success': False, 'error': str(e)})


# ============================================
# INICIAR SERVIDOR
# ============================================

if __name__ == '__main__':
    print('========================================')
    print('  Servidor Python - Matrices')
    print('========================================')
    print('  Puerto: http://localhost:5000')
    print('========================================')
    app.run(debug=True, port=5000)