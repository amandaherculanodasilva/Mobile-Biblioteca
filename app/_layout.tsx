import { estilosAppLayout as styles } from "../estilos";
import { Stack } from "expo-router";

export default function Layout() {
    return (
        <Stack screenOptions={styles}>
            <Stack.Screen
                name="index"
                options={{ headerShown: false }}
            />
            <Stack.Screen
                name="livros/index"
                options={{ headerShown: false }}
            />
            <Stack.Screen
                name="livros/[id]"
                options={{ headerShown: false }}
            />
            <Stack.Screen
                name="livros/cadastro"
                options={{ headerShown: false }}
            />
            <Stack.Screen
                name="categorias"
                options={{ headerShown: false }}
            />
            <Stack.Screen
                name="resenhas/editar"
                options={{ headerShown: false }}
            />
            <Stack.Screen
                name="chat"
                options={{ headerShown: false }}
            />
            <Stack.Screen
                name="usuario"
                options={{ headerShown: false }}
            />
            <Stack.Screen
                name="administracao"
                options={{ headerShown: false }}
            />
        </Stack>
    );
}
