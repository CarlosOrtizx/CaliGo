import React, { useState } from 'react';
import {
  StyleSheet,
  Text,
  View,
  ScrollView,
  TouchableOpacity,
  Image,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, FONTS } from '../theme/colors';
import { DRIVER } from '../data/tours';

export default function TripStartScreen({ route, navigation }) {
  const { tour } = route.params;
  
  // Generamos un PIN de seguridad aleatorio de 4 dígitos (ej. 5824)
  const [pin] = useState(() => Math.floor(1000 + Math.random() * 9000).toString());

  return (
    <SafeAreaView style={styles.container}>
      
      {/* 1. CABECERA */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.backBtn} onPress={() => navigation.navigate('Home')}>
          <Ionicons name="chevron-back" size={24} color={COLORS.dark} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Inicio de Viaje</Text>
        <View style={styles.rightLogoContainer}>
          <Image 
            source={require('../../assets/img/imglogo.png')} 
            style={styles.headerLogo} 
            resizeMode="contain"
          />
        </View>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        
        {/* 2. TARJETA: RESUMEN DEL VIAJE */}
        <View style={styles.card}>
          <Text style={styles.cardLabel}>RESUMEN DEL VIAJE</Text>
          <Text style={styles.tourTitle}>{tour.title}</Text>
          <Text style={styles.dateText}>Sábado 15 · Nov 2025</Text>

          {/* Línea de tiempo resumida */}
          <View style={styles.timeline}>
            <View style={styles.timelineRow}>
              <View style={styles.circleActive} />
              <View style={styles.timelineTextContainer}>
                <Text style={styles.stopName}>{tour.route[0].name}</Text>
                <Text style={styles.stopDesc}>{tour.route[0].desc}</Text>
              </View>
              <View style={styles.badgeSalida}>
                <Text style={styles.badgeText}>SALIDA</Text>
              </View>
            </View>

            <View style={styles.verticalLine} />

            <View style={styles.timelineRow}>
              <View style={styles.circleInactive} />
              <View style={styles.timelineTextContainer}>
                <Text style={styles.stopName}>Fin del recorrido</Text>
                <Text style={styles.stopDesc}>1:00 PM</Text>
              </View>
              <View style={styles.badgeLlegada}>
                <Text style={[styles.badgeText, {color: COLORS.primary}]}>LLEGADA</Text>
              </View>
            </View>
          </View>

          {/* Footer del resumen */}
          <View style={styles.cardFooter}>
            <View style={styles.footerItem}>
              <Ionicons name="time-outline" size={18} color={COLORS.grayText} />
              <Text style={styles.footerText}>{tour.duration}</Text>
            </View>
            <View style={styles.footerItem}>
              <Ionicons name="cash-outline" size={18} color={COLORS.grayText} />
              <Text style={styles.footerItemTitle}>${tour.price.toLocaleString('es-CO')} <Text style={styles.footerItemSub}>COP</Text></Text>
            </View>
          </View>
        </View>

        {/* 3. TARJETA: CONDUCTOR (Compacta) */}
        <View style={styles.driverCard}>
          <Image source={DRIVER.image} style={styles.driverAvatar} />
          <View style={styles.driverInfo}>
            <View style={{flexDirection: 'row', alignItems: 'center'}}>
              <Text style={styles.driverName}>{DRIVER.name}</Text>
              <Ionicons name="star" size={12} color={COLORS.primary} style={{marginLeft: 6}} />
              <Text style={styles.driverRating}> {DRIVER.rating}</Text>
            </View>
            <Text style={styles.driverVehicle}>{DRIVER.vehicle} · {DRIVER.color}</Text>
          </View>
          <View style={styles.plate}>
            <Text style={styles.plateText}>{DRIVER.plate}</Text>
          </View>
        </View>

        {/* 4. TARJETA: CÓDIGO DE SEGURIDAD */}
        <View style={styles.pinCard}>
          <Ionicons name="lock-closed" size={20} color={COLORS.primary} />
          <Text style={styles.pinTitle}>CÓDIGO DE SEGURIDAD</Text>
          <Text style={styles.pinSubtitle}>Comparte este PIN al abordar</Text>

          <View style={styles.pinContainer}>
            {pin.split('').map((digit, index) => (
              <View key={index} style={styles.pinBox}>
                <Text style={styles.pinDigit}>{digit}</Text>
              </View>
            ))}
          </View>
        </View>

        <View style={{ height: 100 }} />
      </ScrollView>

      {/* 5. BARRA INFERIOR (Finalizar) */}
      <View style={styles.bottomBar}>
        <TouchableOpacity 
          style={styles.btnFinish} 
          onPress={() => navigation.navigate('Home')}
        >
          <Text style={styles.btnFinishText}>Finalizar y volver al inicio</Text>
        </TouchableOpacity>
      </View>

    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FAFAFA' },

  // Cabecera
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 10,
  },
  backBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: COLORS.white,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 5,
    elevation: 2,
  },
  headerTitle: { fontSize: 18, fontFamily: FONTS.bold, color: COLORS.dark },
  rightLogoContainer: { width: 40, alignItems: 'flex-end', justifyContent: 'center' },
  headerLogo: { width: 45, height: 50 },

  scrollContent: { paddingHorizontal: 20, paddingTop: 10 },

  // Tarjetas Generales
  card: {
    backgroundColor: COLORS.white,
    borderRadius: 20,
    padding: 20,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 3,
  },
  cardLabel: { fontSize: 11, fontFamily: FONTS.bold, color: COLORS.grayText, letterSpacing: 1, marginBottom: 8 },
  tourTitle: { fontSize: 20, fontFamily: FONTS.bold, color: COLORS.dark, marginBottom: 4 },
  dateText: { fontSize: 13, fontFamily: FONTS.regular, color: COLORS.grayText, marginBottom: 20 },

  // Timeline
  timeline: { marginBottom: 20 },
  timelineRow: { flexDirection: 'row', alignItems: 'center' },
  circleActive: { width: 12, height: 12, borderRadius: 6, borderWidth: 3, borderColor: COLORS.primary, backgroundColor: COLORS.white, marginRight: 12 },
  circleInactive: { width: 12, height: 12, borderRadius: 6, borderWidth: 3, borderColor: COLORS.dark, backgroundColor: COLORS.white, marginRight: 12 },
  verticalLine: { width: 2, height: 30, backgroundColor: COLORS.grayLight, marginLeft: 5, marginVertical: 2 },
  timelineTextContainer: { flex: 1 },
  stopName: { fontSize: 14, fontFamily: FONTS.bold, color: COLORS.dark },
  stopDesc: { fontSize: 12, fontFamily: FONTS.regular, color: COLORS.grayText, marginTop: 2 },
  badgeSalida: { backgroundColor: COLORS.primaryLight, paddingHorizontal: 8, paddingVertical: 4, borderRadius: 4 },
  badgeLlegada: { backgroundColor: COLORS.grayLight, paddingHorizontal: 8, paddingVertical: 4, borderRadius: 4 },
  badgeText: { fontSize: 9, fontFamily: FONTS.bold, color: COLORS.primary },

  // Footer Resumen
  cardFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    borderTopWidth: 1,
    borderTopColor: COLORS.grayLight,
    paddingTop: 16,
  },
  footerItem: { flexDirection: 'row', alignItems: 'center' },
  footerText: { fontSize: 13, fontFamily: FONTS.semiBold, color: COLORS.grayText, marginLeft: 6 },
  footerItemTitle: { fontSize: 16, fontFamily: FONTS.bold, color: COLORS.dark, marginLeft: 6 },
  footerItemSub: { fontSize: 11, fontFamily: FONTS.regular, color: COLORS.grayText },

  // Tarjeta Conductor
  driverCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.white,
    borderRadius: 16,
    padding: 12,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  driverAvatar: { width: 50, height: 50, borderRadius: 25, marginRight: 12 },
  driverInfo: { flex: 1 },
  driverName: { fontSize: 15, fontFamily: FONTS.bold, color: COLORS.dark },
  driverRating: { fontSize: 13, fontFamily: FONTS.bold, color: COLORS.dark },
  driverVehicle: { fontSize: 12, fontFamily: FONTS.regular, color: COLORS.grayText, marginTop: 2 },
  plate: { borderWidth: 2, borderColor: COLORS.dark, borderRadius: 6, paddingHorizontal: 8, paddingVertical: 4 },
  plateText: { fontSize: 12, fontFamily: FONTS.bold, color: COLORS.dark, letterSpacing: 1 },

  // Tarjeta PIN
  pinCard: {
    backgroundColor: COLORS.white,
    borderRadius: 20,
    padding: 24,
    alignItems: 'center',
    borderWidth: 2,
    borderColor: COLORS.primaryLight,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 3,
  },
  pinTitle: { fontSize: 14, fontFamily: FONTS.bold, color: COLORS.primary, letterSpacing: 1, marginTop: 8 },
  pinSubtitle: { fontSize: 12, fontFamily: FONTS.regular, color: COLORS.grayText, marginTop: 4, marginBottom: 20 },
  pinContainer: { flexDirection: 'row', gap: 12 },
  pinBox: {
    width: 60,
    height: 70,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: COLORS.primary,
    backgroundColor: '#FFF5EF',
    justifyContent: 'center',
    alignItems: 'center',
  },
  pinDigit: { fontSize: 32, fontFamily: FONTS.bold, color: COLORS.primary },

  // Barra Inferior
  bottomBar: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 30,
    backgroundColor: COLORS.white,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -4 },
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 10,
  },
  btnFinish: {
    backgroundColor: COLORS.primary,
    paddingVertical: 16,
    borderRadius: 14,
    alignItems: 'center',
  },
  btnFinishText: { color: COLORS.white, fontSize: 16, fontFamily: FONTS.bold },
});