import React, { useState } from 'react';
import {
    StyleSheet,
    View,
    Text,
    SafeAreaView,
    TouchableOpacity,
    Platform,
    StatusBar,
    TextInput,
    ScrollView,
} from 'react-native';
import { Svg, Polyline, Line, Circle, Path, Polygon, Rect } from 'react-native-svg';

// Icons
const BackIcon = () => (
    <Svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#FFF" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
        <Line x1="19" y1="12" x2="5" y2="12"></Line>
        <Polyline points="12 19 5 12 12 5"></Polyline>
    </Svg>
);

const ChevronDownIcon = () => (
    <Svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#9E9E9E" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <Polyline points="6 9 12 15 18 9"></Polyline>
    </Svg>
);

const MicIcon = ({ color = "#FFF", size = 28 }) => (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <Path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z"></Path>
        <Path d="M19 10v2a7 7 0 0 1-14 0v-2"></Path>
        <Line x1="12" y1="19" x2="12" y2="23"></Line>
        <Line x1="8" y1="23" x2="16" y2="23"></Line>
    </Svg>
);

const PlayIcon = () => (
    <Svg width="20" height="20" viewBox="0 0 24 24" fill="#4CAF50" stroke="#4CAF50" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <Polygon points="5 3 19 12 5 21 5 3"></Polygon>
    </Svg>
);

const TrashIcon = () => (
    <Svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#F44336" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <Polyline points="3 6 5 6 21 6"></Polyline>
        <Path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></Path>
        <Line x1="10" y1="11" x2="10" y2="17"></Line>
        <Line x1="14" y1="11" x2="14" y2="17"></Line>
    </Svg>
);

const WaveformMock = () => (
    <Svg height="30" width="100%" viewBox="0 0 200 30" preserveAspectRatio="none">
        {Array.from({ length: 30 }).map((_, i) => (
            <Line
                key={i}
                x1={i * 7} y1={15 - (Math.random() * 10 + 2)}
                x2={i * 7} y2={15 + (Math.random() * 10 + 2)}
                stroke="#4CAF50" strokeWidth="3" strokeLinecap="round"
            />
        ))}
    </Svg>
);

