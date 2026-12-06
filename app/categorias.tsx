import { estilosAppCategorias as styles } from "../estilos";
import { useEffect, useState } from "react";
import { Pressable, ScrollView, Text, View } from "react-native";
import { router } from "expo-router";
import NavegacaoInferior from "../components/NavegacaoInferior";
import CapaLivro from "../components/CapaLivro";
import FuncaoVoltar from "../components/FuncaoVoltar";
import { Livro } from "../data/livros";
import { listarLivros } from "../services/apiService";

export default function Categorias() {
    const [livros, setLivros] = useState<Livro[]>([]);
    const [mensagem, setMensagem] = useState("Carregando categorias...");

    useEffect(() => {
        async function carregar() {
            try {
                const dados = await listarLivros();
                setLivros(dados);
                setMensagem(dados.length ? "" : "Nenhuma categoria encontrada.");
            }
            catch (erro) {
                setMensagem("Não foi possível carregar as categorias da API.");
            }
        }
        carregar();
    }, []);
    const categorias: Livro[] = [];
    for (const livro of livros) {
        const existente = categorias.find((item) => item.categoria === livro.categoria);
        if (!existente) {
            categorias.push(livro);
        }
    }
    return (<View style={styles.tela}>
        <FuncaoVoltar
            titulo="Categorias"
            voltarPara="/"
        />
        <ScrollView contentContainerStyle={styles.conteudo}>
            <Text style={styles.descricao}>Escolha uma categoria para ver os livros disponíveis nela.</Text>
            {mensagem !== "" && <Text style={styles.descricao}>{mensagem}</Text>}
            {categorias.map((livro) => (<Pressable
                key={livro.categoria}
                style={styles.cartao}
                onPress={() => router.push({
                pathname: "/livros",
                params: { categoria: livro.categoria }
            })}
            >
                <CapaLivro
                    imagem={livro.imagem}
                    estilo={styles.imagem}
                />
                <View style={styles.informacoes}>
                    <Text style={styles.nome}>{livro.categoria}</Text>
                    <Text style={styles.exemplo}>{livro.titulo}</Text>
                    <Text style={styles.abrir}>Ver livros ›</Text>
                </View>
            </Pressable>))}
        </ScrollView>
        <NavegacaoInferior caminho="/categorias" />
    </View>);
}
