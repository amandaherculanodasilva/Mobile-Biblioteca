import { StyleSheet } from "react-native";

export const estilosAppLayout = {
    headerStyle: { backgroundColor: "#EAF7F8" },
    headerTintColor: "#17324D",
    headerTitleStyle: { fontWeight: "bold" },
    contentStyle: { backgroundColor: "#F5F8FA" },
} as const;

export const estilosAppAdministracao = StyleSheet.create({
    fundoAlerta: {
        position: "absolute",
        top: 0,
        bottom: 0,
        left: 0,
        right: 0,
        backgroundColor: "#00000088",
        justifyContent: "center",
        alignItems: "center",
    },
    alerta: {
        width: "85%",
        maxWidth: 400,
        backgroundColor: "#FFFFFF",
        padding: 20,
        borderRadius: 10,
        gap: 12
    },
    tela: {
        flex: 1,
        backgroundColor: "#F8FCFE"
    },
    conteudo: {
        padding: 16,
        paddingBottom: 24
    },
    titulo: {
        color: "#07577A",
        fontSize: 19,
        fontWeight: "bold",
        marginBottom: 14
    },
    botaoAdicionar: {
        backgroundColor: "#009BBE",
        padding: 13,
        borderRadius: 8,
        alignItems: "center",
        marginBottom: 16
    },
    textoBotao: {
        color: "#FFFFFF",
        fontWeight: "bold"
    },
    cartao: {
        flexDirection: "row",
        backgroundColor: "#FFFFFF",
        borderWidth: 1,
        borderColor: "#D1EFF6",
        borderRadius: 10,
        padding: 10,
        marginBottom: 10
    },
    imagem: {
        width: 65,
        height: 90
    },
    informacoes: {
        flex: 1,
        paddingLeft: 10
    },
    nome: {
        color: "#07577A",
        fontSize: 14,
        fontWeight: "bold"
    },
    dado: {
        color: "#287B98",
        fontSize: 12,
        marginTop: 4
    },
    acoes: {
        flexDirection: "row",
        gap: 8,
        marginTop: 9
    },
    botaoEditar: {
        backgroundColor: "#009BBE",
        paddingVertical: 7,
        paddingHorizontal: 14,
        borderRadius: 6
    },
    botaoExcluir: {
        backgroundColor: "#B93A3A",
        paddingVertical: 7,
        paddingHorizontal: 14,
        borderRadius: 6,
        marginLeft: 4,
        justifyContent: "center"
    },
    textoExcluir: {
        color: "#FFFFFF",
        fontSize: 12,
        fontWeight: "bold"
    },
    textoAcao: {
        color: "#FFFFFF",
        fontSize: 12,
        fontWeight: "bold"
    },
    vazio: {
        textAlign: "center",
        color: "#3485A0",
        marginTop: 18
    },
});

export const estilosAppCategorias = StyleSheet.create({
    tela: {
        flex: 1,
        backgroundColor: "#F8FCFE"
    },
    conteudo: {
        padding: 16,
        paddingBottom: 24
    },
    descricao: {
        color: "#3485A0",
        fontSize: 14,
        lineHeight: 20,
        marginBottom: 14
    },
    cartao: {
        flexDirection: "row",
        alignItems: "center",
        backgroundColor: "#FFFFFF",
        borderRadius: 12,
        marginBottom: 14,
        borderWidth: 1,
        borderColor: "#D1EFF6",
        padding: 10
    },
    imagem: {
        width: 92,
        height: 118,
        marginRight: 0,
        borderRadius: 8
    },
    informacoes: {
        flex: 1,
        paddingHorizontal: 14
    },
    nome: {
        color: "#07577A",
        fontSize: 18,
        fontWeight: "bold"
    },
    exemplo: {
        color: "#3485A0",
        fontSize: 13,
        marginTop: 7
    },
    abrir: {
        color: "#009BBE",
        fontWeight: "bold",
        marginTop: 12
    },
});

