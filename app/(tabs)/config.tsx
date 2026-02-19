import { ThemedText } from '@/components/ThemedText';
import { ThemedView } from '@/components/ThemedView';
import { useThemeContext } from '@/context/ThemeContext';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React, { useRef, useState } from 'react';
import {
    Alert,
    BackHandler,
    ScrollView,
    StyleSheet,
    TouchableOpacity,
    View
} from 'react-native';
import { heightPercentageToDP as hp, widthPercentageToDP as wp } from 'react-native-responsive-screen';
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

    // Formatear fecha si existe
    const formatDate = (dateString?: string) => {
        if (!dateString) return 'No disponible';
        const date = new Date(dateString);
        return date.toLocaleDateString('es-ES', {
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        });
    };

    // Obtener iniciales del username
    const getInitials = (username?: string) => {
        if (!username) return 'U';
        return username.substring(0, 2).toUpperCase();
    };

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
            <ScrollView 
                style={styles.scrollView}
                showsVerticalScrollIndicator={false}
            >
                <ThemedView style={[styles.container, { backgroundColor: colors.background }]}>

                    {/* Sección de Datos del Usuario - Rediseñada */}
                    <ThemedView style={[styles.userCard, { 
                        backgroundColor: colors.card,
                        // Sombra más pronunciada para modo claro
                        shadowColor: isDarkMode ? '#000' : 'rgba(0,0,0,0.1)',
                        shadowOpacity: isDarkMode ? 0.3 : 0.15,
                        // Borde sutil para modo claro
                        borderWidth: isDarkMode ? 0 : 1,
                        borderColor: isDarkMode ? 'transparent' : 'rgba(0,0,0,0.05)',
                    }]}>
                        <View style={styles.userHeader}>
                            <View style={[styles.avatarContainer, { backgroundColor: colors.primary }]}>
                                <ThemedText style={styles.avatarText}>
                                    {getInitials(user?.username)}
                                </ThemedText>
                            </View>
                            <View style={styles.userInfo}>
                                <ThemedText style={[styles.userName, { color: colors.text }]}>
                                    {user?.username || 'Usuario'}
                                </ThemedText>
                                <View style={styles.userBadge}>
                                    <Ionicons name="checkmark-circle" size={16} color={colors.success || '#4CAF50'} />
                                    <ThemedText style={[styles.userStatus, { color: colors.textSecondary }]}>
                                        {user?.activo ? 'Activo' : 'Inactivo'}
                                    </ThemedText>
                                </View>
                            </View>
                        </View>

                        <View style={styles.statsContainer}>
                            <View style={[styles.statItem, { borderRightColor: colors.border }]}>
                                <Ionicons name="mail-outline" size={20} color={colors.primary} />
                                <ThemedText style={[styles.statLabel, { color: colors.textSecondary }]}>
                                    Email
                                </ThemedText>
                                <ThemedText style={[styles.statValue, { color: colors.text }]} numberOfLines={1}>
                                    {user?.email || 'No disponible'}
                                </ThemedText>
                            </View>
                            
                            <View style={styles.statItem}>
                                <Ionicons name="calendar-outline" size={20} color={colors.primary} />
                                <ThemedText style={[styles.statLabel, { color: colors.textSecondary }]}>
                                    Miembro desde
                                </ThemedText>
                                <ThemedText style={[styles.statValue, { color: colors.text }]} numberOfLines={1}>
                                    {formatDate(user?.fechacreacion)}
                                </ThemedText>
                            </View>
                        </View>

                        {/* Información detallada */}
                        <View style={[styles.detailsContainer, { 
                            backgroundColor: isDarkMode ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.02)',
                            borderRadius: wp('3%'),
                            borderWidth: isDarkMode ? 0 : 1,
                            borderColor: isDarkMode ? 'transparent' : 'rgba(0,0,0,0.03)',
                        }]}>
                            <View style={styles.detailRow}>
                                <View style={styles.detailIcon}>
                                    <Ionicons name="person-outline" size={18} color={colors.primary} />
                                </View>
                                <View style={styles.detailContent}>
                                    <ThemedText style={[styles.detailLabel, { color: colors.textSecondary }]}>
                                        ID de Usuario
                                    </ThemedText>
                                    <ThemedText style={[styles.detailValue, { color: colors.text }]}>
                                        #{user?.idusuario || 'N/A'}
                                    </ThemedText>
                                </View>
                            </View>

                            <View style={[styles.divider, { 
                                backgroundColor: isDarkMode ? colors.border : 'rgba(0,0,0,0.05)',
                            }]} />

                            <View style={styles.detailRow}>
                                <View style={styles.detailIcon}>
                                    <Ionicons name="shield-outline" size={18} color={colors.primary} />
                                </View>
                                <View style={styles.detailContent}>
                                    <ThemedText style={[styles.detailLabel, { color: colors.textSecondary }]}>
                                        Estado de la cuenta
                                    </ThemedText>
                                    <View style={styles.statusBadge}>
                                        <View style={[styles.statusDot, { backgroundColor: user?.activo ? '#4CAF50' : '#F44336' }]} />
                                        <ThemedText style={[styles.detailValue, { color: colors.text }]}>
                                            {user?.activo ? 'Cuenta activa' : 'Cuenta inactiva'}
                                        </ThemedText>
                                    </View>
                                </View>
                            </View>
                        </View>
                    </ThemedView>

                    {/* Sección de Preferencias */}
                    <ThemedView style={[styles.sectionCard, { 
                        backgroundColor: colors.card,
                        shadowColor: isDarkMode ? '#000' : 'rgba(0,0,0,0.1)',
                        shadowOpacity: isDarkMode ? 0.3 : 0.15,
                        borderWidth: isDarkMode ? 0 : 1,
                        borderColor: isDarkMode ? 'transparent' : 'rgba(0,0,0,0.05)',
                    }]}>
                        <View style={styles.sectionHeader}>
                            <Ionicons name="color-palette-outline" size={22} color={colors.primary} />
                            <ThemedText style={[styles.sectionTitle, { color: colors.text }]}>
                                Preferencias
                            </ThemedText>
                        </View>

                        <TouchableOpacity 
                            style={[styles.optionRow, { 
                                borderBottomColor: isDarkMode ? colors.border : 'rgba(0,0,0,0.05)',
                            }]}
                            onPress={toggleTheme}
                        >
                            <View style={styles.optionLeft}>
                                <Ionicons 
                                    name={isDarkMode ? "moon-outline" : "sunny-outline"} 
                                    size={22} 
                                    color={colors.text} 
                                />
                                <ThemedText style={[styles.optionText, { color: colors.text }]}>
                                    Tema de la aplicación
                                </ThemedText>
                            </View>
                            <View style={styles.optionRight}>
                                <ThemedText style={[styles.optionValue, { color: colors.textSecondary }]}>
                                    {isDarkMode ? 'Oscuro' : 'Claro'}
                                </ThemedText>
                                <Ionicons name="chevron-forward" size={20} color={colors.textSecondary} />
                            </View>
                        </TouchableOpacity>
                    </ThemedView>

                    {/* Sección de Acciones */}
                    <ThemedView style={[styles.sectionCard, { 
                        backgroundColor: colors.card,
                        shadowColor: isDarkMode ? '#000' : 'rgba(0,0,0,0.1)',
                        shadowOpacity: isDarkMode ? 0.3 : 0.15,
                        borderWidth: isDarkMode ? 0 : 1,
                        borderColor: isDarkMode ? 'transparent' : 'rgba(0,0,0,0.05)',
                    }]}>
                        <View style={styles.sectionHeader}>
                            <Ionicons name="settings-outline" size={22} color={colors.primary} />
                            <ThemedText style={[styles.sectionTitle, { color: colors.text }]}>
                                Acciones
                            </ThemedText>
                        </View>

                        <TouchableOpacity 
                            style={[styles.optionRow, { 
                                borderBottomColor: isDarkMode ? colors.border : 'rgba(0,0,0,0.05)',
                            }]}
                            onPress={handleLogout}
                        >
                            <View style={styles.optionLeft}>
                                <Ionicons name="log-out-outline" size={22} color="#F44336" />
                                <ThemedText style={[styles.optionText, { color: '#F44336' }]}>
                                    Cerrar Sesión
                                </ThemedText>
                            </View>
                            <Ionicons name="chevron-forward" size={20} color={colors.textSecondary} />
                        </TouchableOpacity>

                        <TouchableOpacity 
                            style={styles.optionRow}
                            onPress={handleSalirApp}
                        >
                            <View style={styles.optionLeft}>
                                <Ionicons name="close-circle-outline" size={22} color="#F44336" />
                                <ThemedText style={[styles.optionText, { color: '#F44336' }]}>
                                    Salir de la App
                                </ThemedText>
                            </View>
                            <Ionicons name="chevron-forward" size={20} color={colors.textSecondary} />
                        </TouchableOpacity>
                    </ThemedView>

                    {/* Versión de la app */}
                    <View style={styles.versionContainer}>
                        <Ionicons name="information-circle-outline" size={16} color={colors.textSecondary} />
                        <ThemedText style={[styles.versionText, { color: colors.textSecondary }]}>
                            Versión 1.0.0
                        </ThemedText>
                    </View>

                </ThemedView>
            </ScrollView>
        </ThemedView>
    );
}

