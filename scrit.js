let valorUsuario = document.querySelector("#valor");
let moedaUsuario = document.querySelector("#moedas");
let btn = document.querySelector("#btn");

function pegarMoeda() {
    const moeda = moedaUsuario.value;
    
    let fetchAPI = fetch(`https://economia.awesomeapi.com.br/json/last/${moeda}`)
    .then((res) => res.json())
    .then((data) => {
      displeyResultado(data, moeda)
    });    
}

function displeyResultado(data, moeda) {
    const chave = moeda.replace("-","")
    const valorAtual = data[chave].bid
    const cotacao = (valorAtual * valorUsuario.value).toLocaleString("pt-br", {style: "currency", currency: "BRL"})
    const divRes = document.querySelector(".displey-res")
    const divContainer = document.querySelector(".container")

    divContainer.classList.add("style-container")

    divRes.innerHTML = `<div class="resultado">
        <p>${chave.replace("BRL","")}$ ${valorUsuario.value} = ${cotacao}</p>
        <p>${cotacao}</p>
    </div>`

}

btn.addEventListener("click", pegarMoeda);