export const estilosAppChat = StyleSheet.create({
    fundoAlerta: {
        position: "absolute",
        top: 0,
        bottom: 0,
        left: 0,
        right: 0,
        backgroundColor: "#00000088",
        justifyContent: "center",
        alignItems: "center",
    },
    alerta: {
        width: "85%",
        maxWidth: 400,
        backgroundColor: "#FFFFFF",
        padding: 20,
        borderRadius: 10,
        gap: 12
    },
    tela: {
        flex: 1,
        backgroundColor: "#F8FCFE",
    },
    cabecalho: {
        flexDirection: "row",
        alignItems: "center",
        paddingHorizontal: 16,
        paddingVertical: 18,
        backgroundColor: "#72D9EA",
        borderBottomWidth: 1,
        borderBottomColor: "#D1EFF6",
    },
    botaoVoltar: {
        width: 76,
    },
    textoVoltar: {
        color: "#003E57",
        fontSize: 15,
    },
    tituloCabecalho: {
        color: "#003E57",
        fontSize: 19,
        fontWeight: "bold",
    },
    conteudo: {
        padding: 16,
        paddingBottom: 24,
    },
    tituloSecao: {
        color: "#07577A",
        fontSize: 18,
        fontWeight: "bold",
        marginTop: 8,
        marginBottom: 12,
    },
    campo: {
        borderWidth: 1,
        borderColor: "#D1EFF6",
        borderRadius: 10,
        padding: 12,
        marginBottom: 10,
        color: "#003E57",
        backgroundColor: "#FFFFFF",
    },
    campoResenha: {
        minHeight: 90,
        textAlignVertical: "top",
    },
    botaoPublicar: {
        backgroundColor: "#009BBE",
        padding: 13,
        borderRadius: 10,
        alignItems: "center",
        marginBottom: 18,
    },
    textoBotaoPublicar: {
        color: "#FFFFFF",
        fontWeight: "bold",
    },
    cartaoPublicacao: {
        borderWidth: 1,
        borderColor: "#D1EFF6",
        borderRadius: 12,
        padding: 14,
        marginBottom: 12,
        backgroundColor: "#FFFFFF",
    },
    nomeLivro: {
        color: "#003E57",
        fontWeight: "bold",
        fontSize: 16,
    },
    textoResenha: {
        color: "#07577A",
        marginTop: 8,
        lineHeight: 21,
    },
    hashtag: {
        color: "#009BBE",
        marginTop: 8,
    },
    botaoCurtir: {
        alignSelf: "flex-start",
        marginTop: 10,
    },
    textoCurtir: {
        color: "#009BBE",
        fontWeight: "bold",
    },
});

export const estilosAppChatVisual = {
    placeholderTextColor1: "#648391",
    placeholderTextColor2: "#648391"
};

