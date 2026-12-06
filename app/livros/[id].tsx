import { estilosAppLivrosId as styles } from "../../estilos";
import { useEffect, useState } from "react";
import { Alert, ScrollView, Text, View } from "react-native";
import { useLocalSearchParams } from "expo-router";
import NavegacaoInferior from "../../components/NavegacaoInferior";
import CapaLivro from "../../components/CapaLivro";
import AlterarStatus from "../../components/AlterarStatus";
import { Livro } from "../../data/livros";
import FuncaoVoltar from "../../components/FuncaoVoltar";
import { DadosLivro, atualizarLivro, buscarLivroPorId } from "../../services/apiService";

export default function DetalhesLivro() {
    const { id } = useLocalSearchParams<{
        id: string;
    }>();
    const [livro, setLivro] = useState<Livro | undefined>();
    const [mensagem, setMensagem] = useState("Carregando livro...");

    useEffect(() => {
        async function carregar() {
            try {
                const dados = await buscarLivroPorId(id);
                setLivro(dados);
                setMensagem(dados ? "" : "Livro não encontrado.");
            }
            catch (erro) {
                setMensagem("Não foi possível carregar o livro.");
            }
        }
        carregar();
    }, [id]);

    async function alterarStatus() {
        if (!livro)
            return;
        const novoStatus = livro.status === "Disponível" ? "Emprestado" : "Disponível";
        const dados: DadosLivro = {
            titulo: livro.titulo,
            autor: livro.autor,
            descricao: livro.descricao,
            categoria: livro.categoria,
            paginas: livro.paginas,
            avaliacao: livro.avaliacao,
            status: novoStatus,
            imagem: typeof livro.imagem === "object" && livro.imagem !== null && "uri" in livro.imagem ? livro.imagem.uri || "" : ""
        };
        try {
            await atualizarLivro(livro.id, dados);
            setLivro(await buscarLivroPorId(livro.id));
            Alert.alert("Livro atualizado", "Situação do livro alterada com sucesso!");
        }
        catch (erro) {
            Alert.alert("Erro", "Não foi possível atualizar a situação do livro.");
        }
    }
    if (!livro) {
        return (<View style={styles.tela}>
            <FuncaoVoltar
                titulo="Detalhes do livro"
                voltarPara="/livros"
            />
            <View style={styles.mensagemErro}>
                <Text style={styles.textoErro}>{mensagem}</Text>
            </View>
            <NavegacaoInferior caminho="/livros" />
        </View>);
    }
    return (<View style={styles.tela}>
        <FuncaoVoltar
            titulo="Detalhes do livro"
            voltarPara="/livros"
        />
        <ScrollView contentContainerStyle={styles.conteudo}>
            <View style={styles.areaCapa}>
                <CapaLivro
                    imagem={livro.imagem}
                    estilo={styles.capa}
                />
            </View>
            <Text style={styles.tituloLivro}>{livro.titulo}</Text>
            <Text style={styles.rotulo}>Autor</Text>
            <Text style={styles.autor}>{livro.autor}</Text>
            <View style={styles.cartao}>
                <View style={styles.linhaInformacoes}>
                    <View style={styles.informacao}>
                        <Text style={styles.rotulo}>Categoria</Text>
                        <Text style={styles.valor}>{livro.categoria}</Text>
                    </View>
                    <View style={styles.informacao}>
                        <Text style={styles.rotulo}>Páginas</Text>
                        <Text style={styles.valor}>{livro.paginas}</Text>
                    </View>
                </View>
                <View style={styles.linhaSeparadora} />
                <Text style={styles.rotulo}>Avaliação</Text>
                <Text style={styles.estrelas}>{"★".repeat(livro.avaliacao)}{"☆".repeat(5 - livro.avaliacao)}</Text>
            </View>
            <View style={styles.cartao}>
                <Text style={styles.tituloSecao}>Situação do livro</Text>
                <AlterarStatus
                    status={livro.status}
                    onAlterar={alterarStatus}
                />
            </View>
            <View style={styles.cartao}>
                <Text style={styles.tituloSecao}>Sobre o livro</Text>
                <Text style={styles.descricao}>{livro.descricao}</Text>
            </View>
        </ScrollView>
        <NavegacaoInferior caminho="/livros" />
    </View>);
}
