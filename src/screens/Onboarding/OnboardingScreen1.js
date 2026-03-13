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
// import Icon from 'react-native-vector-icons/MaterialCommunityIcons';

const { width } = Dimensions.get('window');

const OnboardingScreen = ({ navigation }) => {
    return (
        <SafeAreaView style={styles.container}>
            <StatusBar barStyle="dark-content" backgroundColor="#F5F5F5" />

            {/* Header */}
            <View style={styles.header}>
                <TouchableOpacity onPress={() => navigation?.replace('RoleSelection')}>
                    <Text style={styles.skipText}>Skip</Text>
                </TouchableOpacity>
            </View>

            {/* Illustration */}
            <View style={styles.illustrationContainer}>
                <Image
                    source={require('./assets/reporting_illustration.png')}
                    style={styles.image}
                    resizeMode="contain"
                />
            </View>

            {/* Text Content */}
            <View style={styles.contentContainer}>
                <Text style={styles.title}>Report Waste Easily</Text>

                <Text style={styles.description}>
                    Snap a photo of illegal dumping spots and help keep your city clean.
                    Your report is sent directly to local authorities with GPS location.
                </Text>
            </View>

            {/* Footer */}
            <View style={styles.footer}>

                {/* Pagination */}
                <View style={styles.pagination}>
                    <View style={[styles.dot, styles.activeDot]} />
                    <View style={styles.dot} />
                    <View style={styles.dot} />
                </View>

                {/* Next Button */}
                <TouchableOpacity
                    style={styles.nextButton}
                    activeOpacity={0.9}
                    onPress={() => navigation?.navigate('Onboarding2')}
                >
                    <Text style={styles.buttonText}>Next</Text>
                    {/* <Icon name="arrow-right" size={20} color="#FFF" /> */}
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

    activeDot: {
        width: 22,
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

export default OnboardingScreen;
