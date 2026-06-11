async function buscarSeries(){

const termo =
document.getElementById("busca").value;

const resposta =
await fetch(
`https://api.tvmaze.com/search/shows?q=${termo}`
);

const dados =
await resposta.json();

const resultados =
document.getElementById("resultados");

resultados.innerHTML = "";

dados.forEach(item => {

resultados.innerHTML += `
<div class="card">

<img src="${item.show.image ?
item.show.image.medium :
''}">

<h3>${item.show.name}</h3>

<p>${item.show.language}</p>

<a href="detalhes.html?id=${item.show.id}">
Ver detalhes
</a>

</div>
`;

});

}