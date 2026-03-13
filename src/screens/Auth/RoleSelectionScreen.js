import React from 'react';
import {
    StyleSheet,
    View,
    Text,
    TouchableOpacity,
    SafeAreaView,
    Dimensions,
    StatusBar,
    Image,
} from 'react-native';
import { Svg, Path, Circle, Rect } from 'react-native-svg';
import LinearGradient from 'react-native-linear-gradient';

const { width } = Dimensions.get('window');

const CitizenIcon = () => (
    <Svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#FFF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <Path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></Path>
        <Circle cx="12" cy="7" r="4"></Circle>
    </Svg>
);

const AuthorityIcon = () => (
    <Svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#FFF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <Rect x="3" y="11" width="18" height="11" rx="2" ry="2"></Rect>
        <Path d="M7 11V7a5 5 0 0 1 10 0v4"></Path>
    </Svg>
);

const RoleSelectionScreen = ({ navigation }) => {
    return (
        <SafeAreaView style={styles.container}>
            <StatusBar barStyle="dark-content" backgroundColor="#F8FBF8" />

            <View style={styles.content}>
                <View style={styles.header}>
                    <Text style={styles.title}>Join the Mission</Text>
                    <Text style={styles.subtitle}>Select your portal to contribute towards a{'\n'}Saaf Pakistan</Text>
                </View>

                <View style={styles.optionsContainer}>
                    <TouchableOpacity
                        activeOpacity={0.9}
                        onPress={() => navigation?.navigate('Login')}
                        style={styles.cardWrapper}
                    >
                        <LinearGradient
                            colors={['#4CAF50', '#2E7D32']}
                            start={{ x: 0, y: 0 }}
                            end={{ x: 1, y: 1 }}
                            style={styles.optionCard}
                        >
                            <View style={styles.iconWrapper}>
                                <CitizenIcon />
                            </View>
                            <View style={styles.textWrapper}>
                                <Text style={styles.optionTitle}>Citizen Portal</Text>
                                <Text style={styles.optionDesc}>Report waste, track progress and earn rewards for your community.</Text>
                            </View>
                            <Svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#FFF" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                                <Path d="M9 18l6-6-6-6" />
                            </Svg>
                        </LinearGradient>
                    </TouchableOpacity>

                    <TouchableOpacity
                        activeOpacity={0.9}
                        onPress={() => navigation?.navigate('AdminLogin')}
                        style={styles.cardWrapper}
                    >
                        <LinearGradient
                            colors={['#2196F3', '#1565C0']}
                            start={{ x: 0, y: 0 }}
                            end={{ x: 1, y: 1 }}
                            style={styles.optionCard}
                        >
                            <View style={styles.iconWrapper}>
                                <AuthorityIcon />
                            </View>
                            <View style={styles.textWrapper}>
                                <Text style={styles.optionTitle}>Authority Portal</Text>
                                <Text style={styles.optionDesc}>Monitor hotspots, manage cleanup teams and improve city hygiene.</Text>
                            </View>
                            <Svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#FFF" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                                <Path d="M9 18l6-6-6-6" />
                            </Svg>
                        </LinearGradient>
                    </TouchableOpacity>
                </View>

                <View style={styles.infoSection}>
                    <View style={styles.infoRow}>
                        <View style={styles.bullet} />
                        <Text style={styles.infoText}>Secure and professional access</Text>
                    </View>
                    <View style={styles.infoRow}>
                        <View style={styles.bullet} />
                        <Text style={styles.infoText}>Real-time data synchronization</Text>
                    </View>
                </View>
            </View>

            <View style={styles.footer}>
                <Text style={styles.footerText}>Version 1.0.2 • © 2026 Saaf Pakistan</Text>
            </View>
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#F8FBF8',
    },
    content: {
        flex: 1,
        paddingHorizontal: 24,
        paddingTop: 50,
    },
    header: {
        marginBottom: 45,
        alignItems: 'center',
    },
    title: {
        fontSize: 32,
        fontWeight: '800',
        color: '#1B3F22',
        textAlign: 'center',
        letterSpacing: -0.5,
    },
    subtitle: {
        fontSize: 16,
        color: '#5C7A63',
        marginTop: 12,
        textAlign: 'center',
        lineHeight: 22,
        fontWeight: '500',
    },
    optionsContainer: {
        gap: 16,
    },
    cardWrapper: {
        borderRadius: 24,
        elevation: 8,
        shadowColor: '#1B3F22',
        shadowOpacity: 0.15,
        shadowRadius: 15,
        shadowOffset: { width: 0, height: 8 },
    },
    optionCard: {
        borderRadius: 24,
        padding: 24,
        flexDirection: 'row',
        alignItems: 'center',
    },
    iconWrapper: {
        width: 60,
        height: 60,
        borderRadius: 18,
        backgroundColor: 'rgba(255, 255, 255, 0.2)',
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 18,
    },
    textWrapper: {
        flex: 1,
    },
    optionTitle: {
        fontSize: 20,
        fontWeight: 'bold',
        color: '#FFF',
        marginBottom: 6,
    },
    optionDesc: {
        fontSize: 13,
        color: 'rgba(255, 255, 255, 0.9)',
        lineHeight: 18,
        fontWeight: '500',
    },
    infoSection: {
        marginTop: 40,
        paddingHorizontal: 10,
    },
    infoRow: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 12,
    },
    bullet: {
        width: 6,
        height: 6,
        borderRadius: 3,
        backgroundColor: '#4CAF50',
        marginRight: 12,
    },
    infoText: {
        fontSize: 14,
        color: '#5C7A63',
        fontWeight: '500',
    },
    footer: {
        padding: 24,
        alignItems: 'center',
    },
    footerText: {
        fontSize: 12,
        color: '#A0B5A5',
        fontWeight: '600',
        letterSpacing: 0.5,
    },
});

export default RoleSelectionScreen;
