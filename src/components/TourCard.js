import React from 'react';
import { StyleSheet, Text, View, TouchableOpacity, Image } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, FONTS } from '../theme/colors';

export default function TourCard({ tour, onPress }) {
  const isTop = tour.badge === 'TOP';

  return (
    <TouchableOpacity style={styles.card} activeOpacity={0.8} onPress={onPress}>
      
      {/* Recuadro Izquierdo: Ahora es una Imagen */}
      <View style={styles.imageBox}>
        {tour.badge ? (
          <View style={[styles.badge, { backgroundColor: isTop ? COLORS.white : COLORS.primaryLight }]}>
            <Text style={[styles.badgeText, { color: isTop ? COLORS.primary : COLORS.dark }]}>
              {tour.badge}
            </Text>
          </View>
        ) : null}
        
        {/* Renderizamos la foto real del tour */}
        <Image source={tour.image} style={styles.tourImage} />
      </View>

      {/* Recuadro Derecho (Detalles y Botón) */}
      <View style={styles.infoContainer}>
        <Text style={styles.title}>{tour.title}</Text>
        
        <View style={styles.ratingRow}>
          <Ionicons name="star" size={12} color={COLORS.primary} />
          <Text style={styles.ratingText}>{tour.rating} · {tour.location}</Text>
        </View>

        <View style={styles.bottomRow}>
          <Text style={styles.price}>${tour.price.toLocaleString('es-CO')} <Text style={styles.currency}>COP</Text></Text>
          <TouchableOpacity style={styles.btnView} onPress={onPress}>
            <Text style={styles.btnViewText}>Ver tour</Text>
          </TouchableOpacity>
        </View>
      </View>

    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    backgroundColor: COLORS.white,
    borderRadius: 16,
    marginBottom: 16,
    padding: 8, 
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 3,
    borderWidth: 1,
    borderColor: '#F0F0F0',
  },
  imageBox: {
    width: 95, // Un poquito más ancho para que luzca la foto
    height: 95,
    borderRadius: 12,
    overflow: 'hidden', // <-- Importante para que la imagen respete los bordes redondeados
    position: 'relative',
  },
  tourImage: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover', // Para que la imagen llene el espacio sin deformarse
  },
  badge: {
    position: 'absolute',
    top: 6,
    left: 6,
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
    zIndex: 1,
  },
  badgeText: {
    fontSize: 8,
    fontFamily: FONTS.bold,
    textTransform: 'uppercase',
  },
  infoContainer: {
    flex: 1,
    paddingLeft: 12,
    justifyContent: 'space-between',
    paddingVertical: 4,
  },
  title: {
    fontSize: 16,
    fontFamily: FONTS.bold,
    color: COLORS.dark,
  },
  ratingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 2,
  },
  ratingText: {
    fontSize: 12,
    fontFamily: FONTS.regular,
    color: COLORS.grayText,
    marginLeft: 4,
  },
  bottomRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 8,
  },
  price: {
    fontSize: 16,
    fontFamily: FONTS.bold,
    color: COLORS.primary,
  },
  currency: {
    fontSize: 10,
    fontFamily: FONTS.regular,
  },
  btnView: {
    backgroundColor: COLORS.dark,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
  },
  btnViewText: {
    color: COLORS.white,
    fontSize: 11,
    fontFamily: FONTS.semiBold,
  },
});