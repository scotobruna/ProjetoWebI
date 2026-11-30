function carregarObjetos() {
    let objetos = JSON.parse(localStorage.getItem("objetos")) || [];

    document.getElementById("formBusca").addEventListener("submit", function(event) {
        event.preventDefault();

        let busca = document.getElementById("busca").value.toLowerCase();
        let resultados = document.getElementById("resultados");

        let encontrados = objetos.filter(objeto =>
            (objeto.descricao.toLowerCase().includes(busca) ||
            objeto.categoria.toLowerCase().includes(busca)) &&
            objeto.status != "Devolvido"
        );

        if (encontrados.length == 0) {
            resultados.innerHTML = "<p>Nenhum objeto encontrado.</p>";
        } else {
            resultados.innerHTML = "";

            encontrados.forEach(objeto => {
                resultados.innerHTML += `
                    <div class="resultado-item">
                        <h3>${objeto.descricao}</h3>
                        <p><strong>Categoria:</strong> ${objeto.categoria}</p>
                        <p><strong>Data encontrada:</strong> ${objeto.dataEncontrado}</p>
                        <span class="status-objeto">${objeto.status}</span>
                    </div>
                `;
            });
        }
    });
}

carregarObjetos();