import { Stack } from "expo-router";

export default function RootLayout() {
  return (
    <Stack>
      <Stack.Screen name="index" options={{ title: "Login" }} />
      <Stack.Screen name="register" options={{ title: "Cadastro" }} />
      <Stack.Screen name="forgotPassword" options={{ title: "Esqueci a senha" }} />
      <Stack.Screen name="home" options={{ title: "Mapa" }} />
      <Stack.Screen name="+not-found" options={{ title: "Página não encontrada" }} />
    </Stack>
  );
}
