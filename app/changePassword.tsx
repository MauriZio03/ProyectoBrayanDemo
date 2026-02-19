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

export default function ChangePasswordScreen() {
    const [username, setUsername] = useState("");
    const [currentPassword, setCurrentPassword] = useState("");
    const [newPassword, setNewPassword] = useState("");
    const [confirmNewPassword, setConfirmNewPassword] = useState("");

    // Estados para visibilidad de contraseñas
    const [isCurrentPasswordVisible, setIsCurrentPasswordVisible] = useState(false);
    const [isNewPasswordVisible, setIsNewPasswordVisible] = useState(false);
    const [isConfirmPasswordVisible, setIsConfirmPasswordVisible] = useState(false);

    const [isLoading, setIsLoading] = useState(false);
    const router = useRouter();
    const { colors } = useThemeContext();
    const { user, login, changePassword, error, clearError } = useAuth();

    useEffect(() => {
        // Si hay usuario autenticado, precargar su username
        if (user) {
            setUsername(user.Username);
        }
    }, [user]);

    useEffect(() => {
        if (error) {
            Alert.alert("Error", error);
            clearError();
        }
    }, [error]);

    const validatePassword = (password: string) => {
        return password.length >= 6;
    };

    const handleChangePassword = async () => {
        // Validaciones
        if (!username) {
            Alert.alert("Error", "El nombre de usuario es obligatorio.");
            return;
        }

        if (!currentPassword) {
            Alert.alert("Error", "Debes ingresar tu contraseña actual.");
            return;
        }

        if (!newPassword) {
            Alert.alert("Error", "Debes ingresar una nueva contraseña.");
            return;
        }

        if (!validatePassword(newPassword)) {
            Alert.alert("Error", "La nueva contraseña debe tener al menos 6 caracteres.");
            return;
        }

        if (newPassword !== confirmNewPassword) {
            Alert.alert("Error", "Las contraseñas nuevas no coinciden.");
            return;
        }

        if (currentPassword === newPassword) {
            Alert.alert("Error", "La nueva contraseña debe ser diferente a la actual.");
            return;
        }

        setIsLoading(true);

        try {
            // Primero verificar que la contraseña actual sea correcta
            const isCurrentPasswordValid = await login(username, currentPassword);

            if (!isCurrentPasswordValid) {
                Alert.alert("Error", "La contraseña actual es incorrecta.");
                setIsLoading(false);
                return;
            }

            // Si la contraseña actual es correcta, proceder con el cambio
            const success = await changePassword(username, newPassword);

            if (success) {
                Alert.alert(
                    "Éxito",
                    "Contraseña cambiada correctamente.",
                    [{
                        text: "OK",
                        onPress: () => {
                            // Si el usuario está autenticado, lo mantenemos en la app
                            // Si no, lo redirigimos al login
                            if (user) {
                                router.back();
                            } else {
                                router.push("/login");
                            }
                        }
                    }]
                );
            }
        } catch (error) {
            Alert.alert("Error", "Ocurrió un error al cambiar la contraseña.");
        } finally {
            setIsLoading(false);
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
                            Cambiar Contraseña
                        </ThemedText>
                        <ThemedText style={[styles.subtitle, { color: colors.textSecondary }]}>
                            {user ? 'Actualiza tu contraseña' : 'Ingresa tus datos para cambiar la contraseña'}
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

                        {/* Campo Contraseña Actual */}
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
                                placeholder="Contraseña Actual"
                                placeholderTextColor={colors.textSecondary}
                                secureTextEntry={!isCurrentPasswordVisible}
                                onChangeText={setCurrentPassword}
                            />
                            <TouchableOpacity
                                onPress={() => setIsCurrentPasswordVisible(!isCurrentPasswordVisible)}
                                style={styles.eyeIcon}
                            >
                                <Ionicons
                                    name={isCurrentPasswordVisible ? "eye-off-outline" : "eye-outline"}
                                    size={20}
                                    color={colors.textSecondary}
                                />
                            </TouchableOpacity>
                        </View>

                        {/* Separador visual */}
                        <View style={styles.separatorContainer}>
                            <View style={[styles.separatorLine, { backgroundColor: colors.border }]} />
                            <Ionicons name="arrow-down" size={20} color={colors.textSecondary} />
                            <View style={[styles.separatorLine, { backgroundColor: colors.border }]} />
                        </View>

                        {/* Campo Nueva Contraseña */}
                        <View style={[styles.inputContainer, {
                            backgroundColor: colors.cardBackground,
                            borderColor: colors.border,
                            borderWidth: 1
                        }]}>
                            <Ionicons
                                name="lock-open-outline"
                                size={20}
                                color={colors.textSecondary}
                                style={styles.inputIcon}
                            />
                            <InputField
                                style={[styles.input, {
                                    color: colors.text,
                                    flex: 1
                                }]}
                                placeholder="Nueva Contraseña"
                                placeholderTextColor={colors.textSecondary}
                                secureTextEntry={!isNewPasswordVisible}
                                onChangeText={setNewPassword}
                            />
                            <TouchableOpacity
                                onPress={() => setIsNewPasswordVisible(!isNewPasswordVisible)}
                                style={styles.eyeIcon}
                            >
                                <Ionicons
                                    name={isNewPasswordVisible ? "eye-off-outline" : "eye-outline"}
                                    size={20}
                                    color={colors.textSecondary}
                                />
                            </TouchableOpacity>
                        </View>

                        {/* Campo Confirmar Nueva Contraseña */}
                        <View style={[styles.inputContainer, {
                            backgroundColor: colors.cardBackground,
                            borderColor: colors.border,
                            borderWidth: 1
                        }]}>
                            <Ionicons
                                name="lock-open-outline"
                                size={20}
                                color={colors.textSecondary}
                                style={styles.inputIcon}
                            />
                            <InputField
                                style={[styles.input, {
                                    color: colors.text,
                                    flex: 1
                                }]}
                                placeholder="Confirmar Nueva Contraseña"
                                placeholderTextColor={colors.textSecondary}
                                secureTextEntry={!isConfirmPasswordVisible}
                                onChangeText={setConfirmNewPassword}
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

                        {/* Requisitos de contraseña */}
                        <View style={styles.passwordRequirements}>
                            <ThemedText style={[styles.requirementText, {
                                color: newPassword.length >= 6 ? '#4CAF50' : colors.textSecondary
                            }]}>
                                <Ionicons
                                    name={newPassword.length >= 6 ? "checkmark-circle" : "ellipse-outline"}
                                    size={14}
                                />{' '}
                                Mínimo 6 caracteres
                            </ThemedText>
                            <ThemedText style={[styles.requirementText, {
                                color: (newPassword && newPassword !== currentPassword) ? '#4CAF50' : colors.textSecondary
                            }]}>
                                <Ionicons
                                    name={(newPassword && newPassword !== currentPassword) ? "checkmark-circle" : "ellipse-outline"}
                                    size={14}
                                />{' '}
                                Diferente a la contraseña actual
                            </ThemedText>
                            <ThemedText style={[styles.requirementText, {
                                color: (newPassword && confirmNewPassword && newPassword === confirmNewPassword) ? '#4CAF50' : colors.textSecondary
                            }]}>
                                <Ionicons
                                    name={(newPassword && confirmNewPassword && newPassword === confirmNewPassword) ? "checkmark-circle" : "ellipse-outline"}
                                    size={14}
                                />{' '}
                                Las contraseñas coinciden
                            </ThemedText>
                        </View>

                        <Button
                            title={isLoading ? "Cambiando contraseña..." : "Cambiar Contraseña"}
                            style={[styles.changeButton, {
                                backgroundColor: colors.buttonBackground,
                                opacity: isLoading ? 0.7 : 1,
                                justifyContent: 'center',
                                alignItems: 'center',
                            }]}
                            textStyle={[styles.changeText, {
                                color: colors.buttonText,
                                textAlign: 'center',
                            }]}
                            onPress={handleChangePassword}
                            disabled={isLoading}
                        />

                        {/* Botón para volver */}
                        <TouchableOpacity
                            style={styles.backButton}
                            onPress={() => router.back()}
                        >
                            <Ionicons name="arrow-back" size={20} color={colors.textSecondary} />
                            <ThemedText style={[styles.backText, { color: colors.textSecondary }]}>
                                Volver
                            </ThemedText>
                        </TouchableOpacity>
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
        fontSize: wp('7%'),
        fontWeight: 'bold',
        marginBottom: hp('0.5%'),
        textAlign: 'center',
    },
    subtitle: {
        fontSize: wp('4%'),
        opacity: 0.8,
        textAlign: 'center',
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
    separatorContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        marginVertical: hp('2%'),
        paddingHorizontal: wp('5%'),
    },
    separatorLine: {
        flex: 1,
        height: 1,
    },
    passwordRequirements: {
        marginBottom: hp('3%'),
        paddingHorizontal: 5,
    },
    requirementText: {
        fontSize: wp('3.5%'),
        marginBottom: 5,
    },
    changeButton: {
        paddingVertical: hp('2.2%'),
        borderRadius: 12,
        marginBottom: hp('2%'),
    },
    changeText: {
        fontSize: wp('4.2%'),
        fontWeight: 'bold',
        textAlign: 'center',
        flex: 1,
    },
    backButton: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        marginTop: hp('2%'),
        padding: hp('1%'),
    },
    backText: {
        fontSize: wp('4%'),
        marginLeft: 5,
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