const styles = StyleSheet.create({
    fullContainer: {
        flex: 1,
    },
    scrollView: {
        flex: 1,
    },
    container: {
        flex: 1,
        padding: wp('4%'),
    },
    // Estilos rediseñados para la tarjeta de usuario
    userCard: {
        borderRadius: wp('5%'),
        padding: wp('5%'),
        marginBottom: hp('2%'),
        shadowOffset: {
            width: 0,
            height: 2,
        },
        shadowRadius: 3.84,
        elevation: 3,
    },
    userHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: hp('3%'),
    },
    avatarContainer: {
        width: wp('18%'),
        height: wp('18%'),
        borderRadius: wp('9%'),
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: wp('4%'),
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
        fontSize: wp('6%'),
        fontWeight: 'bold',
        color: '#FFFFFF',
    },
    userInfo: {
        flex: 1,
    },
    userName: {
        fontSize: wp('5%'),
        fontWeight: 'bold',
        marginBottom: hp('0.5%'),
    },
    userBadge: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    userStatus: {
        fontSize: wp('3.5%'),
        marginLeft: wp('1%'),
    },
    statsContainer: {
        flexDirection: 'row',
        marginBottom: hp('2%'),
    },
    statItem: {
        flex: 1,
        alignItems: 'center',
        borderRightWidth: 1,
        paddingHorizontal: wp('2%'),
    },
    statLabel: {
        fontSize: wp('3.2%'),
        marginTop: hp('0.5%'),
    },
    statValue: {
        fontSize: wp('3.5%'),
        fontWeight: '600',
        marginTop: hp('0.3%'),
        textAlign: 'center',
    },
    detailsContainer: {
        padding: wp('4%'),
        marginTop: hp('1%'),
    },
    detailRow: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: hp('1%'),
    },
    detailIcon: {
        width: wp('8%'),
        alignItems: 'center',
    },
    detailContent: {
        flex: 1,
        marginLeft: wp('2%'),
    },
    detailLabel: {
        fontSize: wp('3.2%'),
        marginBottom: hp('0.2%'),
    },
    detailValue: {
        fontSize: wp('3.8%'),
        fontWeight: '500',
    },
    divider: {
        height: 1,
        marginVertical: hp('1%'),
    },
    statusBadge: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    statusDot: {
        width: wp('2%'),
        height: wp('2%'),
        borderRadius: wp('1%'),
        marginRight: wp('2%'),
    },
    // Estilos para las tarjetas de sección
    sectionCard: {
        borderRadius: wp('5%'),
        padding: wp('4%'),
        marginBottom: hp('2%'),
        shadowOffset: {
            width: 0,
            height: 1,
        },
        shadowRadius: 2,
        elevation: 2,
    },
    sectionHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: hp('2%'),
    },
    sectionTitle: {
        fontSize: wp('4.5%'),
        fontWeight: '600',
        marginLeft: wp('2%'),
    },
    optionRow: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingVertical: hp('1.8%'),
        borderBottomWidth: 1,
    },
    optionLeft: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    optionText: {
        fontSize: wp('4%'),
        marginLeft: wp('3%'),
    },
    optionRight: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    optionValue: {
        fontSize: wp('3.8%'),
        marginRight: wp('1%'),
    },
    versionContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        marginTop: hp('2%'),
        marginBottom: hp('3%'),
    },
    versionText: {
        fontSize: wp('3.2%'),
        marginLeft: wp('1%'),
    },
});