import { View, Text, TextInput, TouchableOpacity  } from "react-native";
import { useRouter } from "expo-router";
import { useState } from "react";

export default function ForgotPassword() {
    const [email, setEmail] = useState("");
    const router = useRouter();

    return (
        <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
            <Text style={{fontSize: 22, marginBottom: 20 }}>
                Recuperar
            </Text>

            <TextInput
                placeholder="Digite seu e-mail"
                value={email}
                onChangeText={setEmail}
                style={{ width: "80%", borderWidth: 1, padding: 10, borderRadius: 8 }}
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
                onPress={() =>  alert("Funcionalidade em desenvolvimento")}
            >
                <Text style={{color: "withe"}}>Enviar</Text>
            </TouchableOpacity>

            <TouchableOpacity onPress={() => router.back()}>
                <Text style={{ color: "blue", marginTop: 20}}>Voltar</Text>
            </TouchableOpacity>
        </View>
    );
}