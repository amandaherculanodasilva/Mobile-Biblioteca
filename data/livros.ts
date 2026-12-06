import type { ImageSourcePropType } from "react-native";

export type Livro = {
    id: string;
    titulo: string;
    autor: string;
    imagem: string;
    descricao: string;
    paginas: number;
    avaliacao: number;
    categoria: string;
    status: string;
};

export function capaLivro(imagem: string): ImageSourcePropType {
    if (imagem === "dom-casmurro.png") {
        return require("../assets/images/dom-casmurro.png");
    }
    if (imagem === "o-cortico.png") {
        return require("../assets/images/o-cortico.png");
    }
    if (imagem === "a-garota-do-lago.png") {
        return require("../assets/images/a-garota-do-lago.png");
    }
    if (imagem && (imagem.includes("https://") || imagem.includes("http://"))) {
        return { uri: imagem };
    }
    return require("../assets/images/sem-imagem.png");
}