export const estilosAppIndex = StyleSheet.create({
    tela: {
        flex: 1,
        backgroundColor: "#2B2622",
    },
    imagemFundo: {
        position: "absolute",
        top: 0,
        left: 0,
        width: "100%",
        height: "100%",
    },
    areaAplicativo: {
        flex: 1,
        backgroundColor: "rgba(20, 24, 26, 0.12)",
    },
    rolagem: {
        flex: 1,
        backgroundColor: "transparent",
    },
    conteudo: {
        paddingBottom: 18,
    },
    cabecalho: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        paddingTop: 42,
        paddingBottom: 14,
        paddingHorizontal: 12,
        backgroundColor: "rgba(0, 62, 87, 0.30)",
    },
    botaoIcone: {
        width: 40,
        alignItems: "center",
        justifyContent: "center",
    },
    tituloCabecalho: {
        flex: 1,
        textAlign: "center",
        color: "#FFFFFF",
        fontSize: 20,
        fontWeight: "bold",
        textShadowColor: "rgba(0, 0, 0, 0.8)",
        textShadowOffset: {
            width: 0,
            height: 1
        },
        textShadowRadius: 4,
    },
    secao: {
        color: "#FFFFFF",
        fontSize: 19,
        fontWeight: "bold",
        marginHorizontal: 16,
        marginTop: 18,
        marginBottom: 10,
        textShadowColor: "rgba(0, 0, 0, 0.9)",
        textShadowOffset: {
            width: 0,
            height: 1
        },
        textShadowRadius: 4,
    },
    listaDestaques: {
        paddingHorizontal: 16,
    },
    capa: {
        width: 110,
        height: 160,
        marginRight: 12,
        borderRadius: 10,
        backgroundColor: "#EAF7F8",
    },
    balao: {
        margin: 16,
        padding: 16,
        backgroundColor: "rgba(255, 255, 255, 0.94)",
        borderRadius: 16,
        borderWidth: 1,
        borderColor: "#C8E7E9",
    },
    topoBalao: {
        flexDirection: "row",
        alignItems: "center",
        gap: 8,
    },
    tituloSobre: {
        flex: 1,
        color: "#0B4F8A",
        fontSize: 20,
        fontWeight: "bold",
    },
    descricao: {
        color: "#0B4F8A",
        fontSize: 15,
        lineHeight: 22,
        marginTop: 12,
        fontWeight: "600",
    },
    emprestimo: {
        flexDirection: "row",
        alignItems: "center",
        marginHorizontal: 16,
        marginBottom: 10,
        padding: 12,
        backgroundColor: "rgba(255, 255, 255, 0.95)",
        borderWidth: 1,
        borderColor: "#DCE5EC",
        borderRadius: 10,
    },
    miniCapa: {
        width: 50,
        height: 70,
        borderRadius: 6,
    },
    infoEmprestimo: {
        flex: 1,
        marginLeft: 12,
    },
    emprestimoTitulo: {
        color: "#0B4F8A",
        fontWeight: "bold",
        fontSize: 15,
    },
    dado: {
        color: "#0B4F8A",
        marginTop: 3,
        fontSize: 13,
        fontWeight: "600",
    },
});

export const estilosAppIndexVisual = {
    color1: "#FFFFFF",
    color2: "#FFFFFF",
    color3: "#087E8B",
    color4: "#087E8B",
    size5: 26,
    size6: 30,
    size7: 24,
    size8: 22
};

export const estilosAppLivrosId = StyleSheet.create({
    tela: {
        flex: 1,
        backgroundColor: "#F8FCFE"
    },
    conteudo: {
        padding: 16,
        paddingBottom: 24
    },
    areaCapa: {
        alignItems: "center",
        marginBottom: 20
    },
    capa: {
        width: 190,
        height: 270,
        backgroundColor: "#FFFFFF",
        borderRadius: 8
    },
    tituloLivro: {
        color: "#07577A",
        fontSize: 24,
        fontWeight: "bold",
        textAlign: "center",
        marginBottom: 12
    },
    rotulo: {
        color: "#287B98",
        fontSize: 13,
        textAlign: "center",
        marginBottom: 6
    },
    autor: {
        color: "#003E57",
        fontSize: 16,
        textAlign: "center",
        marginBottom: 18
    },
    cartao: {
        backgroundColor: "#FFFFFF",
        borderColor: "#D1EFF6",
        borderWidth: 1,
        borderRadius: 8,
        padding: 16,
        marginBottom: 12
    },
    linhaInformacoes: {
        flexDirection: "row",
        justifyContent: "space-around"
    },
    informacao: {
        flex: 1,
        alignItems: "center",
        padding: 8
    },
    valor: {
        color: "#07577A",
        fontSize: 16,
        fontWeight: "bold",
        textAlign: "center"
    },
    linhaSeparadora: {
        height: 1,
        backgroundColor: "#D1EFF6",
        marginVertical: 12
    },
    estrelas: {
        color: "#009BBE",
        fontSize: 22,
        textAlign: "center"
    },
    tituloSecao: {
        color: "#07577A",
        fontSize: 17,
        fontWeight: "bold",
        marginBottom: 10
    },
    descricao: {
        color: "#003E57",
        fontSize: 14,
        lineHeight: 22
    },
    mensagemErro: {
        flex: 1,
        alignItems: "center",
        justifyContent: "center",
        padding: 24
    },
    textoErro: {
        color: "#003E57",
        fontSize: 18
    },
});

