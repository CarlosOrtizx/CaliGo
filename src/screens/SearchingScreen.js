import React, { useEffect, useRef } from 'react';
import {
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  Animated,
  Easing,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, FONTS } from '../theme/colors';

export default function SearchingScreen({ route, navigation }) {
  const { tour } = route.params; // Recibimos el tour
  
  const pulse1 = useRef(new Animated.Value(0)).current;
  const pulse2 = useRef(new Animated.Value(0)).current;
  const pulse3 = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const createPulse = (animatedValue, delay) => {
      return Animated.loop(
        Animated.sequence([
          Animated.delay(delay),
          Animated.timing(animatedValue, {
            toValue: 1,
            duration: 2000,
            easing: Easing.out(Easing.ease),
            useNativeDriver: true,
          }),
          Animated.timing(animatedValue, {
            toValue: 0,
            duration: 0,
            useNativeDriver: true,
          }),
        ])
      );
    };

    createPulse(pulse1, 0).start();
    createPulse(pulse2, 600).start();
    createPulse(pulse3, 1200).start();

    // Pasamos el tour al perfil del conductor
    const timer = setTimeout(() => {
      navigation.replace('DriverProfile', { tour });
    }, 5000);

    return () => clearTimeout(timer);
  }, [navigation, pulse1, pulse2, pulse3, tour]);

  const scale1 = pulse1.interpolate({ inputRange: [0, 1], outputRange: [1, 3] });
  const opacity1 = pulse1.interpolate({ inputRange: [0, 1], outputRange: [0.6, 0] });
  const scale2 = pulse2.interpolate({ inputRange: [0, 1], outputRange: [1, 3] });
  const opacity2 = pulse2.interpolate({ inputRange: [0, 1], outputRange: [0.6, 0] });
  const scale3 = pulse3.interpolate({ inputRange: [0, 1], outputRange: [1, 3] });
  const opacity3 = pulse3.interpolate({ inputRange: [0, 1], outputRange: [0.6, 0] });

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.topBanner}>
        <View style={styles.orangeDot} />
        <Text style={styles.topBannerText}>Conectando con conductores cercanos</Text>
      </View>

      <View style={styles.radarContainer}>
        <Animated.View style={[styles.pulseCircle, { transform: [{ scale: scale1 }], opacity: opacity1 }]} />
        <Animated.View style={[styles.pulseCircle, { transform: [{ scale: scale2 }], opacity: opacity2 }]} />
        <Animated.View style={[styles.pulseCircle, { transform: [{ scale: scale3 }], opacity: opacity3 }]} />

        <View style={styles.centerCircle}>
          <Ionicons name="car" size={50} color={COLORS.white} />
        </View>
      </View>

      <Text style={styles.title}>Buscando conductor...</Text>
      <Text style={styles.subtitle}>
        Estamos encontrando al mejor guía{"\n"}para tu tour en Cali
      </Text>

      <View style={styles.timeBadge}>
        <Ionicons name="time-outline" size={16} color={COLORS.white} />
        <Text style={styles.timeText}>Tiempo estimado: <Text style={{fontFamily: FONTS.bold, color: COLORS.primary}}>2 min</Text></Text>
      </View>

      <View style={styles.bottomSection}>
        <TouchableOpacity 
          style={styles.cancelBtn} 
          onPress={() => navigation.navigate('Home')}
        >
          <Text style={styles.cancelBtnText}>Cancelar búsqueda</Text>
        </TouchableOpacity>
        <Text style={styles.cancelNote}>Puedes cancelar sin costo alguno</Text>
      </View>

    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.darkBlue, alignItems: 'center' },
  topBanner: { flexDirection: 'row', alignItems: 'center', backgroundColor: COLORS.white, paddingHorizontal: 16, paddingVertical: 8, borderRadius: 20, marginTop: 20, shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.1, shadowRadius: 4, elevation: 3 },
  orangeDot: { width: 8, height: 8, borderRadius: 4, backgroundColor: COLORS.primary, marginRight: 8 },
  topBannerText: { fontSize: 12, fontFamily: FONTS.semiBold, color: COLORS.dark },
  radarContainer: { width: 300, height: 300, justifyContent: 'center', alignItems: 'center', marginTop: 60, marginBottom: 40 },
  pulseCircle: { position: 'absolute', width: 140, height: 140, borderRadius: 70, borderWidth: 2, borderColor: COLORS.primary, backgroundColor: 'rgba(255, 107, 0, 0.1)' },
  centerCircle: { width: 140, height: 140, borderRadius: 70, backgroundColor: COLORS.primary, justifyContent: 'center', alignItems: 'center', shadowColor: COLORS.primary, shadowOffset: { width: 0, height: 0 }, shadowOpacity: 0.8, shadowRadius: 20, elevation: 10 },
  title: { fontSize: 22, fontFamily: FONTS.bold, color: COLORS.white, marginBottom: 10 },
  subtitle: { fontSize: 14, fontFamily: FONTS.regular, color: '#A0AABF', textAlign: 'center', lineHeight: 22, marginBottom: 20 },
  timeBadge: { flexDirection: 'row', alignItems: 'center', backgroundColor: 'rgba(255, 255, 255, 0.1)', paddingHorizontal: 16, paddingVertical: 10, borderRadius: 20, borderWidth: 1, borderColor: 'rgba(255, 255, 255, 0.2)' },
  timeText: { fontSize: 13, fontFamily: FONTS.regular, color: COLORS.white, marginLeft: 6 },
  bottomSection: { position: 'absolute', bottom: 40, width: '100%', alignItems: 'center', paddingHorizontal: 24 },
  cancelBtn: { backgroundColor: COLORS.white, width: '100%', paddingVertical: 16, borderRadius: 16, alignItems: 'center', marginBottom: 12 },
  cancelBtnText: { fontSize: 16, fontFamily: FONTS.bold, color: COLORS.dark },
  cancelNote: { fontSize: 12, fontFamily: FONTS.regular, color: '#A0AABF' },
});