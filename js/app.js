import { Categoria , ListaGastosPorCategoria } from "./classes.js";
import { formataMoeda, obterElemento, valorNegativo , atualizarInterface } from "./utils.js";

const gastoPorCategoria = new ListaGastosPorCategoria(
    new Categoria("Alimentação"),
    new Categoria("Transporte"),
    new Categoria("Lazer"),
    new Categoria("Outros")
);

const formulario = document.querySelector("form");

formulario.addEventListener("submit", (evento) => {
    evento.preventDefault();

    const valorInformado = formulario.elements.valor.value;
    const categoriaInformada = formulario.elements.categoria.value;

    if (valorNegativo(valorInformado)) {
        alert("Valor inválido. O valor não pode ser negativo ou vazio.");
        return;
    }

    const categoria = gastoPorCategoria.obterCategoriaPorNome(categoriaInformada);
    categoria.adicionarValor(valorInformado);

    atualizarInterface(gastoPorCategoria);
    formulario.reset();
});