export const estilosAppLivrosCadastro = StyleSheet.create({
    fundoAlerta: {
        position: "absolute",
        top: 0,
        bottom: 0,
        left: 0,
        right: 0,
        backgroundColor: "#00000088",
        justifyContent: "center",
        alignItems: "center",
    },
    alerta: {
        width: "85%",
        maxWidth: 400,
        backgroundColor: "#FFFFFF",
        padding: 20,
        borderRadius: 10
    },
    tela: {
        flex: 1,
        backgroundColor: "#F8FCFE"
    },
    conteudo: {
        padding: 16,
        paddingBottom: 24
    },
    titulo: {
        color: "#07577A",
        fontSize: 20,
        fontWeight: "bold",
        marginBottom: 12
    },
    erro: {
        color: "#B93A3A",
        fontSize: 14,
        marginBottom: 8
    },
    rotulo: {
        color: "#07577A",
        fontSize: 13,
        fontWeight: "bold",
        marginTop: 12,
        marginBottom: 6
    },
    campo: {
        minHeight: 44,
        borderWidth: 1,
        borderColor: "#D1EFF6",
        borderRadius: 8,
        paddingHorizontal: 10,
        color: "#003E57",
        backgroundColor: "#FFFFFF"
    },
    descricao: {
        minHeight: 80,
        textAlignVertical: "top",
        paddingTop: 10
    },
    seletor: {
        borderWidth: 1,
        borderColor: "#D1EFF6",
        borderRadius: 8,
        backgroundColor: "#FFFFFF",
    },
    botao: {
        backgroundColor: "#009BBE",
        padding: 14,
        borderRadius: 8,
        alignItems: "center",
        marginTop: 22
    },
    textoBotao: {
        color: "#FFFFFF",
        fontWeight: "bold"
    },
});

export const estilosAppLivrosIndex = StyleSheet.create({
    tela: {
        flex: 1,
        backgroundColor: "#F8FCFE"
    },
    conteudo: {
        paddingHorizontal: 12,
        paddingTop: 12,
        paddingBottom: 16
    },
    busca: {
        height: 44,
        borderRadius: 22,
        borderWidth: 1,
        borderColor: "#D1EFF6",
        backgroundColor: "#E7F9FD",
        flexDirection: "row",
        alignItems: "center",
        paddingHorizontal: 12,
        marginBottom: 10
    },
    lupa: {
        fontSize: 27,
        color: "#009BBE",
        marginRight: 7
    },
    campo: {
        flex: 1,
        color: "#003E57",
        fontSize: 12,
        paddingVertical: 0
    },
    limpar: {
        fontSize: 23,
        color: "#009BBE",
        paddingHorizontal: 4
    },
    filtro: {
        color: "#087DA5",
        marginBottom: 8,
        fontSize: 12
    },
    letra: {
        backgroundColor: "#E7F9FD",
        color: "#07577A",
        fontWeight: "bold",
        paddingHorizontal: 9,
        paddingVertical: 5,
        borderRadius: 7,
        marginBottom: 4,
        marginTop: 3
    },
    vazio: {
        textAlign: "center",
        color: "#087DA5",
        marginTop: 30,
        lineHeight: 20
    },
});

export const estilosAppLivrosIndexVisual = { placeholderTextColor1: "#3485A0" };

