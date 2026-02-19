import Button from '@/components/Button';
import InputField from '@/components/InputField';
import Logo from '@/components/Logo';
import { ThemedText } from '@/components/ThemedText';
import { ThemedView } from '@/components/ThemedView';
import { useAuth } from '@/context/AuthContext';
import { useThemeContext } from '@/context/ThemeContext';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from "expo-router";
import React, { useEffect, useState } from 'react';
import {
    Alert,
    Dimensions,
    KeyboardAvoidingView,
    Platform,
    ScrollView,
    StyleSheet,
    TouchableOpacity,
    View
} from 'react-native';
import { heightPercentageToDP as hp, widthPercentageToDP as wp } from 'react-native-responsive-screen';

const { width } = Dimensions.get('window');

export default function RegisterScreen() {
    const [username, setUsername] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [isPasswordVisible, setIsPasswordVisible] = useState(false);
    const [isConfirmPasswordVisible, setIsConfirmPasswordVisible] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const router = useRouter();
    const { colors } = useThemeContext();
    const { createUser, error, clearError } = useAuth();

    useEffect(() => {
        if (error) {
            Alert.alert("Error", error);
            clearError();
        }
    }, [error]);

    const validateEmail = (email: string) => {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    };

    const handleRegister = async () => {
        // Validaciones
        if (!username || !email || !password || !confirmPassword) {
            Alert.alert("Error", "Todos los campos son obligatorios.");
            return;
        }

        if (!validateEmail(email)) {
            Alert.alert("Error", "Por favor ingresa un correo electrónico válido.");
            return;
        }

        if (password.length < 6) {
            Alert.alert("Error", "La contraseña debe tener al menos 6 caracteres.");
            return;
        }

        if (password !== confirmPassword) {
            Alert.alert("Error", "Las contraseñas no coinciden.");
            return;
        }

        setIsLoading(true);
        const success = await createUser(username, email, password);
        setIsLoading(false);

        if (success) {
            Alert.alert(
                "Éxito", 
                "Usuario creado correctamente. Por favor inicia sesión.",
                [{ text: "OK", onPress: () => router.push("/login") }]
            );
        }
    };

    return (
        <KeyboardAvoidingView
            style={{ flex: 1, backgroundColor: colors.background }}
            behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        >
            <ScrollView
                contentContainerStyle={[styles.scrollContainer, { backgroundColor: colors.background }]}
                keyboardShouldPersistTaps="handled"
                showsVerticalScrollIndicator={false}
            >
                <ThemedView style={[styles.container, { backgroundColor: colors.background }]}>

                    {/* Header con logo */}
                    <View style={styles.header}>
                        <Logo style={styles.logo} />
                        <ThemedText type="title" style={[styles.title, { color: colors.text }]}>
                            Crear Cuenta
                        </ThemedText>
                        <ThemedText style={[styles.subtitle, { color: colors.textSecondary }]}>
                            Regístrate para comenzar
                        </ThemedText>
                    </View>

                    {/* Formulario */}
                    <View style={styles.formContainer}>
                        {/* Campo Usuario */}
                        <View style={[styles.inputContainer, {
                            backgroundColor: colors.cardBackground,
                            borderColor: colors.border,
                            borderWidth: 1
                        }]}>
                            <Ionicons
                                name="person-outline"
                                size={20}
                                color={colors.textSecondary}
                                style={styles.inputIcon}
                            />
                            <InputField
                                style={[styles.input, {
                                    color: colors.text,
                                    flex: 1
                                }]}
                                placeholder="Usuario"
                                placeholderTextColor={colors.textSecondary}
                                secureTextEntry={false}
                                onChangeText={setUsername}
                            />
                        </View>

                        {/* Campo Email */}
                        <View style={[styles.inputContainer, {
                            backgroundColor: colors.cardBackground,
                            borderColor: colors.border,
                            borderWidth: 1
                        }]}>
                            <Ionicons
                                name="mail-outline"
                                size={20}
                                color={colors.textSecondary}
                                style={styles.inputIcon}
                            />
                            <InputField
                                style={[styles.input, {
                                    color: colors.text,
                                    flex: 1
                                }]}
                                placeholder="Correo Electrónico"
                                placeholderTextColor={colors.textSecondary}
                                secureTextEntry={false}
                                onChangeText={setEmail}
                            />
                        </View>

                        {/* Campo Contraseña */}
                        <View style={[styles.inputContainer, {
                            backgroundColor: colors.cardBackground,
                            borderColor: colors.border,
                            borderWidth: 1
                        }]}>
                            <Ionicons
                                name="lock-closed-outline"
                                size={20}
                                color={colors.textSecondary}
                                style={styles.inputIcon}
                            />
                            <InputField
                                style={[styles.input, {
                                    color: colors.text,
                                    flex: 1
                                }]}
                                placeholder="Contraseña"
                                placeholderTextColor={colors.textSecondary}
                                secureTextEntry={!isPasswordVisible}
                                onChangeText={setPassword}
                            />
                            <TouchableOpacity
                                onPress={() => setIsPasswordVisible(!isPasswordVisible)}
                                style={styles.eyeIcon}
                            >
                                <Ionicons
                                    name={isPasswordVisible ? "eye-off-outline" : "eye-outline"}
                                    size={20}
                                    color={colors.textSecondary}
                                />
                            </TouchableOpacity>
                        </View>

                        {/* Campo Confirmar Contraseña */}
                        <View style={[styles.inputContainer, {
                            backgroundColor: colors.cardBackground,
                            borderColor: colors.border,
                            borderWidth: 1
                        }]}>
                            <Ionicons
                                name="lock-closed-outline"
                                size={20}
                                color={colors.textSecondary}
                                style={styles.inputIcon}
                            />
                            <InputField
                                style={[styles.input, {
                                    color: colors.text,
                                    flex: 1
                                }]}
                                placeholder="Confirmar Contraseña"
                                placeholderTextColor={colors.textSecondary}
                                secureTextEntry={!isConfirmPasswordVisible}
                                onChangeText={setConfirmPassword}
                            />
                            <TouchableOpacity
                                onPress={() => setIsConfirmPasswordVisible(!isConfirmPasswordVisible)}
                                style={styles.eyeIcon}
                            >
                                <Ionicons
                                    name={isConfirmPasswordVisible ? "eye-off-outline" : "eye-outline"}
                                    size={20}
                                    color={colors.textSecondary}
                                />
                            </TouchableOpacity>
                        </View>

                        {/* Requisitos de contraseña (opcional) */}
                        <View style={styles.passwordRequirements}>
                            <ThemedText style={[styles.requirementText, { 
                                color: password.length >= 6 ? '#4CAF50' : colors.textSecondary 
                            }]}>
                                <Ionicons 
                                    name={password.length >= 6 ? "checkmark-circle" : "ellipse-outline"} 
                                    size={14} 
                                />{' '}
                                Mínimo 6 caracteres
                            </ThemedText>
                        </View>

                        <Button
                            title={isLoading ? "Creando cuenta..." : "Registrarse"}
                            style={[styles.registerButton, {
                                backgroundColor: colors.buttonBackground,
                                opacity: isLoading ? 0.7 : 1,
                                justifyContent: 'center',
                                alignItems: 'center',
                            }]}
                            textStyle={[styles.registerText, {
                                color: colors.buttonText,
                                textAlign: 'center',
                            }]}
                            onPress={handleRegister}
                            disabled={isLoading}
                        />

                        {/* Enlace para ir al login */}
                        <View style={styles.loginLinkContainer}>
                            <ThemedText style={[styles.loginLinkText, { color: colors.textSecondary }]}>
                                ¿Ya tienes una cuenta?{' '}
                            </ThemedText>
                            <TouchableOpacity onPress={() => router.push("/login")}>
                                <ThemedText style={[styles.loginLink, { color: colors.primary }]}>
                                    Inicia Sesión
                                </ThemedText>
                            </TouchableOpacity>
                        </View>
                    </View>

                    {/* Footer */}
                    <View style={styles.footer}>
                        <ThemedText style={[styles.footerText, { color: colors.textSecondary }]}>
                            © 2025 GESEFEMOVIL - Todos los derechos reservados
                        </ThemedText>
                    </View>
                </ThemedView>
            </ScrollView>
        </KeyboardAvoidingView>
    );
}

