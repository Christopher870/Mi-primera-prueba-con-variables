console.log ("HOLA")
console.log ("Bienvenidos al tercer bimestre")

let nombre = "Christopher"
console.log( "Hola"+  nombre)

let num1 = parseInt(prompt("Ingresa un número: "))
let num2 = parseInt(prompt("Ingresa otro número: "))

let suma = num1+num2
let resta = num1-num2
let multiplicación = num1*num2
let división = num1/num2

console.log("El primer número es"+num1)
console.log("El segundo número es"+num2)
console.log("La suma es"+suma)
console.log("La resta es"+resta)
console.log("La multiplicación es"+multiplicación)
console.log("La división es"+división)

let edad = prompt( "Ingresa tu edad: ")
if (edad >=16)[
    console.log("Eres mayorde edad! Puedes pasar")
]
else[
    console.log("Eres menor de edad! No puedes pasar!")
]

let contraseña = prompt("Ingresa la contraseña: ")
if (contraseña=="Pazybien")[
    console.log("Acceso permitido")
]
else[
    console.log("Acceso denegado")
]

let nota1 = parseInt(prompt("Ingresa la nota 1"))
let nota2 = parseInt(prompt("Ingresa la nota 2"))
let nota3 = parseInt(prompt("Ingresa la nota 3"))
let promedio = (nota1+nota2+nota3)/3
console.log("La nota 1 fue "+nota1)
console.log("La nota 2 fue "+nota2)
console.log("La nota 3 fue "+nota3)
console.log("El promedio es"+promedio)
if(promedio > 13)[
    console.log( "APROBASTES")
]
else[
    console.log("DESAPROBASTES")
]
