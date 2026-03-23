function promocao(){
    let produto = document.getElementById("pdt").value;
    let preco = parseFloat(document.getElementById("prc").value);

    let promo = preco * 0.5;
    let valorFinal = preco + preco + promo;

    document.getElementById("descricao").textContent = produto + " - Promoção: Leve 3 por R$:" + valorFinal;
    document.getElementById("descricaoDois").textContent = "O 3° produto custa apenas R$: " + promo;
}