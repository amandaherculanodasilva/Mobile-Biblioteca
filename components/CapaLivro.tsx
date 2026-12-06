import { estilosComponentsCapalivro as styles } from "../estilos";
import { Image, ImageSourcePropType, Pressable } from "react-native";
import { useEffect, useState } from "react";
import { capaLivro } from "../data/livros";
import { router } from "expo-router";
type Props = {
    imagem: ImageSourcePropType;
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
    const [erro, setErro] = useState(false);

    useEffect(() => {
        setErro(false);
    }, [imagem]);
    const capa = (<Image
        source={erro ? require("../assets/images/sem-imagem.png") : capaLivro(imagem)}
        style={[styles.imagem, estilo]}
        resizeMode="cover"
        onError={() => setErro(true)}
    />);
    if (id === undefined) {
        return capa;
    }
    return <Pressable onPress={() => router.push(`/livros/${id}`)}>{capa}</Pressable>;
}