const styles = StyleSheet.create({
    scrollContainer: {
        flexGrow: 1,
    },
    container: {
        flex: 1,
        paddingHorizontal: wp('6%'),
        paddingTop: hp('5%'),
        paddingBottom: hp('3%'),
    },
    header: {
        alignItems: 'center',
        marginBottom: hp('5%'),
    },
    logo: {
        width: wp('40%'),
        height: hp('15%'),
        resizeMode: "contain",
        marginBottom: hp('2%'),
    },
    title: {
        fontSize: wp('8%'),
        fontWeight: 'bold',
        marginBottom: hp('0.5%'),
    },
    subtitle: {
        fontSize: wp('4%'),
        opacity: 0.8,
    },
    formContainer: {
        width: '100%',
        marginBottom: hp('5%'),
    },
    inputContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        borderRadius: 12,
        paddingHorizontal: 15,
        marginBottom: hp('2%'),
        height: hp('6.5%'),
    },
    inputIcon: {
        marginRight: 10,
    },
    input: {
        fontSize: wp('4%'),
        height: '100%',
    },
    eyeIcon: {
        padding: 5,
    },
    passwordRequirements: {
        marginBottom: hp('3%'),
        paddingHorizontal: 5,
    },
    requirementText: {
        fontSize: wp('3.5%'),
        marginBottom: 5,
    },
    registerButton: {
        paddingVertical: hp('2.2%'),
        borderRadius: 12,
        marginBottom: hp('3%'),
    },
    registerText: {
        fontSize: wp('4.2%'),
        fontWeight: 'bold',
        textAlign: 'center',
        flex: 1,
    },
    loginLinkContainer: {
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        marginTop: hp('2%'),
    },
    loginLinkText: {
        fontSize: wp('4%'),
    },
    loginLink: {
        fontSize: wp('4%'),
        fontWeight: 'bold',
    },
    footer: {
        marginTop: 'auto',
        alignItems: 'center',
    },
    footerText: {
        fontSize: wp('3.2%'),
        opacity: 0.7,
    },
});