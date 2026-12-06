import type { Livro } from "../data/livros";

export const API_URL = "https://api-biblioteca-u57c.onrender.com/livros";

export type DadosLivro = {
    titulo: string;
    autor: string;
    descricao: string;
    categoria: string;
    paginas: number;
    avaliacao: number;
    status: "Disponível" | "Emprestado";
    imagem: string;
};
type LivroApi = {
    _id: string;
    titulo: string;
    autor: string;
    descricao: string;
    categoria: string;
    paginas: number;
    avaliacao: number;
    status: "Disponível" | "Emprestado";
    imagem: string;
};
function apiParaLivro(livro: LivroApi): Livro {
    return {
        id: livro._id,
        titulo: livro.titulo,
        autor: livro.autor,
        descricao: livro.descricao,
        categoria: livro.categoria,
        paginas: livro.paginas,
        avaliacao: livro.avaliacao,
        status: livro.status,
        imagem: { uri: livro.imagem }
    };
}

export async function listarLivros(): Promise<Livro[]> {
    const resposta = await fetch(API_URL);
    if (!resposta.ok)
        throw new Error("Não foi possível consultar a API.");
    const livros: LivroApi[] = await resposta.json();
    return livros.map(apiParaLivro);
}

export async function buscarLivroPorId(id: string): Promise<Livro | undefined> {
    const resposta = await fetch(`${API_URL}/${id}`);
    if (resposta.status === 404)
        return undefined;
    if (!resposta.ok)
        throw new Error("Não foi possível consultar o livro.");
    const livro: LivroApi = await resposta.json();
    return apiParaLivro(livro);
}

export async function cadastrarLivro(livro: DadosLivro): Promise<void> {
    const resposta = await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(livro),
    });
    if (!resposta.ok) {
        throw new Error("Não foi possível cadastrar o livro.");
    }
}

export async function atualizarLivro(id: string, livro: DadosLivro): Promise<void> {
    const resposta = await fetch(`${API_URL}/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(livro),
    });
    if (!resposta.ok) {
        throw new Error("Não foi possível atualizar o livro.");
    }
}

export async function removerLivroPorId(id: string): Promise<void> {
    const resposta = await fetch(`${API_URL}/${id}`, {
        method: "DELETE",
    });
    if (!resposta.ok) {
        throw new Error("Não foi possível excluir o livro.");
    }
}
