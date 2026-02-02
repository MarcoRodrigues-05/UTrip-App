import { Text, View, StyleSheet, TouchableOpacity, Image, TextInput } from "react-native";
import { useState } from "react";
import { login } from "@/services/api";
import { useRouter } from "expo-router";
import AsyncStorage from "@react-native-async-storage/async-storage";

// index.tsx define o texto exxibido na tela di aplicativo

export default function Index() {

const [email, setEmail] = useState("");
const [password, setPassword] = useState("");
const router = useRouter();

  return (
    <View style={{ flex: 1, marginTop: 120, alignItems: "center" }}>
      <Text style={{ color: "blue", fontSize: 40 }}>Seja Bem-Vindo!</Text>
      <Text style={{ marginTop: 10, fontSize: 18 }}>Faça seu login</Text>

      <View style={{ flexDirection: "row", marginTop: 30 }}>
        <TouchableOpacity style={{ marginHorizontal: 20 }}
        onPress={() => alert("Login com Google em desenvolvimento")}>
          <Image
            source={require("../assets/images/google-logo.png")}
            style={{ width: 50, height: 50 }}
          />
        </TouchableOpacity>

        <TouchableOpacity style={{ marginHorizontal: 20 }}
        onPress={() => alert("Login com Facebook em desenvolvimento")}>
          <Image
            source={require("../assets/images/facebook-logo.png")}
            style={{ width: 50, height: 50 }}
          />
        </TouchableOpacity>
      </View>

      <TextInput
        placeholder="E-mail de usuário"
        value={email}
        onChangeText={setEmail}
        style={{ width: "80%", borderWidth: 1, borderRadius: 8, padding: 10, marginTop: 30}}
      />

      <TextInput
        placeholder="Senha"
        secureTextEntry
        value={password}
        onChangeText={setPassword}
        style={{ width: "80%", borderWidth: 1, borderRadius: 8, padding: 10, marginTop: 30}} 
      />

      <TouchableOpacity
         onPress={async () => {
          try{
            const user = await login(email, password);

            // Salvar usuário logado
            await AsyncStorage.setItem("user", JSON.stringify(user));

            // navegar
            if (user.role === "ROLE_DRIVER"){
              router.replace("/driver");
            } else {
              router.replace("/home");
            }
            
          } catch (error) {
            alert("Email ou senha inválidos");
          }
        }}

        style={{width: "80%", backgroundColor: "blue", padding: 15, borderRadius: 25, alignItems: "center", marginTop: 30,}}
        >
          <Text style={{ color: "#fff", fontSize: 16}}>Acessar</Text>
      </TouchableOpacity>

      <TouchableOpacity onPress={() => router.push("/forgotPassword")}>
        <Text style={{ color: "blue", marginTop: 15}}>Esqueci minha senha</Text>
      </TouchableOpacity>

            <TouchableOpacity onPress={() => router.push("/register")}>
        <Text style={{ color: "blue", marginTop: 20}}>Criar conta</Text>
      </TouchableOpacity>

    </View>
  );
}
