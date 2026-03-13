import React, { useState } from 'react';
import {
    StyleSheet,
    View,
    Text,
    SafeAreaView,
    TextInput,
    TouchableOpacity,
    ScrollView,
    StatusBar,
    KeyboardAvoidingView,
    Platform,
} from 'react-native';
import { Svg, Path, Line, Polyline, Circle } from 'react-native-svg';
import LinearGradient from 'react-native-linear-gradient';

const BackIcon = () => (
    <Svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#FFF" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
        <Path d="M19 12H5M12 19l-7-7 7-7" />
    </Svg>
);

const AdminDefectReportScreen = ({ navigation }) => {
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [steps, setSteps] = useState('');

    return (
        <SafeAreaView style={styles.container}>
            <StatusBar barStyle="light-content" backgroundColor="#1B3F22" />
            <KeyboardAvoidingView
                behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
                style={{ flex: 1 }}
            >
                <LinearGradient
                    colors={['#1B3F22', '#2E7D32']}
                    style={styles.headerGradient}
                >
                    <View style={styles.header}>
                        <TouchableOpacity style={styles.backButton} onPress={() => navigation?.goBack()}>
                            <BackIcon />
                        </TouchableOpacity>
                        <Text style={styles.headerTitle}>System Support</Text>
                        <View style={{ width: 40 }} />
                    </View>
                </LinearGradient>

                <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
                    <View style={styles.infoBox}>
                        <View style={styles.infoIconWrapper}>
                            <Svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#1B3F22" strokeWidth="2.5">
                                <Path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                            </Svg>
                        </View>
                        <View style={{ flex: 1 }}>
                            <Text style={styles.infoTitle}>Help us improve</Text>
                            <Text style={styles.infoText}>
                                Report bugs or technical glitches directly to our development team.
                            </Text>
                        </View>
                    </View>

                    <View style={styles.formCard}>
                        {/* Defect Title */}
                        <View style={styles.inputGroup}>
                            <Text style={styles.label}>Defect Title</Text>
                            <TextInput
                                style={styles.input}
                                value={title}
                                onChangeText={setTitle}
                                placeholder="Short summary of the issue"
                                placeholderTextColor="#A0B5A5"
                            />
                        </View>

                        {/* Module & Priority */}
                        <View style={styles.row}>
                            <View style={[styles.inputGroup, { flex: 1, marginRight: 12 }]}>
                                <Text style={styles.label}>Module</Text>
                                <View style={styles.pickerMock}>
                                    <Text style={styles.pickerText}>Dashboard</Text>
                                    <Svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#5C7A63" strokeWidth="2">
                                        <Path d="M6 9l6 6 6-6" />
                                    </Svg>
                                </View>
                            </View>
                            <View style={[styles.inputGroup, { flex: 1 }]}>
                                <Text style={styles.label}>Priority</Text>
                                <View style={styles.pickerMock}>
                                    <View style={[styles.priorityDot, { backgroundColor: '#FF9800' }]} />
                                    <Text style={styles.pickerText}>Medium</Text>
                                </View>
                            </View>
                        </View>

                        {/* Description */}
                        <View style={styles.inputGroup}>
                            <Text style={styles.label}>Issue Description</Text>
                            <TextInput
                                style={[styles.input, styles.textArea]}
                                value={description}
                                onChangeText={setDescription}
                                placeholder="Describe what happened..."
                                placeholderTextColor="#A0B5A5"
                                multiline
                            />
                        </View>

                        {/* Steps to Reproduce */}
                        <View style={styles.inputGroup}>
                            <Text style={styles.label}>Steps to Reproduce</Text>
                            <TextInput
                                style={[styles.input, styles.textArea]}
                                value={steps}
                                onChangeText={setSteps}
                                placeholder="How can we find this bug?"
                                placeholderTextColor="#A0B5A5"
                                multiline
                            />
                        </View>

                        {/* Upload Mock */}
                        <TouchableOpacity style={styles.uploadBtn}>
                            <LinearGradient
                                colors={['#F0F7F1', '#E8F5E9']}
                                style={styles.uploadGradient}
                            >
                                <Svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#2E7D32" strokeWidth="2">
                                    <Path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" /><Path d="M17 8l-5-5-5 5" /><Line x1="12" y1="3" x2="12" y2="15" />
                                </Svg>
                                <Text style={styles.uploadText}>Attach Screenshot</Text>
                            </LinearGradient>
                        </TouchableOpacity>

                        <View style={styles.actions}>
                            <TouchableOpacity
                                style={styles.submitBtn}
                                onPress={() => {
                                    alert('Issue reported successfully!');
                                    navigation?.goBack();
                                }}
                            >
                                <LinearGradient
                                    colors={['#4CAF50', '#2E7D32']}
                                    start={{ x: 0, y: 0 }}
                                    end={{ x: 1, y: 0 }}
                                    style={styles.submitGradient}
                                >
                                    <Text style={styles.submitText}>Submit Support Ticket</Text>
                                </LinearGradient>
                            </TouchableOpacity>
                        </View>

                        <TouchableOpacity
                            style={styles.cancelBtn}
                            onPress={() => navigation?.goBack()}
                        >
                            <Text style={styles.cancelText}>Discard Draft</Text>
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
        backgroundColor: '#F8FBF8',
    },
    headerGradient: {
        paddingBottom: 20,
        borderBottomLeftRadius: 24,
        borderBottomRightRadius: 24,
    },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: 20,
        paddingVertical: 15,
    },
    backButton: {
        width: 40,
        height: 40,
        borderRadius: 12,
        backgroundColor: 'rgba(255,255,255,0.2)',
        justifyContent: 'center',
        alignItems: 'center',
    },
    headerTitle: {
        fontSize: 20,
        fontWeight: '800',
        color: '#FFF',
    },
    scrollContent: {
        padding: 24,
    },
    infoBox: {
        backgroundColor: '#E8F5E9',
        padding: 18,
        borderRadius: 20,
        marginBottom: 24,
        flexDirection: 'row',
        alignItems: 'flex-start',
        borderWidth: 1,
        borderColor: '#C8E6C9',
    },
    infoIconWrapper: {
        width: 36,
        height: 36,
        borderRadius: 12,
        backgroundColor: 'rgba(27, 63, 34, 0.1)',
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 15,
    },
    infoTitle: {
        fontSize: 15,
        fontWeight: '800',
        color: '#1B3F22',
    },
    infoText: {
        color: '#5C7A63',
        fontSize: 13,
        lineHeight: 18,
        marginTop: 2,
        fontWeight: '500',
    },
    formCard: {
        backgroundColor: '#FFF',
        padding: 24,
        borderRadius: 28,
        elevation: 4,
        shadowColor: '#1B3F22',
        shadowOpacity: 0.08,
        shadowRadius: 15,
        shadowOffset: { width: 0, height: 8 },
    },
    inputGroup: {
        marginBottom: 20,
    },
    label: {
        fontSize: 14,
        fontWeight: '700',
        color: '#1B3F22',
        marginBottom: 8,
        marginLeft: 4,
    },
    input: {
        backgroundColor: '#F8FBF8',
        borderRadius: 15,
        paddingHorizontal: 16,
        paddingVertical: 14,
        fontSize: 15,
        color: '#1B3F22',
        borderWidth: 1,
        borderColor: '#E8F1E9',
        fontWeight: '500',
    },
    textArea: {
        height: 100,
        textAlignVertical: 'top',
        paddingTop: 14,
    },
    row: {
        flexDirection: 'row',
    },
    pickerMock: {
        backgroundColor: '#F8FBF8',
        borderRadius: 15,
        paddingHorizontal: 16,
        paddingVertical: 14,
        borderWidth: 1,
        borderColor: '#E8F1E9',
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
    },
    pickerText: {
        fontSize: 14,
        color: '#1B3F22',
        fontWeight: '600',
    },
    priorityDot: {
        width: 8,
        height: 8,
        borderRadius: 4,
        marginRight: 8,
    },
    uploadBtn: {
        borderRadius: 15,
        overflow: 'hidden',
        marginBottom: 30,
    },
    uploadGradient: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        paddingVertical: 16,
        borderWidth: 1,
        borderStyle: 'dashed',
        borderColor: '#4CAF50',
        borderRadius: 15,
        gap: 10,
    },
    uploadText: {
        color: '#2E7D32',
        fontWeight: '700',
        fontSize: 14,
    },
    actions: {
        marginBottom: 15,
    },
    submitBtn: {
        borderRadius: 18,
        overflow: 'hidden',
        elevation: 4,
        shadowColor: '#4CAF50',
        shadowOpacity: 0.3,
        shadowRadius: 10,
        shadowOffset: { width: 0, height: 4 },
    },
    submitGradient: {
        paddingVertical: 18,
        alignItems: 'center',
    },
    submitText: {
        color: '#FFF',
        fontWeight: '800',
        fontSize: 16,
        letterSpacing: 0.5,
    },
    cancelBtn: {
        paddingVertical: 10,
        alignItems: 'center',
    },
    cancelText: {
        color: '#A0B5A5',
        fontWeight: '700',
        fontSize: 14,
    },
});

export default AdminDefectReportScreen;
