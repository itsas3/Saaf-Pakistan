import React from 'react';
import {
    StyleSheet,
    View,
    Text,
    SafeAreaView,
    ScrollView,
    TouchableOpacity,
    Platform,
    StatusBar,
    Image,
} from 'react-native';
import { Svg, Path, Line, Polyline, Circle, Rect, Polygon } from 'react-native-svg';

// Icons
const ArrowLeft = ({ color = "#333" }) => (
    <Svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
        <Line x1="19" y1="12" x2="5" y2="12"></Line>
        <Polyline points="12 19 5 12 12 5"></Polyline>
    </Svg>
);

const MapPin = ({ color }) => (
    <Svg width="16" height="16" viewBox="0 0 24 24" fill={color} stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <Path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></Path>
        <Circle cx="12" cy="10" r="3" fill="#FFF" stroke="#FFF"></Circle>
    </Svg>
);

const ClockIcon = ({ color }) => (
    <Svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <Circle cx="12" cy="12" r="10"></Circle>
        <Polyline points="12 6 12 12 16 14"></Polyline>
    </Svg>
);

const PlayIcon = ({ color = "#FFF" }) => (
    <Svg width="16" height="16" viewBox="0 0 24 24" fill={color} stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <Polygon points="5 3 19 12 5 21 5 3"></Polygon>
    </Svg>
);

const ShieldCheckIcon = ({ color = "#4CAF50" }) => (
    <Svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <Path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></Path>
        <Polyline points="9 12 11 14 15 10"></Polyline>
    </Svg>
);

const ImagePlaceholder = () => (
    <Svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#ddd" strokeWidth="1.5">
        <Rect x="3" y="3" width="18" height="18" rx="2" ry="2"></Rect>
        <Circle cx="8.5" cy="8.5" r="1.5"></Circle>
        <Polyline points="21 15 16 10 5 21"></Polyline>
    </Svg>
);

// Map Placeholder Graphic
const MapPreviewGraphic = () => (
    <Svg width="100%" height="100%" viewBox="0 0 300 120" preserveAspectRatio="none">
        <Rect width="300" height="120" fill="#E8F5E9" />
        <Path d="M0 40 Q 50 10 100 50 T 200 60 T 300 30" fill="none" stroke="#A5D6A7" strokeWidth="4" />
        <Path d="M50 0 L 50 120 M 150 0 L 150 120 M 250 0 L 250 120" stroke="#C8E6C9" strokeWidth="2" />
        <Path d="M0 30 L 300 30 M 0 80 L 300 80" stroke="#C8E6C9" strokeWidth="2" />
        {/* Destination Target Marker */}
        <Circle cx="150" cy="60" r="12" fill="#4CAF50" opacity="0.2" />
        <Circle cx="150" cy="60" r="4" fill="#4CAF50" />
    </Svg>
);

// Audio Waveform Graphic
const AudioWaveform = () => (
    <Svg width="100%" height="24" viewBox="0 0 200 24" preserveAspectRatio="none">
        <Line x1="10" y1="12" x2="10" y2="12" stroke="#4CAF50" strokeWidth="3" strokeLinecap="round" />
        <Line x1="18" y1="8" x2="18" y2="16" stroke="#4CAF50" strokeWidth="3" strokeLinecap="round" />
        <Line x1="26" y1="4" x2="26" y2="20" stroke="#4CAF50" strokeWidth="3" strokeLinecap="round" />
        <Line x1="34" y1="10" x2="34" y2="14" stroke="#4CAF50" strokeWidth="3" strokeLinecap="round" />
        <Line x1="42" y1="2" x2="42" y2="22" stroke="#4CAF50" strokeWidth="3" strokeLinecap="round" />
        <Line x1="50" y1="6" x2="50" y2="18" stroke="#4CAF50" strokeWidth="3" strokeLinecap="round" />
        <Line x1="58" y1="12" x2="58" y2="12" stroke="#4CAF50" strokeWidth="3" strokeLinecap="round" />

        {/* Inactive tracks */}
        <Line x1="74" y1="8" x2="74" y2="16" stroke="#E0E0E0" strokeWidth="3" strokeLinecap="round" />
        <Line x1="82" y1="4" x2="82" y2="20" stroke="#E0E0E0" strokeWidth="3" strokeLinecap="round" />
        <Line x1="90" y1="10" x2="90" y2="14" stroke="#E0E0E0" strokeWidth="3" strokeLinecap="round" />
        <Line x1="98" y1="5" x2="98" y2="19" stroke="#E0E0E0" strokeWidth="3" strokeLinecap="round" />
        <Line x1="106" y1="12" x2="106" y2="12" stroke="#E0E0E0" strokeWidth="3" strokeLinecap="round" />
        <Line x1="114" y1="8" x2="114" y2="16" stroke="#E0E0E0" strokeWidth="3" strokeLinecap="round" />
        <Line x1="122" y1="6" x2="122" y2="18" stroke="#E0E0E0" strokeWidth="3" strokeLinecap="round" />
        <Line x1="130" y1="12" x2="130" y2="12" stroke="#E0E0E0" strokeWidth="3" strokeLinecap="round" />
    </Svg>
);

