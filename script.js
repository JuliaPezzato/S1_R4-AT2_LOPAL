let numUm = Number(prompt("Digite um número inteiro"));

if (isNaN(numUm)) {
    alert("Você não digitou um número")
} else{

    if(numUm%2==0)
    alert(`${numUm} O número é par`);

    else{
        alert(`${numUm} O número é impar`);
    }
}