export const estilosAppResenhasEditar = StyleSheet.create({
    fundoAlerta: {
        position: "absolute",
        top: 0,
        bottom: 0,
        left: 0,
        right: 0,
        backgroundColor: "#00000088",
        justifyContent: "center",
        alignItems: "center",
    },
    alerta: {
        width: "85%",
        maxWidth: 400,
        backgroundColor: "#FFFFFF",
        padding: 20,
        borderRadius: 10
    },
    tela: {
        flex: 1,
        backgroundColor: "#F8FCFE"
    },
    conteudo: {
        padding: 16,
        paddingBottom: 24
    },
    titulo: {
        color: "#07577A",
        fontSize: 20,
        fontWeight: "bold",
        marginBottom: 12
    },
    erro: {
        color: "#B93A3A",
        fontSize: 14,
        marginBottom: 8
    },
    rotulo: {
        color: "#07577A",
        fontSize: 13,
        fontWeight: "bold",
        marginTop: 12,
        marginBottom: 6
    },
    campo: {
        minHeight: 44,
        borderWidth: 1,
        borderColor: "#D1EFF6",
        borderRadius: 8,
        paddingHorizontal: 10,
        color: "#003E57",
        backgroundColor: "#FFFFFF"
    },
    descricao: {
        minHeight: 80,
        textAlignVertical: "top",
        paddingTop: 10
    },
    seletor: {
        borderWidth: 1,
        borderColor: "#D1EFF6",
        borderRadius: 8,
        backgroundColor: "#FFFFFF",
    },
    botao: {
        backgroundColor: "#009BBE",
        padding: 14,
        borderRadius: 8,
        alignItems: "center",
        marginTop: 22
    },
    textoBotao: {
        color: "#FFFFFF",
        fontWeight: "bold"
    },
});

export const estilosAppTeste = StyleSheet.create({
    tela: { flex: 1 },
    conteudo: { padding: 16 }
});

export const estilosAppUsuario = StyleSheet.create({
    tela: {
        flex: 1,
        backgroundColor: "#F8FCFE",
    },
    topo: {
        height: 74,
        backgroundColor: "#72D9EA",
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        paddingHorizontal: 18,
    },
    voltar: {
        fontSize: 34,
        color: "#003E57",
        width: 28,
    },
    titulo: {
        fontSize: 19,
        fontWeight: "bold",
        color: "#003E57",
    },
    espaco: {
        width: 28,
    },
    conteudo: {
        padding: 16,
        paddingBottom: 24,
    },
    perfil: {
        alignItems: "center",
        backgroundColor: "#E7F9FD",
        borderRadius: 16,
        padding: 24,
        marginBottom: 22,
    },
    avatar: {
        width: 76,
        height: 76,
        borderRadius: 38,
        backgroundColor: "#FFFFFF",
        borderWidth: 2,
        borderColor: "#18B9D5",
        alignItems: "center",
        justifyContent: "center",
        marginBottom: 10,
    },
    letraAvatar: {
        color: "#087DA5",
        fontSize: 30,
        fontWeight: "bold",
    },
    nome: {
        color: "#07577A",
        fontSize: 18,
        fontWeight: "bold",
    },
    subtitulo: {
        color: "#3485A0",
        fontSize: 13,
        marginTop: 5,
    },
    secao: {
        color: "#07577A",
        fontSize: 16,
        fontWeight: "bold",
        marginBottom: 10,
        marginTop: 4,
    },
    cartao: {
        flexDirection: "row",
        alignItems: "center",
        backgroundColor: "#FFFFFF",
        borderWidth: 1,
        borderColor: "#D1EFF6",
        borderRadius: 12,
        padding: 14,
        marginBottom: 10,
    },
    icone: {
        color: "#009BBE",
        fontSize: 25,
        marginRight: 12,
        width: 28,
        textAlign: "center",
    },
    informacao: {
        flex: 1,
    },
    itemTitulo: {
        color: "#07577A",
        fontSize: 14,
        fontWeight: "bold",
    },
    descricao: {
        color: "#287B98",
        fontSize: 12,
        lineHeight: 18,
        marginTop: 5,
    },
    seta: {
        color: "#009BBE",
        fontSize: 25,
        marginLeft: 8,
    },
    sobre: {
        backgroundColor: "#FFFFFF",
        borderWidth: 1,
        borderColor: "#D1EFF6",
        borderRadius: 12,
        padding: 14,
    },
});

