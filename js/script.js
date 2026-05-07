let opcion = Number(prompt(
    "Seleccione un ejercicio : " +
    "1. Validar si es mayor de edad " +
    "2. Validar si un número es positivo, negativo o cero" +
    "3. Evaluar Nota" +
    "4. Día de la semana" + 
    "5. Tabla de Multiplicar"
));

if (opcion === 1) {
    let edad = Number(prompt("Ingrese su edad : "))
    if (edad >- 18) {
        alert('Eres mayor de edad');
    } else {
        alert('Eres menor de edad')
    }
} else if (opcion === 2){
    let num = Number(prompt("Ingrese un número : "));
    if (num > 0) {
        alert("El número es positivo");
    } else if (num < 0) {
        alert("El número es negativo")
    } else {
        alert("El número es 0")
    }

} else if(opcion === 3){
    let nota = Number(prompt("ingree una nota del 1 al 7"))
    if (nota >= 6 && nota <= 7){
        alert('Excelente')
    } else if (nota >= 4 && nota < 6){
        alert('Aprobado')
    } else if (nota >= 1 && nota < 4){
        alert('Reprobado')
    } else {
        alert('Nota inválida')
    }
} else if (opcion === 4) {
    let dia = Number(prompt("Ingrese día de la semana del 1 al 7 : "))
    switch (dia) {
        case 1:
            alert("Lunes");
            break;
        case 2:
            alert("Martes");
            break;
        case 3:
            alert("Miércoles");
            break;
        case 4:
            alert("Jueves");
            break;
        case 5:
            alert("Viernes");
            break;
        case 6:
            alert("Sábado");
            break;
        case 7:
            alert("Domingo");
            break;
        default:
            alert("Número no válido, debe ingresar días de la semana entre 1 y el 7");
            break;
    }
} else if (opcion === 5) {
    let num = Number(prompt("Ingrese un número para generar su tabla : "));
    console.log(`Tabla de multiplicar ${num}`);

    for(let i = 1; i <= 10; i++) {
        console.log(`${num} x ${i} = ${num*i}`);
    }
}

else {
    alert("Opción no válida, debe seleccionar entre el 1 al 9")
}