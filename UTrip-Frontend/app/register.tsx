import { View, Text, TextInput, TouchableOpacity } from "react-native";
import { useRouter } from "expo-router";
import { useState } from "react";
import { register } from "@/services/api";


export default function Register() {
    const router = useRouter();
    const [user, setUser] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    return(
        <View style={{ flex: 1, justifyContent: "center", alignItems: "center"}}>
            <Text style={{ fontSize: 22, marginBottom: 20}}>
                Criar conta
            </Text>

            <TextInput
                placeholder="Nome de usuário"
                value={user}
                onChangeText={setUser}
                style={{
                    width: "80%",
                    borderWidth: 1,
                    padding: 10,
                    borderRadius: 8,
                    marginBottom: 15,
                }}
            />

            <TextInput
                placeholder="E-mail"
                value={email}
                onChangeText={setEmail}
                style={{width: "80%", borderWidth: 1, padding: 10, borderRadius: 8}}
            />

            <TextInput
                placeholder="Senha"
                secureTextEntry
                value={password}
                onChangeText={setPassword}
                style={{
                    width: "80%",
                    borderWidth: 1,
                    padding: 10,
                    borderRadius: 8,
                    marginTop: 15,
                }}
            />

            <TouchableOpacity 
                style={{
                    marginTop: 20,
                    backgroundColor: "blue",
                    padding: 15,
                    borderRadius: 25,
                    width: "80%",
                    alignItems: "center",
                }}
                onPress={ async () => {
                    if (!user || !email || !password) {
                        alert("Preencha todos os campos");
                        return;
                    }

                    try {
                        await register(user, email, password);
                        alert("Cadastro realizado com sucesso");
                        router.replace("/");
                    } catch (error) {
                        alert("Erro ao cadastrar usuário");
                    }
                }}
            >
                <Text style={{ color: "white" }}>Cadastrar</Text>
            </TouchableOpacity>

            <TouchableOpacity onPress={() => router.back()}>
                <Text style={{ color:"blue", marginTop: 20 }}>Voltar</Text>
            </TouchableOpacity>
        </View>
    );
}