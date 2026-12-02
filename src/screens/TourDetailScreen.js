import React from 'react';
import {
  StyleSheet,
  Text,
  View,
  ScrollView,
  TouchableOpacity,
  ImageBackground,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { COLORS, FONTS } from '../theme/colors';

export default function TourDetailScreen({ route, navigation }) {
  const { tour } = route.params;

  return (
    <SafeAreaView style={styles.container}>
      
      {/* 1. CABECERA CON IMAGEN DE FONDO */}
      <ImageBackground 
        source={tour.image} 
        style={styles.headerImage}
        imageStyle={{ borderBottomLeftRadius: 24, borderBottomRightRadius: 24 }}
      >
        <LinearGradient
          colors={['rgba(26, 42, 68, 0.4)', 'rgba(26, 42, 68, 0.95)']}
          style={styles.headerGradient}
        >
          <View style={styles.headerTopRow}>
            <TouchableOpacity style={styles.iconButton} onPress={() => navigation.goBack()}>
              <Ionicons name="chevron-back" size={24} color={COLORS.dark} />
            </TouchableOpacity>
            <TouchableOpacity style={styles.iconButton}>
              <Ionicons name="heart-outline" size={24} color={COLORS.primary} />
            </TouchableOpacity>
          </View>

          <View style={styles.headerInfo}>
            <View style={styles.badge}>
              <Text style={styles.badgeText}>TOUR CULTURAL</Text>
            </View>
            <Text style={styles.title}>{tour.title}</Text>
            <View style={styles.ratingRow}>
              <Ionicons name="star" size={14} color={COLORS.primary} />
              <Text style={styles.ratingText}>{tour.rating} · 128 reseñas · {tour.location}</Text>
            </View>
          </View>
        </LinearGradient>
      </ImageBackground>

      {/* 2. CONTENIDO SCROLLABLE */}
      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        
        <View style={styles.infoRow}>
          <View style={styles.infoCard}>
            <Ionicons name="time-outline" size={20} color={COLORS.grayText} />
            <Text style={styles.infoTitle}>{tour.departure}</Text>
            <Text style={styles.infoSubtitle}>SALIDA</Text>
          </View>
          
          <View style={styles.infoCard}>
            <Ionicons name="hourglass-outline" size={20} color={COLORS.grayText} />
            <Text style={styles.infoTitle}>{tour.duration}</Text>
            <Text style={styles.infoSubtitle}>DURACIÓN</Text>
          </View>

          <View style={styles.infoCard}>
            <Ionicons name="cash-outline" size={20} color="#10B981" />
            <Text style={styles.infoTitle}>${tour.price.toLocaleString('es-CO')}</Text>
            <Text style={styles.infoSubtitle}>VALOR COP</Text>
          </View>
        </View>

        <View style={styles.routeSection}>
          <View style={styles.sectionTitleRow}>
            <View style={styles.verticalBar} />
            <Text style={styles.sectionTitle}>Recorrido</Text>
          </View>

          {tour.route.map((item, index) => {
            const isLast = index === tour.route.length - 1;
            return (
              <View key={index} style={styles.timelineItem}>
                <View style={styles.timelineLeft}>
                  <View style={styles.circle}>
                    <Text style={styles.circleText}>{index + 1}</Text>
                  </View>
                  {!isLast && <View style={styles.line} />}
                </View>
                
                <View style={styles.timelineRight}>
                  <Text style={styles.itemName}>{item.name}</Text>
                  <Text style={styles.itemDesc}>{item.desc}</Text>
                </View>
              </View>
            );
          })}
        </View>

        <View style={{ height: 100 }} />
      </ScrollView>

      {/* 3. BARRA INFERIOR FIJA */}
      <View style={styles.bottomBar}>
        <View>
          <Text style={styles.bottomLabel}>VALOR</Text>
          <Text style={styles.bottomPrice}>
            ${tour.price.toLocaleString('es-CO')} <Text style={styles.currency}>COP</Text>
          </Text>
        </View>
        
        {/* NAVEGACIÓN ACTUALIZADA AQUÍ */}
        <TouchableOpacity 
          style={styles.confirmBtn} 
          onPress={() => navigation.navigate('Searching', { tour })}
        >
          <Text style={styles.confirmBtnText}>Confirmar</Text>
        </TouchableOpacity>
      </View>

    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.white },
  headerImage: { width: '100%', height: 280 },
  headerGradient: { flex: 1, paddingTop: 10, paddingHorizontal: 20, paddingBottom: 25, justifyContent: 'space-between' },
  headerTopRow: { flexDirection: 'row', justifyContent: 'space-between' },
  iconButton: { backgroundColor: COLORS.white, width: 40, height: 40, borderRadius: 20, justifyContent: 'center', alignItems: 'center', shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.1, shadowRadius: 4, elevation: 3 },
  headerInfo: { marginBottom: 10 },
  badge: { backgroundColor: COLORS.primary, alignSelf: 'flex-start', paddingHorizontal: 10, paddingVertical: 4, borderRadius: 6, marginBottom: 10 },
  badgeText: { color: COLORS.white, fontSize: 10, fontFamily: FONTS.bold },
  title: { color: COLORS.white, fontSize: 28, fontFamily: FONTS.bold, marginBottom: 10 },
  ratingRow: { flexDirection: 'row', alignItems: 'center' },
  ratingText: { color: COLORS.white, fontSize: 13, fontFamily: FONTS.regular, marginLeft: 6 },
  content: { flex: 1, paddingHorizontal: 20 },
  infoRow: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 20 },
  infoCard: { flex: 1, backgroundColor: COLORS.white, borderRadius: 16, paddingVertical: 16, alignItems: 'center', marginHorizontal: 4, shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.05, shadowRadius: 8, elevation: 2, borderWidth: 1, borderColor: '#F0F0F0' },
  infoTitle: { fontSize: 14, fontFamily: FONTS.bold, color: COLORS.dark, marginTop: 8 },
  infoSubtitle: { fontSize: 9, fontFamily: FONTS.semiBold, color: COLORS.grayText, marginTop: 2 },
  routeSection: { marginTop: 30 },
  sectionTitleRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 20 },
  verticalBar: { width: 4, height: 18, backgroundColor: COLORS.primary, borderRadius: 2, marginRight: 8 },
  sectionTitle: { fontSize: 18, fontFamily: FONTS.bold, color: COLORS.dark },
  timelineItem: { flexDirection: 'row', marginBottom: 0 },
  timelineLeft: { alignItems: 'center', width: 40 },
  circle: { width: 30, height: 30, borderRadius: 15, borderWidth: 2, borderColor: COLORS.primary, justifyContent: 'center', alignItems: 'center', backgroundColor: COLORS.white, zIndex: 1 },
  circleText: { fontSize: 14, fontFamily: FONTS.bold, color: COLORS.primary },
  line: { width: 2, flex: 1, backgroundColor: '#E0E0E0', marginVertical: 4 },
  timelineRight: { flex: 1, paddingLeft: 10, paddingBottom: 30 },
  itemName: { fontSize: 16, fontFamily: FONTS.bold, color: COLORS.dark },
  itemDesc: { fontSize: 13, fontFamily: FONTS.regular, color: COLORS.grayText, marginTop: 4 },
  bottomBar: { position: 'absolute', bottom: 0, left: 0, right: 0, backgroundColor: COLORS.white, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 24, paddingVertical: 16, borderTopLeftRadius: 24, borderTopRightRadius: 24, shadowColor: '#000', shadowOffset: { width: 0, height: -4 }, shadowOpacity: 0.05, shadowRadius: 10, elevation: 10 },
  bottomLabel: { fontSize: 11, fontFamily: FONTS.semiBold, color: COLORS.grayText, marginBottom: 2 },
  bottomPrice: { fontSize: 20, fontFamily: FONTS.bold, color: COLORS.primary },
  currency: { fontSize: 12, fontFamily: FONTS.regular },
  confirmBtn: { backgroundColor: COLORS.primary, paddingHorizontal: 32, paddingVertical: 16, borderRadius: 14 },
  confirmBtnText: { color: COLORS.white, fontSize: 16, fontFamily: FONTS.bold },
});