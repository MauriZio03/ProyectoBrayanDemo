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
    Image,
    ScrollView,
    StyleSheet,
    TouchableOpacity,
    View
} from 'react-native';
import { heightPercentageToDP as hp, widthPercentageToDP as wp } from 'react-native-responsive-screen';

const { width } = Dimensions.get('window');

// Datos hardcodeados para productos destacados
const FEATURED_PRODUCTS = [
    {
        id: '1',
        nombre: 'Producto Premium 1',
        descripcion: 'Descripción del producto premium',
        precio: 299.99,
        imagen: 'https://via.placeholder.com/150',
        puntosNecesarios: 500,
        oferta: true,
        descuento: 20
    },
    {
        id: '2',
        nombre: 'Producto Premium 2',
        descripcion: 'Descripción del producto premium',
        precio: 399.99,
        imagen: 'https://via.placeholder.com/150',
        puntosNecesarios: 750,
        oferta: false,
        descuento: 0
    },
    {
        id: '3',
        nombre: 'Producto Premium 3',
        descripcion: 'Descripción del producto premium',
        precio: 199.99,
        imagen: 'https://via.placeholder.com/150',
        puntosNecesarios: 300,
        oferta: true,
        descuento: 15
    },
    {
        id: '4',
        nombre: 'Producto Premium 4',
        descripcion: 'Descripción del producto premium',
        precio: 499.99,
        imagen: 'https://via.placeholder.com/150',
        puntosNecesarios: 1000,
        oferta: false,
        descuento: 0
    },
];

// Datos hardcodeados para ofertas especiales
const SPECIAL_OFFERS = [
    {
        id: '1',
        titulo: 'Oferta Flash',
        descripcion: '50% de descuento en tu próxima compra',
        puntosRequeridos: 200,
        validoHasta: '31/12/2025',
        color: '#FF6B6B'
    },
    {
        id: '2',
        titulo: 'Envío Gratis',
        descripcion: 'Envío gratis en compras mayores a $50',
        puntosRequeridos: 150,
        validoHasta: '31/12/2025',
        color: '#4ECDC4'
    },
    {
        id: '3',
        titulo: '2x1 en selección',
        descripcion: 'Lleva 2 productos seleccionados al precio de 1',
        puntosRequeridos: 300,
        validoHasta: '31/12/2025',
        color: '#FFD93D'
    },
];

// Datos hardcodeados del usuario (puntos acumulados)
const USER_POINTS = {
    acumulados: 1250,
    canjeados: 350,
    disponibles: 900,
    nivel: 'Oro',
    proximoNivel: 1500,
    beneficios: ['Envío gratis', 'Descuentos exclusivos', 'Acceso anticipado']
};

