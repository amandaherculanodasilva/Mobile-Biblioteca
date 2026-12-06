import { estilosComponentsNavegacaoinferior as styles } from "../estilos";
import { router } from "expo-router";
import { Pressable, Text, View } from "react-native";
type Item = {
    nome: string;
    rota: "/chat" | "/livros" | "/" | "/categorias" | "/usuario" | "/administracao";
    simbolo: string;
};
const itens: Item[] = [
    {
        nome: "Chat",
        rota: "/chat",
        simbolo: "✉"
    },
    {
        nome: "Pesquisa",
        rota: "/livros",
        simbolo: "⌕"
    },
    {
        nome: "Início",
        rota: "/",
        simbolo: "⌂"
    },
    {
        nome: "Categorias",
        rota: "/categorias",
        simbolo: "▦"
    },
    {
        nome: "Usuário",
        rota: "/usuario",
        simbolo: "♙"
    },
    {
        nome: "Administração",
        rota: "/administracao",
        simbolo: "⚙"
    }
];

export default function NavegacaoInferior(props: {
    caminho: string;
}) {
    const caminho = props.caminho;
    return (<View style={styles.barra}>
        {itens.map((item) => {
            const ativo = caminho === item.rota;
            return (<Pressable
                key={item.rota}
                style={styles.item}
                onPress={() => router.replace(item.rota)}
            >
                <Text style={[styles.simbolo, ativo && styles.ativo]}>{item.simbolo}</Text>
                <Text style={[styles.nome, ativo && styles.ativo]}>{item.nome}</Text>

            </Pressable>);
        })}
    </View>);
}
