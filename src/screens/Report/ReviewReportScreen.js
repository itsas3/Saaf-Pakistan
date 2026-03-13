import React from 'react';
import {
    StyleSheet,
    View,
    Text,
    SafeAreaView,
    TouchableOpacity,
    Platform,
    StatusBar,
    ScrollView,
} from 'react-native';
import { Svg, Polyline, Line, Circle, Path, Rect, Polygon } from 'react-native-svg';

// Icons
const BackIcon = () => (
    <Svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#FFF" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
        <Line x1="19" y1="12" x2="5" y2="12"></Line>
        <Polyline points="12 19 5 12 12 5"></Polyline>
    </Svg>
);

const EditIcon = () => (
    <Svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#4CAF50" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <Path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></Path>
        <Path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></Path>
    </Svg>
);

const SmallMapPin = ({ color = "#F44336" }) => (
    <Svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <Path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></Path>
        <Circle cx="12" cy="10" r="3"></Circle>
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
        {Array.from({ length: 25 }).map((_, i) => (
            <Line
                key={i}
                x1={i * 8} y1={15 - (Math.random() * 10 + 2)}
                x2={i * 8} y2={15 + (Math.random() * 10 + 2)}
                stroke="#4CAF50" strokeWidth="3" strokeLinecap="round"
            />
        ))}
    </Svg>
);

const MockMapBackground = () => (
    <Svg width="100%" height="100%" viewBox="0 0 200 100" preserveAspectRatio="none">
        <Rect width="100%" height="100%" fill="#E8F5E9" />
        <Path d="M0 30 L100 50 L200 20" stroke="#FFF" strokeWidth="6" fill="none" strokeLinejoin="round" />
        <Path d="M50 0 L80 100" stroke="#FFF" strokeWidth="6" fill="none" strokeLinejoin="round" />
        <Path d="M150 100 Q180 80 200 100" fill="#C8E6C9" />
    </Svg>
);

