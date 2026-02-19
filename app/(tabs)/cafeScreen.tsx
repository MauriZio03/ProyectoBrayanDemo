import { ThemedText } from '@/components/ThemedText';
import { ThemedView } from '@/components/ThemedView';
import { useAuth } from '@/context/AuthContext';
import { useThemeContext } from '@/context/ThemeContext';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from "expo-router";
import React, { useState } from 'react';
import {
    Alert,
    Dimensions,
    FlatList,
    Modal,
    Share,
    StyleSheet,
    TouchableOpacity,
    View
} from 'react-native';
import QRCode from 'react-native-qrcode-svg';
import { heightPercentageToDP as hp, widthPercentageToDP as wp } from 'react-native-responsive-screen';

const { width } = Dimensions.get('window');

// Datos hardcodeados del usuario (puntos acumulados)
const USER_POINTS = {
    acumulados: 1250,
    canjeados: 350,
    disponibles: 900,
    nivel: 'Oro',
    proximoNivel: 1500,
    beneficios: ['Envío gratis', 'Descuentos exclusivos', 'Acceso anticipado']
};

// Datos hardcodeados para historial de QR
const QR_HISTORY = [
    {
        id: '1',
        fecha: '2024-01-15',
        hora: '14:30',
        puntos: 150,
        utilizado: true,
        utilizadoEn: 'Compra en tienda',
        codigo: 'QR-20240115-001'
    },
    {
        id: '2',
        fecha: '2024-01-14',
        hora: '10:15',
        puntos: 75,
        utilizado: true,
        utilizadoEn: 'Descuento especial',
        codigo: 'QR-20240114-002'
    },
    {
        id: '3',
        fecha: '2024-01-13',
        hora: '16:45',
        puntos: 200,
        utilizado: false,
        utilizadoEn: null,
        codigo: 'QR-20240113-003',
        validoHasta: '2024-01-20'
    },
    {
        id: '4',
        fecha: '2024-01-12',
        hora: '09:00',
        puntos: 300,
        utilizado: false,
        utilizadoEn: null,
        codigo: 'QR-20240112-004',
        validoHasta: '2024-01-19'
    },
    {
        id: '5',
        fecha: '2024-01-11',
        hora: '11:20',
        puntos: 50,
        utilizado: true,
        utilizadoEn: 'Producto gratis',
        codigo: 'QR-20240111-005'
    },
];

// QR activo del día
const TODAY_QR = {
    id: 'today',
    fecha: new Date().toISOString().split('T')[0],
    hora: new Date().toLocaleTimeString().slice(0, 5),
    puntos: 100,
    utilizado: false,
    codigo: `QR-${new Date().toISOString().split('T')[0]}-DAILY`,
    validoHasta: new Date(new Date().setDate(new Date().getDate() + 1)).toISOString().split('T')[0]
};

