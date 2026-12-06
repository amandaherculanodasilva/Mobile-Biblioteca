import { estilosAppLivrosCadastro as styles } from "../../estilos";
import { useEffect, useState } from "react";
import { router, useLocalSearchParams } from "expo-router";
import { Picker } from "@react-native-picker/picker";
import { Pressable, ScrollView, Text, TextInput, View } from "react-native";
import FuncaoVoltar from "../../components/FuncaoVoltar";
import NavegacaoInferior from "../../components/NavegacaoInferior";
import { DadosLivro, atualizarLivro, buscarLivroPorId, cadastrarLivro } from "../../services/apiService";

export default function CadastroLivro() {
    const params = useLocalSearchParams<{
        id?: string;
    }>();
    const id = params.id;
    const [titulo, setTitulo] = useState("");
    const [autor, setAutor] = useState("");
    const [categoria, setCategoria] = useState("");
    const [descricao, setDescricao] = useState("");
    const [imagem, setImagem] = useState("");
    const [imagemOriginal, setImagemOriginal] = useState("");
    const [paginas, setPaginas] = useState("");
    const [avaliacao, setAvaliacao] = useState("5");
    const [status, setStatus] = useState<"Disponível" | "Emprestado">("Disponível");
    const [carregando, setCarregando] = useState(false);
    const [aviso, setAviso] = useState("");
    const [salvo, setSalvo] = useState(false);
    const [livroCarregado, setLivroCarregado] = useState(!id);
    const [erroCarregamento, setErroCarregamento] = useState("");

    useEffect(() => {
        async function carregarLivro() {
            if (!id) {
                setLivroCarregado(true);
                return;
            }
            setLivroCarregado(false);
            setErroCarregamento("");
            try {
                const livro = await buscarLivroPorId(id);
                if (!livro) {
                    const mensagem = "Livro não encontrado. Verifique se ele ainda existe na API.";
                    setErroCarregamento(mensagem);
                    setAviso(mensagem);
                    return;
                }
                setTitulo(livro.titulo);
                setAutor(livro.autor);
                setCategoria(livro.categoria);
                setDescricao(livro.descricao || "");
                setPaginas(String(livro.paginas));
                setAvaliacao(String(livro.avaliacao));
                setStatus(livro.status);
                if (typeof livro.imagem === "object" && livro.imagem !== null && "uri" in livro.imagem) {
                    const imagemAtual = livro.imagem.uri || "";
                    setImagem(imagemAtual);
                    setImagemOriginal(imagemAtual);
                }
                setLivroCarregado(true);
            }
            catch (erro) {
                const mensagem = "Não foi possível carregar o livro. Verifique a conexão com a API.";
                setErroCarregamento(mensagem);
                setAviso(mensagem);
            }
        }
        carregarLivro();
    }, [id]);

    async function salvar() {
        if (id && !livroCarregado) {
            setAviso(erroCarregamento || "Aguarde o carregamento dos dados do livro antes de salvar.");
            return;
        }
        if (titulo.trim() === "") {
            setAviso("Campo obrigatório: informe o título do livro.");
            return;
        }
        if (autor.trim() === "") {
            setAviso("Campo obrigatório: informe o autor do livro.");
            return;
        }
        if (categoria.trim() === "") {
            setAviso("Campo obrigatório: selecione a categoria do livro.");
            return;
        }
        if (descricao.trim() === "") {
            setAviso("Campo obrigatório: informe a descrição do livro.");
            return;
        }
        if (paginas.trim() === "") {
            setAviso("Campo obrigatório: informe a quantidade de páginas.");
            return;
        }
        const quantidadePaginas = Number(paginas.trim());
        if (!(quantidadePaginas > 0) || quantidadePaginas % 1 !== 0) {
            setAviso("Páginas inválidas: informe um número inteiro maior que zero.");
            return;
        }
        if (avaliacao.trim() === "") {
            setAviso("Campo obrigatório: informe a avaliação do livro.");
            return;
        }
        const avaliacaoNumerica = Number(avaliacao.trim());
        if (!(avaliacaoNumerica >= 1 && avaliacaoNumerica <= 5)) {
            setAviso("Avaliação inválida: a nota deve estar entre 1 e 5.");
            return;
        }
        if (imagem.trim() !== "" && imagem.trim() !== imagemOriginal && !imagem.includes("http://") && !imagem.includes("https://")) {
            setAviso("Imagem inválida: informe uma URL HTTP ou HTTPS.");
            return;
        }
        const dados: DadosLivro = {
            titulo: titulo.trim(),
            autor: autor.trim(),
            categoria: categoria.trim(),
            descricao: descricao.trim(),
            imagem: imagem.trim(),
            paginas: quantidadePaginas,
            avaliacao: avaliacaoNumerica,
            status,
        };
        setCarregando(true);
        try {
            if (id) {
                await atualizarLivro(id, dados);
                setAviso("Livro editado com sucesso!");
            }
            else {
                await cadastrarLivro(dados);
                setAviso("Livro cadastrado com sucesso!");
            }
            setSalvo(true);
        }
        catch (erro) {
            if (id) {
                setAviso("Falha na edição: a API não conseguiu atualizar o livro.");
            }
            else {
                setAviso("Falha no cadastro: a API não conseguiu cadastrar o livro.");
            }
        }
        setCarregando(false);
    }
    return (<View style={styles.tela}>
        <FuncaoVoltar
            titulo={id ? "Editar livro" : "Cadastrar livro"}
            voltarPara="/administracao"
        />
        <ScrollView contentContainerStyle={styles.conteudo}>
            <Text style={styles.titulo}>{id ? "Editar livro" : "Novo livro"}</Text>
            {erroCarregamento !== "" && <Text style={styles.erro}>{erroCarregamento}</Text>}
            <Text style={styles.rotulo}>Título *</Text>
            <TextInput
                style={styles.campo}
                placeholder="Título do livro"
                value={titulo}
                onChangeText={setTitulo}
            />
            <Text style={styles.rotulo}>Autor *</Text>
            <TextInput
                style={styles.campo}
                placeholder="Nome do autor"
                value={autor}
                onChangeText={setAutor}
            />
            <Text style={styles.rotulo}>Categoria *</Text>
            <View style={styles.seletor}>
                <Picker
                    selectedValue={categoria}
                    onValueChange={setCategoria}
                >
                    <Picker.Item
                        label="Selecione uma categoria"
                        value=""
                    />
                    <Picker.Item
                        label="Romance"
                        value="Romance"
                    />
                    <Picker.Item
                        label="Infantil"
                        value="Infantil"
                    />
                    <Picker.Item
                        label="Fantasia"
                        value="Fantasia"
                    />
                    <Picker.Item
                        label="Suspense"
                        value="Suspense"
                    />
                    <Picker.Item
                        label="Ficção"
                        value="Ficção"
                    />
                    <Picker.Item
                        label="História"
                        value="História"
                    />
                </Picker>
            </View>
            <Text style={styles.rotulo}>Descrição *</Text>
            <TextInput
                style={[styles.campo, styles.descricao]}
                placeholder="Descrição do livro"
                value={descricao}
                onChangeText={setDescricao}
                multiline
            />
            <Text style={styles.rotulo}>URL da imagem</Text>
            <TextInput
                style={styles.campo}
                placeholder="https://..."
                value={imagem}
                onChangeText={setImagem}
                keyboardType="url"
            />
            <Text style={styles.rotulo}>Quantidade de páginas *</Text>
            <TextInput
                style={styles.campo}
                placeholder="Ex.: 250"
                value={paginas}
                onChangeText={setPaginas}
                keyboardType="numeric"
            />
            <Text style={styles.rotulo}>Avaliação (1 a 5) *</Text>
            <TextInput
                style={styles.campo}
                value={avaliacao}
                onChangeText={setAvaliacao}
                keyboardType="numeric"
            />
            <Text style={styles.rotulo}>Situação</Text>
            <View style={styles.seletor}>
                <Picker
                    selectedValue={status}
                    onValueChange={setStatus}
                >
                    <Picker.Item
                        label="Disponível"
                        value="Disponível"
                    />
                    <Picker.Item
                        label="Emprestado"
                        value="Emprestado"
                    />
                </Picker>
            </View>
            <Pressable
                style={styles.botao}
                onPress={salvar}
                disabled={carregando || !livroCarregado}
            >
                <Text style={styles.textoBotao}>
                    {carregando ? "Salvando..." : !livroCarregado ? "Carregando livro..." : "Salvar"}
                </Text>
            </Pressable>
        </ScrollView>
        <NavegacaoInferior caminho="/livros" />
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