const ReviewReportScreen = ({ navigation }) => {
    return (
        <SafeAreaView style={styles.container}>
            <StatusBar barStyle="light-content" backgroundColor="#4CAF50" />

            {/* Header */}
            <View style={styles.header}>
                <TouchableOpacity style={styles.backButton} onPress={() => navigation?.goBack()} activeOpacity={0.7}>
                    <BackIcon />
                </TouchableOpacity>
                <Text style={styles.headerTitle}>Review Report</Text>
                <View style={styles.headerPlaceholder} />
            </View>

            <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>

                {/* 1. Photo Card */}
                <View style={styles.card}>
                    <Text style={styles.cardSectionTitle}>Reported Waste Photo</Text>
                    <View style={styles.photoContainer}>
                        <Svg width="100%" height="100%" viewBox="0 0 100 100" preserveAspectRatio="none">
                            <Rect width="100%" height="100%" fill="#E0E0E0" />
                            <Path d="M0 100 L40 50 L60 80 L100 20 L100 100 Z" fill="#BDBDBD" />
                        </Svg>
                    </View>
                </View>

                {/* 2. Location Card */}
                <View style={styles.card}>
                    <View style={styles.cardHeaderRow}>
                        <Text style={styles.cardSectionTitle}>Location</Text>
                        <TouchableOpacity style={styles.editButton} activeOpacity={0.7} onPress={() => navigation?.navigate('Location')}>
                            <EditIcon />
                            <Text style={styles.editText}>Edit Location</Text>
                        </TouchableOpacity>
                    </View>

                    <View style={styles.miniMapContainer}>
                        <MockMapBackground />
                        <View style={styles.miniMapPin}>
                            <SmallMapPin color="#F44336" />
                        </View>
                    </View>

                    <View style={styles.addressRow}>
                        <SmallMapPin color="#9E9E9E" />
                        <Text style={styles.addressText}>Street 12, Saddar, Rawalpindi</Text>
                    </View>
                </View>

                {/* 3. Waste Details Card */}
                <View style={styles.card}>
                    <View style={styles.cardHeaderRow}>
                        <Text style={styles.cardSectionTitle}>Waste Details</Text>
                        <TouchableOpacity style={styles.editButton} activeOpacity={0.7} onPress={() => navigation?.goBack()}>
                            <EditIcon />
                            <Text style={styles.editText}>Edit</Text>
                        </TouchableOpacity>
                    </View>

                    <View style={styles.detailRow}>
                        <Text style={styles.detailLabel}>Type:</Text>
                        <Text style={styles.detailValue}>Overflowing Bin</Text>
                    </View>

                    <View style={styles.detailRow}>
                        <Text style={styles.detailLabel}>Urgency:</Text>
                        <View style={styles.urgencyBadge}>
                            <Text style={styles.urgencyText}>High</Text>
                        </View>
                    </View>

                    <View style={styles.detailRowColumn}>
                        <Text style={styles.detailLabel}>Description:</Text>
                        <Text style={styles.detailDescription}>
                            The bin near the park entrance has been overflowing for the last three days. It's starting to attract stray animals.
                        </Text>
                    </View>
                </View>

                {/* 4. Voice Note Card */}
                <View style={styles.card}>
                    <View style={styles.cardHeaderRow}>
                        <Text style={styles.cardSectionTitle}>Voice Note</Text>
                    </View>

                    <View style={styles.audioPlayerCard}>
                        <TouchableOpacity style={styles.playButton} activeOpacity={0.8}>
                            <PlayIcon />
                        </TouchableOpacity>
                        <View style={styles.waveformContainer}>
                            <WaveformMock />
                        </View>
                        <Text style={styles.durationText}>0:12</Text>
                        <TouchableOpacity style={styles.deleteButton} activeOpacity={0.8}>
                            <TrashIcon />
                        </TouchableOpacity>
                    </View>
                </View>

                <View style={{ height: 20 }} />
            </ScrollView>

            {/* Bottom Submit Section */}
            <View style={styles.bottomSection}>
                <TouchableOpacity
                    style={styles.submitButton}
                    activeOpacity={0.8}
                    onPress={() => navigation?.navigate('Success')}
                >
                    <Text style={styles.submitButtonText}>Submit Report</Text>
                </TouchableOpacity>
                <Text style={styles.disclaimerText}>
                    Your report will be sent to local authorities to help clean the area.
                </Text>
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
    card: {
        backgroundColor: '#FFF',
        borderRadius: 16,
        padding: 16,
        marginBottom: 16,
        elevation: 2,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 4,
    },
    cardHeaderRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 12,
    },
    cardSectionTitle: {
        fontSize: 15,
        fontWeight: 'bold',
        color: '#333',
        marginBottom: 4,
    },
    editButton: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: 4,
        paddingHorizontal: 8,
        backgroundColor: '#E8F5E9',
        borderRadius: 20,
    },
    editText: {
        fontSize: 12,
        color: '#4CAF50',
        fontWeight: '600',
        marginLeft: 4,
    },
    photoContainer: {
        height: 160,
        borderRadius: 12,
        overflow: 'hidden',
        marginTop: 8,
        backgroundColor: '#E0E0E0',
    },
    miniMapContainer: {
        height: 100,
        borderRadius: 12,
        overflow: 'hidden',
        position: 'relative',
        backgroundColor: '#E8F5E9',
        marginBottom: 12,
    },
    miniMapPin: {
        position: 'absolute',
        top: '50%',
        left: '50%',
        transform: [{ translateX: -10 }, { translateY: -20 }],
    },
    addressRow: {
        flexDirection: 'row',
        alignItems: 'center',
        marginTop: 4,
    },
    addressText: {
        fontSize: 14,
        color: '#555',
        marginLeft: 6,
        flex: 1,
    },
    detailRow: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 10,
    },
    detailRowColumn: {
        marginTop: 4,
    },
    detailLabel: {
        fontSize: 14,
        color: '#757575',
        width: 90,
    },
    detailValue: {
        fontSize: 14,
        color: '#333',
        fontWeight: '500',
        flex: 1,
    },
    urgencyBadge: {
        backgroundColor: '#FFEBEE',
        paddingHorizontal: 10,
        paddingVertical: 4,
        borderRadius: 12,
        borderWidth: 1,
        borderColor: '#F44336',
    },
    urgencyText: {
        color: '#F44336',
        fontSize: 12,
        fontWeight: 'bold',
    },
    detailDescription: {
        fontSize: 14,
        color: '#333',
        lineHeight: 20,
        marginTop: 6,
        backgroundColor: '#F9F9F9',
        padding: 12,
        borderRadius: 8,
        borderWidth: 1,
        borderColor: '#EEEEEE',
    },
    audioPlayerCard: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#F9F9F9',
        borderRadius: 12,
        padding: 12,
        borderWidth: 1,
        borderColor: '#EEEEEE',
        marginTop: 4,
    },
    playButton: {
        width: 36,
        height: 36,
        borderRadius: 18,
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
        padding: 4,
    },
    bottomSection: {
        padding: 20,
        paddingBottom: Platform.OS === 'ios' ? 30 : 20,
        backgroundColor: '#FFF',
        borderTopWidth: 1,
        borderTopColor: '#EEEEEE',
    },
    submitButton: {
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
        marginBottom: 12,
    },
    submitButtonText: {
        color: '#FFF',
        fontSize: 18,
        fontWeight: 'bold',
    },
    disclaimerText: {
        fontSize: 12,
        color: '#9E9E9E',
        textAlign: 'center',
        lineHeight: 18,
        paddingHorizontal: 10,
    },
});

export default ReviewReportScreen;
