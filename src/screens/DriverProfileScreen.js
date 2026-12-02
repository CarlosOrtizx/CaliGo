import React from 'react';
import {
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  ScrollView,
  Image,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, FONTS } from '../theme/colors';
import { DRIVER } from '../data/tours';

export default function DriverProfileScreen({ route, navigation }) {
  const { tour } = route.params; // Recibimos el tour

  return (
    <SafeAreaView style={styles.container}>
      
      <View style={styles.header}>
        <TouchableOpacity style={styles.backBtn} onPress={() => navigation.goBack()}>
          <Ionicons name="chevron-back" size={24} color={COLORS.dark} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Conductor en camino</Text>
        
        <View style={styles.rightLogoContainer}>
          <Image 
            source={require('../../assets/img/imglogo.png')} 
            style={styles.headerLogo} 
            resizeMode="contain"
          />
        </View>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        
        <View style={styles.timeBanner}>
          <View style={styles.orangeDot} />
          <Text style={styles.timeBannerText}>Llega en {DRIVER.eta}</Text>
        </View>

        <View style={styles.driverCard}>
          <View style={styles.cardTopBorder}>
            <View style={{flex: 1, backgroundColor: COLORS.dark}} />
            <View style={{flex: 1, backgroundColor: COLORS.primary}} />
          </View>
          
          <View style={styles.avatarContainer}>
            <Image source={DRIVER.image} style={styles.avatarImage} />
            <View style={styles.verifiedBadge}>
              <Ionicons name="checkmark" size={12} color={COLORS.white} />
            </View>
          </View>

          <Text style={styles.driverName}>{DRIVER.name}</Text>
          <Text style={styles.driverRole}>{DRIVER.role}</Text>
          
          <View style={styles.ratingRow}>
            <Ionicons name="star" size={16} color={COLORS.primary} />
            <Ionicons name="star" size={16} color={COLORS.primary} />
            <Ionicons name="star" size={16} color={COLORS.primary} />
            <Ionicons name="star" size={16} color={COLORS.primary} />
            <Ionicons name="star" size={16} color={COLORS.primary} />
            <Text style={styles.ratingScore}>{DRIVER.rating}</Text>
          </View>

          <Text style={styles.driverStats}>{DRIVER.reviews} reseñas · {DRIVER.experience}</Text>
        </View>

        <Text style={styles.sectionLabel}>VEHÍCULO ASIGNADO</Text>
        <View style={styles.vehicleCard}>
          <View style={styles.vehicleImageContainer}>
            <Image source={DRIVER.vehicleImage} style={styles.vehicleImage} />
          </View>
          <View style={styles.vehicleInfo}>
            <Text style={styles.vehicleName}>{DRIVER.vehicle}</Text>
            <Text style={styles.vehicleDetails}>{DRIVER.color} · {DRIVER.doors}</Text>
          </View>
          <View style={styles.plate}>
            <Text style={styles.plateText}>{DRIVER.plate}</Text>
          </View>
        </View>

        <View style={{ height: 100 }} />
      </ScrollView>

      <View style={styles.bottomBar}>
        <TouchableOpacity 
          style={styles.btnCancel} 
          onPress={() => navigation.navigate('Home')}
        >
          <Text style={styles.btnCancelText}>Cancelar viaje</Text>
        </TouchableOpacity>
        
        {/* NAVEGACIÓN ACTUALIZADA AQUÍ */}
        <TouchableOpacity 
          style={styles.btnConfirm} 
          onPress={() => navigation.navigate('TripStart', { tour })}
        >
          <Text style={styles.btnConfirmText}>Confirmar</Text>
        </TouchableOpacity>
      </View>

    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FAFAFA' },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 20, paddingVertical: 10, backgroundColor: '#FAFAFA' },
  backBtn: { width: 40, height: 40, borderRadius: 20, backgroundColor: COLORS.white, justifyContent: 'center', alignItems: 'center', shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.05, shadowRadius: 5, elevation: 2 },
  headerTitle: { fontSize: 18, fontFamily: FONTS.bold, color: COLORS.dark },
  rightLogoContainer: { width: 40, alignItems: 'flex-end', justifyContent: 'center' },
  headerLogo: { width: 45, height: 50 },
  scrollContent: { paddingHorizontal: 20, paddingTop: 10 },
  timeBanner: { flexDirection: 'row', alignItems: 'center', backgroundColor: COLORS.primaryLight, alignSelf: 'center', paddingHorizontal: 16, paddingVertical: 8, borderRadius: 20, marginBottom: 20 },
  orangeDot: { width: 8, height: 8, borderRadius: 4, backgroundColor: COLORS.primary, marginRight: 8 },
  timeBannerText: { fontSize: 13, fontFamily: FONTS.bold, color: COLORS.primary },
  driverCard: { backgroundColor: COLORS.white, borderRadius: 20, padding: 24, alignItems: 'center', marginBottom: 24, shadowColor: '#000', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.05, shadowRadius: 15, elevation: 5, overflow: 'hidden' },
  cardTopBorder: { position: 'absolute', top: 0, left: 0, right: 0, height: 6, flexDirection: 'row' },
  avatarContainer: { marginBottom: 12, position: 'relative' },
  avatarImage: { width: 90, height: 90, borderRadius: 45, borderWidth: 3, borderColor: COLORS.white },
  verifiedBadge: { position: 'absolute', bottom: 0, right: 0, backgroundColor: COLORS.primary, width: 24, height: 24, borderRadius: 12, justifyContent: 'center', alignItems: 'center', borderWidth: 3, borderColor: COLORS.white },
  driverName: { fontSize: 24, fontFamily: FONTS.bold, color: COLORS.dark, marginBottom: 4 },
  driverRole: { fontSize: 13, fontFamily: FONTS.regular, color: COLORS.grayText, marginBottom: 12 },
  ratingRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 8 },
  ratingScore: { fontSize: 16, fontFamily: FONTS.bold, color: COLORS.dark, marginLeft: 6 },
  driverStats: { fontSize: 12, fontFamily: FONTS.regular, color: COLORS.grayText },
  sectionLabel: { fontSize: 12, fontFamily: FONTS.bold, color: COLORS.grayText, letterSpacing: 1, marginBottom: 10, marginLeft: 4 },
  vehicleCard: { flexDirection: 'row', alignItems: 'center', backgroundColor: COLORS.white, borderRadius: 16, padding: 12, shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.05, shadowRadius: 10, elevation: 2 },
  vehicleImageContainer: { width: 70, height: 50, borderRadius: 8, overflow: 'hidden', marginRight: 16, backgroundColor: COLORS.grayLight },
  vehicleImage: { width: '100%', height: '100%', resizeMode: 'cover' },
  vehicleInfo: { flex: 1 },
  vehicleName: { fontSize: 16, fontFamily: FONTS.bold, color: COLORS.dark },
  vehicleDetails: { fontSize: 13, fontFamily: FONTS.regular, color: COLORS.grayText, marginTop: 2 },
  plate: { borderWidth: 2, borderColor: COLORS.dark, borderRadius: 8, paddingHorizontal: 12, paddingVertical: 6 },
  plateText: { fontSize: 14, fontFamily: FONTS.bold, color: COLORS.dark, letterSpacing: 1 },
  bottomBar: { position: 'absolute', bottom: 0, left: 0, right: 0, flexDirection: 'row', paddingHorizontal: 20, paddingTop: 16, paddingBottom: 30, backgroundColor: COLORS.white, borderTopLeftRadius: 24, borderTopRightRadius: 24, shadowColor: '#000', shadowOffset: { width: 0, height: -4 }, shadowOpacity: 0.05, shadowRadius: 10, elevation: 10, gap: 12 },
  btnCancel: { flex: 1, backgroundColor: COLORS.grayLight, paddingVertical: 16, borderRadius: 14, alignItems: 'center' },
  btnCancelText: { color: COLORS.grayText, fontSize: 15, fontFamily: FONTS.bold },
  btnConfirm: { flex: 1, backgroundColor: COLORS.primary, paddingVertical: 16, borderRadius: 14, alignItems: 'center' },
  btnConfirmText: { color: COLORS.white, fontSize: 15, fontFamily: FONTS.bold },
});