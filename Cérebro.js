function calcularIMC(){

    //Entrada

    //Coleta dos valores inseridos na página
    let peso = document.getElementById("peso").value;
    let altura = document.getElementById("altura").value;

    //Processamento

    //Calculo do Valor do IMC
    let IMC = peso/(altura*altura);

    //Classificação a Partir do Valor de IMC
    let classIMC;
    if (IMC<18.5)
        classIMC = "Abaixo do Peso";
    else if (18.5<=IMC<=24.9)
        classIMC = "Peso Normal";
    else if (25<=IMC<=29.9)
        classIMC = "Sobrepeso";
    else if (30<=IMC<=34.9)
        classIMC = "Obesidade Grau I";
    else if (35<=IMC<=39.9)
        classIMC = "Obesidade Grau II";
    else
        classIMC = "Obesidade Grau III";

    //Saída
    document.getElementById("valorIMC").textContent = "Valor do IMC:" + IMC;
    document.getElementById("classIMC").textContent = "Classificação: " + classIMC;
} 