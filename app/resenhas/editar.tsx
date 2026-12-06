import { estilosAppResenhasEditar as styles } from "../../estilos";
import { useEffect, useState } from "react";
import { router, useLocalSearchParams } from "expo-router";
import { Pressable, ScrollView, Text, TextInput, View } from "react-native";
import FuncaoVoltar from "../../components/FuncaoVoltar";
import NavegacaoInferior from "../../components/NavegacaoInferior";
import { Resenha, buscarResenhaPorId, atualizarResenha } from "../../services/resenhaService";

export default function EditarResenha() {
    const params = useLocalSearchParams<{
        id?: string;
    }>();
    const id = params.id;
    const [resenha, setResenha] = useState<Resenha | null>(null);
    const [titulo, setTitulo] = useState("");
    const [descricao, setDescricao] = useState("");
    const [aviso, setAviso] = useState("");
    const [erroCarregamento, setErroCarregamento] = useState("");
    const [carregando, setCarregando] = useState(false);
    const [salvo, setSalvo] = useState(false);

    useEffect(() => {
        async function carregar() {
            setResenha(null);
            setErroCarregamento("");
            try {
                if (!id) {
                    setErroCarregamento("Resenha não encontrada.");
                    return;
                }
                const dados = await buscarResenhaPorId(id);
                if (!dados) {
                    setErroCarregamento("Resenha não encontrada.");
                    return;
                }
                setTitulo(dados.livro);
                setDescricao(dados.texto);
                setResenha(dados);
            }
            catch (erro) {
                setErroCarregamento("Não foi possível carregar a resenha.");
            }
        }
        carregar();
    }, [id]);

    async function salvar() {
        if (!resenha || carregando || salvo)
            return;
        if (titulo.trim() === "") {
            setAviso("Preencha o título do livro.");
            return;
        }
        if (descricao.trim() === "") {
            setAviso("Preencha a descrição da resenha.");
            return;
        }
        setCarregando(true);
        try {
            const atual = await buscarResenhaPorId(resenha._id);
            if (!atual) {
                setAviso("Resenha não encontrada.");
                setCarregando(false);
                return;
            }
            await atualizarResenha(resenha._id, {
                livro: titulo.trim(),
                texto: descricao.trim(),
                hashtag: atual.hashtag,
                curtidas: atual.curtidas
            });
            setSalvo(true);
            setAviso("Resenha atualizada com sucesso!");
        }
        catch (erro) {
            setAviso("Não foi possível atualizar a resenha.");
        }
        setCarregando(false);
    }
    return (<View style={styles.tela}>
        <FuncaoVoltar
            titulo="Editar resenha"
            voltarPara="/administracao"
        />
        <ScrollView contentContainerStyle={styles.conteudo}>
            <Text style={styles.titulo}>Editar resenha</Text>
            {erroCarregamento !== "" && <Text style={styles.erro}>{erroCarregamento}</Text>}
            <Text style={styles.rotulo}>Título do livro *</Text>
            <TextInput
                style={styles.campo}
                placeholder="Título do livro"
                value={titulo}
                onChangeText={setTitulo}
            />
            <Text style={styles.rotulo}>Descrição da resenha *</Text>
            <TextInput
                style={[styles.campo, styles.descricao]}
                placeholder="Descrição da resenha"
                value={descricao}
                onChangeText={setDescricao}
                multiline
            />
            <Pressable
                style={styles.botao}
                onPress={salvar}
                disabled={carregando || !resenha || salvo}
            >
                <Text style={styles.textoBotao}>{carregando ? "Salvando..." : "Salvar"}</Text>
            </Pressable>
        </ScrollView>
        <NavegacaoInferior caminho="/administracao" />
        {aviso !== "" && (<View style={styles.fundoAlerta}>
            <View style={styles.alerta}>
                <Text style={styles.titulo}>{aviso}</Text>
                <Pressable
                    style={styles.botao}
                    onPress={() => {
                    setAviso("");
                    if (salvo)
                        router.replace("/administracao");
                }}
                >
                    <Text style={styles.textoBotao}>OK</Text>
                </Pressable>
            </View>
        </View>)}
    </View>);
}
