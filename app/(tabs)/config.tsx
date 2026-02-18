import { ThemedText } from '@/components/ThemedText';
import { ThemedView } from '@/components/ThemedView';
import { useThemeContext } from '@/context/ThemeContext';
import { useRouter } from 'expo-router';
import React, { useRef, useState } from 'react';
import {
    Alert,
    BackHandler,
    ScrollView,
    StyleSheet
} from 'react-native';
import { heightPercentageToDP as hp, widthPercentageToDP as wp } from 'react-native-responsive-screen';
import Button from '../../components/Button';
import { useAuth } from '../../context/AuthContext';



export default function ConfigScreen() {
    const { toggleTheme, isDarkMode, colors } = useThemeContext();
    const { logout, user } = useAuth();
    const router = useRouter();

    // Estados para la funcionalidad secreta
    const [showPasswordModal, setShowPasswordModal] = useState(false);
    const [password, setPassword] = useState('');
    const [showExportModal, setShowExportModal] = useState(false);
    const [pressTimer, setPressTimer] = useState(0);
    const [isPressing, setIsPressing] = useState(false);

    const timerRef = useRef<NodeJS.Timeout | null>(null);
    const pressTimeRef = useRef(0);


    const handleSalirApp = () => {
        Alert.alert(
            "Salir de la aplicación",
            "¿Estás seguro de que quieres salir de la aplicación?",
            [
                {
                    text: "Cancelar",
                    style: "cancel"
                },
                {
                    text: "Sí, Salir",
                    style: "destructive",
                    onPress: () => {
                        // Cerrar la aplicación
                        BackHandler.exitApp();
                    }
                }
            ]
        );
    };


    const handleLogout = () => {
        Alert.alert(
            "Cerrar Sesión",
            "¿Estás seguro de que quieres cerrar sesión?",
            [
                {
                    text: "Cancelar",
                    style: "cancel"
                },
                {
                    text: "Sí, Cerrar Sesión",
                    style: "destructive",
                    onPress: async () => {
                        try {
                            await logout();
                            //await clearServerUrl();
                            router.replace('/login');
                        } catch (error) {
                            console.error('Error durante logout:', error);
                            router.replace('/login');
                        }
                    }
                }
            ]
        );
    };


    return (
        <ThemedView style={[styles.fullContainer, { backgroundColor: colors.background }]}>
                <ScrollView style={styles.scrollView}>
                    <ThemedView style={[styles.container, { backgroundColor: colors.background }]}>

                        {/* Sección de Datos del Usuario */}
                        <ThemedView style={styles.userSection}>
                            <ThemedView style={[styles.avatarContainer, { backgroundColor: colors.buttonBackground }]}>
                                <ThemedText style={styles.avatarText}>
                                    {user
                                        ? `${user.PrimerNombre?.charAt(0)?.toUpperCase() ?? ''}${user.PrimerApellido?.charAt(0)?.toUpperCase() ?? ''}`
                                        : ''}
                                </ThemedText>
                            </ThemedView>
                            <ThemedText style={[styles.userName, { color: colors.text }]}>
                                {user ? `${user.PrimerNombre} ${user.PrimerApellido}` : ''}
                            </ThemedText>
                            <ThemedText style={[styles.userEmail, { color: colors.textSecondary }]}>
                                {user ? `${user.CodigoUsuario}` : ''}
                            </ThemedText>
                            <ThemedView style={[styles.userInfoContainer, { backgroundColor: colors.card }]}>
                                <ThemedView style={styles.infoItem}>
                                    <ThemedText style={[styles.infoLabel, { color: colors.textSecondary }]}>
                                        Dirección:
                                    </ThemedText>
                                    <ThemedText style={[styles.infoValue, { color: colors.text }]}>
                                        {user ? `${user.Direccion}` : ''}
                                    </ThemedText>
                                </ThemedView>
                                <ThemedView style={styles.infoItem}>
                                    <ThemedText style={[styles.infoLabel, { color: colors.textSecondary }]}>
                                        Perfil:
                                    </ThemedText>
                                    <ThemedText style={[styles.infoValue, { color: colors.text }]}>
                                        {user ? `${user.Perfil}` : ''}
                                    </ThemedText>
                                </ThemedView>
                            </ThemedView>
                        </ThemedView>

                        {/* Botón de Tema */}
                        <Button
                            title={isDarkMode ? 'Cambiar a Modo Claro' : 'Cambiar a Modo Oscuro'}
                            style={[
                                styles.button,
                                {
                                    backgroundColor: colors.buttonBackground,
                                    shadowColor: colors.text,
                                    elevation: isDarkMode ? 6 : 3,
                                }
                            ]}
                            textStyle={{
                                color: colors.buttonText,
                                fontSize: wp('4%'),
                                textAlign: 'center',
                            }}
                            onPress={toggleTheme}
                        />
                        {/* Botón de Salir de la App */}
                        <Button
                            title="Salir de la App"
                            style={[
                                styles.button,
                                {
                                    backgroundColor: colors.buttonBackground, 
                                    shadowColor: colors.text,
                                    elevation: isDarkMode ? 6 : 3,
                                }
                            ]}
                            textStyle={{
                                color: '#FFFFFF',
                                fontSize: wp('4%'),
                                textAlign: 'center',
                            }}
                            onPress={handleSalirApp}
                        />
                        {/* Botón de Cerrar Sesión */}
                        <Button
                            title="Cerrar Sesión"
                            style={[
                                styles.logoutButton,
                                {
                                    backgroundColor: colors.buttonBackground,
                                    shadowColor: colors.text,
                                    elevation: isDarkMode ? 6 : 3,
                                }
                            ]}
                            textStyle={{
                                color: '#FFFFFF',
                                fontSize: wp('4%'),
                                textAlign: 'center',
                            }}
                            onPress={handleLogout}
                        />

                    </ThemedView>
                </ScrollView>
        </ThemedView>
    );
}

