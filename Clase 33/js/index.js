let alumno = {
    nombre: 'Matteo',
    edad:26,
    saludar:persona =>console.log(`Hola ${persona} me llamo ${alumno.nombre} y tengo ${alumno.edad} anos.`)
    }


alumno.saludar('Alexandra')

let carrito = [
    {nombre: 'zapatos', precio:50, cantidad:3},
    {nombre: 'mochos', precio:20, cantidad:5},
    {nombre: 'moto', precio:110, cantidad:2}
]

let count = 0
console.log(carrito[count].nombre)

document.getElementById('siguente-producto').addEventListener('click',() => {
count++
console.log(carrito[count].nombre)
})

let patron=/matteo/
console.log(patron.test('dellorsomatteo88@gmail.com'))