const ReportDetailsScreen = ({ navigation }) => {
    // Mock Selected Report Data
    const report = {
        id: '1042',
        title: 'Overflowing Public Bin',
        location: 'Saddar, Rawalpindi',
        date: 'Oct 24, 2026 at 10:30 AM',
        status: 'In Progress',
        statusColor: '#2196F3',
        image: null,
        wasteType: 'Plastic & General Waste',
        description: 'The green bin near the main bus stop is completely full and trash is spilling onto the pedestrian walkway making it difficult to pass.',
        urgency: 'High',
        hasVoiceNote: true,
        voiceNoteDuration: '0:14',
        authorityUpdate: {
            date: 'Oct 25, 2026',
            message: 'A clean-up crew has been dispatched to this location and expects to resolve the issue within 24 hours. Thank you for reporting.'
        }
    };

    return (
        <SafeAreaView style={styles.container}>
            <StatusBar barStyle="dark-content" backgroundColor="#F5F5F5" />

            {/* Header */}
            <View style={styles.header}>
                <TouchableOpacity onPress={() => navigation?.goBack()} style={styles.backButton}>
                    <ArrowLeft color="#333" />
                </TouchableOpacity>
                <Text style={styles.headerTitle}>Report Details</Text>
                <View style={{ width: 40 }} /> {/* Spacer */}
            </View>

            <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>

                {/* Image Preview Card */}
                <View style={styles.cardHeader}>
                    <Text style={styles.sectionTitle}>Reported Waste</Text>
                    <Text style={styles.reportId}>#{report.id}</Text>
                </View>

                <View style={styles.imageCard}>
                    {report.image ? (
                        <Image source={{ uri: report.image }} style={styles.mainImage} />
                    ) : (
                        <View style={styles.mainImagePlaceholder}>
                            <ImagePlaceholder />
                            <Text style={styles.placeholderText}>Photo attached</Text>
                        </View>
                    )}
                </View>

                {/* Status Row */}
                <View style={[styles.card, styles.statusCard]}>
                    <View>
                        <Text style={styles.statusLabel}>Current Status</Text>
                        <View style={styles.dateRow}>
                            <ClockIcon color="#9E9E9E" />
                            <Text style={styles.dateText}>{report.date}</Text>
                        </View>
                    </View>
                    <View style={[styles.statusBadge, { backgroundColor: report.statusColor + '15' }]}>
                        <View style={[styles.statusDot, { backgroundColor: report.statusColor }]} />
                        <Text style={[styles.statusText, { color: report.statusColor }]}>{report.status}</Text>
                    </View>
                </View>

                {/* Location Section */}
                <Text style={styles.sectionTitle}>Location</Text>
                <View style={[styles.card, styles.locationCard]}>
                    <View style={styles.mapPreviewContainer}>
                        <MapPreviewGraphic />
                        <View style={styles.mapPinAbsolute}>
                            <MapPin color="#F44336" />
                        </View>
                    </View>
                    <View style={styles.locationContent}>
                        <View style={styles.locationIconBg}>
                            <MapPin color="#4CAF50" />
                        </View>
                        <Text style={styles.locationAddress}>{report.location}</Text>
                    </View>
                </View>

                {/* Waste Details */}
                <Text style={styles.sectionTitle}>Waste Details</Text>
                <View style={styles.card}>
                    {report.wasteType || report.description ? (
                        <>
                            <View style={styles.detailRow}>
                                <Text style={styles.detailLabel}>Type:</Text>
                                <Text style={styles.detailValue}>{report.wasteType || 'Not specified'}</Text>
                            </View>

                            <View style={styles.detailRow}>
                                <Text style={styles.detailLabel}>Urgency:</Text>
                                <View style={[styles.urgencyBadge, report.urgency === 'High' && styles.urgencyHigh]}>
                                    <Text style={[styles.urgencyText, report.urgency === 'High' && styles.urgencyTextHigh]}>
                                        {report.urgency || 'Normal'}
                                    </Text>
                                </View>
                            </View>

                            <View style={styles.descContainer}>
                                <Text style={styles.detailLabel}>Description:</Text>
                                <Text style={styles.descText}>{report.description || 'No description provided.'}</Text>
                            </View>
                        </>
                    ) : (
                        <Text style={styles.noDetailsText}>No additional details provided.</Text>
                    )}
                </View>

                {/* Voice Explanation */}
                {report.hasVoiceNote && (
                    <>
                        <Text style={styles.sectionTitle}>Voice Explanation</Text>
                        <View style={styles.voiceCard}>
                            <TouchableOpacity style={styles.playButton}>
                                <PlayIcon color="#FFF" />
                            </TouchableOpacity>
                            <View style={styles.waveformContainer}>
                                <AudioWaveform />
                            </View>
                            <Text style={styles.durationText}>{report.voiceNoteDuration}</Text>
                        </View>
                    </>
                )}

                {/* Authority Update */}
                {report.authorityUpdate && (
                    <>
                        <Text style={styles.sectionTitle}>Authority Update</Text>
                        <View style={[styles.card, styles.authorityCard]}>
                            <View style={styles.authorityHeader}>
                                <ShieldCheckIcon />
                                <Text style={styles.authorityTitle}>Municipal Authority</Text>
                                <Text style={styles.authorityDate}>{report.authorityUpdate.date}</Text>
                            </View>
                            <Text style={styles.authorityMessage}>
                                {report.authorityUpdate.message}
                            </Text>
                        </View>
                    </>
                )}

                {/* Track Progress Button */}
                <TouchableOpacity
                    style={styles.trackButton}
                    onPress={() => navigation?.navigate('ReportTimeline')}
                >
                    <Text style={styles.trackButtonText}>Track Progress</Text>
                </TouchableOpacity>

                <View style={{ height: 40 }} />
            </ScrollView>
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
        paddingHorizontal: 15,
        paddingVertical: Platform.OS === 'android' ? 15 : 10,
        backgroundColor: '#F5F5F5',
    },
    backButton: {
        padding: 5,
        width: 40,
    },
    headerTitle: {
        fontSize: 20,
        fontWeight: 'bold',
        color: '#333',
    },
    scrollContent: {
        paddingHorizontal: 20,
        paddingTop: 10,
    },
    sectionTitle: {
        fontSize: 16,
        fontWeight: 'bold',
        color: '#333',
        marginBottom: 10,
        marginTop: 5,
    },
    cardHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    reportId: {
        fontSize: 14,
        color: '#9E9E9E',
        fontWeight: 'bold',
    },
    imageCard: {
        width: '100%',
        height: 200,
        backgroundColor: '#FFF',
        borderRadius: 16,
        overflow: 'hidden',
        marginBottom: 15,
        elevation: 2,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
    },
    mainImage: {
        width: '100%',
        height: '100%',
        resizeMode: 'cover',
    },
    mainImagePlaceholder: {
        width: '100%',
        height: '100%',
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#EAEAEA',
    },
    placeholderText: {
        marginTop: 10,
        color: '#9E9E9E',
        fontSize: 14,
        fontWeight: '500',
    },
    card: {
        backgroundColor: '#FFF',
        borderRadius: 16,
        padding: 16,
        marginBottom: 20,
        elevation: 1,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.05,
        shadowRadius: 3,
    },
    statusCard: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    statusLabel: {
        fontSize: 13,
        color: '#757575',
        marginBottom: 4,
    },
    dateRow: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    dateText: {
        fontSize: 13,
        color: '#333',
        fontWeight: '500',
        marginLeft: 6,
    },
    statusBadge: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 12,
        paddingVertical: 8,
        borderRadius: 20,
    },
    statusDot: {
        width: 8,
        height: 8,
        borderRadius: 4,
        marginRight: 8,
    },
    statusText: {
        fontSize: 13,
        fontWeight: 'bold',
    },
    locationCard: {
        padding: 0,
        overflow: 'hidden',
    },
    mapPreviewContainer: {
        height: 120,
        backgroundColor: '#E8F5E9',
        justifyContent: 'center',
        alignItems: 'center',
    },
    mapPinAbsolute: {
        position: 'absolute',
    },
    locationContent: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: 16,
    },
    locationIconBg: {
        width: 36,
        height: 36,
        borderRadius: 18,
        backgroundColor: '#E8F5E9',
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 12,
    },
    locationAddress: {
        fontSize: 15,
        fontWeight: '500',
        color: '#333',
        flex: 1,
    },
    detailRow: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: 8,
        borderBottomWidth: 1,
        borderBottomColor: '#F5F5F5',
    },
    detailLabel: {
        width: 90,
        fontSize: 14,
        color: '#757575',
        fontWeight: '500',
    },
    detailValue: {
        flex: 1,
        fontSize: 15,
        color: '#333',
        fontWeight: '500',
    },
    urgencyBadge: {
        paddingHorizontal: 10,
        paddingVertical: 4,
        backgroundColor: '#E3F2FD',
        borderRadius: 12,
    },
    urgencyHigh: {
        backgroundColor: '#FFEBEE',
    },
    urgencyText: {
        fontSize: 12,
        fontWeight: 'bold',
        color: '#2196F3',
    },
    urgencyTextHigh: {
        color: '#F44336',
    },
    descContainer: {
        paddingTop: 12,
    },
    descText: {
        fontSize: 14,
        color: '#555',
        lineHeight: 22,
        marginTop: 6,
    },
    noDetailsText: {
        fontSize: 14,
        color: '#9E9E9E',
        fontStyle: 'italic',
        textAlign: 'center',
        paddingVertical: 10,
    },
    voiceCard: {
        backgroundColor: '#FFF',
        borderRadius: 16,
        padding: 16,
        marginBottom: 20,
        flexDirection: 'row',
        alignItems: 'center',
        elevation: 1,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.05,
        shadowRadius: 3,
    },
    playButton: {
        width: 40,
        height: 40,
        borderRadius: 20,
        backgroundColor: '#4CAF50',
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 15,
    },
    waveformContainer: {
        flex: 1,
        height: 24,
        justifyContent: 'center',
    },
    durationText: {
        fontSize: 13,
        color: '#757575',
        fontWeight: '500',
        marginLeft: 15,
    },
    authorityCard: {
        backgroundColor: '#F1F8E9',
        borderWidth: 1,
        borderColor: '#C8E6C9',
    },
    authorityHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 10,
    },
    authorityTitle: {
        fontSize: 15,
        fontWeight: 'bold',
        color: '#2E7D32',
        marginLeft: 8,
        flex: 1,
    },
    authorityDate: {
        fontSize: 12,
        color: '#757575',
    },
    authorityMessage: {
        fontSize: 14,
        color: '#333',
        lineHeight: 22,
        fontStyle: 'italic',
    },
    trackButton: {
        backgroundColor: '#4CAF50',
        paddingVertical: 16,
        borderRadius: 16,
        justifyContent: 'center',
        alignItems: 'center',
        marginTop: 10,
        elevation: 2,
        shadowColor: '#4CAF50',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 5,
    },
    trackButtonText: {
        fontSize: 16,
        fontWeight: 'bold',
        color: '#FFF',
    },
});

export default ReportDetailsScreen;
