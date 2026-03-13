import React from 'react';
import {
    StyleSheet,
    View,
    Text,
    Image,
    TouchableOpacity,
    Dimensions,
    SafeAreaView,
    StatusBar,
} from 'react-native';

const { width, height } = Dimensions.get('window');

const WelcomeScreen = () => {
    return (
        <SafeAreaView style={styles.container}>
            <StatusBar barStyle="dark-content" backgroundColor="#F5F5F5" />

            {/* 1. Hero Image Section */}
            <View style={styles.imageContainer}>
                <Image
                    source={require('./assets/clean_park.jpg')} // Replace with your image
                    style={styles.heroImage}
                    resizeMode="cover"
                />
            </View>

            {/* 2. Content Section */}
            <View style={styles.contentBlock}>
                <Text style={styles.headline}>
                    Report Waste,{'\n'}Earn Rewards
                </Text>

                {/* 3. CTA Button */}
                <TouchableOpacity
                    style={styles.button}
                    activeOpacity={0.8}
                    onPress={() => console.log('Get Started Pressed')}
                >
                    <Text style={styles.buttonText}>Get Started</Text>
                </TouchableOpacity>

                {/* 4. Progress Dots */}
                <View style={styles.dotsContainer}>
                    <View style={[styles.dot, styles.activeDot]} />
                    <View style={styles.dot} />
                    <View style={styles.dot} />
                </View>
            </View>
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#F5F5F5',
    },
    imageContainer: {
        marginTop: 20, // Padding from top safe area
        width: width,
        height: 400,
        alignItems: 'center',
    },
    heroImage: {
        width: '100%',
        height: '100%',
        borderRadius: 24, // As per specs
    },
    contentBlock: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        paddingHorizontal: 20,
    },
    headline: {
        // fontFamily: 'Montserrat-Bold', // Temporarily commented out until font is linked
        fontSize: 32,
        color: '#333333',
        textAlign: 'center',
        letterSpacing: 0.5,
        marginBottom: 40,
    },
    button: {
        width: 270,
        height: 56,
        backgroundColor: '#4CAF50',
        borderRadius: 12,
        justifyContent: 'center',
        alignItems: 'center',
        // Shadow for #4CAF50 at 20% opacity
        shadowColor: '#4CAF50',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.2,
        shadowRadius: 8,
        elevation: 5, // Android shadow
    },
    buttonText: {
        // fontFamily: 'Montserrat-SemiBold', // Temporarily commented out until font is linked
        fontSize: 18,
        color: '#FFFFFF',
    },
    dotsContainer: {
        flexDirection: 'row',
        marginTop: 40,
        alignItems: 'center',
    },
    dot: {
        width: 10,
        height: 10,
        borderRadius: 5,
        backgroundColor: '#FFFFFF',
        marginHorizontal: 6,
    },
    activeDot: {
        width: 12,
        height: 12,
        borderRadius: 6,
        backgroundColor: '#4CAF50',
    },
});

export default WelcomeScreen;
