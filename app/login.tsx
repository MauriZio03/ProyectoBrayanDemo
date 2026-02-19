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


import Button from '@/components/Button';
import { heightPercentageToDP as hp, widthPercentageToDP as wp } from 'react-native-responsive-screen';


const { width } = Dimensions.get('window');


export default function LoginScreen() {
    const [user, setUser] = useState("");
    const [password, setPassword] = useState("");
    const [isPasswordVisible, setIsPasswordVisible] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const router = useRouter();
    const { colors } = useThemeContext();
    const { login, loading, error, clearError } = useAuth();

    useEffect(() => {
        if (error) {
            clearError();
        }
    }, []);

    const startSesion = async () => {
        if (!user || !password) {
            Alert.alert("Error", "Todos los campos son obligatorios.");
            return;
        }
        setIsLoading(true);
        const success = await login(user, password);
        setIsLoading(false);

        if (success) {
            router.push("/main");
        } else {
            Alert.alert("Error", "Credenciales incorrectas o error de conexión");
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
                            Bienvenido
                        </ThemedText>
                        <ThemedText style={[styles.subtitle, { color: colors.textSecondary }]}>
                            Inicia sesión en tu cuenta
                        </ThemedText>
                    </View>

                    {/* Formulario */}
                    <View style={styles.formContainer}>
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
                                onChangeText={setUser}
                            />
                        </View>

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

                        {/* Enlaces de navegación */}
                        <View style={styles.linksContainer}>
                            <TouchableOpacity
                                onPress={() => router.push("/changePassword")}
                                style={styles.linkButton}
                            >
                                <Ionicons name="key-outline" size={16} color={colors.primary} />
                                <ThemedText style={[styles.linkText, { color: colors.primary }]}>
                                    ¿Olvidaste tu contraseña?
                                </ThemedText>
                            </TouchableOpacity>

                            <TouchableOpacity
                                onPress={() => router.push("/createAccount")}
                                style={styles.linkButton}
                            >
                                <Ionicons name="person-add-outline" size={16} color={colors.primary} />
                                <ThemedText style={[styles.linkText, { color: colors.primary }]}>
                                    Crear cuenta
                                </ThemedText>
                            </TouchableOpacity>
                        </View>

                        <View style={styles.separatorContainer}>
                            <View style={[styles.separatorLine, { backgroundColor: colors.border }]} />
                            <ThemedText style={[{ color: colors.textSecondary }]}>
                                o
                            </ThemedText>
                            <View style={[styles.separatorLine, { backgroundColor: colors.border }]} />
                        </View>

                        <Button
                            title={isLoading ? "Iniciando sesión..." : "Iniciar Sesión"}
                            style={[styles.loginButton, {
                                backgroundColor: colors.buttonBackground,
                                opacity: (isLoading) ? 0.7 : 1,
                                justifyContent: 'center',
                                alignItems: 'center',
                            }]}
                            textStyle={[styles.loginText, {
                                color: colors.buttonText,
                                textAlign: 'center',
                            }]}
                            onPress={startSesion}
                            disabled={isLoading}
                        />

                        {/* Mensaje de bienvenida para nuevos usuarios */}
                        <View style={styles.welcomeMessage}>
                            <ThemedText style={[styles.welcomeText, { color: colors.textSecondary }]}>
                                ¿Eres nuevo? Regístrate para comenzar
                            </ThemedText>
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
        marginBottom: hp('8%'),
    },
    logo: {
        width: wp('50%'),
        height: hp('20%'),
        resizeMode: "contain",
        marginBottom: hp('2%'),
    },
    separatorContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        marginVertical: hp('2%'),
    },
    separatorLine: {
        flex: 1,
        height: 1,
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
        marginBottom: hp('3%'),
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
    linksContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: hp('2%'),
        paddingHorizontal: 5,
    },
    linkButton: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: 8,
    },
    linkText: {
        fontSize: wp('3.5%'),
        marginLeft: 6,
        fontWeight: '500',
    },
    loginButton: {
        paddingVertical: hp('2.2%'),
        borderRadius: 12,
        marginTop: hp('1%'),
    },
    loginText: {
        fontSize: wp('4.2%'),
        fontWeight: 'bold',
        textAlign: 'center',
        flex: 1,
    },
    welcomeMessage: {
        alignItems: 'center',
        marginTop: hp('2%'),
    },
    welcomeText: {
        fontSize: wp('3.5%'),
        fontStyle: 'italic',
    },
    footer: {
        marginTop: 'auto',
        alignItems: 'center',
    },
    footerText: {
        fontSize: wp('3.2%'),
        opacity: 0.7,
    },
    scannerContainer: {
        flex: 1,
    },
    camera: {
        flex: 1,
    },
    scannerOverlay: {
        ...StyleSheet.absoluteFillObject,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: 'rgba(0,0,0,0.7)',
    },
    scannerFrame: {
        width: width * 0.6,
        height: width * 0.6,
        borderWidth: 2,
        borderRadius: 20,
        position: 'relative',
    },
    corner: {
        position: 'absolute',
        width: 30,
        height: 30,
        borderWidth: 4,
    },
    cornerTopLeft: {
        top: -2,
        left: -2,
        borderTopWidth: 4,
        borderLeftWidth: 4,
        borderTopLeftRadius: 10,
    },
    cornerTopRight: {
        top: -2,
        right: -2,
        borderTopWidth: 4,
        borderRightWidth: 4,
        borderTopRightRadius: 10,
    },
    cornerBottomLeft: {
        bottom: -2,
        left: -2,
        borderBottomWidth: 4,
        borderLeftWidth: 4,
        borderBottomLeftRadius: 10,
    },
    cornerBottomRight: {
        bottom: -2,
        right: -2,
        borderBottomWidth: 4,
        borderRightWidth: 4,
        borderBottomRightRadius: 10,
    },
    scannerText: {
        marginTop: 30,
        fontSize: 16,
        fontWeight: 'bold',
        textAlign: 'center',
        paddingHorizontal: 20,
    },
    scannerButtonContainer: {
        position: 'absolute',
        bottom: 40,
        left: 0,
        right: 0,
        alignItems: 'center',
    },
    scannerButton: {
        width: 60,
        height: 60,
        borderRadius: 30,
        justifyContent: 'center',
        alignItems: 'center',
    },
    serverInfo: {
        padding: 10,
        borderRadius: 8,
        marginBottom: 15,
        alignItems: 'center',
    },
    serverText: {
        fontSize: 12,
        textAlign: 'center',
        fontWeight: '500',
    },
    serverWarning: {
        padding: 10,
        borderRadius: 8,
        marginBottom: 15,
        alignItems: 'center',
    },
    serverWarningText: {
        fontSize: 12,
        textAlign: 'center',
        fontWeight: '500',
    },
    qrButton: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        borderWidth: 1,
        borderRadius: 12,
        paddingVertical: 12,
        marginTop: 10,
    },
    qrButtonText: {
        marginLeft: 8,
        fontWeight: '500',
    },
    success: {
        color: '#34C759',
    },
    warning: {
        color: '#FF9500',
    },
});