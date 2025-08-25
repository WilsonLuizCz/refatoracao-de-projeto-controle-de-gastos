export const obterElemento = (id) => document.getElementById(id);

export const valorNegativo = (valor) => parseFloat(valor) <= 0 || isNaN(valor);

export const formataMoeda = (valor) => valor.toFixed(2).replace('.', ',');

export const atualizarInterface = (gastoPorCategoria) => {
    const categorias = gastoPorCategoria.categorias;

    categorias.forEach(({ nome, valor }) => {
        const elemento = obterElemento(nome);
        if (elemento) {
            elemento.textContent = `${nome}: R$ ${formataMoeda(valor)}`;
        }
    });

    const elementoTotal = obterElemento("Total");
    if (elementoTotal) {
        elementoTotal.textContent = `Total: R$ ${formataMoeda(gastoPorCategoria.obterTotal())}`;
    }
};