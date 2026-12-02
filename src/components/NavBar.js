import React from 'react';
import { StyleSheet, Text, View, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, FONTS } from '../theme/colors';

export default function NavBar({ activeTab = 'Inicio' }) {
  return (
    <View style={styles.navContainer}>
      {/* Botón Inicio */}
      <TouchableOpacity style={styles.navItem}>
        <Ionicons 
          name="home" 
          size={24} 
          color={activeTab === 'Inicio' ? COLORS.primary : COLORS.grayText} 
        />
        <Text style={[styles.navText, activeTab === 'Inicio' && styles.navTextActive]}>
          Inicio
        </Text>
        {activeTab === 'Inicio' && <View style={styles.activeDot} />}
      </TouchableOpacity>

      {/* Botón Historial */}
      <TouchableOpacity style={styles.navItem}>
        <Ionicons 
          name="time-outline" 
          size={24} 
          color={activeTab === 'Historial' ? COLORS.primary : COLORS.grayText} 
        />
        <Text style={[styles.navText, activeTab === 'Historial' && styles.navTextActive]}>
          Historial
        </Text>
      </TouchableOpacity>

      {/* Botón Soporte */}
      <TouchableOpacity style={styles.navItem}>
        <Ionicons 
          name="chatbubble-ellipses-outline" 
          size={24} 
          color={activeTab === 'Soporte' ? COLORS.primary : COLORS.grayText} 
        />
        <Text style={[styles.navText, activeTab === 'Soporte' && styles.navTextActive]}>
          Soporte
        </Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  navContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    backgroundColor: COLORS.white,
    paddingVertical: 12,
    borderTopWidth: 1,
    borderTopColor: COLORS.grayLight,
    paddingBottom: 20, // Espacio extra para la barra de gestos
  },
  navItem: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  navText: {
    fontSize: 12,
    fontFamily: FONTS.regular,
    color: COLORS.grayText,
    marginTop: 4,
  },
  navTextActive: {
    fontFamily: FONTS.semiBold,
    color: COLORS.primary,
  },
  activeDot: {
    width: 4,
    height: 4,
    backgroundColor: COLORS.primary,
    borderRadius: 2,
    marginTop: 4,
  }
});