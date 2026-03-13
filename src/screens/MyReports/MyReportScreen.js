import React, { useState } from 'react';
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
import { Svg, Path, Line, Polyline, Circle, Rect, MapPin as MapPinIcon } from 'react-native-svg';

// Icons
const ArrowLeft = ({ color = "#333" }) => (
    <Svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
        <Line x1="19" y1="12" x2="5" y2="12"></Line>
        <Polyline points="12 19 5 12 12 5"></Polyline>
    </Svg>
);

const MapPin = ({ color }) => (
    <Svg width="14" height="14" viewBox="0 0 24 24" fill={color} stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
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

const ImagePlaceholder = () => (
    <Svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="#ddd" strokeWidth="1.5">
        <Rect x="3" y="3" width="18" height="18" rx="2" ry="2"></Rect>
        <Circle cx="8.5" cy="8.5" r="1.5"></Circle>
        <Polyline points="21 15 16 10 5 21"></Polyline>
    </Svg>
);

const MyReportScreen = ({ navigation }) => {
    const [activeFilter, setActiveFilter] = useState('All');

    // Mock Reports Data
    const mockReports = [
        {
            id: '1',
            title: 'Debris on Sidewalk',
            location: 'Saddar, Rawalpindi',
            date: 'Oct 24, 2026',
            status: 'Pending',
            statusColor: '#FF9800',
            image: null
        },
        {
            id: '2',
            title: 'Overflowing Public Bin',
            location: 'Commercial Market',
            date: 'Oct 20, 2026',
            status: 'In Progress',
            statusColor: '#2196F3',
            image: null
        },
        {
            id: '3',
            title: 'Illegal Dumping',
            location: 'Ayub National Park',
            date: 'Oct 15, 2026',
            status: 'Resolved',
            statusColor: '#4CAF50',
            image: null
        },
        {
            id: '4',
            title: 'Pothole with Garbage',
            location: 'Murree Road',
            date: 'Oct 05, 2026',
            status: 'Rejected',
            statusColor: '#F44336',
            image: null
        },
        {
            id: '5',
            title: 'Broken Street Light',
            location: 'Islamabad Expressway',
            date: 'Sep 28, 2026',
            status: 'Resolved',
            statusColor: '#4CAF50',
            image: null
        }
    ];

    const filters = ['All', 'Pending', 'In Progress', 'Resolved'];

    const getFilteredReports = () => {
        if (activeFilter === 'All') return mockReports;
        return mockReports.filter(report => report.status === activeFilter);
    };

    return (
        <SafeAreaView style={styles.container}>
            <StatusBar barStyle="dark-content" backgroundColor="#FFF" />

            {/* Header */}
            <View style={styles.header}>
                <TouchableOpacity onPress={() => navigation?.goBack()} style={styles.backButton}>
                    <ArrowLeft color="#333" />
                </TouchableOpacity>
                <Text style={styles.headerTitle}>My Reports</Text>
                <View style={{ width: 40 }} />
            </View>

            {/* Filter Tabs */}
            <View style={styles.filterContainer}>
                <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.filterScroll}>
                    {filters.map((filter) => (
                        <TouchableOpacity
                            key={filter}
                            style={[
                                styles.filterTab,
                                activeFilter === filter && styles.activeFilterTab
                            ]}
                            onPress={() => setActiveFilter(filter)}
                        >
                            <Text style={[
                                styles.filterText,
                                activeFilter === filter && styles.activeFilterText
                            ]}>
                                {filter}
                            </Text>
                        </TouchableOpacity>
                    ))}
                </ScrollView>
            </View>

            {/* Reports List */}
            <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.listContent}>
                {getFilteredReports().map((report) => (
                    <View key={report.id} style={styles.reportCard}>
                        {/* Card Header Layer */}
                        <View style={styles.cardTopRow}>
                            <View style={[styles.statusBadge, { backgroundColor: report.statusColor + '15' }]}>
                                <View style={[styles.statusDot, { backgroundColor: report.statusColor }]} />
                                <Text style={[styles.statusText, { color: report.statusColor }]}>{report.status}</Text>
                            </View>
                            <Text style={styles.reportIdText}>#{report.id.padStart(4, '0')}</Text>
                        </View>

                        {/* Card Main Content */}
                        <View style={styles.cardContentRow}>
                            <View style={styles.imageContainer}>
                                {report.image ? (
                                    <Image source={{ uri: report.image }} style={styles.reportImage} />
                                ) : (
                                    <View style={styles.imagePlaceholderBox}>
                                        <ImagePlaceholder />
                                    </View>
                                )}
                            </View>

                            <View style={styles.reportDetails}>
                                <Text style={styles.reportTitle} numberOfLines={1}>{report.title}</Text>

                                <View style={styles.infoRow}>
                                    <MapPin color="#757575" />
                                    <Text style={styles.infoText} numberOfLines={1}>{report.location}</Text>
                                </View>

                                <View style={styles.infoRow}>
                                    <ClockIcon color="#757575" />
                                    <Text style={styles.infoText}>{report.date}</Text>
                                </View>
                            </View>
                        </View>

                        {/* Card Footer Layer */}
                        <View style={styles.cardFooter}>
                            <TouchableOpacity
                                style={styles.viewDetailsButton}
                                onPress={() => navigation?.navigate('ReportDetails')}
                            >
                                <Text style={styles.viewDetailsText}>View Details</Text>
                            </TouchableOpacity>
                        </View>
                    </View>
                ))}

                {getFilteredReports().length === 0 && (
                    <View style={styles.emptyState}>
                        <Svg width="60" height="60" viewBox="0 0 24 24" fill="none" stroke="#CCC" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                            <Path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></Path>
                            <Polyline points="14 2 14 8 20 8"></Polyline>
                            <Line x1="16" y1="13" x2="8" y2="13"></Line>
                            <Line x1="16" y1="17" x2="8" y2="17"></Line>
                            <Polyline points="10 9 9 9 8 9"></Polyline>
                        </Svg>
                        <Text style={styles.emptyStateTitle}>No Reports Found</Text>
                        <Text style={styles.emptyStateText}>You don't have any reports matching this filter.</Text>
                    </View>
                )}

                {/* Bottom Padding */}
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
        backgroundColor: '#FFF',
        borderBottomWidth: 1,
        borderBottomColor: '#EEE',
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
    filterContainer: {
        backgroundColor: '#FFF',
        paddingVertical: 12,
        borderBottomWidth: 1,
        borderBottomColor: '#EEE',
        elevation: 2,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 3,
    },
    filterScroll: {
        paddingHorizontal: 15,
        gap: 10,
    },
    filterTab: {
        paddingHorizontal: 18,
        paddingVertical: 8,
        borderRadius: 20,
        backgroundColor: '#F5F5F5',
        borderWidth: 1,
        borderColor: '#E0E0E0',
    },
    activeFilterTab: {
        backgroundColor: '#4CAF50',
        borderColor: '#4CAF50',
    },
    filterText: {
        fontSize: 14,
        fontWeight: '600',
        color: '#757575',
    },
    activeFilterText: {
        color: '#FFF',
    },
    listContent: {
        paddingHorizontal: 15,
        paddingTop: 20,
        gap: 15,
    },
    reportCard: {
        backgroundColor: '#FFF',
        borderRadius: 16,
        padding: 16,
        elevation: 2,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 5,
    },
    cardTopRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 12,
    },
    statusBadge: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 10,
        paddingVertical: 4,
        borderRadius: 12,
    },
    statusDot: {
        width: 6,
        height: 6,
        borderRadius: 3,
        marginRight: 6,
    },
    statusText: {
        fontSize: 11,
        fontWeight: 'bold',
    },
    reportIdText: {
        fontSize: 12,
        color: '#9E9E9E',
        fontWeight: '500',
    },
    cardContentRow: {
        flexDirection: 'row',
        marginBottom: 16,
    },
    imageContainer: {
        width: 70,
        height: 70,
        borderRadius: 10,
        overflow: 'hidden',
        marginRight: 15,
    },
    reportImage: {
        width: '100%',
        height: '100%',
    },
    imagePlaceholderBox: {
        width: '100%',
        height: '100%',
        backgroundColor: '#F5F5F5',
        justifyContent: 'center',
        alignItems: 'center',
        borderWidth: 1,
        borderColor: '#EEE',
        borderRadius: 10,
    },
    reportDetails: {
        flex: 1,
        justifyContent: 'center',
    },
    reportTitle: {
        fontSize: 16,
        fontWeight: 'bold',
        color: '#333',
        marginBottom: 8,
    },
    infoRow: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 4,
    },
    infoText: {
        fontSize: 13,
        color: '#757575',
        marginLeft: 6,
        flex: 1,
    },
    cardFooter: {
        borderTopWidth: 1,
        borderTopColor: '#F5F5F5',
        paddingTop: 12,
        alignItems: 'center',
    },
    viewDetailsButton: {
        width: '100%',
        paddingVertical: 10,
        backgroundColor: '#F5F5F5',
        borderRadius: 10,
        alignItems: 'center',
    },
    viewDetailsText: {
        fontSize: 14,
        color: '#4CAF50',
        fontWeight: 'bold',
    },
    emptyState: {
        alignItems: 'center',
        justifyContent: 'center',
        paddingVertical: 60,
    },
    emptyStateTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#757575',
        marginTop: 15,
        marginBottom: 8,
    },
    emptyStateText: {
        fontSize: 14,
        color: '#9E9E9E',
        textAlign: 'center',
        paddingHorizontal: 40,
    },
});

export default MyReportScreen;