export default function PointsAndQRScreen() {
    const router = useRouter();
    const { colors } = useThemeContext();
    const { user } = useAuth();
    const [selectedFilter, setSelectedFilter] = useState('todos'); // 'todos', 'usados', 'noUsados'
    const [selectedQR, setSelectedQR] = useState(null);
    const [modalVisible, setModalVisible] = useState(false);

    // Filtrar historial de QR
    const getFilteredQRHistory = () => {
        switch (selectedFilter) {
            case 'usados':
                return QR_HISTORY.filter(qr => qr.utilizado);
            case 'noUsados':
                return QR_HISTORY.filter(qr => !qr.utilizado);
            default:
                return QR_HISTORY;
        }
    };

    // Función para compartir QR
    const shareQR = async (qr) => {
        try {
            await Share.share({
                message: `Mi código QR: ${qr.codigo}\nPuntos: ${qr.puntos}\nVálido hasta: ${qr.validoHasta || 'Una vez utilizado'}`,
                title: 'Compartir código QR',
            });
        } catch (error) {
            Alert.alert('Error', 'No se pudo compartir el código QR');
        }
    };

    // Función para generar el valor del QR
    const getQRValue = (qr) => {
        return JSON.stringify({
            usuario: user?.username || 'Usuario',
            email: user?.email || 'email@ejemplo.com',
            codigo: qr.codigo,
            fecha: qr.fecha,
            puntos: qr.puntos
        });
    };

    // Función para renderizar QR del día
    const renderTodayQR = () => (
        <View style={[styles.todayQRCard, { backgroundColor: colors.primary }]}>
            <View style={styles.todayQRHeader}>
                <View style={styles.todayQRTitleContainer}>
                    <Ionicons name="qr-code" size={24} color="#FFF" />
                    <ThemedText style={styles.todayQRTitle}>QR del Día</ThemedText>
                </View>
                <View style={styles.todayQRBadge}>
                    <Ionicons name="time-outline" size={16} color="#FFF" />
                    <ThemedText style={styles.todayQRBadgeText}>
                        Válido hasta: {TODAY_QR.validoHasta}
                    </ThemedText>
                </View>
            </View>

            <View style={styles.todayQRContent}>
                <View style={styles.qrCodeContainer}>
                    <QRCode
                        value={getQRValue(TODAY_QR)}
                        size={wp('30%')}
                        color="#000000"
                        backgroundColor="#FFFFFF"
                    />
                </View>

                <View style={styles.todayQRInfo}>
                    <View style={styles.todayQRPoints}>
                        <Ionicons name="star" size={20} color="#FFF" />
                        <ThemedText style={styles.todayQRPointsText}>
                            {TODAY_QR.puntos} puntos
                        </ThemedText>
                    </View>

                    <ThemedText style={styles.todayQRCode}>
                        {TODAY_QR.codigo}
                    </ThemedText>

                    <View style={styles.todayQRActions}>
                        <TouchableOpacity
                            style={[styles.todayQRButton, { backgroundColor: 'rgba(255,255,255,0.2)' }]}
                            onPress={() => shareQR(TODAY_QR)}
                        >
                            <Ionicons name="share-outline" size={20} color="#FFF" />
                            <ThemedText style={styles.todayQRButtonText}>Compartir</ThemedText>
                        </TouchableOpacity>

                        <TouchableOpacity
                            style={[styles.todayQRButton, { backgroundColor: 'rgba(255,255,255,0.2)' }]}
                            onPress={() => {
                                setSelectedQR(TODAY_QR);
                                setModalVisible(true);
                            }}
                        >
                            <Ionicons name="expand-outline" size={20} color="#FFF" />
                            <ThemedText style={styles.todayQRButtonText}>Ampliar</ThemedText>
                        </TouchableOpacity>
                    </View>
                </View>
            </View>
        </View>
    );

    // Función para renderizar cada item del historial
    const renderQRHistoryItem = ({ item }) => (
        <TouchableOpacity
            style={[styles.historyCard, { backgroundColor: colors.cardBackground }]}
            onPress={() => {
                setSelectedQR(item);
                setModalVisible(true);
            }}
        >
            <View style={styles.historyCardHeader}>
                <View style={styles.historyDateContainer}>
                    <Ionicons name="calendar-outline" size={16} color={colors.textSecondary} />
                    <ThemedText style={[styles.historyDate, { color: colors.textSecondary }]}>
                        {item.fecha} {item.hora}
                    </ThemedText>
                </View>

                <View style={[
                    styles.historyStatusBadge,
                    { backgroundColor: item.utilizado ? colors.error : colors.success }
                ]}>
                    <ThemedText style={styles.historyStatusText}>
                        {item.utilizado ? 'Utilizado' : 'Disponible'}
                    </ThemedText>
                </View>
            </View>

            <View style={styles.historyCardContent}>
                <View style={styles.qrPreviewContainer}>
                    <QRCode
                        value={getQRValue(item)}
                        size={wp('15%')}
                        bgColor="#FFFFFF"
                        fgColor="#000000"
                    />
                </View>

                <View style={styles.historyInfo}>
                    <View style={styles.historyPoints}>
                        <Ionicons name="star" size={16} color={colors.warning} />
                        <ThemedText style={[styles.historyPointsText, { color: colors.text }]}>
                            {item.puntos} puntos
                        </ThemedText>
                    </View>

                    <ThemedText style={[styles.historyCode, { color: colors.textSecondary }]}>
                        {item.codigo}
                    </ThemedText>

                    {item.utilizado ? (
                        <View style={styles.historyUsedInfo}>
                            <Ionicons name="checkmark-circle" size={14} color={colors.success} />
                            <ThemedText style={[styles.historyUsedText, { color: colors.textSecondary }]}>
                                Utilizado en: {item.utilizadoEn}
                            </ThemedText>
                        </View>
                    ) : (
                        <View style={styles.historyValidInfo}>
                            <Ionicons name="time-outline" size={14} color={colors.warning} />
                            <ThemedText style={[styles.historyValidText, { color: colors.textSecondary }]}>
                                Válido hasta: {item.validoHasta}
                            </ThemedText>
                        </View>
                    )}
                </View>

                <TouchableOpacity
                    style={[styles.historyShareButton, { backgroundColor: colors.buttonBackground }]}
                    onPress={() => shareQR(item)}
                >
                    <Ionicons name="share-outline" size={20} color={colors.buttonText} />
                </TouchableOpacity>
            </View>
        </TouchableOpacity>
    );

    // Función para renderizar el header de la pantalla
    const renderHeader = () => (
        <View style={styles.header}>
            <View style={styles.headerTop}>
                <View>
                    <ThemedText style={[styles.welcomeText, { color: colors.textSecondary }]}>
                        Mis Puntos y QR
                    </ThemedText>
                    <ThemedText style={[styles.userName, { color: colors.text }]}>
                        {user?.username || 'Usuario'}
                    </ThemedText>
                </View>

                <TouchableOpacity
                    style={[styles.profileButton, { backgroundColor: colors.cardBackground }]}
                    onPress={() => router.push('/config')}
                >
                    <Ionicons name="person-outline" size={24} color={colors.text} />
                </TouchableOpacity>
            </View>

            {/* Tarjeta de puntos */}
            {/*
            <View style={[styles.pointsCard, { backgroundColor: colors.primary }]}>
                <View style={styles.pointsHeader}>
                    <ThemedText style={styles.pointsCardTitle}>Tus Puntos</ThemedText>
                    <View style={styles.levelBadge}>
                        <ThemedText style={styles.levelText}>{USER_POINTS.nivel}</ThemedText>
                    </View>
                </View>

                <View style={styles.pointsMain}>
                    <View style={styles.pointsCircle}>
                        <ThemedText style={styles.pointsNumber}>{USER_POINTS.disponibles}</ThemedText>
                        <ThemedText style={styles.pointsLabel}>disponibles</ThemedText>
                    </View>

                    <View style={styles.pointsStats}>
                        <View style={styles.statItem}>
                            <ThemedText style={styles.statValue}>{USER_POINTS.acumulados}</ThemedText>
                            <ThemedText style={styles.statLabel}>Acumulados</ThemedText>
                        </View>
                        <View style={styles.statDivider} />
                        <View style={styles.statItem}>
                            <ThemedText style={styles.statValue}>{USER_POINTS.canjeados}</ThemedText>
                            <ThemedText style={styles.statLabel}>Canjeados</ThemedText>
                        </View>
                    </View>
                </View>

                <View style={styles.progressContainer}>
                    <View style={styles.progressBar}>
                        <View
                            style={[
                                styles.progressFill,
                                { width: `${(USER_POINTS.disponibles / USER_POINTS.proximoNivel) * 100}%` }
                            ]}
                        />
                    </View>
                    <ThemedText style={styles.progressText}>
                        {USER_POINTS.disponibles} / {USER_POINTS.proximoNivel} pts para próximo nivel
                    </ThemedText>
                </View>
            </View>
*/}
            {/* QR del Día */}
            {renderTodayQR()}

            {/* Filtros de historial */}
            <View style={styles.filterContainer}>
                <TouchableOpacity
                    style={[
                        styles.filterButton,
                        selectedFilter === 'todos' && [styles.activeFilter, { borderColor: colors.primary }]
                    ]}
                    onPress={() => setSelectedFilter('todos')}
                >
                    <ThemedText
                        style={[
                            styles.filterText,
                            { color: selectedFilter === 'todos' ? colors.primary : colors.textSecondary }
                        ]}
                    >
                        Todos
                    </ThemedText>
                </TouchableOpacity>

                <TouchableOpacity
                    style={[
                        styles.filterButton,
                        selectedFilter === 'usados' && [styles.activeFilter, { borderColor: colors.primary }]
                    ]}
                    onPress={() => setSelectedFilter('usados')}
                >
                    <ThemedText
                        style={[
                            styles.filterText,
                            { color: selectedFilter === 'usados' ? colors.primary : colors.textSecondary }
                        ]}
                    >
                        Usados
                    </ThemedText>
                </TouchableOpacity>

                <TouchableOpacity
                    style={[
                        styles.filterButton,
                        selectedFilter === 'noUsados' && [styles.activeFilter, { borderColor: colors.primary }]
                    ]}
                    onPress={() => setSelectedFilter('noUsados')}
                >
                    <ThemedText
                        style={[
                            styles.filterText,
                            { color: selectedFilter === 'noUsados' ? colors.primary : colors.textSecondary }
                        ]}
                    >
                        Disponibles
                    </ThemedText>
                </TouchableOpacity>
            </View>

            <View style={styles.historyHeader}>
                <ThemedText style={[styles.historyTitle, { color: colors.text }]}>
                    Historial de QR
                </ThemedText>
                <ThemedText style={[styles.historyCount, { color: colors.textSecondary }]}>
                    {getFilteredQRHistory().length} registros
                </ThemedText>
            </View>
        </View>
    );

    return (
        <ThemedView style={[styles.container, { backgroundColor: colors.background }]}>
            <FlatList
                data={getFilteredQRHistory()}
                keyExtractor={(item) => item.id}
                renderItem={renderQRHistoryItem}
                ListHeaderComponent={renderHeader}
                contentContainerStyle={styles.listContent}
                showsVerticalScrollIndicator={false}
                ListEmptyComponent={
                    <View style={styles.emptyContainer}>
                        <Ionicons name="qr-code-outline" size={wp('20%')} color={colors.textSecondary} />
                        <ThemedText style={[styles.emptyText, { color: colors.textSecondary }]}>
                            No hay QR en este filtro
                        </ThemedText>
                    </View>
                }
            />

            {/* Modal para ver QR ampliado */}
            <Modal
                animationType="slide"
                transparent={true}
                visible={modalVisible}
                onRequestClose={() => setModalVisible(false)}
            >
                <View style={styles.modalContainer}>
                    <View style={[styles.modalContent, { backgroundColor: colors.cardBackground }]}>
                        <View style={styles.modalHeader}>
                            <ThemedText style={[styles.modalTitle, { color: colors.text }]}>
                                Código QR
                            </ThemedText>
                            <TouchableOpacity
                                onPress={() => setModalVisible(false)}
                                style={styles.modalCloseButton}
                            >
                                <Ionicons name="close" size={24} color={colors.text} />
                            </TouchableOpacity>
                        </View>

                        {selectedQR && (
                            <View style={styles.modalBody}>
                                <View style={styles.modalQRContainer}>
                                    <QRCode
                                        value={getQRValue(selectedQR)}
                                        size={wp('60%')}
                                        bgColor="#FFFFFF"
                                        fgColor="#000000"
                                    />
                                </View>

                                <View style={styles.modalInfo}>
                                    <View style={styles.modalInfoRow}>
                                        <Ionicons name="calendar" size={20} color={colors.textSecondary} />
                                        <ThemedText style={[styles.modalInfoText, { color: colors.text }]}>
                                            {selectedQR.fecha} {selectedQR.hora}
                                        </ThemedText>
                                    </View>

                                    <View style={styles.modalInfoRow}>
                                        <Ionicons name="star" size={20} color={colors.warning} />
                                        <ThemedText style={[styles.modalInfoText, { color: colors.text }]}>
                                            {selectedQR.puntos} puntos
                                        </ThemedText>
                                    </View>

                                    <View style={styles.modalInfoRow}>
                                        <Ionicons name="qr-code" size={20} color={colors.textSecondary} />
                                        <ThemedText style={[styles.modalInfoText, { color: colors.text }]}>
                                            {selectedQR.codigo}
                                        </ThemedText>
                                    </View>

                                    <View style={styles.modalInfoRow}>
                                        <Ionicons
                                            name={selectedQR.utilizado ? "checkmark-circle" : "time"}
                                            size={20}
                                            color={selectedQR.utilizado ? colors.success : colors.warning}
                                        />
                                        <ThemedText
                                            style={[
                                                styles.modalInfoText,
                                                { color: selectedQR.utilizado ? colors.success : colors.warning }
                                            ]}
                                        >
                                            {selectedQR.utilizado
                                                ? `Utilizado en: ${selectedQR.utilizadoEn}`
                                                : `Válido hasta: ${selectedQR.validoHasta}`}
                                        </ThemedText>
                                    </View>
                                </View>

                                <View style={styles.modalActions}>
                                    <TouchableOpacity
                                        style={[styles.modalButton, { backgroundColor: colors.primary }]}
                                        onPress={() => shareQR(selectedQR)}
                                    >
                                        <Ionicons name="share-outline" size={20} color="#FFF" />
                                        <ThemedText style={styles.modalButtonText}>Compartir</ThemedText>
                                    </TouchableOpacity>

                                    <TouchableOpacity
                                        style={[styles.modalButton, { backgroundColor: colors.buttonBackground }]}
                                        onPress={() => setModalVisible(false)}
                                    >
                                        <Ionicons name="close-outline" size={20} color={colors.buttonText} />
                                        <ThemedText style={[styles.modalButtonText, { color: colors.buttonText }]}>
                                            Cerrar
                                        </ThemedText>
                                    </TouchableOpacity>
                                </View>
                            </View>
                        )}
                    </View>
                </View>
            </Modal>
        </ThemedView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    listContent: {
        paddingBottom: hp('3%'),
    },
    header: {
        paddingHorizontal: wp('5%'),
        paddingTop: hp('2%'),
        paddingBottom: hp('2%'),
    },
    headerTop: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: hp('2%'),
    },
    welcomeText: {
        fontSize: wp('3.5%'),
    },
    userName: {
        fontSize: wp('5%'),
        fontWeight: 'bold',
        marginTop: hp('0.5%'),
    },
    profileButton: {
        width: wp('12%'),
        height: wp('12%'),
        borderRadius: wp('6%'),
        justifyContent: 'center',
        alignItems: 'center',
    },
    pointsCard: {
        borderRadius: 20,
        padding: wp('5%'),
        marginBottom: hp('2%'),
        elevation: 5,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
    },
    pointsHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: hp('2%'),
    },
    pointsCardTitle: {
        fontSize: wp('4%'),
        color: '#FFF',
        opacity: 0.9,
    },
    levelBadge: {
        backgroundColor: 'rgba(255,255,255,0.2)',
        paddingHorizontal: wp('3%'),
        paddingVertical: hp('0.5%'),
        borderRadius: 15,
    },
    levelText: {
        color: '#FFF',
        fontSize: wp('3.2%'),
        fontWeight: 'bold',
    },
    pointsMain: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: hp('2%'),
    },
    pointsCircle: {
        flex: 1,
        alignItems: 'center',
    },
    pointsNumber: {
        fontSize: wp('8%'),
        fontWeight: 'bold',
        color: '#FFF',
    },
    pointsLabel: {
        fontSize: wp('3%'),
        color: '#FFF',
        opacity: 0.8,
    },
    pointsStats: {
        flex: 1,
        flexDirection: 'row',
        justifyContent: 'space-around',
    },
    statItem: {
        alignItems: 'center',
    },
    statValue: {
        fontSize: wp('4.5%'),
        fontWeight: 'bold',
        color: '#FFF',
    },
    statLabel: {
        fontSize: wp('3%'),
        color: '#FFF',
        opacity: 0.8,
    },
    statDivider: {
        width: 1,
        height: '100%',
        backgroundColor: 'rgba(255,255,255,0.2)',
    },
    progressContainer: {
        marginTop: hp('1%'),
    },
    progressBar: {
        height: hp('1%'),
        backgroundColor: 'rgba(255,255,255,0.2)',
        borderRadius: 10,
        overflow: 'hidden',
    },
    progressFill: {
        height: '100%',
        backgroundColor: '#FFF',
        borderRadius: 10,
    },
    progressText: {
        fontSize: wp('3%'),
        color: '#FFF',
        opacity: 0.8,
        marginTop: hp('0.5%'),
        textAlign: 'center',
    },
    todayQRCard: {
        borderRadius: 20,
        padding: wp('5%'),
        marginBottom: hp('3%'),
        elevation: 5,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
    },
    todayQRHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: hp('2%'),
    },
    todayQRTitleContainer: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    todayQRTitle: {
        fontSize: wp('4.5%'),
        fontWeight: 'bold',
        color: '#FFF',
        marginLeft: wp('2%'),
    },
    todayQRBadge: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: 'rgba(255,255,255,0.2)',
        paddingHorizontal: wp('3%'),
        paddingVertical: hp('0.5%'),
        borderRadius: 15,
    },
    todayQRBadgeText: {
        color: '#FFF',
        fontSize: wp('3%'),
        marginLeft: wp('1%'),
    },
    todayQRContent: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    qrCodeContainer: {
        backgroundColor: '#FFF',
        padding: wp('2%'),
        borderRadius: 10,
        marginRight: wp('4%'),
    },
    todayQRInfo: {
        flex: 1,
    },
    todayQRPoints: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: hp('1%'),
    },
    todayQRPointsText: {
        color: '#FFF',
        fontSize: wp('4%'),
        fontWeight: 'bold',
        marginLeft: wp('2%'),
    },
    todayQRCode: {
        color: '#FFF',
        fontSize: wp('3.2%'),
        opacity: 0.9,
        marginBottom: hp('2%'),
    },
    todayQRActions: {
        flexDirection: 'row',
        justifyContent: 'space-between',
    },
    todayQRButton: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: wp('3%'),
        paddingVertical: hp('1%'),
        borderRadius: 15,
        marginRight: wp('2%'),
    },
    todayQRButtonText: {
        color: '#FFF',
        fontSize: wp('3%'),
        marginLeft: wp('1%'),
    },
    filterContainer: {
        flexDirection: 'row',
        marginBottom: hp('2%'),
    },
    filterButton: {
        flex: 1,
        paddingVertical: hp('1.5%'),
        alignItems: 'center',
        borderWidth: 1,
        borderColor: 'transparent',
        borderRadius: 10,
        marginHorizontal: wp('1%'),
    },
    activeFilter: {
        borderWidth: 2,
    },
    filterText: {
        fontSize: wp('3.5%'),
        fontWeight: '500',
    },
    historyHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: hp('2%'),
    },
    historyTitle: {
        fontSize: wp('4.5%'),
        fontWeight: 'bold',
    },
    historyCount: {
        fontSize: wp('3.5%'),
    },
    historyCard: {
        marginHorizontal: wp('5%'),
        marginBottom: hp('2%'),
        padding: wp('4%'),
        borderRadius: 15,
        elevation: 3,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.05,
        shadowRadius: 2,
    },
    historyCardHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: hp('2%'),
    },
    historyDateContainer: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    historyDate: {
        fontSize: wp('3.2%'),
        marginLeft: wp('2%'),
    },
    historyStatusBadge: {
        paddingHorizontal: wp('3%'),
        paddingVertical: hp('0.5%'),
        borderRadius: 15,
    },
    historyStatusText: {
        color: '#FFF',
        fontSize: wp('2.8%'),
        fontWeight: 'bold',
    },
    historyCardContent: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    qrPreviewContainer: {
        backgroundColor: '#FFF',
        padding: wp('1%'),
        borderRadius: 5,
        marginRight: wp('3%'),
    },
    historyInfo: {
        flex: 1,
    },
    historyPoints: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: hp('0.5%'),
    },
    historyPointsText: {
        fontSize: wp('3.5%'),
        fontWeight: 'bold',
        marginLeft: wp('1%'),
    },
    historyCode: {
        fontSize: wp('3%'),
        marginBottom: hp('0.5%'),
    },
    historyUsedInfo: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    historyUsedText: {
        fontSize: wp('2.8%'),
        marginLeft: wp('1%'),
    },
    historyValidInfo: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    historyValidText: {
        fontSize: wp('2.8%'),
        marginLeft: wp('1%'),
    },
    historyShareButton: {
        width: wp('10%'),
        height: wp('10%'),
        borderRadius: wp('5%'),
        justifyContent: 'center',
        alignItems: 'center',
        marginLeft: wp('2%'),
    },
    emptyContainer: {
        alignItems: 'center',
        justifyContent: 'center',
        paddingVertical: hp('10%'),
    },
    emptyText: {
        fontSize: wp('4%'),
        marginTop: hp('2%'),
    },
    modalContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: 'rgba(0,0,0,0.5)',
    },
    modalContent: {
        width: wp('90%'),
        borderRadius: 20,
        padding: wp('5%'),
        elevation: 5,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.25,
        shadowRadius: 4,
    },
    modalHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: hp('3%'),
    },
    modalTitle: {
        fontSize: wp('5%'),
        fontWeight: 'bold',
    },
    modalCloseButton: {
        padding: wp('1%'),
    },
    modalBody: {
        alignItems: 'center',
    },
    modalQRContainer: {
        backgroundColor: '#FFF',
        padding: wp('4%'),
        borderRadius: 15,
        marginBottom: hp('3%'),
    },
    modalInfo: {
        width: '100%',
        marginBottom: hp('3%'),
    },
    modalInfoRow: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: hp('1.5%'),
    },
    modalInfoText: {
        fontSize: wp('3.8%'),
        marginLeft: wp('3%'),
        flex: 1,
    },
    modalActions: {
        flexDirection: 'row',
        justifyContent: 'space-around',
        width: '100%',
    },
    modalButton: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: wp('5%'),
        paddingVertical: hp('1.5%'),
        borderRadius: 10,
        minWidth: wp('35%'),
        justifyContent: 'center',
    },
    modalButtonText: {
        color: '#FFF',
        fontSize: wp('3.5%'),
        fontWeight: 'bold',
        marginLeft: wp('2%'),
    },
});