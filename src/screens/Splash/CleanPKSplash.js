import React, { useEffect, useRef } from 'react';
import {
    StyleSheet,
    View,
    Text,
    Animated,
    StatusBar,
    Image,
    SafeAreaView,
} from 'react-native';

const CleanPKSplash = ({ onFinish }) => {
    // Animation values
    const logoOpacity = useRef(new Animated.Value(0)).current;
    const logoScale = useRef(new Animated.Value(0.3)).current; // Start small for pop effect
    const taglineOpacity = useRef(new Animated.Value(0)).current;

    useEffect(() => {
        // 1. Logo Animation (Immediate appearance with spring)
        Animated.parallel([
            Animated.timing(logoOpacity, {
                toValue: 1,
                duration: 600,
                useNativeDriver: true,
            }),
            Animated.spring(logoScale, {
                toValue: 1,
                friction: 6, // Controls bounce
                tension: 40,
                useNativeDriver: true,
            }),
        ]).start();

        // 2. Tagline Animation (Appears 1 second later as per video)
        Animated.timing(taglineOpacity, {
            toValue: 1,
            duration: 800,
            delay: 1000, // Exact 1s delay
            useNativeDriver: true,
        }).start();

        // 3. Transition to next screen
        const timer = setTimeout(() => {
            if (onFinish) {
                onFinish();
            }
        }, 2800); // 1000ms delay + 800ms duration + 1000ms pause

        return () => clearTimeout(timer);
    }, [onFinish, logoOpacity, logoScale, taglineOpacity]);

    return (
        <SafeAreaView style={styles.container}>
            <StatusBar barStyle="dark-content" backgroundColor="#FFFFFF" />

            <View style={styles.content}>
                {/* Animated App Logo */}
                <Animated.View
                    style={{
                        opacity: logoOpacity,
                        transform: [{ scale: logoScale }],
                    }}>
                    <Image
                        source={require('./assets/saaf_pakistan_logo.png')}
                        style={styles.logo}
                        resizeMode="contain"
                    />
                </Animated.View>

                {/* Animated Tagline */}
                <Animated.View style={[styles.taglineGap, { opacity: taglineOpacity }]}>
                    <Text style={styles.taglineText}>Clean Streets Start Here</Text>
                </Animated.View>
            </View>
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#FFFFFF', // Solid white background as requested
    },
    content: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    logo: {
        width: 300, // Increased to match the requested visual scale
        height: 300,
        borderRadius: 60, // Adjusted proportionately
    },
    taglineGap: {
        marginTop: 5, // Spacing between logo and text
    },
    taglineText: {
        // fontFamily: 'Montserrat-Medium', // Temporarily commented out until Montserrat is linked
        fontSize: 22,
        color: '#555555', // Greyish text for a clean look
        fontWeight: '500',
        textAlign: 'center',
    },
});

export default CleanPKSplash;
