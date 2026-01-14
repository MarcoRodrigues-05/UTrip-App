import { View, StyleSheet } from "react-native";
import MapView, { PROVIDER_DEFAULT, Polyline, Marker } from "react-native-maps";
import SelecaoRota from "../components/selecaoRota";
import { faculdades, Faculdade } from "../data/rotas";
import * as Location from "expo-location";
import { useEffect, useState } from "react";


export default function HomeMap() {
  const [faculdadeSelecionada, setFaculdadeSelecionada] = useState<Faculdade | null>(null);

    const [userLocation, setUserLocation] = useState<Location.LocationObject | null>(null);

    useEffect(() => {
      (async () => {
        const { status } = await Location.requestForegroundPermissionsAsync();

        if (status !== "granted") {
          alert("Permissão de localização negada");
          return
        }

        const location = await Location.getCurrentPositionAsync({});
        setUserLocation(location);
      })();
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
          <Polyline
            coordinates={faculdadeSelecionada.rota}
            strokeWidth={4}
          />

          {/* Marcador início */}
          <Marker 
            coordinate={faculdadeSelecionada.rota[0]}
            title="🚌 Terminal rodoviário"
            pinColor="green"
          />

          {/* Marcador fim */}
          <Marker
            coordinate={
              faculdadeSelecionada.rota[
                faculdadeSelecionada.rota.length - 1
              ]
            }
            title={`🎓 ${faculdadeSelecionada.nome}`}
            pinColor="blue"
          />
        </>
        )}

        {userLocation && (
          <Marker
            coordinate={{
              latitude: userLocation.coords.latitude,
              longitude: userLocation.coords.longitude,
            }}
            title="Você está aqui"
          />
        )}
      </MapView>

      <View style={styles.selecao}>
        <SelecaoRota
          faculdades={faculdades}
          onSelect={setFaculdadeSelecionada}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  map: {
    flex: 1,
  },
  selecao: {
    position: "absolute",
    bottom: 20,
    width: "100%",
    alignItems: "center",
  },
});
