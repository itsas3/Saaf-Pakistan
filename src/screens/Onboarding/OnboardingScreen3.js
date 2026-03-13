import React from 'react';
import {
    StyleSheet,
    View,
    Text,
    Image,
    TouchableOpacity,
    SafeAreaView,
    Dimensions,
    StatusBar,
} from 'react-native';

const { width } = Dimensions.get('window');

const OnboardingScreen3 = ({ navigation }) => {
    return (
        <SafeAreaView style={styles.container}>
            <StatusBar barStyle="dark-content" backgroundColor="#F5F5F5" />

            {/* Top Header - Skip Button */}
            <View style={styles.header}>
                <TouchableOpacity onPress={() => navigation?.replace('RoleSelection')}>
                    <Text style={styles.skipText}>Skip</Text>
                </TouchableOpacity>
            </View>

            {/* Illustration Area: Gamification & Rewards */}
            <View style={styles.illustrationContainer}>
                <Image
                    source={require('./assets/rewards_illustration.png')}
                    style={styles.image}
                    resizeMode="contain"
                />
            </View>

            {/* Text Content Area */}
            <View style={styles.contentContainer}>
                <Text style={styles.title}>Earn Rewards</Text>
                <Text style={styles.description}>
                    Earn points for verified waste reports and redeem rewards from partner
                    stores while helping keep your city clean.
                </Text>
            </View>

            {/* Footer: Pagination & CTA */}
            <View style={styles.footer}>
                <View style={styles.pagination}>
                    <View style={styles.dot} />
                    <View style={styles.dot} />
                    <View style={[styles.dot, styles.activePill]} />
                </View>

                <TouchableOpacity
                    style={styles.ctaButton}
                    activeOpacity={0.8}
                    onPress={() => navigation?.replace('RoleSelection')}
                >
                    <Text style={styles.buttonText}>Get Started</Text>
                </TouchableOpacity>
            </View>
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({

    container: {
        flex: 1,
        backgroundColor: '#F5F5F5',
    },

    header: {
        paddingHorizontal: 20,
        paddingTop: 10,
        alignItems: 'flex-end',
    },

    skipText: {
        fontSize: 15,
        color: '#757575',
        fontWeight: '600',
    },

    illustrationContainer: {
        flex: 2.2,
        justifyContent: 'center',
        alignItems: 'center',
    },

    image: {
        width: width * 0.8,
        height: width * 0.8,
    },

    contentContainer: {
        flex: 1,
        paddingHorizontal: 40,
        alignItems: 'center',
    },

    title: {
        fontSize: 26,
        fontWeight: 'bold',
        color: '#134e2a',
        textAlign: 'center',
        marginBottom: 15,
    },

    description: {
        fontSize: 16,
        color: '#616161',
        textAlign: 'center',
        lineHeight: 24,
    },

    footer: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
    },

    pagination: {
        flexDirection: 'row',
        marginBottom: 35,
    },

    dot: {
        height: 8,
        width: 8,
        borderRadius: 4,
        backgroundColor: '#CFCFCF',
        marginHorizontal: 6,
    },

    activePill: {
        width: 22,
        borderRadius: 4,
        backgroundColor: '#5db05e',
    },

    ctaButton: {
        width: width * 0.8,
        backgroundColor: '#5db05e',
        paddingVertical: 16,
        borderRadius: 14,
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        gap: 8,

        elevation: 4,
        shadowColor: '#000',
        shadowOpacity: 0.2,
        shadowRadius: 5,
        shadowOffset: { width: 0, height: 3 },
    },

    buttonText: {
        color: '#FFF',
        fontSize: 18,
        fontWeight: 'bold',
    },

});

export default OnboardingScreen3;
