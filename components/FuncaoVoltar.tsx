import { estilosComponentsFuncaovoltar as styles } from "../estilos";
import { router } from "expo-router";
import { Pressable, Text, View } from "react-native";
type Props = {
    titulo: string;
    voltarPara?: "/" | "/administracao" | "/livros";
};

export default function FuncaoVoltar({ titulo, voltarPara }: Props) {
    return (<View style={styles.cabecalho}>
        <Pressable
            onPress={() => {
            if (voltarPara) {
                router.replace(voltarPara);
            }
            else {
                router.back();
            }
        }}
            style={styles.areaVoltar}
            accessibilityRole="button"
            accessibilityLabel="Voltar para a tela anterior"
        >
            <Text style={styles.voltar}>‹ Voltar</Text>

        </Pressable>

        <Text style={styles.titulo}>{titulo}</Text>

    </View>);
}
