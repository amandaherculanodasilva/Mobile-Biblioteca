import { estilosAppIndex as styles, estilosAppIndexVisual as visual } from "../estilos";
import { useEffect, useState } from "react";
import { Image, Pressable, ScrollView, Text, View } from "react-native";
import { router, Stack } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import NavegacaoInferior from "../components/NavegacaoInferior";
import CapaLivro from "../components/CapaLivro";
import { Livro } from "../data/livros";
import { listarLivros } from "../services/apiService";

export default function Inicio() {
    const [livros, setLivros] = useState<Livro[]>([]);

    useEffect(() => {
        async function carregar() {
            try {
                const dados = await listarLivros();
                setLivros(dados);
            }
            catch (erro) {
                setLivros([]);
            }
        }
        carregar();
    }, []);
    const emprestados = livros.filter((livro) => livro.status === "Emprestado");
    return (<View style={styles.tela}>
        <Image
            source={require("../assets/images/inicio.jpg")}
            resizeMode="cover"
            style={styles.imagemFundo}
        />
        <Stack.Screen options={{ headerShown: false }} />

        <View style={styles.areaAplicativo}>
            <ScrollView
                style={styles.rolagem}
                contentContainerStyle={styles.conteudo}
                showsVerticalScrollIndicator={false}
            >
                <View style={styles.cabecalho}>
                    <Pressable
                        onPress={() => router.push("/usuario")}
                        style={styles.botaoIcone}
                        accessibilityLabel="Abrir configurações"
                    >
                        <Ionicons
                            name="settings-outline"
                            size={visual.size5}
                            color={visual.color1}
                        />
                    </Pressable>

                    <Text style={styles.tituloCabecalho}>Tela inicial</Text>

                    <Pressable
                        onPress={() => router.push("/usuario")}
                        style={styles.botaoIcone}
                        accessibilityLabel="Abrir usuário"
                    >
                        <Ionicons
                            name="person-circle-outline"
                            size={visual.size6}
                            color={visual.color2}
                        />
                    </Pressable>
                </View>

                <Text style={styles.secao}>Destaques da semana</Text>
                <ScrollView
                    horizontal
                    showsHorizontalScrollIndicator={false}
                    contentContainerStyle={styles.listaDestaques}
                >
                    {livros.map((livro) => (<CapaLivro
                        key={livro.id}
                        id={livro.id}
                        imagem={livro.imagem}
                        estilo={styles.capa}
                    />))}
                </ScrollView>

                <View style={styles.balao}>
                    <View style={styles.topoBalao}>
                        <Ionicons
                            name="information-circle-outline"
                            size={visual.size7}
                            color={visual.color3}
                        />
                        <Text style={styles.tituloSobre}>Sobre o app Biblioteca</Text>
                    </View>
                    <Text style={styles.descricao}>
                        O Biblioteca é um aplicativo que conecta você a um mundo de histórias. Aqui você pode pesquisar e consultar livros, acompanhar empréstimos e trocar ideias com outros leitores. Nosso objetivo é incentivar a leitura e facilitar o acesso aos livros.
                    </Text>
                </View>

                <Text style={styles.secao}>Livros emprestados no momento</Text>
                {emprestados.map((livro, indice) => (<Pressable
                    key={livro.id}
                    style={styles.emprestimo}
                    onPress={() => router.push(`/livros/${livro.id}`)}
                >
                    <CapaLivro
                        imagem={livro.imagem}
                        estilo={styles.miniCapa}
                    />

                    <View style={styles.infoEmprestimo}>
                        <Text style={styles.emprestimoTitulo}>{livro.titulo}</Text>
                        <Text style={styles.dado}>{livro.autor}</Text>
                        <Text style={styles.dado}>
                            Pegou em: {indice === 0 ? "05/10/2026" : "08/10/2026"}
                        </Text>
                        <Text style={styles.dado}>
                            Devolver em: {indice === 0 ? "19/10/2026" : "22/10/2026"}
                        </Text>
                    </View>

                    <Ionicons
                        name="chevron-forward"
                        size={visual.size8}
                        color={visual.color4}
                    />
                </Pressable>))}
            </ScrollView>

            <NavegacaoInferior caminho="/" />
        </View>
    </View>);
}
