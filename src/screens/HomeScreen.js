import React from 'react';
import {
  StyleSheet,
  Text,
  View,
  TextInput,
  ScrollView,
  TouchableOpacity,
  Image, // <-- Importamos Image para el logo
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context'; // <-- Usamos la librería de área segura
import { Ionicons } from '@expo/vector-icons';
import { COLORS, FONTS } from '../theme/colors';
import { TOURS } from '../data/tours';
import TourCard from '../components/TourCard';
import NavBar from '../components/NavBar';

export default function HomeScreen({ route, navigation }) {
  const username = route.params?.username || 'Usuario';
  const initial = username.charAt(0).toUpperCase();
  const displayName = username.charAt(0).toUpperCase() + username.slice(1);

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        
        {/* Header con Logo y Saludo */}
        <View style={styles.header}>
          
          {/* Lado izquierdo: Logo + Textos */}
          <View style={styles.headerLeft}>
            <Image 
              source={require('../../assets/img/imglogo.png')} 
              style={styles.headerLogo} 
              resizeMode="contain"
            />
            <View>
              <Text style={styles.greeting}>
                Hola, <Text style={styles.nameText}>{displayName}</Text>
              </Text>
              <Text style={styles.subGreeting}>¿Qué tour quieres vivir hoy?</Text>
            </View>
          </View>

           {/* Lado derecho: Avatar con inicial, ahora clickeable para volver al Login */}
          <TouchableOpacity 
            style={styles.avatar} 
            onPress={() => navigation.replace('Login')}
          >
            <Text style={styles.avatarText}>{initial}</Text>
          </TouchableOpacity>
        </View>

        {/* Buscador */}
        <View style={styles.searchContainer}>
          <Ionicons name="search-outline" size={20} color={COLORS.grayText} />
          <TextInput
            style={styles.searchInput}
            placeholder="Buscar tours en Cali..."
            placeholderTextColor={COLORS.grayText}
          />
        </View>

        {/* Sección de Tours */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Tours destacados</Text>
          <TouchableOpacity>
            <Text style={styles.seeAllText}>Ver todos</Text>
          </TouchableOpacity>
        </View>

        {/* Lista scrolleable de tarjetas */}
        <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollList}>
          {TOURS.map((tour) => (
            <TourCard
              key={tour.id}
              tour={tour}
              onPress={() => navigation.navigate('TourDetail', { tour })}
            />
          ))}
        </ScrollView>

      </View>

      {/* Barra de navegación inferior */}
      <NavBar activeTab="Inicio" />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.white },
  content: { flex: 1, paddingHorizontal: 20, paddingTop: 10 },
  
  // Header
  header: { 
    flexDirection: 'row', 
    justifyContent: 'space-between', 
    alignItems: 'center', 
    marginBottom: 20 
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  headerLogo: {
    width: 45,
    height: 50,
    marginRight: 10,
  },
  greeting: { fontSize: 20, fontFamily: FONTS.bold, color: COLORS.dark },
  nameText: { color: COLORS.primary },
  subGreeting: { fontSize: 13, fontFamily: FONTS.regular, color: COLORS.grayText, marginTop: 2 },
  avatar: {
    width: 45,
    height: 45,
    borderRadius: 22.5,
    backgroundColor: COLORS.dark,
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatarText: { color: COLORS.white, fontSize: 20, fontFamily: FONTS.bold },

  // Buscador
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.grayLight,
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 12,
    marginBottom: 24,
  },
  searchInput: { flex: 1, marginLeft: 10, fontSize: 14, fontFamily: FONTS.regular, color: COLORS.dark },

  // Sección Títulos
  sectionHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 },
  sectionTitle: { fontSize: 18, fontFamily: FONTS.bold, color: COLORS.dark },
  seeAllText: { fontSize: 13, fontFamily: FONTS.semiBold, color: COLORS.primary },

  // Lista
  scrollList: { paddingBottom: 20 },
});