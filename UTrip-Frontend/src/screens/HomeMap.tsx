import { View, StyleSheet, Text } from "react-native";
import MapView, { PROVIDER_DEFAULT, Polyline, Marker } from "react-native-maps";
import SelecaoRota from "../components/selecaoRota";
import { faculdades, Faculdade } from "../data/rotas";
import * as Location from "expo-location";
import { useEffect, useState } from "react";

// Alteração: tipo do motorista conforme seu DriverLocation
type Driver = {
  driverId: string;
  name: string;
  latitude: number;
  longitude: number;
};

export default function HomeMap() {
  const [faculdadeSelecionada, setFaculdadeSelecionada] = useState<Faculdade | null>(null);
  const [userLocation, setUserLocation] = useState<Location.LocationObject | null>(null);
  const [drivers, setDrivers] = useState<Driver[]>([]); // lista de motoristas

  // Captura localização do usuário
  useEffect(() => {
    (async () => {
      const { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== "granted") {
        alert("Permissão de localização negada");
        return;
      }
      const location = await Location.getCurrentPositionAsync({});
      setUserLocation(location);
    })();
  }, []);

  // Buscar motoristas do backend
  useEffect(() => {
    const fetchDrivers = async () => {
      try {
        const res = await fetch("http://192.168.0.102:8080/driver/locations");
        if (!res.ok) return;
        const data: Driver[] = await res.json();
        if (Array.isArray(data)) setDrivers(data);
      } catch (err) {
        console.log("Erro ao buscar motoristas:", err);
      }
    };
    fetchDrivers();

    const interval = setInterval(fetchDrivers, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <View style={styles.container}>
      <MapView
        provider={PROVIDER_DEFAULT}
        style={styles.map}
        initialRegion={{
          latitude: -19.456,
          longitude: -44.246,
          latitudeDelta: 0.05,
          longitudeDelta: 0.05,
        }}
      >
        {faculdadeSelecionada && (
          <>
            <Polyline coordinates={faculdadeSelecionada.rota} strokeWidth={4} />
            <Marker
              coordinate={faculdadeSelecionada.rota[0]}
              title="🚌 Terminal rodoviário"
              pinColor="green"
            />
            <Marker
              coordinate={faculdadeSelecionada.rota[faculdadeSelecionada.rota.length - 1]}
              title={`🎓 ${faculdadeSelecionada.nome}`}
              pinColor="blue"
            />
          </>
        )}

        {userLocation && (
          <Marker
            coordinate={{ latitude: userLocation.coords.latitude, longitude: userLocation.coords.longitude }}
            title="Você está aqui"
            pinColor="red" // usuário vermelho
          />
        )}

        {/* Motoristas com emoji de caminhão */}
        {drivers.map((d) => (
          <Marker
            key={d.driverId}
            coordinate={{ latitude: d.latitude, longitude: d.longitude }}
          >
            <Text style={{ fontSize: 30 }}>🚌</Text> {/* emoji de caminhão */}
          </Marker>
        ))}
      </MapView>

      <View style={styles.selecao}>
        <SelecaoRota faculdades={faculdades} onSelect={setFaculdadeSelecionada} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  map: { flex: 1 },
  selecao: { position: "absolute", bottom: 20, width: "100%", alignItems: "center" },
});
