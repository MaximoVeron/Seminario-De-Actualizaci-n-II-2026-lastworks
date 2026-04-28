"""
=====================================================
SISTEMA DE GESTIÓN DE CALIFICACIONES - VERSIÓN SIMPLIFICADA
=====================================================

Estructura de datos:
- Una lista principal (base de datos) que contiene a todos los alumnos
- Cada alumno es una lista con: [nombre, lista de materias]
- Cada materia es una lista con: [nombre de materia, nota]

Ejemplo visual:
[
    ["Juan", [["Matematicas", 8], ["Lengua", 9]]],
    ["Ana",  [["Lengua", 10], ["Matematicas", 9]]]
]
"""

# =====================================================
# 1. DATOS INICIALES
# =====================================================
base_datos = [
    ['Juan', [['Matematicas', 8], ['Lengua', 9], ['Sociales', 7], ['Naturales', 7]]],
    ['Ana', [['Lengua', 9], ['Matematicas', 10], ['Sociales', 8], ['Naturales', 6]]],
    ['Luis', [['Lengua', 6], ['Sociales', 8], ['Matematicas', 7], ['Naturales', 6]]],
    ['María', [['Lengua', 9], ['Sociales', 10], ['Naturales', 10], ['Matematicas', 9]]]
]


# =====================================================
# 2. FUNCIONES SIMPLES
# =====================================================

def buscar_alumno(nombre):
    """Busca un alumno por su nombre"""
    for i, alumno in enumerate(base_datos):
        if alumno[0].lower() == nombre.lower():
            return {'encontrado': True, 'posicion': i, 'datos': alumno}
    return {'encontrado': False, 'posicion': -1, 'datos': None}


def buscar_materia(lista_materias, materia):
    """Busca una materia en la lista de un alumno"""
    for i, m in enumerate(lista_materias):
        if m[0].lower() == materia.lower():
            return i
    return -1


# =====================================================
# 3. FUNCIONES PRINCIPALES
# =====================================================

def mostrar_todos():
    """Muestra todos los alumnos con sus materias y notas"""
    print('\n=== LISTADO DE ALUMNOS ===\n')
    
    for alumno in base_datos:
        nombre = alumno[0]
        materias = alumno[1]
        
        print(f'📌 {nombre}:')
        for materia, nota in materias:
            print(f'   - {materia}: {nota}')
        print('')


def agregar_nuevo_alumno():
    """Agrega un nuevo alumno al sistema"""
    nombre = input('Nombre del alumno: ')
    
    # Verificar si ya existe
    resultado = buscar_alumno(nombre)
    
    if resultado['encontrado']:
        print(f'\n⚠️ El alumno "{nombre}" ya existe.')
        print('1. Modificar una materia')
        print('2. Agregar una materia nueva')
        opcion = input('Opción: ')
        
        if opcion == '1':
            modificar_nota(nombre)
        elif opcion == '2':
            agregar_nueva_materia(nombre)
        return
    
    # Si no existe, pedir materias
    print('\nIngrese las materias (nombre y nota).')
    print('Escriba "fin" en el nombre para terminar.\n')
    
    nuevas_materias = []
    while True:
        nom_materia = input(f'Materia {len(nuevas_materias) + 1}: ')
        if nom_materia.lower() == 'fin':
            break
        
        try:
            nota = float(input(f'Nota de {nom_materia}: '))
            if 0 <= nota <= 10:
                nuevas_materias.append([nom_materia, nota])
            else:
                print('⚠️ Nota debe estar entre 0 y 10.')
        except ValueError:
            print('⚠️ Nota inválida.')
    
    if nuevas_materias:
        base_datos.append([nombre, nuevas_materias])
        print(f'\n✅ Alumno "{nombre}" agregado.\n')
    else:
        print('\n⚠️ No se agregaron materias.\n')


def modificar_nota(nombre):
    """Modifica la nota de una materia existente"""
    resultado = buscar_alumno(nombre)
    alumno = resultado['datos']
    materias = alumno[1]
    
    print(f'\nMaterias de {nombre}:')
    for i, (m, n) in enumerate(materias):
        print(f'{i + 1}. {m}: {n}')
    
    materia = input('\nNombre de la materia a modificar: ')
    pos = buscar_materia(materias, materia)
    
    if pos == -1:
        print(f'⚠️ La materia "{materia}" no existe.')
        return
    
    try:
        nueva_nota = float(input(f'Nueva nota para {materias[pos][0]}: '))
        if 0 <= nueva_nota <= 10:
            materias[pos][1] = nueva_nota
            print(f'\n✅ Nota actualizada: {materias[pos][0]} = {nueva_nota}')
        else:
            print('⚠️ Nota fuera de rango (0-10).')
    except ValueError:
        print('⚠️ Nota inválida.')


def agregar_nueva_materia(nombre):
    """Agrega una nueva materia a un alumno"""
    resultado = buscar_alumno(nombre)
    materias = resultado['datos'][1]
    
    materia = input('Nombre de la nueva materia: ')
    pos = buscar_materia(materias, materia)
    
    if pos != -1:
        print(f'⚠️ La materia "{materia}" ya existe.')
        return
    
    try:
        nota = float(input(f'Nota de {materia}: '))
        if 0 <= nota <= 10:
            materias.append([materia, nota])
            print(f'\n✅ Materia "{materia}" agregada.')
        else:
            print('⚠️ Nota fuera de rango (0-10).')
    except ValueError:
        print('⚠️ Nota inválida.')


# =====================================================
# 4. BONUS: PROMEDIOS
# =====================================================

def mostrar_promedios():
    """Muestra los alumnos ordenados por promedio"""
    print('\n=== PROMEDIOS ===\n')
    
    promedios = []
    
    for alumno in base_datos:
        nombre = alumno[0]
        materias = alumno[1]
        
        suma = sum(nota for _, nota in materias)
        promedio = suma / len(materias)
        promedios.append({'nombre': nombre, 'promedio': promedio})
    
    # Ordenar por promedio (mayor a menor)
    promedios.sort(key=lambda x: x['promedio'], reverse=True)
    
    # Mostrar
    for i, p in enumerate(promedios, 1):
        print(f'{i}. {p["nombre"]}: {p["promedio"]:.2f}')
    
    # Mejor promedio
    print(f'\n🏆 Mejor promedio: {promedios[0]["nombre"]} ({promedios[0]["promedio"]:.2f})\n')


# =====================================================
# 5. MENÚ PRINCIPAL
# =====================================================

def menu():
    while True:
        print('\n=== MENÚ ===')
        print('1. Ver todos los alumnos')
        print('2. Agregar nuevo alumno')
        print('3. Modificar nota')
        print('4. Ver promedios')
        print('5. Salir')
        
        opcion = input('\nOpción: ')
        
        if opcion == '1':
            mostrar_todos()
        elif opcion == '2':
            agregar_nuevo_alumno()
        elif opcion == '3':
            nombre = input('Nombre del alumno: ')
            resultado = buscar_alumno(nombre)
            if resultado['encontrado']:
                modificar_nota(nombre)
            else:
                print(f'⚠️ Alumno "{nombre}" no encontrado.')
        elif opcion == '4':
            mostrar_promedios()
        elif opcion == '5':
            print('\n👋 Hasta luego!')
            break
        else:
            print('⚠️ Opción inválida.')


# Iniciar el programa
if __name__ == '__main__':
    print('=== SISTEMA DE GESTIÓN DE CALIFICACIONES ===')
    menu()