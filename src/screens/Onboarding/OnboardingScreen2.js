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

const OnboardingScreen2 = ({ navigation }) => {
    return (
        <SafeAreaView style={styles.container}>
            <StatusBar barStyle="dark-content" backgroundColor="#F5F5F5" />

            {/* Top Header - Skip Button */}
            <View style={styles.header}>
                <TouchableOpacity onPress={() => navigation?.replace('RoleSelection')}>
                    <Text style={styles.skipText}>Skip</Text>
                </TouchableOpacity>
            </View>

            {/* Illustration Section: City Map & Municipal Truck */}
            <View style={styles.illustrationContainer}>
                {/* Replace with your local asset path */}
                <Image
                    source={require('./assets/authorities_map.png')}
                    style={styles.image}
                    resizeMode="contain"
                />
            </View>

            {/* Content Section */}
            <View style={styles.contentContainer}>
                <Text style={styles.title}>Authorities Take Action</Text>
                <Text style={styles.description}>
                    Your waste report is sent to local authorities with GPS location so
                    they can quickly respond and clean the area.
                </Text>
            </View>

            {/* Footer Section - Pagination & Button */}
            <View style={styles.footer}>
                {/* Page Indicator Dots: Second Dot Active (Pill Shape) */}
                <View style={styles.pagination}>
                    <View style={styles.dot} />
                    <View style={[styles.dot, styles.activePill]} />
                    <View style={styles.dot} />
                </View>

                {/* Primary Action Button */}
                <TouchableOpacity
                    style={styles.nextButton}
                    activeOpacity={0.8}
                    onPress={() => navigation?.navigate('Onboarding3')}
                >
                    <Text style={styles.buttonText}>Next</Text>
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
        color: '#1B5E20',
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
        backgroundColor: '#4CAF50',
    },

    nextButton: {
        width: width * 0.8,
        backgroundColor: '#4CAF50',
        paddingVertical: 16,
        borderRadius: 14,
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        gap: 8,

        elevation: 5,
        shadowColor: '#000',
        shadowOpacity: 0.2,
        shadowRadius: 6,
        shadowOffset: { width: 0, height: 3 },
    },

    buttonText: {
        color: '#FFF',
        fontSize: 18,
        fontWeight: 'bold',
    },

});

export default OnboardingScreen2;
