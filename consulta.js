let objetos = [];

function carregarObjetos() {
    fetch("objeto.json")
        .then(resposta => resposta.json())
        .then(dados => {
            objetos = dados;
        });
}

carregarObjetos();

document.getElementById("formBusca").addEventListener("submit", function(event) {
    event.preventDefault();

    let busca = document.getElementById("busca").value.toLowerCase();
    let resultados = document.getElementById("resultados");

    let encontrados = objetos.filter(objeto =>
        objeto.descricao.toLowerCase().includes(busca)
    );

    if (encontrados.length == 0) {
        resultados.innerHTML = "<p>Nenhum objeto encontrado.</p>";
    } else {
        resultados.innerHTML = "";

        encontrados.forEach(objeto => {
            resultados.innerHTML += `
                <div class="mb-3">
                    <h3>${objeto.descricao}</h3>
                    <p>Categoria: ${objeto.categoria}</p>
                    <p>Data encontrada: ${objeto.dataEncontrado}</p>
                    <p>Status: ${objeto.status}</p>
                </div>
            `;
        });
    }
});