const styles = StyleSheet.create({
    fullContainer: {
        flex: 1,
    },
    touchOverlay: {
        flex: 1,
    },
    scrollView: {
        flex: 1,
    },
    container: {
        flex: 1,
        padding: hp('2.5%'),
        paddingTop: hp('3%'),
    },
    userSection: {
        alignItems: 'center',
        marginBottom: hp('2%'),
        paddingVertical: hp('2%'),
    },
    avatarContainer: {
        width: wp('22%'),
        height: wp('22%'),
        borderRadius: wp('11%'),
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: hp('2%'),
        shadowColor: '#000',
        shadowOffset: {
            width: 0,
            height: 3,
        },
        shadowOpacity: 0.27,
        shadowRadius: 4.65,
        elevation: 6,
    },
    avatarText: {
        fontSize: wp('7%'),
        fontWeight: 'bold',
        color: '#FFFFFF',
    },
    userName: {
        fontSize: wp('5.5%'),
        fontWeight: 'bold',
        marginBottom: hp('0.5%'),
        textAlign: 'center',
    },
    userEmail: {
        fontSize: wp('4%'),
        marginBottom: hp('2%'),
        textAlign: 'center',
    },
    userInfoContainer: {
        width: '100%',
        borderRadius: wp('0.3%'),
        padding: wp('4%'),
        marginTop: hp('4%'),
        shadowColor: '#000',
        shadowOffset: {
            width: 0,
            height: 1,
        },
        shadowOpacity: 0.1,
        shadowRadius: 2,
        elevation: 1,
    },
    infoItem: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: hp('1%'),
        paddingVertical: hp('0.5%'),
    },
    infoLabel: {
        fontSize: wp('3.8%'),
        fontWeight: '600',
    },
    infoValue: {
        fontSize: wp('3.8%'),
        fontWeight: '400',
    },
    queueInfoContainer: {
        padding: hp('2%'),
        borderRadius: wp('3%'),
        marginBottom: hp('2%'),
        alignItems: 'center',
        shadowColor: '#000',
        shadowOffset: {
            width: 0,
            height: 1,
        },
        shadowOpacity: 0.1,
        shadowRadius: 2,
        elevation: 1,
    },
    queueTitle: {
        fontSize: wp('4.5%'),
        fontWeight: 'bold',
        marginBottom: hp('0.5%'),
    },
    queueCount: {
        fontSize: wp('4%'),
        fontWeight: '600',
        marginBottom: hp('0.5%'),
    },
    queueHint: {
        fontSize: wp('3.5%'),
        fontStyle: 'italic',
        textAlign: 'center',
    },
    button: {
        width: wp('85%'),
        paddingVertical: hp('2%'),
        paddingHorizontal: wp('4%'),
        borderRadius: wp('8%'),
        marginBottom: hp('2%'),
        alignSelf: 'center',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.25,
        shadowRadius: 3.84,
    },
    logoutButton: {
        width: wp('85%'),
        paddingVertical: hp('2%'),
        paddingHorizontal: wp('4%'),
        borderRadius: wp('8%'),
        marginBottom: hp('3%'),
        alignSelf: 'center',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.25,
        shadowRadius: 3.84,
    },
    statusContainer: {
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: hp('3%'),
        padding: hp('1.5%'),
        borderRadius: wp('3%'),
    },
    statusText: {
        fontSize: wp('4%'),
        fontWeight: '600',
        marginRight: wp('2%'),
    },
    statusValue: {
        fontSize: wp('4%'),
        fontWeight: 'bold',
    },
    timerContainer: {
        padding: 15,
        borderRadius: 10,
        marginBottom: 20,
        alignSelf: 'center',
    },
    timerText: {
        fontSize: 16,
        fontWeight: 'bold',
        textAlign: 'center',
    },
    modalOverlay: {
        flex: 1,
        backgroundColor: 'rgba(0, 0, 0, 0.5)',
        justifyContent: 'center',
        alignItems: 'center',
        padding: 20,
    },
    modalContent: {
        width: '100%',
        padding: 20,
        borderRadius: 15,
        alignItems: 'center',
        shadowColor: '#000',
        shadowOffset: {
            width: 0,
            height: 2,
        },
        shadowOpacity: 0.25,
        shadowRadius: 4,
        elevation: 5,
    },
    modalTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        marginBottom: 15,
        textAlign: 'center',
    },
    modalSubtitle: {
        fontSize: 14,
        marginBottom: 10,
        textAlign: 'center',
    },
    modalWarning: {
        fontSize: 12,
        marginBottom: 20,
        textAlign: 'center',
        fontStyle: 'italic',
    },
    passwordInput: {
        width: '100%',
        height: 40,
        borderWidth: 1,
        borderRadius: 8,
        paddingHorizontal: 10,
        marginBottom: 20,
    },
    modalButtons: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        width: '100%',
        gap: 10,
    },
    modalButton: {
        flex: 1,
        padding: 12,
        borderRadius: 8,
        alignItems: 'center',
    },
    modalButtonText: {
        fontSize: 16,
        fontWeight: '600',
    },
});