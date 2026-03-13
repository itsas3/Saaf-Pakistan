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
} from 'react-native';
import { Svg, Path, Line, Polyline, Circle } from 'react-native-svg';

// Icons
const ArrowLeft = ({ color = "#333" }) => (
    <Svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
        <Line x1="19" y1="12" x2="5" y2="12"></Line>
        <Polyline points="12 19 5 12 12 5"></Polyline>
    </Svg>
);

const CheckIcon = ({ color = "#FFF" }) => (
    <Svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
        <Polyline points="20 6 9 17 4 12"></Polyline>
    </Svg>
);

const TimelineNode = ({ isFirst, isLast, isCompleted, isActive, title, description, time }) => {
    // Determine colors based on state
    const dotColor = isCompleted ? '#4CAF50' : (isActive ? '#FF9800' : '#E0E0E0');
    const dotBorder = isCompleted ? '#4CAF50' : (isActive ? '#FFF3E0' : '#F5F5F5');
    const lineColor = isCompleted ? '#4CAF50' : '#E0E0E0';

    return (
        <View style={styles.nodeContainer}>
            {/* Left Side: Timeline Line and Dot */}
            <View style={styles.timelineColumn}>
                {/* Top Line segment (hidden for first item) */}
                <View style={[styles.timelineLine, { backgroundColor: isFirst ? 'transparent' : '#4CAF50' }]} />

                {/* Visual Dot */}
                <View style={[styles.timelineDotWrapper, { borderColor: dotBorder }]}>
                    <View style={[styles.timelineDot, { backgroundColor: dotColor }]}>
                        {isCompleted && <CheckIcon />}
                    </View>
                </View>

                {/* Bottom Line segment (hidden for last item) */}
                <View style={[styles.timelineLine, { backgroundColor: isLast ? 'transparent' : lineColor }]} />
            </View>

            {/* Right Side: Content */}
            <View style={styles.contentColumn}>
                <View style={[styles.contentCard, isActive && styles.activeCard]}>
                    <Text style={[styles.nodeTitle, isActive && styles.activeTitle]}>{title}</Text>
                    <Text style={styles.nodeDescription}>{description}</Text>
                    {time && <Text style={styles.nodeTime}>{time}</Text>}
                </View>
            </View>
        </View>
    );
};

const ReportTimelineScreen = ({ navigation }) => {
    // Mock Selected Report Data
    const report = {
        id: '1042',
        title: 'Overflowing Public Bin',
        location: 'Saddar, Rawalpindi',
        status: 'In Progress',
    };

    return (
        <SafeAreaView style={styles.container}>
            <StatusBar barStyle="dark-content" backgroundColor="#F5F5F5" />

            {/* Header */}
            <View style={styles.header}>
                <TouchableOpacity onPress={() => navigation?.goBack()} style={styles.backButton}>
                    <ArrowLeft color="#333" />
                </TouchableOpacity>
                <Text style={styles.headerTitle}>Report Progress</Text>
                <View style={{ width: 40 }} />
            </View>

            <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>

                {/* Summary Card */}
                <View style={styles.summaryCard}>
                    <View style={styles.summaryTopRow}>
                        <Text style={styles.summaryTitle} numberOfLines={1}>{report.title}</Text>
                        <Text style={styles.reportId}>#{report.id}</Text>
                    </View>
                    <Text style={styles.summaryLocation}>{report.location}</Text>
                </View>

                {/* Timeline Container */}
                <View style={styles.timelineWrapper}>
                    <TimelineNode
                        isFirst={true}
                        isCompleted={true}
                        isActive={false}
                        title="Report Submitted"
                        description="Your report was successfully submitted and logged into the system."
                        time="Oct 24, 10:30 AM"
                    />

                    <TimelineNode
                        isFirst={false}
                        isCompleted={true}
                        isActive={false}
                        title="Authority Reviewed"
                        description="The municipal authority has reviewed your report and verified the location."
                        time="Oct 24, 02:15 PM"
                    />

                    <TimelineNode
                        isFirst={false}
                        isCompleted={false}
                        isActive={true}
                        title="Cleaning Scheduled"
                        description="A clean-up crew has been assigned and dispatched to resolve the issue soon."
                        time="Oct 25, 09:00 AM"
                    />

                    <TimelineNode
                        isFirst={false}
                        isLast={true}
                        isCompleted={false}
                        isActive={false}
                        title="Waste Cleaned"
                        description="The area has been successfully cleaned and the report will be closed."
                        time={null}
                    />
                </View>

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
    summaryCard: {
        backgroundColor: '#FFF',
        borderRadius: 16,
        padding: 16,
        marginBottom: 25,
        elevation: 2,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 5,
    },
    summaryTopRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 6,
    },
    summaryTitle: {
        flex: 1,
        fontSize: 16,
        fontWeight: 'bold',
        color: '#333',
        marginRight: 15,
    },
    reportId: {
        fontSize: 14,
        fontWeight: 'bold',
        color: '#9E9E9E',
    },
    summaryLocation: {
        fontSize: 14,
        color: '#757575',
    },
    timelineWrapper: {
        paddingVertical: 10,
        paddingRight: 5,
    },
    nodeContainer: {
        flexDirection: 'row',
    },
    timelineColumn: {
        width: 40,
        alignItems: 'center',
    },
    timelineLine: {
        flex: 1,
        width: 2,
    },
    timelineDotWrapper: {
        width: 30,
        height: 30,
        borderRadius: 15,
        borderWidth: 3,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#FFF',
        marginVertical: 4,
    },
    timelineDot: {
        width: 20,
        height: 20,
        borderRadius: 10,
        justifyContent: 'center',
        alignItems: 'center',
    },
    contentColumn: {
        flex: 1,
        paddingBottom: 25,
        paddingLeft: 5,
    },
    contentCard: {
        backgroundColor: '#FFF',
        borderRadius: 12,
        padding: 15,
        elevation: 1,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.05,
        shadowRadius: 2,
    },
    activeCard: {
        backgroundColor: '#FFF8E1',
        borderWidth: 1,
        borderColor: '#FFE082',
    },
    nodeTitle: {
        fontSize: 15,
        fontWeight: 'bold',
        color: '#333',
        marginBottom: 6,
    },
    activeTitle: {
        color: '#F57C00',
    },
    nodeDescription: {
        fontSize: 13,
        color: '#757575',
        lineHeight: 20,
        marginBottom: 8,
    },
    nodeTime: {
        fontSize: 12,
        fontWeight: '600',
        color: '#9E9E9E',
    },
});

export default ReportTimelineScreen;
