import { estilosAppTeste as styles } from "../estilos";
import { useEffect, useState } from "react";
import { Button, ScrollView, Text, View } from "react-native";
import { Livro } from "../data/livros";
import { listarLivros } from "../services/apiService";
import FuncaoVoltar from "../components/FuncaoVoltar";

export default function Teste() {
    const [livros, setLivros] = useState<Livro[]>([]);
    const [mensagem, setMensagem] = useState("");

    async function carregarDados() {
        try {
            setLivros(await listarLivros());
            setMensagem("");
        }
        catch (erro) {
            setMensagem("Não foi possível consultar a API.");
        }
    }

    useEffect(() => { carregarDados(); }, []);
    return <View style={styles.tela}>
        <FuncaoVoltar
            titulo="Teste da API Biblioteca"
            voltarPara="/administracao"
        />
        <ScrollView contentContainerStyle={styles.conteudo}>
            <Button
                title="Atualizar lista"
                onPress={carregarDados}
            />
            <Text>{mensagem}</Text>
            {livros.map(livro => <Text key={livro.id}>{livro.titulo} - {livro.autor}</Text>)}
        </ScrollView>
    </View>;
}
