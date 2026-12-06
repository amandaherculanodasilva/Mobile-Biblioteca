import { estilosAppAdministracao as styles } from "../estilos";
import { useEffect, useState } from "react";
import { Pressable, ScrollView, Text, View } from "react-native";
import { router } from "expo-router";
import CapaLivro from "../components/CapaLivro";
import FuncaoVoltar from "../components/FuncaoVoltar";
import NavegacaoInferior from "../components/NavegacaoInferior";
import { Livro } from "../data/livros";
import { listarLivros, removerLivroPorId } from "../services/apiService";
import { Resenha, listarResenhas, excluirResenha } from "../services/resenhaService";

export default function Administracao() {
    const [idExcluir, setIdExcluir] = useState("");
    const [excluindo, setExcluindo] = useState(false);
    const [aviso, setAviso] = useState("");
    const [lista, setLista] = useState<Livro[]>([]);
    const [mensagem, setMensagem] = useState("Carregando livros...");
    const [resenhas, setResenhas] = useState<Resenha[]>([]);
    const [excluirIdResenha, setExcluirIdResenha] = useState("");
    const [ocupadoResenha, setOcupadoResenha] = useState(false);

    async function carregarResenhas() {
        try {
            setResenhas(await listarResenhas());
        }
        catch (erro) {
            setAviso("Não foi possível carregar as resenhas.");
        }
    }

    function editarResenha(item: Resenha) {
        router.replace({
            pathname: "/resenhas/editar",
            params: { id: item._id }
        });
    }

    async function confirmarResenha() {
        if (ocupadoResenha || excluirIdResenha === "")
            return;
        setOcupadoResenha(true);
        try {
            await excluirResenha(excluirIdResenha);
            setExcluirIdResenha("");
            await carregarResenhas();
            setAviso("Resenha excluída com sucesso!");
        }
        catch (erro) {
            setExcluirIdResenha("");
            setAviso("Não foi possível excluir a resenha.");
        }
        setOcupadoResenha(false);
    }

    async function carregarLivros() {
        try {
            const dados = await listarLivros();
            setLista(dados);
            setMensagem(dados.length === 0 ? "Nenhum livro cadastrado." : "");
        }
        catch (erro) {
            setMensagem("Não foi possível carregar os livros. Verifique a conexão com a API.");
        }
    }

    useEffect(() => {
        carregarLivros();
        carregarResenhas();
    }, []);

    function editar(livro: Livro) {
        if (!livro.id) {
            setAviso("Não foi possível editar: o livro não possui um ID válido.");
            return;
        }
        router.replace({
            pathname: "/livros/cadastro",
            params: { id: livro.id }
        });
    }

    async function excluir() {
        if (idExcluir === "" || excluindo)
            return;
        setExcluindo(true);
        try {
            await removerLivroPorId(idExcluir);
            setIdExcluir("");
            await carregarLivros();
            setAviso("Livro excluído com sucesso!");
        }
        catch (erro) {
            setIdExcluir("");
            setAviso("Não foi possível excluir o livro.");
        }
        setExcluindo(false);
    }
    return (<View style={styles.tela}>
        <FuncaoVoltar
            titulo="Administração"
            voltarPara="/"
        />
        <ScrollView contentContainerStyle={styles.conteudo}>
            <Text style={styles.titulo}>Administração de livros</Text>
            <Pressable
                style={styles.botaoAdicionar}
                onPress={() => router.replace("/livros/cadastro")}
            >
                <Text style={styles.textoBotao}>Cadastrar livro</Text>
            </Pressable>
            {mensagem !== "" && <Text style={styles.vazio}>{mensagem}</Text>}
            {lista.map((livro) => (<View
                key={livro.id}
                style={styles.cartao}
            >
                <CapaLivro
                    imagem={livro.imagem}
                    estilo={styles.imagem}
                />
                <View style={styles.informacoes}>
                    <Text style={styles.nome}>{livro.titulo}</Text>
                    <Text style={styles.dado}>{livro.autor}</Text>
                    <Text style={styles.dado}>Categoria: {livro.categoria}</Text>
                    <View style={styles.acoes}>
                        <Pressable
                            style={styles.botaoEditar}
                            onPress={() => editar(livro)}
                        >
                            <Text style={styles.textoAcao}>Editar</Text>
                        </Pressable>
                        <Pressable
                            style={styles.botaoExcluir}
                            onPress={() => setIdExcluir(livro.id)}
                        >
                            <Text style={styles.textoExcluir}>Excluir</Text>
                        </Pressable>
                    </View>
                </View>
            </View>))}
            <Text style={styles.titulo}>Administração de resenhas</Text>
            {resenhas.map(item => <View
                key={item._id}
                style={styles.cartao}
            >
                <View style={styles.informacoes}>
                    <Text style={styles.nome}>{item.livro}</Text>
                    <Text style={styles.dado}>{item.texto}</Text>
                    <Text style={styles.dado}>Curtidas: {item.curtidas}</Text>
                    <View style={styles.acoes}>
                        <Pressable
                            style={styles.botaoEditar}
                            onPress={() => editarResenha(item)}
                        >
                            <Text style={styles.textoAcao}>Editar</Text>
                        </Pressable>
                        <Pressable
                            style={styles.botaoExcluir}
                            onPress={() => setExcluirIdResenha(item._id)}
                        >
                            <Text style={styles.textoExcluir}>Excluir</Text>
                        </Pressable>
                    </View>
                </View>
            </View>)}
        </ScrollView>
        <NavegacaoInferior caminho="/administracao" />
        {excluirIdResenha !== "" && <View style={styles.fundoAlerta}>
            <View style={styles.alerta}>
                <Text style={styles.titulo}>Tem certeza que deseja excluir esta resenha?</Text>
                <Pressable
                    style={styles.botaoExcluir}
                    onPress={confirmarResenha}
                    disabled={ocupadoResenha}
                >
                    <Text style={styles.textoExcluir}>Sim, excluir</Text>
                </Pressable>
                <Pressable
                    style={styles.botaoEditar}
                    onPress={() => setExcluirIdResenha("")}
                    disabled={ocupadoResenha}
                >
                    <Text style={styles.textoAcao}>Cancelar</Text>
                </Pressable>
            </View>
        </View>}

        {idExcluir !== "" && (<View style={styles.fundoAlerta}>
            <View style={styles.alerta}>
                <Text style={styles.titulo}>Tem certeza que deseja excluir este livro?</Text>
                <Pressable
                    style={styles.botaoExcluir}
                    onPress={excluir}
                    disabled={excluindo}
                >
                    <Text style={styles.textoExcluir}>{excluindo ? "Excluindo..." : "Sim, excluir"}</Text>
                </Pressable>
                <Pressable
                    style={styles.botaoEditar}
                    onPress={() => setIdExcluir("")}
                    disabled={excluindo}
                >
                    <Text style={styles.textoAcao}>Cancelar</Text>
                </Pressable>
            </View>
        </View>)}
        {aviso !== "" && (<View style={styles.fundoAlerta}>
            <View style={styles.alerta}>
                <Text style={styles.titulo}>{aviso}</Text>
                <Pressable
                    style={styles.botaoEditar}
                    onPress={() => setAviso("")}
                >
                    <Text style={styles.textoAcao}>OK</Text>
                </Pressable>
            </View>
        </View>)}
    </View>);
}
