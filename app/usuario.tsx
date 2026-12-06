import { estilosAppUsuario as styles } from "../estilos";
import { useEffect, useState } from "react";
import { router } from "expo-router";
import { Pressable, ScrollView, Text, View } from "react-native";
import { listarLivros } from "../services/apiService";
import NavegacaoInferior from "../components/NavegacaoInferior";
import FuncaoVoltar from "../components/FuncaoVoltar";

export default function Usuario() {
    const [emprestados, setEmprestados] = useState(0);

    useEffect(() => {
        async function carregarLivros() {
            try {
                const livros = await listarLivros();
                setEmprestados(livros.filter((livro) => livro.status === "Emprestado").length);
            }
            catch (erro) {
                setEmprestados(0);
            }
        }
        carregarLivros();
    }, []);
    return (<View style={styles.tela}>
        <FuncaoVoltar
            titulo="Usuário"
            voltarPara="/"
        />

        <ScrollView contentContainerStyle={styles.conteudo}>
            <View style={styles.perfil}>
                <View style={styles.avatar}>
                    <Text style={styles.letraAvatar}>L</Text>
                </View>
                <Text style={styles.nome}>Leitor da Biblioteca</Text>
                <Text style={styles.subtitulo}>Apaixonado por histórias</Text>
            </View>

            <Text style={styles.secao}>Minha biblioteca</Text>

            <Pressable
                style={styles.cartao}
                onPress={() => router.push({
                pathname: "/livros",
                params: { status: "Emprestado" }
            })}
            >
                <Text style={styles.icone}>▣</Text>
                <View style={styles.informacao}>
                    <Text style={styles.itemTitulo}>Livros emprestados ({emprestados})</Text>
                    <Text style={styles.descricao}>Toque para ver os livros emprestados.</Text>
                </View>
                <Text style={styles.seta}>›</Text>
            </Pressable>

            <Pressable
                style={styles.cartao}
                onPress={() => router.push("/livros")}
            >
                <Text style={styles.icone}>⌕</Text>
                <View style={styles.informacao}>
                    <Text style={styles.itemTitulo}>Pesquisar livros</Text>
                    <Text style={styles.descricao}>Busque por título, autor ou categoria.</Text>
                </View>
                <Text style={styles.seta}>›</Text>
            </Pressable>

            <Pressable
                style={styles.cartao}
                onPress={() => router.push("/categorias")}
            >
                <Text style={styles.icone}>▦</Text>
                <View style={styles.informacao}>
                    <Text style={styles.itemTitulo}>Categorias</Text>
                    <Text style={styles.descricao}>Explore os livros por categoria.</Text>
                </View>
                <Text style={styles.seta}>›</Text>
            </Pressable>

            <Text style={styles.secao}>Sobre</Text>
            <View style={styles.sobre}>
                <Text style={styles.itemTitulo}>Biblioteca</Text>
                <Text style={styles.descricao}>
                    Um espaço para pesquisar livros, conhecer categorias e compartilhar opiniões sobre leitura.
                </Text>
            </View>
        </ScrollView>

        <NavegacaoInferior caminho="/usuario" />
    </View>);
}
