import type { ImageSourcePropType } from "react-native";

export type Livro = {
    id: string;
    titulo: string;
    autor: string;
    imagem: ImageSourcePropType;
    descricao: string;
    paginas: number;
    avaliacao: number;
    categoria: string;
    status: "Disponível" | "Emprestado";
};

export function capaLivro(imagem: ImageSourcePropType): ImageSourcePropType {
    if (typeof imagem === "object" && imagem !== null && "uri" in imagem) {
        if (imagem.uri === "dom-casmurro.png") {
            return require("../assets/images/dom-casmurro.png");
        }
        if (imagem.uri === "o-cortico.png") {
            return require("../assets/images/o-cortico.png");
        }
        if (imagem.uri === "a-garota-do-lago.png") {
            return require("../assets/images/a-garota-do-lago.png");
        }
        if (imagem.uri && (imagem.uri.includes("https://") || imagem.uri.includes("http://"))) {
            return imagem;
        }
    }
    return require("../assets/images/sem-imagem.png");
}
