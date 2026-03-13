import React from 'react';
import {
    StyleSheet,
    View,
    Text,
    SafeAreaView,
    TouchableOpacity,
    StatusBar,
} from 'react-native';
import { Svg, Circle, Polyline, Path } from 'react-native-svg';

const SuccessIcon = () => (
    <Svg width="100" height="100" viewBox="0 0 100 100" fill="none">
        <Circle cx="50" cy="50" r="48" fill="#E8F5E9" />
        <Circle cx="50" cy="50" r="38" fill="#4CAF50" />
        <Polyline points="30 50 45 65 70 35" stroke="#FFF" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />
    </Svg>
);

const LeafDecoration = () => (
    <Svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#C8E6C9" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <Path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z"></Path>
        <Path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12"></Path>
    </Svg>
);

const SuccessScreen = ({ navigation }) => {
    return (
        <SafeAreaView style={styles.container}>
            <StatusBar barStyle="dark-content" backgroundColor="#FFF" />

            <View style={styles.content}>

                {/* Decorative Elements */}
                <View style={styles.leafTopRight}>
                    <LeafDecoration />
                </View>
                <View style={styles.leafBottomLeft}>
                    <LeafDecoration />
                </View>

                {/* Main Success Content */}
                <View style={styles.centerContent}>
                    <View style={styles.iconWrapper}>
                        <SuccessIcon />
                    </View>

                    <Text style={styles.title}>Thank You!</Text>
                    <Text style={styles.subtitle}>
                        Your report has been successfully submitted to the local authorities.
                    </Text>

                    <View style={styles.pointsCard}>
                        <Text style={styles.pointsTitle}>Reward Earned</Text>
                        <Text style={styles.pointsValue}>+20 Points</Text>
                        <Text style={styles.pointsSubtitle}>You're helping keep Saaf Pakistan!</Text>
                    </View>
                </View>

                {/* Bottom Action */}
                <View style={styles.bottomSection}>
                    <TouchableOpacity
                        style={styles.homeButton}
                        activeOpacity={0.8}
                        onPress={() => navigation?.navigate('Home')}
                    >
                        <Text style={styles.homeButtonText}>Back to Home</Text>
                    </TouchableOpacity>
                </View>

            </View>
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#FFF',
    },
    content: {
        flex: 1,
        justifyContent: 'space-between',
        padding: 20,
        position: 'relative',
    },
    leafTopRight: {
        position: 'absolute',
        top: 40,
        right: 20,
        transform: [{ rotate: '45deg' }],
        opacity: 0.6,
    },
    leafBottomLeft: {
        position: 'absolute',
        bottom: 150,
        left: 20,
        transform: [{ rotate: '-135deg' }],
        opacity: 0.6,
    },
    centerContent: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    iconWrapper: {
        marginBottom: 30,
        shadowColor: '#4CAF50',
        shadowOffset: { width: 0, height: 10 },
        shadowOpacity: 0.2,
        shadowRadius: 20,
        elevation: 10,
    },
    title: {
        fontSize: 32,
        fontWeight: 'bold',
        color: '#333',
        marginBottom: 10,
    },
    subtitle: {
        fontSize: 16,
        color: '#757575',
        textAlign: 'center',
        paddingHorizontal: 20,
        lineHeight: 24,
        marginBottom: 40,
    },
    pointsCard: {
        backgroundColor: '#F5F5F5',
        borderRadius: 16,
        padding: 20,
        alignItems: 'center',
        width: '100%',
        borderWidth: 1,
        borderColor: '#EFEFEF',
    },
    pointsTitle: {
        fontSize: 14,
        color: '#757575',
        fontWeight: '600',
        textTransform: 'uppercase',
        marginBottom: 5,
    },
    pointsValue: {
        fontSize: 28,
        fontWeight: 'bold',
        color: '#4CAF50',
        marginBottom: 5,
    },
    pointsSubtitle: {
        fontSize: 13,
        color: '#9E9E9E',
    },
    bottomSection: {
        paddingBottom: 20,
    },
    homeButton: {
        height: 60,
        backgroundColor: '#4CAF50',
        borderRadius: 16,
        justifyContent: 'center',
        alignItems: 'center',
        elevation: 3,
        shadowColor: '#4CAF50',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 6,
    },
    homeButtonText: {
        color: '#FFF',
        fontSize: 18,
        fontWeight: 'bold',
    },
});

export default SuccessScreen;
