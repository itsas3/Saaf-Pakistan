import React, { useState } from 'react';
import {
    StyleSheet,
    View,
    Text,
    SafeAreaView,
    ScrollView,
    TouchableOpacity,
    StatusBar,
    Dimensions,
    FlatList,
} from 'react-native';
import { Svg, Path, Circle, Line, Polyline, Rect } from 'react-native-svg';

const { width } = Dimensions.get('window');

const FILTER_TABS = ['All', 'Pending', 'In Progress', 'Resolved'];

const StatusBadge = ({ status }) => {
    let bgColor = '#FFF3E0';
    let textColor = '#FF9800';
    
    if (status === 'In Progress') {
        bgColor = '#E3F2FD';
        textColor = '#2196F3';
    } else if (status === 'Resolved') {
        bgColor = '#E8F5E9';
        textColor = '#4CAF50';
    }

    return (
        <View style={[styles.statusBadge, { backgroundColor: bgColor }]}>
            <Text style={[styles.statusText, { color: textColor }]}>{status}</Text>
        </View>
    );
};

const ReportCard = ({ report, onPress }) => (
    <View style={styles.reportCard}>
        <View style={styles.cardHeader}>
            <View style={styles.imagePlaceholder}>
                <Svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#757575" strokeWidth="2">
                    <Rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
                    <Circle cx="8.5" cy="8.5" r="1.5" />
                    <Polyline points="21 15 16 10 5 21" />
                </Svg>
            </View>
            <View style={styles.reportInfo}>
                <Text style={styles.wasteType}>{report.type}</Text>
                <View style={styles.locationRow}>
                    <Svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#757575" strokeWidth="2">
                        <Path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                        <Circle cx="12" cy="10" r="3" />
                    </Svg>
                    <Text style={styles.locationText} numberOfLines={1}>{report.location}</Text>
                </View>
                <Text style={styles.timeText}>{report.time}</Text>
            </View>
        </View>
        <View style={styles.cardFooter}>
            <StatusBadge status={report.status} />
            <TouchableOpacity style={styles.viewDetailsBtn} onPress={onPress}>
                <Text style={styles.viewDetailsText}>View Details</Text>
            </TouchableOpacity>
        </View>
    </View>
);

const AdminWasteReportsScreen = ({ navigation }) => {
    const [activeFilter, setActiveFilter] = useState('All');

    const reports = [
        { id: '1', type: 'Illegal Dump', location: 'Commercial Area - Block A', time: '2 mins ago', status: 'Pending' },
        { id: '2', type: 'Overflowing Bin', location: 'Public Park - Sector 4', time: '1 hour ago', status: 'In Progress' },
        { id: '3', type: 'Littering', location: 'Main Street - Road 12', time: '3 hours ago', status: 'Resolved' },
        { id: '4', type: 'Hazardous Waste', location: 'Industrial Zone - Plot 5', time: '5 hours ago', status: 'Pending' },
    ];

    const filteredReports = activeFilter === 'All' 
        ? reports 
        : reports.filter(r => r.status === activeFilter);

    return (
        <SafeAreaView style={styles.container}>
            <StatusBar barStyle="dark-content" backgroundColor="#FFF" />
            
            {/* Header */}
            <View style={styles.header}>
                <TouchableOpacity style={styles.backBtn} onPress={() => navigation?.goBack()}>
                    <Svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#333" strokeWidth="2.5">
                        <Path d="M19 12H5" />
                        <Polyline points="12 19 5 12 12 5" />
                    </Svg>
                </TouchableOpacity>
                <Text style={styles.headerTitle}>Waste Reports</Text>
                <TouchableOpacity style={styles.filterIcon}>
                    <Svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#333" strokeWidth="2">
                        <Path d="M22 3H2l8 9.46V19l4 2v-8.54L22 3z" />
                    </Svg>
                </TouchableOpacity>
            </View>

            {/* Filter Tabs */}
            <View style={styles.tabsContainer}>
                <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.tabsScroll}>
                    {FILTER_TABS.map(tab => (
                        <TouchableOpacity 
                            key={tab} 
                            style={[styles.tab, activeFilter === tab && styles.activeTab]}
                            onPress={() => setActiveFilter(tab)}
                        >
                            <Text style={[styles.tabText, activeFilter === tab && styles.activeTabText]}>{tab}</Text>
                        </TouchableOpacity>
                    ))}
                </ScrollView>
            </View>

            {/* Reports List */}
            <FlatList
                data={filteredReports}
                renderItem={({ item }) => <ReportCard report={item} onPress={() => {}} />}
                keyExtractor={item => item.id}
                contentContainerStyle={styles.listContent}
                showsVerticalScrollIndicator={false}
            />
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
        paddingVertical: 15,
        backgroundColor: '#FFF',
    },
    backBtn: {
        padding: 5,
    },
    headerTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#333',
    },
    filterIcon: {
        padding: 5,
    },
    tabsContainer: {
        backgroundColor: '#FFF',
        paddingBottom: 10,
    },
    tabsScroll: {
        paddingHorizontal: 20,
    },
    tab: {
        paddingHorizontal: 20,
        paddingVertical: 8,
        borderRadius: 20,
        marginRight: 10,
        backgroundColor: '#F0F0F0',
    },
    activeTab: {
        backgroundColor: '#4CAF50',
    },
    tabText: {
        fontSize: 14,
        fontWeight: '600',
        color: '#757575',
    },
    activeTabText: {
        color: '#FFF',
    },
    listContent: {
        padding: 20,
        paddingBottom: 40,
    },
    reportCard: {
        backgroundColor: '#FFF',
        borderRadius: 20,
        padding: 16,
        marginBottom: 16,
        elevation: 3,
        shadowColor: '#000',
        shadowOpacity: 0.05,
        shadowRadius: 10,
        shadowOffset: { width: 0, height: 4 },
    },
    cardHeader: {
        flexDirection: 'row',
    },
    imagePlaceholder: {
        width: 70,
        height: 70,
        borderRadius: 12,
        backgroundColor: '#F0F0F0',
        justifyContent: 'center',
        alignItems: 'center',
    },
    reportInfo: {
        flex: 1,
        marginLeft: 16,
    },
    wasteType: {
        fontSize: 16,
        fontWeight: 'bold',
        color: '#333',
    },
    locationRow: {
        flexDirection: 'row',
        alignItems: 'center',
        marginTop: 4,
    },
    locationText: {
        fontSize: 13,
        color: '#757575',
        marginLeft: 4,
    },
    timeText: {
        fontSize: 12,
        color: '#9E9E9E',
        marginTop: 4,
    },
    cardFooter: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginTop: 15,
        paddingTop: 15,
        borderTopWidth: 1,
        borderTopColor: '#F0F0F0',
    },
    statusBadge: {
        paddingHorizontal: 12,
        paddingVertical: 4,
        borderRadius: 12,
    },
    statusText: {
        fontSize: 12,
        fontWeight: 'bold',
    },
    viewDetailsBtn: {
        backgroundColor: '#F5F5F5',
        paddingHorizontal: 15,
        paddingVertical: 8,
        borderRadius: 10,
        borderWidth: 1,
        borderColor: '#E0E0E0',
    },
    viewDetailsText: {
        fontSize: 12,
        fontWeight: 'bold',
        color: '#333',
    },
});

export default AdminWasteReportsScreen;
