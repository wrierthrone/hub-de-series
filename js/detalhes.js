const params =
new URLSearchParams(window.location.search);

const id = params.get("id");

async function carregarDetalhes(){

const resposta =
await fetch(
`https://api.tvmaze.com/shows/${id}`
);

const serie =
await resposta.json();

document.getElementById("detalhes").innerHTML = `

<h1>${serie.name}</h1>

<img src="${serie.image.original}">

<p>${serie.summary}</p>

<button onclick="favoritar()">
Favoritar
</button>

`;

window.serieAtual = serie;

}

function favoritar(){

    console.log("Favoritando...");

    let favoritos =
    JSON.parse(localStorage.getItem("favoritos")) || [];

    favoritos.push(window.serieAtual);

    localStorage.setItem(
        "favoritos",
        JSON.stringify(favoritos)
    );

    console.log(localStorage.getItem("favoritos"));

    alert("Favoritado!");
}

carregarDetalhes();