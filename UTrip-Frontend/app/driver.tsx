import { View, Text, TouchableOpacity } from "react-native";
import { useRouter } from "expo-router";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useEffect, useState } from "react";
import * as Location from "expo-location";

export default function Driver() {
  const router = useRouter();
  const [location, setLocation] = useState<Location.LocationObject | null>(null);

  // Captura a localização do telefone
  useEffect(() => {
    let subscription: Location.LocationSubscription | undefined;

    (async () => {
      const { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== "granted") {
        alert("Permissão de localização negada");
        return;
      }

      subscription = await Location.watchPositionAsync(
        {
          accuracy: Location.Accuracy.Balanced, // ✅ Precisão balanceada para economizar bateria
          timeInterval: 5000,
          distanceInterval: 5,
        },
        (loc) => {
          setLocation(loc);
          console.log("Motorista:", loc.coords.latitude, loc.coords.longitude);
        }
      );
    })();

    return () => {
      subscription?.remove(); // ✅ Evitar warning de variável não inicializada
    };
  }, []);

  // Envia a localização do usuário logado para o backend
  useEffect(() => {
    if (!location) return;

    const sendLocation = async () => {
      try {
        // ✅ Pega usuário logado
        const userStr = await AsyncStorage.getItem("user");
        if (!userStr) return;
        const user = JSON.parse(userStr);

        await fetch("http://192.168.0.102:8080/driver/location", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            driverId: user.id,    // agora usa id real do usuário logado
            name: user.name,      // nome do motorista
            latitude: location.coords.latitude,
            longitude: location.coords.longitude,
          }),
        });
      } catch (err) {
        console.log("Erro ao enviar localização", err);
      }
    };

    sendLocation();
  }, [location]);

  return (
    <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
      <Text style={{ fontSize: 22, marginBottom: 20 }}>Tela do Motorista</Text>

      {location && (
        <Text>
          Lat: {location.coords.latitude} | Lng: {location.coords.longitude}
        </Text>
      )}

      <TouchableOpacity
        onPress={async () => {
          await AsyncStorage.removeItem("user");
          router.replace("/");
        }}
      >
        <Text style={{ color: "blue" }}>Sair</Text>
      </TouchableOpacity>
    </View>
  );
}