const AddWasteDetails = ({ navigation }) => {
    const [urgency, setUrgency] = useState('Medium');
    const [isRecording, setIsRecording] = useState(false);
    const [hasRecorded, setHasRecorded] = useState(false);
    const [wasteTypeVisible, setWasteTypeVisible] = useState(false);
    const [selectedWasteType, setSelectedWasteType] = useState('Select Waste Type');

    const wasteTypes = ['Illegal Dump', 'Overflowing Bin', 'Construction Waste', 'Plastic Waste', 'Hazardous Waste'];

    const handleRecord = () => {
        if (!hasRecorded) {
            setIsRecording(true);
            setTimeout(() => {
                setIsRecording(false);
                setHasRecorded(true);
            }, 2000); // Simulate 2-second recording
        }
    };

    const handleDeleteRecording = () => {
        setHasRecorded(false);
    };

    return (
        <SafeAreaView style={styles.container}>
            <StatusBar barStyle="light-content" backgroundColor="#4CAF50" />

            {/* Header */}
            <View style={styles.header}>
                <TouchableOpacity style={styles.backButton} onPress={() => navigation?.goBack()} activeOpacity={0.7}>
                    <BackIcon />
                </TouchableOpacity>
                <Text style={styles.headerTitle}>Add Waste Details</Text>
                <View style={styles.headerPlaceholder} />
            </View>

            <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
                <Text style={styles.helperText}>
                    You can add details about the waste or simply record a voice note. All fields are optional.
                </Text>

                {/* Waste Type Dropdown (Mock) */}
                <View style={styles.inputGroup}>
                    <Text style={styles.label}>Waste Type</Text>
                    <TouchableOpacity
                        style={styles.dropdownButton}
                        activeOpacity={0.8}
                        onPress={() => setWasteTypeVisible(!wasteTypeVisible)}
                    >
                        <Text style={[styles.dropdownText, selectedWasteType === 'Select Waste Type' && { color: '#9E9E9E' }]}>
                            {selectedWasteType}
                        </Text>
                        <ChevronDownIcon />
                    </TouchableOpacity>

                    {wasteTypeVisible && (
                        <View style={styles.dropdownMenu}>
                            {wasteTypes.map((type, index) => (
                                <TouchableOpacity
                                    key={index}
                                    style={styles.dropdownMenuItem}
                                    onPress={() => {
                                        setSelectedWasteType(type);
                                        setWasteTypeVisible(false);
                                    }}
                                >
                                    <Text style={styles.dropdownMenuItemText}>{type}</Text>
                                </TouchableOpacity>
                            ))}
                        </View>
                    )}
                </View>

                {/* Description Text Area */}
                <View style={[styles.inputGroup, { zIndex: -1 }]}>
                    <Text style={styles.label}>Description</Text>
                    <TextInput
                        style={styles.textArea}
                        placeholder="Describe the waste situation (optional)"
                        placeholderTextColor="#9E9E9E"
                        multiline
                        numberOfLines={4}
                        textAlignVertical="top"
                    />
                </View>

                {/* Urgency Selector */}
                <View style={[styles.inputGroup, { zIndex: -1 }]}>
                    <Text style={styles.label}>Urgency Level</Text>
                    <View style={styles.chipsContainer}>
                        {['Low', 'Medium', 'High'].map((level) => (
                            <TouchableOpacity
                                key={level}
                                style={[
                                    styles.chip,
                                    urgency === level && styles.chipActive,
                                    urgency === level && level === 'Low' && { backgroundColor: '#4CAF50', borderColor: '#4CAF50' },
                                    urgency === level && level === 'Medium' && { backgroundColor: '#FF9800', borderColor: '#FF9800' },
                                    urgency === level && level === 'High' && { backgroundColor: '#F44336', borderColor: '#F44336' },
                                ]}
                                onPress={() => setUrgency(level)}
                                activeOpacity={0.8}
                            >
                                <Text style={[
                                    styles.chipText,
                                    urgency === level && styles.chipTextActive
                                ]}>
                                    {level}
                                </Text>
                            </TouchableOpacity>
                        ))}
                    </View>
                </View>

                {/* Voice Note Section */}
                <View style={[styles.voiceNoteSection, { zIndex: -1 }]}>
                    <Text style={styles.label}>Record Voice Note</Text>

                    {!hasRecorded ? (
                        <View style={styles.recordContainer}>
                            <TouchableOpacity
                                style={[styles.recordButton, isRecording && styles.recordButtonActive]}
                                onPress={handleRecord}
                                activeOpacity={0.8}
                            >
                                <MicIcon />
                            </TouchableOpacity>
                            <Text style={styles.recordText}>
                                {isRecording ? "Recording... (Tap to stop)" : "Tap to record"}
                            </Text>
                        </View>
                    ) : (
                        <View style={styles.audioPlayerCard}>
                            <TouchableOpacity style={styles.playButton}>
                                <PlayIcon />
                            </TouchableOpacity>
                            <View style={styles.waveformContainer}>
                                <WaveformMock />
                            </View>
                            <Text style={styles.durationText}>0:12</Text>
                            <TouchableOpacity style={styles.deleteButton} onPress={handleDeleteRecording}>
                                <TrashIcon />
                            </TouchableOpacity>
                        </View>
                    )}
                </View>
            </ScrollView>

            {/* Bottom Actions */}
            <View style={styles.bottomActions}>
                <TouchableOpacity style={styles.skipButton} activeOpacity={0.7} onPress={() => navigation?.navigate('ReviewReport')}>
                    <Text style={styles.skipButtonText}>Skip</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.nextButton} activeOpacity={0.8} onPress={() => navigation?.navigate('ReviewReport')}>
                    <Text style={styles.nextButtonText}>Next</Text>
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
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: 20,
        paddingTop: Platform.OS === 'android' ? 15 : 10,
        paddingBottom: 15,
        backgroundColor: '#4CAF50',
    },
    backButton: {
        padding: 5,
        marginLeft: -5,
    },
    headerTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#FFF',
    },
    headerPlaceholder: {
        width: 34,
    },
    scrollContent: {
        padding: 20,
        paddingBottom: 40,
    },
    helperText: {
        fontSize: 14,
        color: '#757575',
        lineHeight: 20,
        marginBottom: 25,
    },
    inputGroup: {
        marginBottom: 20,
        zIndex: 10, // For dropdown elevation
    },
    label: {
        fontSize: 15,
        fontWeight: 'bold',
        color: '#333',
        marginBottom: 10,
    },
    dropdownButton: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        backgroundColor: '#FFF',
        height: 55,
        borderRadius: 12,
        paddingHorizontal: 15,
        borderWidth: 1,
        borderColor: '#E0E0E0',
    },
    dropdownText: {
        fontSize: 15,
        color: '#333',
    },
    dropdownMenu: {
        position: 'absolute',
        top: 86,
        left: 0,
        right: 0,
        backgroundColor: '#FFF',
        borderRadius: 12,
        paddingVertical: 5,
        elevation: 5,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.1,
        shadowRadius: 6,
        zIndex: 20,
        borderWidth: 1,
        borderColor: '#E0E0E0',
    },
    dropdownMenuItem: {
        paddingVertical: 12,
        paddingHorizontal: 15,
    },
    dropdownMenuItemText: {
        fontSize: 15,
        color: '#333',
    },
    textArea: {
        backgroundColor: '#FFF',
        borderRadius: 12,
        padding: 15,
        fontSize: 15,
        color: '#333',
        borderWidth: 1,
        borderColor: '#E0E0E0',
        minHeight: 100,
    },
    chipsContainer: {
        flexDirection: 'row',
        gap: 12,
    },
    chip: {
        flex: 1,
        height: 45,
        borderRadius: 25,
        backgroundColor: '#FFF',
        borderWidth: 1.5,
        borderColor: '#E0E0E0',
        justifyContent: 'center',
        alignItems: 'center',
    },
    chipActive: {
        borderWidth: 0,
    },
    chipText: {
        fontSize: 14,
        fontWeight: '600',
        color: '#757575',
    },
    chipTextActive: {
        color: '#FFF',
    },
    voiceNoteSection: {
        marginTop: 10,
        marginBottom: 30,
    },
    recordContainer: {
        alignItems: 'center',
        justifyContent: 'center',
        paddingVertical: 20,
        backgroundColor: '#FFF',
        borderRadius: 16,
        borderWidth: 1,
        borderColor: '#E0E0E0',
        borderStyle: 'dashed',
    },
    recordButton: {
        width: 70,
        height: 70,
        borderRadius: 35,
        backgroundColor: '#4CAF50',
        justifyContent: 'center',
        alignItems: 'center',
        elevation: 4,
        shadowColor: '#4CAF50',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 5,
        marginBottom: 15,
    },
    recordButtonActive: {
        backgroundColor: '#F44336',
        transform: [{ scale: 1.1 }],
        shadowColor: '#F44336',
    },
    recordText: {
        fontSize: 14,
        color: '#757575',
        fontWeight: '500',
    },
    audioPlayerCard: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#FFF',
        borderRadius: 16,
        padding: 15,
        borderWidth: 1,
        borderColor: '#E0E0E0',
        elevation: 2,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 3,
    },
    playButton: {
        width: 40,
        height: 40,
        borderRadius: 20,
        backgroundColor: '#E8F5E9',
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 10,
    },
    waveformContainer: {
        flex: 1,
        height: 30,
        justifyContent: 'center',
        overflow: 'hidden',
    },
    durationText: {
        fontSize: 12,
        color: '#757575',
        marginHorizontal: 10,
        fontWeight: '500',
    },
    deleteButton: {
        padding: 8,
    },
    bottomActions: {
        flexDirection: 'row',
        padding: 20,
        paddingBottom: Platform.OS === 'ios' ? 30 : 20,
        backgroundColor: '#FFF',
        borderTopWidth: 1,
        borderTopColor: '#EEEEEE',
        gap: 15,
    },
    skipButton: {
        flex: 1,
        height: 56,
        borderRadius: 16,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#F5F5F5',
    },
    skipButtonText: {
        fontSize: 16,
        fontWeight: 'bold',
        color: '#757575',
    },
    nextButton: {
        flex: 2,
        height: 56,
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
    nextButtonText: {
        color: '#FFF',
        fontSize: 16,
        fontWeight: 'bold',
    },
});

export default AddWasteDetails;
