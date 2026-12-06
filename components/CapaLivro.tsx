import { estilosComponentsCapalivro as styles } from "../estilos";
import { Image, Pressable } from "react-native";
import { capaLivro } from "../data/livros";
import { router } from "expo-router";
type Props = {
    imagem: string;
    id?: string;
    estilo?: {
        width?: number;
        height?: number;
        marginRight?: number;
        borderRadius?: number;
        backgroundColor?: string;
    };
};

export default function CapaLivro({ imagem, id, estilo }: Props) {
    const capa = (<Image
        source={capaLivro(imagem)}
        style={[styles.imagem, estilo]}
        resizeMode="cover"
    />);
    if (id === undefined) {
        return capa;
    }
    return <Pressable onPress={() => router.push(`/livros/${id}`)}>{capa}</Pressable>;
}
