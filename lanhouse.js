function calcular(){
    let valor = parseFloat(document.getElementById("vlr").value);
    let tempo = document.getElementById("tmp").value;

    let media = tempo/15;
    let preco = media * valor;

    document.getElementById("nada").textContent = "Valor a Pagar R$: " + preco.toFixed(2);
}