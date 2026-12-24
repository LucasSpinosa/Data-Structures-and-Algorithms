function buscaBinaria(array, alvo, tamanho){
    let inicio = 0;
    let fim = tamanho-1;

    while(inicio <= fim){
        let meio = Math.floor(inicio + (fim - inicio) / 2);

        if(array[meio] == alvo){
            return meio;
        }
        else if(array[meio] > alvo){
            fim = meio - 1;
        }
        else{
            inicio = meio + 1;
        }
    }

    return -1;
}

//-------------------------------------------------------------------------------

const array = new Array(1, 5, 10, 20, 50, 100, 500);
const alvo = 50;

let resultado = buscaBinaria(array, alvo, array.length);

if(resultado == -1){
    console.log("Elemento não encontrado no array.");
}
else{
    console.log(`Elemento encontrado no indice ${resultado}`);
}