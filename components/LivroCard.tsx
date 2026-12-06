import { estilosComponentsLivrocard as styles } from "../estilos";
import { ImageSourcePropType, Pressable, Text, View } from "react-native";
import { router } from "expo-router";
import StatusLivro from "./StatusLivro";
import CapaLivro from "./CapaLivro";
type Props = {
    id: string;
    titulo: string;
    autor: string;
    imagem: ImageSourcePropType;
    status: string;
};

export default function LivroCard(props: Props) {
    return (<Pressable
        style={styles.card}
        onPress={() => router.push(`/livros/${props.id}`)}
    >
        <CapaLivro
            imagem={props.imagem}
            estilo={styles.capa}
        />
        <View style={styles.informacoes}>
            <Text
                style={styles.titulo}
                numberOfLines={2}
            >{props.titulo}</Text>
            <Text
                style={styles.autor}
                numberOfLines={1}
            >{props.autor}</Text>
            <StatusLivro status={props.status} />

        </View>
        <Text style={styles.seta}>›</Text>

    </Pressable>);
}
