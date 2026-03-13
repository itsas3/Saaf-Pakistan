import React, { useState } from 'react';
import {
    StyleSheet,
    View,
    Text,
    TextInput,
    TouchableOpacity,
    SafeAreaView,
    ScrollView,
    KeyboardAvoidingView,
    Platform,
    Image,
} from 'react-native';
import { Svg, Defs, LinearGradient, Stop, Rect, Path, Circle, Polyline } from 'react-native-svg';

const SignupScreen = ({ navigation }) => {
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);
    const [agreed, setAgreed] = useState(false);

    // Simple icons
    const UserIcon = () => (
        <Svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#9E9E9E" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <Path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></Path>
            <Circle cx="12" cy="7" r="4"></Circle>
        </Svg>
    );

    const CardIcon = () => (
        <Svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#9E9E9E" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <Rect x="2" y="5" width="20" height="14" rx="2" ry="2"></Rect>
            <Path d="M2 10h20"></Path>
        </Svg>
    );

    const UploadIcon = () => (
        <Svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#9E9E9E" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <Path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></Path>
            <Polyline points="17 8 12 3 7 8"></Polyline>
            <Line x1="12" y1="3" x2="12" y2="15"></Line>
        </Svg>
    );

    const MailIcon = () => (
        <Svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#9E9E9E" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <Path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></Path>
            <Polyline points="22,6 12,13 2,6"></Polyline>
        </Svg>
    );

    const PhoneIcon = () => (
        <Svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#9E9E9E" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <Path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></Path>
        </Svg>
    );

    const LockIcon = () => (
        <Svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#9E9E9E" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <Rect x="3" y="11" width="18" height="11" rx="2" ry="2"></Rect>
            <Path d="M7 11V7a5 5 0 0 1 10 0v4"></Path>
        </Svg>
    );

    const CheckIcon = () => (
        <Svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#FFF" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
            <Polyline points="20 6 9 17 4 12"></Polyline>
        </Svg>
    );

    // Line equivalent
    const Line = (props) => (
        <Path d={`M${props.x1} ${props.y1} L${props.x2} ${props.y2}`} stroke={props.stroke || "#9E9E9E"} strokeWidth={props.strokeWidth || "2"} strokeLinecap="round" />
    );

    return (
        <SafeAreaView style={styles.container}>
            <KeyboardAvoidingView
                behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
                style={styles.flex}
            >
                <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
                    {/* Header Section */}
                    <View style={styles.header}>
                        <Image
                            source={require('./assets/icon_new.jpg')}
                            style={{ width: 110, height: 110 }}
                            resizeMode="contain"
                        />
                        <Text style={styles.title}>Create Your Account</Text>
                        <Text style={styles.subtitle}>Join Saaf Pakistan and help keep your city clean.</Text>
                    </View>

                    {/* Input Section */}
                    <View style={styles.form}>
                        {/* Full Name */}
                        <View style={styles.inputContainer}>
                            <View style={styles.iconWrap}><UserIcon /></View>
                            <TextInput
                                style={styles.input}
                                placeholder="Full Name"
                                placeholderTextColor="#9E9E9E"
                            />
                        </View>

                        {/* CNIC */}
                        <View style={styles.inputContainer}>
                            <View style={styles.iconWrap}><CardIcon /></View>
                            <TextInput
                                style={styles.input}
                                placeholder="CNIC (e.g., 12345-1234567-1)"
                                placeholderTextColor="#9E9E9E"
                                keyboardType="numeric"
                            />
                        </View>

                        {/* Upload CNIC Image */}
                        <TouchableOpacity style={styles.uploadContainer} activeOpacity={0.7}>
                            <View style={styles.iconWrap}><UploadIcon /></View>
                            <Text style={styles.uploadText}>Upload image of CNIC</Text>
                        </TouchableOpacity>

                        {/* Email */}
                        <View style={styles.inputContainer}>
                            <View style={styles.iconWrap}><MailIcon /></View>
                            <TextInput
                                style={styles.input}
                                placeholder="Email Address"
                                placeholderTextColor="#9E9E9E"
                                keyboardType="email-address"
                                autoCapitalize="none"
                            />
                        </View>

                        {/* Phone Number */}
                        <View style={styles.inputContainer}>
                            <View style={styles.iconWrap}><PhoneIcon /></View>
                            <TextInput
                                style={styles.input}
                                placeholder="Phone Number"
                                placeholderTextColor="#9E9E9E"
                                keyboardType="phone-pad"
                            />
                        </View>

                        {/* Password */}
                        <View style={styles.inputContainer}>
                            <View style={styles.iconWrap}><LockIcon /></View>
                            <TextInput
                                style={styles.input}
                                placeholder="Password"
                                placeholderTextColor="#9E9E9E"
                                secureTextEntry={!showPassword}
                            />
                            <TouchableOpacity onPress={() => setShowPassword(!showPassword)} style={styles.toggleBtn}>
                                <Text style={styles.toggleText}>
                                    {showPassword ? 'HIDE' : 'SHOW'}
                                </Text>
                            </TouchableOpacity>
                        </View>

                        {/* Confirm Password */}
                        <View style={styles.inputContainer}>
                            <View style={styles.iconWrap}><LockIcon /></View>
                            <TextInput
                                style={styles.input}
                                placeholder="Confirm Password"
                                placeholderTextColor="#9E9E9E"
                                secureTextEntry={!showConfirmPassword}
                            />
                            <TouchableOpacity onPress={() => setShowConfirmPassword(!showConfirmPassword)} style={styles.toggleBtn}>
                                <Text style={styles.toggleText}>
                                    {showConfirmPassword ? 'HIDE' : 'SHOW'}
                                </Text>
                            </TouchableOpacity>
                        </View>

                        {/* Terms & Conditions Checkbox */}
                        <TouchableOpacity
                            style={styles.checkboxContainer}
                            activeOpacity={0.8}
                            onPress={() => setAgreed(!agreed)}
                        >
                            <View style={[styles.checkbox, agreed && styles.checkboxChecked]}>
                                {agreed && <CheckIcon />}
                            </View>
                            <Text style={styles.checkboxText}>
                                I agree to the <Text style={styles.linkText}>Terms & Conditions</Text> and <Text style={styles.linkText}>Privacy Policy</Text>
                            </Text>
                        </TouchableOpacity>

                        {/* Create Account Button */}
                        <TouchableOpacity activeOpacity={0.8}>
                            <View style={styles.primaryButton}>
                                <Text style={styles.primaryButtonText}>Create Account</Text>
                            </View>
                        </TouchableOpacity>
                    </View>

                    {/* Social Login Section */}
                    <View style={styles.socialSection}>
                        <TouchableOpacity style={[styles.socialButton, { marginBottom: 15 }]} activeOpacity={0.8}>
                            <Svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                                <Path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4" />
                                <Path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
                                <Path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05" />
                                <Path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" />
                            </Svg>
                            <Text style={styles.socialText}>Continue with Google</Text>
                            <View style={{ width: 24 }} />
                        </TouchableOpacity>

                        <TouchableOpacity style={styles.socialButton} activeOpacity={0.8}>
                            <Svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                                <Path d="M17.05 16.57c-.1.35-.38.99-1.04 1.95-.69.99-1.37 1.83-1.68 2.22-.57.75-1.12 1.14-1.63 1.14-.3 0-.75-.14-1.34-.43-.59-.28-1.13-.43-1.61-.43-.53 0-1.1.15-1.72.44-.61.29-1.07.44-1.36.44-.54 0-1.11-.4-1.7-1.2-.64-.86-1.32-1.99-2.06-3.38v-.03c-.76-1.42-1.38-2.84-1.84-4.25-.47-1.42-.7-2.73-.7-3.95 0-1.64.44-3.03 1.33-4.15.89-1.13 2.04-1.69 3.45-1.69.75 0 1.55.25 2.39.75.83.49 1.32.74 1.48.74.19 0 .76-.29 1.7-.86.95-.57 1.83-.85 2.64-.85h.06c1.23.01 2.28.37 3.12 1.07.85.71 1.44 1.59 1.78 2.66-1.2.62-1.79 1.5-1.78 2.62 0 .97.35 1.78 1.05 2.44.7.67 1.5 1.05 2.42 1.16-.36 1.08-.85 2.07-1.48 2.97h-.01zM11.96 4.79C11.97 3.65 12.39 2.66 13.2 1.8c.81-.85 1.79-1.3 2.94-1.36.03 1.12-.37 2.1-.19 2.97-.81.86-1.79 1.3-2.92 1.34L11.96 4.79z" fill="#000000" />
                            </Svg>
                            <Text style={styles.socialText}>Continue with Apple</Text>
                            <View style={{ width: 24 }} />
                        </TouchableOpacity>
                    </View>

                    {/* Footer Section */}
                    <View style={styles.footer}>
                        <Text style={styles.footerText}>Already have an account? </Text>
                        <TouchableOpacity onPress={() => navigation?.navigate('Login')}>
                            <Text style={styles.loginText}>Login</Text>
                        </TouchableOpacity>
                    </View>

                </ScrollView>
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
    },
    scrollContent: {
        paddingHorizontal: 25,
        paddingBottom: 40,
    },
    header: {
        alignItems: 'center',
        marginTop: 40,
        marginBottom: 30,
    },
    title: {
        fontSize: 26,
        fontWeight: 'bold',
        color: '#134e2a',
        marginTop: 15,
    },
    subtitle: {
        fontSize: 14,
        color: '#757575',
        marginTop: 8,
        textAlign: 'center',
        paddingHorizontal: 20,
        lineHeight: 20,
    },
    form: {
        width: '100%',
    },
    inputContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#F5F5F5',
        borderRadius: 12,
        paddingHorizontal: 15,
        marginBottom: 15,
        height: 55,
        borderWidth: 1,
        borderColor: '#EFEFEF',
    },
    uploadContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#F5F5F5',
        borderRadius: 12,
        paddingHorizontal: 15,
        marginBottom: 15,
        height: 55,
        borderWidth: 1,
        borderColor: '#4CAF50',
        borderStyle: 'dashed',
    },
    iconWrap: {
        marginRight: 10,
    },
    input: {
        flex: 1,
        color: '#333',
        fontSize: 16,
    },
    uploadText: {
        color: '#757575',
        fontSize: 16,
    },
    toggleBtn: {
        padding: 5,
    },
    toggleText: {
        color: '#4CAF50',
        fontWeight: 'bold',
        fontSize: 12,
    },
    checkboxContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 25,
        marginTop: 5,
        paddingRight: 10,
    },
    checkbox: {
        width: 22,
        height: 22,
        borderRadius: 6,
        borderWidth: 2,
        borderColor: '#4CAF50',
        marginRight: 12,
        justifyContent: 'center',
        alignItems: 'center',
    },
    checkboxChecked: {
        backgroundColor: '#4CAF50',
    },
    checkboxText: {
        color: '#757575',
        fontSize: 13,
        flex: 1,
    },
    linkText: {
        color: '#4CAF50',
        fontWeight: 'bold',
    },
    primaryButton: {
        height: 55,
        borderRadius: 12,
        backgroundColor: '#4CAF50',
        justifyContent: 'center',
        alignItems: 'center',
        elevation: 2,
        shadowColor: '#4CAF50',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 5,
    },
    primaryButtonText: {
        color: '#FFF',
        fontSize: 18,
        fontWeight: 'bold',
    },
    socialSection: {
        marginTop: 25,
    },
    socialButton: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        borderWidth: 1,
        borderColor: '#E0E0E0',
        backgroundColor: '#FFF',
        borderRadius: 12,
        height: 55,
        paddingHorizontal: 20,
        elevation: 1,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.05,
        shadowRadius: 2,
    },
    socialText: {
        fontSize: 16,
        color: '#333',
        fontWeight: '500',
    },
    footer: {
        flexDirection: 'row',
        justifyContent: 'center',
        marginTop: 30,
    },
    footerText: {
        color: '#757575',
        fontSize: 15,
    },
    loginText: {
        color: '#4CAF50',
        fontSize: 15,
        fontWeight: 'bold',
    },
});

export default SignupScreen;
