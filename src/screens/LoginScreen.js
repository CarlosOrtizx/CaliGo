import React, { useState, useRef } from 'react';
import {
  StyleSheet,
  Text,
  View,
  TextInput,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
  Alert,
  ScrollView,
  Image,
  Modal,       // <-- NUEVO
  Animated,    // <-- NUEVO
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons'; 
import { COLORS, FONTS } from '../theme/colors'; 

export default function LoginScreen({ navigation }) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  
  // Estados para el modal de éxito
  const [loginSuccess, setLoginSuccess] = useState(false);
  const scaleAnim = useRef(new Animated.Value(0)).current; // Inicia en 0 (oculto)

  const handleLogin = () => {
    const usuariosPermitidos = ['carlos', 'kevin', 'joan'];
    const userClean = username.trim().toLowerCase();
    const passClean = password.trim();

    if (usuariosPermitidos.includes(userClean) && passClean === '123456') {
      
      // 1. Mostramos el modal
      setLoginSuccess(true);
      
      // 2. Animamos el check (efecto de rebote)
      Animated.spring(scaleAnim, {
        toValue: 1,
        friction: 4,
        tension: 40,
        useNativeDriver: true,
      }).start();

      // 3. Esperamos 1 segundos y navegamos al Home
      setTimeout(() => {
        setLoginSuccess(false); // Cerramos el modal
        scaleAnim.setValue(0);  // Reseteamos la animación para la próxima vez
        navigation.replace('Home', { username: userClean });
      }, 1000);

    } else {
      Alert.alert('Error', 'Usuario o contraseña incorrectos. Revisa tus datos.');
    }
  };

  const handleRegister = () => {
    Alert.alert(
      '¡Registro Exitoso!',
      'Tu cuenta ha sido creada. Ahora puedes iniciar sesión.',
      [{ text: 'OK', onPress: () => {
        setUsername('');
        setPassword('');
      }}]
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={{ flex: 1 }}
      >
        <ScrollView contentContainerStyle={styles.scrollContainer} showsVerticalScrollIndicator={false}>
          
          {/* Logo */}
          <View style={styles.logoContainer}>
            <Image 
              source={require('../../assets/img/imglogo.png')} 
              style={styles.logoImage} 
              resizeMode="contain"
            />
            <Text style={styles.logoText}>
              Cali<Text style={styles.logoTextHighlight}>Go</Text>
            </Text>
          </View>

          <Text style={styles.subtitle}>Descubre Cali, vive la experiencia</Text>

          {/* Formulario */}
          <View style={styles.formContainer}>
            
            <Text style={styles.label}>Nombre de usuario</Text>
            <TextInput
              style={styles.input}
              placeholder="Usuario"
              placeholderTextColor={COLORS.grayText}
              autoCapitalize="none"
              value={username}
              onChangeText={setUsername}
            />

            <Text style={styles.label}>Contraseña</Text>
            
            <View style={styles.passwordContainer}>
              <TextInput
                style={styles.passwordInput}
                placeholder="••••••••"
                placeholderTextColor={COLORS.grayText}
                secureTextEntry={!showPassword}
                value={password}
                onChangeText={setPassword}
              />
              <TouchableOpacity 
                style={styles.eyeIcon} 
                onPress={() => setShowPassword(!showPassword)}
              >
                <Ionicons 
                  name={showPassword ? "eye-off-outline" : "eye-outline"} 
                  size={22} 
                  color={COLORS.grayText} 
                />
              </TouchableOpacity>
            </View>

            <TouchableOpacity style={styles.forgotPassword}>
              <Text style={styles.forgotPasswordText}>¿Olvidé mi contraseña?</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.btnLogin} onPress={handleLogin}>
              <Text style={styles.btnLoginText}>Ingresar</Text>
            </TouchableOpacity>
          </View>

          {/* Footer de Registro */}
          <View style={styles.footer}>
            <Text style={styles.footerText}>¿No tienes cuenta? </Text>
            <TouchableOpacity onPress={handleRegister}>
              <Text style={styles.footerLink}>Registrarse</Text>
            </TouchableOpacity>
          </View>

        </ScrollView>
      </KeyboardAvoidingView>

      {/* MODAL FLOTANTE DE ÉXITO */}
      <Modal visible={loginSuccess} transparent={true} animationType="fade">
        <View style={styles.modalOverlay}>
          <View style={styles.successCard}>
            <Animated.View style={{ transform: [{ scale: scaleAnim }] }}>
              <Ionicons name="checkmark-circle" size={90} color="#10B981" />
            </Animated.View>
            <Text style={styles.successTitle}>¡Login Exitoso!</Text>
            <Text style={styles.successSubtitle}>Bienvenido a CaliGo</Text>
          </View>
        </View>
      </Modal>

    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.white },
  scrollContainer: { flexGrow: 1, justifyContent: 'center', paddingHorizontal: 24 },
  
  // Logo
  logoContainer: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', marginBottom: 10 },
  logoImage: { width: 45, height: 55, marginRight: 8 },
  logoText: { fontSize: 32, fontFamily: FONTS.bold, color: COLORS.dark },
  logoTextHighlight: { color: COLORS.primary },
  subtitle: { textAlign: 'center', color: COLORS.grayText, fontFamily: FONTS.regular, fontSize: 14, marginBottom: 40 },

  // Formulario
  formContainer: { width: '100%' },
  label: { fontSize: 14, fontFamily: FONTS.semiBold, color: COLORS.dark, marginBottom: 8, marginLeft: 4 },
  input: {
    backgroundColor: COLORS.grayLight,
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 14,
    fontSize: 15,
    fontFamily: FONTS.regular,
    color: COLORS.dark,
    marginBottom: 20,
  },
  passwordContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.grayLight,
    borderRadius: 12,
    marginBottom: 20,
  },
  passwordInput: {
    flex: 1,
    paddingHorizontal: 16,
    paddingVertical: 14,
    fontSize: 15,
    fontFamily: FONTS.regular,
    color: COLORS.dark,
  },
  eyeIcon: { padding: 14 },
  forgotPassword: { alignSelf: 'flex-end', marginBottom: 30 },
  forgotPasswordText: { color: COLORS.grayText, fontFamily: FONTS.regular, fontSize: 13 },
  btnLogin: {
    backgroundColor: COLORS.primary,
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: 'center',
    shadowColor: COLORS.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 5,
  },
  btnLoginText: { color: COLORS.white, fontSize: 16, fontFamily: FONTS.bold },

  // Footer
  footer: { flexDirection: 'row', justifyContent: 'center', marginTop: 40 },
  footerText: { color: COLORS.grayText, fontFamily: FONTS.regular, fontSize: 14 },
  footerLink: { color: COLORS.primary, fontFamily: FONTS.bold, fontSize: 14 },

  // Estilos del Modal de Éxito
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.4)', // Fondo oscuro semitransparente
    justifyContent: 'center',
    alignItems: 'center',
  },
  successCard: {
    backgroundColor: COLORS.white,
    padding: 30,
    borderRadius: 20,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.1,
    shadowRadius: 20,
    elevation: 10,
    width: '80%',
  },
  successTitle: {
    fontSize: 22,
    fontFamily: FONTS.bold,
    color: '#10B981', // Verde esmeralda
    marginTop: 15,
  },
  successSubtitle: {
    fontSize: 14,
    fontFamily: FONTS.regular,
    color: COLORS.grayText,
    marginTop: 5,
  },
});