function calcularPromo(){
    let produto = document.getElementById("medicamento").value;
    let preco = parseFloat(document.getElementById("preco").value);

    let desconto = preco * 2;
    let valorFinal = Math.floor(desconto);
    

    document.getElementById("promo").textContent = "Promoção de  " + produto;
    document.getElementById("descricao").textContent = "Leve 2 por apenas R$: " + valorFinal.toFixed(2);

}