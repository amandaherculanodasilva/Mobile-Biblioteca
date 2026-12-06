export type DadosResenha = {
    livro: string;
    texto: string;
    hashtag: string;
    curtidas: number;
};

export type Resenha = {
    _id: string;
    livro: string;
    texto: string;
    hashtag: string;
    curtidas: number;
};
const URL = "https://api-biblioteca-u57c.onrender.com/resenhas";

export async function listarResenhas(): Promise<Resenha[]> {
    const resposta = await fetch(URL);
    if (!resposta.ok)
        throw new Error("Erro ao consultar resenhas");
    return await resposta.json();
}

export async function cadastrarResenha(dados: DadosResenha) {
    const resposta = await fetch(URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(dados)
    });
    if (!resposta.ok)
        throw new Error("Erro ao cadastrar");
}

export async function atualizarResenha(id: string, dados: DadosResenha) {
    const resposta = await fetch(`${URL}/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(dados)
    });
    if (!resposta.ok)
        throw new Error("Erro ao atualizar");
}

export async function excluirResenha(id: string) {
    const resposta = await fetch(`${URL}/${id}`, { method: "DELETE" });
    if (!resposta.ok)
        throw new Error("Erro ao excluir");
}

export async function buscarResenhaPorId(id: string): Promise<Resenha | undefined> {
    const resposta = await fetch(`${URL}/${id}`);
    if (resposta.status === 404)
        return undefined;
    if (!resposta.ok)
        throw new Error("Erro ao consultar resenha");
    return await resposta.json();
}
