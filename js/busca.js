const termoBusca = new URLSearchParams(location.search).get("busca") || "";
const normalizar = texto => texto.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
const palavras = normalizar(termoBusca).split(/\s+/).filter(Boolean);
const campoBusca = document.getElementById("busca-cliente");
campoBusca.value = termoBusca;
let total = 0;
document.querySelectorAll("#resultados .produto-categoria").forEach(produto => {
    const conteudo = normalizar(produto.textContent);
    const corresponde = palavras.every(palavra => conteudo.includes(palavra));
    produto.hidden = !corresponde;
    if (corresponde) total++;
});
document.getElementById("resultado-busca").textContent = termoBusca.trim()
    ? total + (total === 1 ? " resultado para “" : " resultados para “") + termoBusca.trim() + "”"
    : total + " produtos disponíveis";
document.getElementById("busca-vazia").hidden = total !== 0;
