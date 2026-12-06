import { estilosAppChat as styles, estilosAppChatVisual as visual } from "../estilos";
import { useEffect, useState } from "react";
import { Pressable, ScrollView, Text, TextInput, View, } from "react-native";
import NavegacaoInferior from "../components/NavegacaoInferior";
import FuncaoVoltar from "../components/FuncaoVoltar";
import { Resenha, listarResenhas, cadastrarResenha, atualizarResenha } from "../services/resenhaService";

export default function Chat() {
    const [publicacoes, setPublicacoes] = useState<Resenha[]>([]);
    const [livro, setLivro] = useState("");
    const [texto, setTexto] = useState("");
    const [aviso, setAviso] = useState("");
    const [ocupado, setOcupado] = useState(false);

    async function carregar() {
        try {
            setPublicacoes(await listarResenhas());
        }
        catch (erro) {
            setAviso("Não foi possível carregar as resenhas.");
        }
    }

    useEffect(() => { carregar(); }, []);

    async function criarResenha() {
        if (ocupado)
            return;
        if (livro.trim() === "") {
            setAviso("Preencha o título do livro.");
            return;
        }
        if (texto.trim() === "") {
            setAviso("Preencha a descrição da resenha.");
            return;
        }
        setOcupado(true);
        try {
            await cadastrarResenha({
                livro: livro.trim(),
                texto: texto.trim(),
                hashtag: "#MinhaResenha",
                curtidas: 0
            });
            setLivro("");
            setTexto("");
            await carregar();
            setAviso("Resenha publicada com sucesso!");
        }
        catch (erro) {
            setAviso("Não foi possível publicar a resenha.");
        }
        setOcupado(false);
    }

    async function curtirPublicacao(publicacao: Resenha) {
        if (ocupado)
            return;
        setOcupado(true);
        try {
            await atualizarResenha(publicacao._id, {
                livro: publicacao.livro,
                texto: publicacao.texto,
                hashtag: publicacao.hashtag,
                curtidas: publicacao.curtidas + 1
            });
            await carregar();
        }
        catch (erro) {
            setAviso("Não foi possível salvar a curtida.");
        }
        setOcupado(false);
    }
    return (<View style={styles.tela}>
        <FuncaoVoltar
            titulo="Chat / Comunidade"
            voltarPara="/"
        />

        <ScrollView contentContainerStyle={styles.conteudo}>
            <Text style={styles.tituloSecao}>Criar uma resenha</Text>

            <TextInput
                style={styles.campo}
                placeholder="Título do livro"
                placeholderTextColor={visual.placeholderTextColor1}
                value={livro}
                onChangeText={setLivro}
            />

            <TextInput
                style={[styles.campo, styles.campoResenha]}
                placeholder="Escreva sua resenha"
                placeholderTextColor={visual.placeholderTextColor2}
                value={texto}
                onChangeText={setTexto}
                multiline
            />

            <Pressable
                style={styles.botaoPublicar}
                onPress={criarResenha}
                disabled={ocupado}
            >
                <Text style={styles.textoBotaoPublicar}>Publicar resenha</Text>
            </Pressable>

            <Text style={styles.tituloSecao}>Publicações</Text>

            {publicacoes.map((publicacao) => (<View
                key={publicacao._id}
                style={styles.cartaoPublicacao}
            >
                <Text style={styles.nomeLivro}>{publicacao.livro}</Text>
                <Text style={styles.textoResenha}>{publicacao.texto}</Text>
                <Text style={styles.hashtag}>{publicacao.hashtag}</Text>

                <Pressable
                    accessibilityRole="button"
                    onPress={() => curtirPublicacao(publicacao)}
                    disabled={ocupado}
                    style={styles.botaoCurtir}
                >
                    <Text style={styles.textoCurtir}>
                        ♡ Curtir ({publicacao.curtidas})
                    </Text>
                </Pressable>
            </View>))}
        </ScrollView>

        <NavegacaoInferior caminho="/chat" />
        {aviso !== "" && <View style={styles.fundoAlerta}>
            <View style={styles.alerta}>
                <Text style={styles.nomeLivro}>{aviso}</Text>
                <Pressable
                    style={styles.botaoPublicar}
                    onPress={() => setAviso("")}
                >
                    <Text style={styles.textoBotaoPublicar}>OK</Text>
                </Pressable>
            </View>
        </View>}
    </View>);
}
