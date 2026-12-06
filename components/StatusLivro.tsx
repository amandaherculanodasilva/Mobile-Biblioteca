import { estilosComponentsStatuslivro as styles } from "../estilos";
import { Text, View } from "react-native";
type Props = {
    status: string;
};

export default function StatusLivro({ status }: Props) {
    const disponivel = status === "Disponível";
    return (<View style={styles.area}>
        <Text style={[
            styles.status,
            disponivel ? styles.disponivel : styles.emprestado,
        ]}>
            ● {status}
        </Text>
    </View>);
}
