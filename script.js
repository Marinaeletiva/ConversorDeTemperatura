function ParaFahrenheit() {
    let Celsius = Number(document.getElementById("Temp").value);
    if (isNaN(Celsius)){
        document.getElementById("resultado").innerText= "Não é válido";
    }
    let fahrenheit = (Celsius * 9/5) + 32;
    resultado.innerText = "Resultado " + fahrenheit.toFixed(2) + " °F";

}
function ParaCelsius() {
    let fahrenheit = Number(document.getElementById("Temp").value);
    if (isNaN(fahrenheit)){
        document.getElementById("Resultado").innerText= "Não é válido";
    }
    let Celsius = (fahrenheit - 32) * 5/9;
    resultado.innerText = "Resultado " + Celsius.toFixed(2) + " °C"
}