export default function HomeScreen() {
    const router = useRouter();
    const { colors } = useThemeContext();
    const { user } = useAuth();
    const [selectedTab, setSelectedTab] = useState('productos');

    // Función para renderizar cada producto destacado
    const renderFeaturedProduct = ({ item }) => (
        <TouchableOpacity
            style={[styles.productCard, { backgroundColor: colors.cardBackground }]}
            onPress={() => Alert.alert('Producto', `Has seleccionado: ${item.nombre}`)}
        >
            <View style={styles.productImageContainer}>
                <Image source={{ uri: item.imagen }} style={styles.productImage} />
                {item.oferta && (
                    <View style={[styles.discountBadge, { backgroundColor: colors.primary }]}>
                        <ThemedText style={styles.discountText}>-{item.descuento}%</ThemedText>
                    </View>
                )}
            </View>

            <View style={styles.productInfo}>
                <ThemedText style={[styles.productName, { color: colors.text }]}>
                    {item.nombre}
                </ThemedText>
                <ThemedText style={[styles.productDescription, { color: colors.textSecondary }]}>
                    {item.descripcion}
                </ThemedText>

                <View style={styles.productFooter}>
                    <View>
                        <ThemedText style={[styles.productPrice, { color: colors.primary }]}>
                            ${item.precio.toFixed(2)}
                        </ThemedText>
                        <View style={styles.pointsContainer}>
                            <Ionicons name="star" size={14} color={colors.warning} />
                            <ThemedText style={[styles.pointsText, { color: colors.textSecondary }]}>
                                {item.puntosNecesarios} pts
                            </ThemedText>
                        </View>
                    </View>

                    <TouchableOpacity
                        style={[styles.buyButton, { backgroundColor: colors.buttonBackground }]}
                        onPress={() => Alert.alert('Comprar', 'Funcionalidad de compra')}
                    >
                        <Ionicons name="cart-outline" size={20} color={colors.buttonText} />
                    </TouchableOpacity>
                </View>
            </View>
        </TouchableOpacity>
    );

    // Función para renderizar cada oferta especial
    const renderSpecialOffer = ({ item }) => (
        <TouchableOpacity
            style={[styles.offerCard, { backgroundColor: colors.cardBackground }]}
            onPress={() => Alert.alert('Oferta', `Has seleccionado: ${item.titulo}`)}
        >
            <View style={[styles.offerHeader, { borderBottomColor: colors.border }]}>
                <ThemedText style={[styles.offerTitle, { color: colors.text }]}>
                    {item.titulo}
                </ThemedText>
                <View style={[styles.offerPoints, { backgroundColor: colors.primary }]}>
                    <Ionicons name="star" size={16} color="#FFF" />
                    <ThemedText style={styles.offerPointsText}>{item.puntosRequeridos}</ThemedText>
                </View>
            </View>

            <ThemedText style={[styles.offerDescription, { color: colors.textSecondary }]}>
                {item.descripcion}
            </ThemedText>

            <View style={styles.offerFooter}>
                <Ionicons name="time-outline" size={14} color={colors.textSecondary} />
                <ThemedText style={[styles.offerValidUntil, { color: colors.textSecondary }]}>
                    Válido hasta: {item.validoHasta}
                </ThemedText>
            </View>

            {/* Indicador visual de oferta */}
            <View style={[styles.offerBadge, { backgroundColor: colors.accent }]}>
                <Ionicons name="flash" size={12} color="#FFF" />
                <ThemedText style={styles.offerBadgeText}>Oferta Especial</ThemedText>
            </View>
        </TouchableOpacity>
    );
    // Función para renderizar el header de la pantalla
    const renderHeader = () => (
        <View style={styles.header}>
            <View style={styles.headerTop}>
                <View>
                    <ThemedText style={[styles.welcomeText, { color: colors.textSecondary }]}>
                        ¡Bienvenido de nuevo!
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

                {/* Beneficios del nivel */}
                <ScrollView
                    horizontal
                    showsHorizontalScrollIndicator={false}
                    style={styles.benefitsContainer}
                >
                    {USER_POINTS.beneficios.map((beneficio, index) => (
                        <View key={index} style={styles.benefitBadge}>
                            <Ionicons name="gift-outline" size={14} color="#FFF" />
                            <ThemedText style={styles.benefitText}>{beneficio}</ThemedText>
                        </View>
                    ))}
                </ScrollView>
            </View>

            {/* Tabs de navegación */}
            <View style={styles.tabContainer}>
                <TouchableOpacity
                    style={[
                        styles.tab,
                        selectedTab === 'productos' && [styles.activeTab, { borderBottomColor: colors.primary }]
                    ]}
                    onPress={() => setSelectedTab('productos')}
                >
                    <ThemedText
                        style={[
                            styles.tabText,
                            { color: selectedTab === 'productos' ? colors.primary : colors.textSecondary }
                        ]}
                    >
                        Productos Destacados
                    </ThemedText>
                </TouchableOpacity>

                <TouchableOpacity
                    style={[
                        styles.tab,
                        selectedTab === 'ofertas' && [styles.activeTab, { borderBottomColor: colors.primary }]
                    ]}
                    onPress={() => setSelectedTab('ofertas')}
                >
                    <ThemedText
                        style={[
                            styles.tabText,
                            { color: selectedTab === 'ofertas' ? colors.primary : colors.textSecondary }
                        ]}
                    >
                        Ofertas Especiales
                    </ThemedText>
                </TouchableOpacity>
            </View>
        </View>
    );

    return (
        <ThemedView style={[styles.container, { backgroundColor: colors.background }]}>
            <FlatList
                data={selectedTab === 'productos' ? FEATURED_PRODUCTS : SPECIAL_OFFERS}
                keyExtractor={(item) => item.id}
                renderItem={selectedTab === 'productos' ? renderFeaturedProduct : renderSpecialOffer}
                ListHeaderComponent={renderHeader}
                contentContainerStyle={styles.listContent}
                showsVerticalScrollIndicator={false}
                numColumns={selectedTab === 'productos' ? 1 : 1}
            />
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
    benefitsContainer: {
        flexDirection: 'row',
        marginTop: hp('2%'),
    },
    benefitBadge: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: 'rgba(255,255,255,0.2)',
        paddingHorizontal: wp('3%'),
        paddingVertical: hp('0.5%'),
        borderRadius: 15,
        marginRight: wp('2%'),
    },
    benefitText: {
        color: '#FFF',
        fontSize: wp('3%'),
        marginLeft: wp('1%'),
    },
    tabContainer: {
        flexDirection: 'row',
        marginTop: hp('2%'),
        borderBottomWidth: 1,
        borderBottomColor: 'rgba(0,0,0,0.1)',
    },
    tab: {
        flex: 1,
        paddingVertical: hp('1.5%'),
        alignItems: 'center',
    },
    activeTab: {
        borderBottomWidth: 2,
    },
    tabText: {
        fontSize: wp('3.8%'),
        fontWeight: '500',
    },
    productCard: {
        flexDirection: 'row',
        marginHorizontal: wp('5%'),
        marginBottom: hp('2%'),
        borderRadius: 15,
        overflow: 'hidden',
        elevation: 3,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.05,
        shadowRadius: 2,
    },
    productImageContainer: {
        width: wp('30%'),
        height: wp('30%'),
        position: 'relative',
    },
    productImage: {
        width: '100%',
        height: '100%',
        resizeMode: 'cover',
    },
    discountBadge: {
        position: 'absolute',
        top: wp('2%'),
        left: wp('2%'),
        paddingHorizontal: wp('2%'),
        paddingVertical: hp('0.3%'),
        borderRadius: 10,
    },
    discountText: {
        color: '#FFF',
        fontSize: wp('3%'),
        fontWeight: 'bold',
    },
    productInfo: {
        flex: 1,
        padding: wp('3%'),
    },
    productName: {
        fontSize: wp('4%'),
        fontWeight: 'bold',
        marginBottom: hp('0.5%'),
    },
    productDescription: {
        fontSize: wp('3.2%'),
        marginBottom: hp('1%'),
    },
    productFooter: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    productPrice: {
        fontSize: wp('4%'),
        fontWeight: 'bold',
    },
    pointsContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        marginTop: hp('0.3%'),
    },
    pointsText: {
        fontSize: wp('3%'),
        marginLeft: wp('1%'),
    },
    buyButton: {
        width: wp('10%'),
        height: wp('10%'),
        borderRadius: wp('5%'),
        justifyContent: 'center',
        alignItems: 'center',
    },
    offerCard: {
        marginHorizontal: wp('5%'),
        marginBottom: hp('2%'),
        padding: wp('4%'),
        borderRadius: 15,
        elevation: 3,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.05,
        shadowRadius: 2,
        position: 'relative',
        overflow: 'hidden',
    },
    offerHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: hp('1.5%'),
        paddingBottom: hp('1%'),
        borderBottomWidth: 1,
    },
    offerTitle: {
        fontSize: wp('4.2%'),
        fontWeight: 'bold',
        flex: 1,
    },
    offerPoints: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: wp('3%'),
        paddingVertical: hp('0.5%'),
        borderRadius: 20,
    },
    offerPointsText: {
        color: '#FFF',
        fontSize: wp('3.2%'),
        fontWeight: 'bold',
        marginLeft: wp('1%'),
    },

    offerDescription: {
        fontSize: wp('3.5%'),
        marginBottom: hp('1.5%'),
        lineHeight: hp('2.2%'),
    },
    offerFooter: {
        flexDirection: 'row',
        alignItems: 'center',
        marginTop: hp('0.5%'),
    },
    offerValidUntil: {
        fontSize: wp('3%'),
        marginLeft: wp('1%'),
    },
    offerBadge: {
        position: 'absolute',
        top: wp('2%'),
        right: wp('-4%'),
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: wp('4%'),
        paddingVertical: hp('0.4%'),
        transform: [{ rotate: '45deg' }],
        width: wp('25%'),
        justifyContent: 'center',
    },
    offerBadgeText: {
        color: '#FFF',
        fontSize: wp('2.5%'),
        fontWeight: 'bold',
        marginLeft: wp('1%'),
    },
});

