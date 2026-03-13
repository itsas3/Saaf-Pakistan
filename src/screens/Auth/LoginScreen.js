import React, { useState } from 'react';
import {
    StyleSheet,
    View,
    Text,
    TextInput,
    TouchableOpacity,
    SafeAreaView,
    Image,
    Dimensions,
    KeyboardAvoidingView,
    Platform,
} from 'react-native';
import { Svg, Defs, LinearGradient, Stop, Rect, Path } from 'react-native-svg';
// import LinearGradient from 'react-native-linear-gradient';
// import Icon from 'react-native-vector-icons/MaterialCommunityIcons';

const { width } = Dimensions.get('window');

const LoginScreen = ({ navigation }) => {
    const [showPassword, setShowPassword] = useState(false);

    return (
        <SafeAreaView style={styles.container}>
            <KeyboardAvoidingView
                behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
                style={styles.flex}
            >
                {/* Header Section */}
                <View style={styles.header}>
                    <Image
                        source={require('./assets/icon_new.jpg')}
                        style={{ width: 140, height: 140 }}
                        resizeMode="contain"
                    />
                    <View style={{ height: 15 }} />
                    <Text style={styles.appName}>Saaf Pakistan</Text>
                    <Text style={styles.tagline}>Helping citizens keep their city clean</Text>
                </View>

                {/* Input Section */}
                <View style={styles.form}>
                    <View style={styles.inputContainer}>
                        <TextInput
                            style={styles.input}
                            placeholder="Email or Phone Number"
                            placeholderTextColor="#9E9E9E"
                        />
                    </View>

                    <View style={styles.inputContainer}>
                        <TextInput
                            style={styles.input}
                            placeholder="Password"
                            placeholderTextColor="#9E9E9E"
                            secureTextEntry={!showPassword}
                        />
                        <TouchableOpacity onPress={() => setShowPassword(!showPassword)}>
                            <Text style={{ color: '#757575', fontWeight: 'bold' }}>
                                {showPassword ? 'HIDE' : 'SHOW'}
                            </Text>
                            {/* <Icon name={showPassword ? 'eye-off' : 'eye'} size={22} color="#757575" /> */}
                        </TouchableOpacity>
                    </View>

                    <TouchableOpacity style={styles.forgotBtn}>
                        <Text style={styles.forgotText}>Forgot Password?</Text>
                    </TouchableOpacity>

                    {/* Login Button */}
                    <TouchableOpacity activeOpacity={0.8} onPress={() => navigation?.navigate('Home')}>
                        <View style={[styles.loginButton, { backgroundColor: '#4CAF50' }]}>
                            <Text style={styles.loginButtonText}>Login</Text>
                        </View>
                    </TouchableOpacity>
                </View>

                {/* Social Login Section */}
                <View style={styles.socialSection}>
                    <TouchableOpacity style={styles.socialButton} activeOpacity={0.8}>
                        {/* Google Icon SVG */}
                        <Svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                            <Path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4" />
                            <Path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
                            <Path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05" />
                            <Path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" />
                        </Svg>

                        <Text style={styles.socialText}>Continue with Google</Text>

                        {/* Apple Icon SVG */}
                        <Svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                            <Path d="M17.05 16.57c-.1.35-.38.99-1.04 1.95-.69.99-1.37 1.83-1.68 2.22-.57.75-1.12 1.14-1.63 1.14-.3 0-.75-.14-1.34-.43-.59-.28-1.13-.43-1.61-.43-.53 0-1.1.15-1.72.44-.61.29-1.07.44-1.36.44-.54 0-1.11-.4-1.7-1.2-.64-.86-1.32-1.99-2.06-3.38v-.03c-.76-1.42-1.38-2.84-1.84-4.25-.47-1.42-.7-2.73-.7-3.95 0-1.64.44-3.03 1.33-4.15.89-1.13 2.04-1.69 3.45-1.69.75 0 1.55.25 2.39.75.83.49 1.32.74 1.48.74.19 0 .76-.29 1.7-.86.95-.57 1.83-.85 2.64-.85h.06c1.23.01 2.28.37 3.12 1.07.85.71 1.44 1.59 1.78 2.66-1.2.62-1.79 1.5-1.78 2.62 0 .97.35 1.78 1.05 2.44.7.67 1.5 1.05 2.42 1.16-.36 1.08-.85 2.07-1.48 2.97h-.01zM11.96 4.79C11.97 3.65 12.39 2.66 13.2 1.8c.81-.85 1.79-1.3 2.94-1.36.03 1.12-.37 2.1-.19 2.97-.81.86-1.79 1.3-2.92 1.34L11.96 4.79z" fill="#000000" />
                        </Svg>
                    </TouchableOpacity>
                </View>

                {/* Footer Section */}
                <View style={styles.footer}>
                    <Text style={styles.footerText}>Don't have an account? </Text>
                    <TouchableOpacity onPress={() => navigation?.navigate('Signup')}>
                        <Text style={styles.signUpText}>Sign Up</Text>
                    </TouchableOpacity>
                </View>
            </KeyboardAvoidingView>
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#FFFFFF',
    },
    flex: {
        flex: 1,
        paddingHorizontal: 25,
    },
    header: {
        alignItems: 'center',
        marginTop: 60,
        marginBottom: 40,
    },
    logo: {
        width: 110,
        height: 110,
        marginBottom: 15,
        borderRadius: 20,
    },
    appName: {
        fontSize: 28,
        fontWeight: 'bold',
        color: '#134e2a', // Darker green to match screenshot
    },
    tagline: {
        fontSize: 14,
        color: '#757575',
        marginTop: 5,
    },
    form: {
        width: '100%',
    },
    inputContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#FFFFFF', // White background
        borderRadius: 12, // Slightly less rounded
        paddingHorizontal: 15,
        marginBottom: 15,
        height: 55,
        borderWidth: 1,
        borderColor: '#E0E0E0',
        elevation: 2, // Shadow for 3D effect
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 3,
    },
    input: {
        flex: 1,
        color: '#333',
        fontSize: 16,
    },
    forgotBtn: {
        alignSelf: 'flex-end',
        marginBottom: 25,
    },
    forgotText: {
        color: '#2b7bc4', // Matching blue
        fontSize: 14,
        fontWeight: '500',
    },
    loginButton: {
        height: 55,
        borderRadius: 12,
        backgroundColor: '#5db05e', // Matching vibrant green
        justifyContent: 'center',
        alignItems: 'center',
        elevation: 4,
        shadowColor: '#4CAF50',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 5,
    },
    loginButtonText: {
        color: '#FFF',
        fontSize: 18,
        fontWeight: 'bold',
    },
    socialSection: {
        marginTop: 30,
    },
    socialButton: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        borderWidth: 1,
        borderColor: '#5db05e',
        backgroundColor: '#f6fdf6', // Very light green tint
        borderRadius: 12,
        height: 55,
        paddingHorizontal: 20,
    },
    socialText: {
        fontSize: 16,
        color: '#333',
        fontWeight: '500',
    },
    footer: {
        flexDirection: 'row',
        justifyContent: 'center',
        marginTop: 'auto',
        marginBottom: 30,
    },
    footerText: {
        color: '#757575',
        fontSize: 15,
    },
    signUpText: {
        color: '#2b7bc4',
        fontSize: 15,
        fontWeight: 'bold',
    },
});

export default LoginScreen;
