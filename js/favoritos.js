const favoritos =
JSON.parse(localStorage.getItem("favoritos")) || [];

const div =
document.getElementById("favoritos");

if(favoritos.length === 0){

    div.innerHTML =
    "<h2>Nenhum favorito encontrado.</h2>";

}else{

    favoritos.forEach(item => {

        div.innerHTML += `
        <div class="card">

            <img
            src="${item.image ? item.image.medium : 'assets/sem-imagem.jpg'}"
            alt="${item.name}">

            <h3>${item.name}</h3>

            <p>${item.language}</p>

            <a href="detalhes.html?id=${item.id}">
                Ver detalhes
            </a>

        </div>
        `;
    });

}