export const estilosComponentsAlterarstatus = StyleSheet.create({
    container: {
        marginTop: 8,
    },
    statusAtual: {
        color: "#07577A",
        fontSize: 16,
        fontWeight: "bold",
        textAlign: "center",
    },
    botao: {
        alignItems: "center",
        backgroundColor: "#E7F9FD",
        borderColor: "#18B9D5",
        borderRadius: 8,
        borderWidth: 1,
        marginTop: 12,
        padding: 12,
    },
    textoBotao: {
        color: "#07577A",
        fontSize: 15,
        fontWeight: "bold",
    },
});

export const estilosComponentsCapalivro = StyleSheet.create({
    imagem: {
        width: 110,
        height: 160,
        marginRight: 12,
        borderRadius: 10,
        backgroundColor: "#E7F9FD",
    },
});

export const estilosComponentsFuncaovoltar = StyleSheet.create({
    cabecalho: {
        height: 74,
        paddingHorizontal: 16,
        backgroundColor: "#72D9EA",
        alignItems: "center",
        justifyContent: "center",
        position: "relative",
    },
    areaVoltar: {
        position: "absolute",
        left: 14,
        top: 0,
        bottom: 0,
        justifyContent: "center",
    },
    voltar: {
        color: "#003E57",
        fontSize: 15,
    },
    titulo: {
        color: "#003E57",
        fontSize: 20,
        fontWeight: "bold",
        textAlign: "center",
        alignSelf: "center",
        paddingHorizontal: 90,
    },
});

export const estilosComponentsLivrocard = StyleSheet.create({
    card: {
        flexDirection: "row",
        alignItems: "center",
        backgroundColor: "#F9FDFE",
        padding: 8,
        borderBottomWidth: 1,
        borderColor: "#DCEFF4",
        minHeight: 91,
    },
    capa: {
        width: 51,
        height: 67,
        marginRight: 0,
        borderRadius: 6,
    },
    informacoes: {
        flex: 1,
        paddingLeft: 10,
        justifyContent: "center",
    },
    titulo: {
        fontSize: 12,
        fontWeight: "bold",
        color: "#064D6A",
    },
    autor: {
        fontSize: 11,
        color: "#237F9F",
        marginTop: 4,
    },
    seta: {
        fontSize: 26,
        color: "#007CA5",
        paddingHorizontal: 4,
    },
});

export const estilosComponentsNavegacaoinferior = StyleSheet.create({
    barra: {
        flexDirection: "row",
        justifyContent: "space-around",
        alignItems: "center",
        backgroundColor: "#FFFFFF",
        borderTopWidth: 1,
        borderTopColor: "#D1EFF6",
        paddingVertical: 9,
        paddingHorizontal: 2
    },
    item: {
        alignItems: "center",
        flex: 1
    },
    simbolo: {
        fontSize: 19,
        color: "#3485A0"
    },
    nome: {
        fontSize: 9,
        color: "#3485A0",
        marginTop: 3
    },
    ativo: {
        color: "#009BBE",
        fontWeight: "bold"
    }
});

export const estilosComponentsStatuslivro = StyleSheet.create({
    status: {
        alignSelf: "flex-start",
        paddingHorizontal: 9,
        paddingVertical: 4,
        borderRadius: 14,
        fontSize: 11,
        fontWeight: "bold",
        marginTop: 6,
    },
    disponivel: {
        color: "#008B78",
        backgroundColor: "#D7F9EF",
    },
    emprestado: {
        color: "#B56A00",
        backgroundColor: "#FFF0D8",
    },
});
