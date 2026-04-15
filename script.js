let valor = Number(prompt("Digite o valor de uma compra"));
let desconto = valor*0.02
let cashback = valor*0.02
let result = valor - desconto;

if(isNaN(valor)) {
    alert("Você não digitou um número");
} else{

    if (valor >=150){
        alert(`O valor final é ${valor} `)
    }else{
        alert(`O valor final é ${valor} com o cashback de ${cashback}`);
    
    }
}
