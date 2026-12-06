import { estilosAppLivrosIndex as styles, estilosAppLivrosIndexVisual as visual } from "../../estilos";
import { useEffect, useState } from "react";
import { useLocalSearchParams } from "expo-router";
import { Pressable, ScrollView, Text, TextInput, View } from "react-native";
import { Livro } from "../../data/livros";
import LivroCard from "../../components/LivroCard";
import NavegacaoInferior from "../../components/NavegacaoInferior";
import FuncaoVoltar from "../../components/FuncaoVoltar";
import { listarLivros } from "../../services/apiService";

export default function Pesquisa() {
    const [pesquisa, setPesquisa] = useState("");
    const [livros, setLivros] = useState<Livro[]>([]);
    const [mensagem, setMensagem] = useState("Carregando livros...");
    const params = useLocalSearchParams<{
        categoria?: string;
        status?: string;
    }>();
    const categoria = params.categoria;
    const status = params.status;

    useEffect(() => {
        async function carregar() {
            try {
                const dados = await listarLivros();
                setLivros(dados);
                setMensagem(dados.length === 0 ? "Nenhum livro encontrado." : "");
            }
            catch (erro) {
                setMensagem("Não foi possível carregar os livros da API.");
            }
        }
        carregar();
    }, []);
    const lista = livros
        .filter((livro) => `${livro.titulo} ${livro.autor} ${livro.categoria}`.toLowerCase().includes(pesquisa.toLowerCase()))
        .filter((livro) => !categoria || livro.categoria === categoria)
        .filter((livro) => !status || livro.status === status);
    for (let i = 0; i < lista.length; i++) {
        for (let j = i + 1; j < lista.length; j++) {
            if (lista[i].titulo.toLowerCase() > lista[j].titulo.toLowerCase()) {
                const livro = lista[i];
                lista[i] = lista[j];
                lista[j] = livro;
            }
        }
    }
    let letraAtual = "";
    return (<View style={styles.tela}>
        <FuncaoVoltar
            titulo="Tela de pesquisa"
            voltarPara="/"
        />
        <ScrollView
            contentContainerStyle={styles.conteudo}
            showsVerticalScrollIndicator={false}
        >
            <View style={styles.busca}>
                <Text style={styles.lupa}>⌕</Text>
                <TextInput
                    style={styles.campo}
                    placeholder="Buscar livros, autores ou categorias..."
                    placeholderTextColor={visual.placeholderTextColor1}
                    value={pesquisa}
                    onChangeText={setPesquisa}
                />
                {pesquisa.length > 0 && <Pressable onPress={() => setPesquisa("")}>
                    <Text style={styles.limpar}>×</Text>
                </Pressable>}
            </View>
            {categoria ? <Text style={styles.filtro}>Categoria: {categoria}</Text> : null}
            {status ? <Text style={styles.filtro}>Livros {status.toLowerCase()}</Text> : null}
            {lista.map((livro) => {
                const inicial = livro.titulo ? livro.titulo[0].toUpperCase() : "";
                const mostrarLetra = inicial !== letraAtual;
                letraAtual = inicial;
                return <View key={livro.id}>
                    {mostrarLetra && <Text style={styles.letra}>{inicial}</Text>}
                    <LivroCard
                        id={livro.id}
                        titulo={livro.titulo}
                        autor={livro.autor}
                        imagem={livro.imagem}
                        status={livro.status}
                    />
                </View>;
            })}
            {mensagem !== "" && <Text style={styles.vazio}>{mensagem}</Text>}
            {lista.length === 0 && mensagem === "" && <Text style={styles.vazio}>Nenhum livro encontrado. Tente outro termo.</Text>}
        </ScrollView>
        <NavegacaoInferior caminho="/livros" />
    </View>);
}
