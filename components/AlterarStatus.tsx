import { estilosComponentsAlterarstatus as styles } from "../estilos";
import { Pressable, Text, View } from "react-native";
type Props = {
    status: "Disponível" | "Emprestado";
    onAlterar: () => void;
};

export default function AlterarStatus({ status, onAlterar }: Props) {
    const proximoStatus = status === "Disponível" ? "Emprestado" : "Disponível";
    return (<View style={styles.container}>
        <Text style={styles.statusAtual}>Status atual: {status}</Text>
        <Pressable
            style={styles.botao}
            onPress={onAlterar}
        >
            <Text style={styles.textoBotao}>Alterar para {proximoStatus}</Text>

        </Pressable>

    </View>);
}
