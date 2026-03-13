import React from 'react';
import {
    StyleSheet,
    View,
    Text,
    SafeAreaView,
    ScrollView,
    Platform,
    Image,
} from 'react-native';
import { Svg, Path, Rect, Circle, Line, Polyline } from 'react-native-svg';
import LinearGradient from 'react-native-linear-gradient';

const { width } = Dimensions.get('window');

const StatCard = ({ title, value, icon, colors }) => (
    <LinearGradient
        colors={colors}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.statCard}
    >
        <View style={styles.statIconWrapper}>
            {icon}
        </View>
        <View style={styles.statInfo}>
            <Text style={styles.statValue}>{value}</Text>
            <Text style={styles.statTitle}>{title}</Text>
        </View>
    </LinearGradient>
);

const AdminHomeScreen = ({ navigation }) => {
    return (
        <SafeAreaView style={styles.container}>
            <StatusBar barStyle="light-content" backgroundColor="#1B3F22" />

            <ScrollView
                contentContainerStyle={styles.scrollContent}
                showsVerticalScrollIndicator={false}
            >
                <LinearGradient
                    colors={['#1B3F22', '#2E7D32']}
                    style={styles.headerGradient}
                >
                    <View style={styles.header}>
                        <View style={styles.headerLeft}>
                            <Image 
                                source={require('../Splash/assets/saaf_pakistan_leaf_logo.png')} 
                                style={styles.headerLogo}
                                resizeMode="contain"
                            />
                            <View style={styles.headerTextWrapper}>
                                <Text style={styles.greeting}>Admin Portal</Text>
                                <Text style={styles.subGreeting}>Municipal Authority Dashboard</Text>
                            </View>
                        </View>
                        <TouchableOpacity style={styles.profileBtn}>
                            <View style={styles.avatar}>
                                <Svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#FFF" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                                    <Path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></Path>
                                    <Circle cx="12" cy="7" r="4"></Circle>
                                </Svg>
                            </View>
                        </TouchableOpacity>
                    </View>

                    <View style={styles.quickOverview}>
                        <View style={styles.overviewItem}>
                            <Text style={styles.overviewValue}>84%</Text>
                            <Text style={styles.overviewLabel}>City Saaf</Text>
                        </View>
                        <View style={styles.divider} />
                        <View style={styles.overviewItem}>
                            <Text style={styles.overviewValue}>12h</Text>
                            <Text style={styles.overviewLabel}>Avg. Resolve</Text>
                        </View>
                        <View style={styles.divider} />
                        <View style={styles.overviewItem}>
                            <Text style={styles.overviewValue}>+12%</Text>
                            <Text style={styles.overviewLabel}>Efficiency</Text>
                        </View>
                    </View>
                </LinearGradient>

                {/* Content Area */}
                <View style={styles.mainContent}>
                    {/* Stats Grid */}
                    <View style={styles.statsGrid}>
                        <StatCard
                            title="Today's Cases"
                            value="124"
                            colors={['#4CAF50', '#388E3C']}
                            icon={<Svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#FFF" strokeWidth="2.5"><Rect x="3" y="4" width="18" height="18" rx="2" ry="2" /><Line x1="16" y1="2" x2="16" y2="6" /><Line x1="8" y1="2" x2="8" y2="6" /><Line x1="3" y1="10" x2="21" y2="10" /></Svg>}
                        />
                        <StatCard
                            title="Pending"
                            value="42"
                            colors={['#FF9800', '#F57C00']}
                            icon={<Svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#FFF" strokeWidth="2.5"><Circle cx="12" cy="12" r="10" /><Polyline points="12 6 12 12 16 14" /></Svg>}
                        />
                        <StatCard
                            title="In Progress"
                            value="18"
                            colors={['#2196F3', '#1976D2']}
                            icon={<Svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#FFF" strokeWidth="2.5"><Path d="M1 3h15V17H1z" /><Path d="M16 8h4l3 3v5h-7V8z" /><Circle cx="5.5" cy="18.5" r="2.5" /><Circle cx="18.5" cy="18.5" r="2.5" /></Svg>}
                        />
                        <StatCard
                            title="Resolved"
                            value="64"
                            colors={['#9C27B0', '#7B1FA2']}
                            icon={<Svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#FFF" strokeWidth="2.5"><Path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" /><Polyline points="22 4 12 14.01 9 11.01" /></Svg>}
                        />
                    </View>

                    {/* Section Card */}
                    <View style={styles.sectionCard}>
                        <View style={styles.sectionHeader}>
                            <View>
                                <Text style={styles.sectionTitle}>City Waste Hotspots</Text>
                                <Text style={styles.sectionSubtitle}>Real-time monitoring from authority cams</Text>
                            </View>
                            <TouchableOpacity style={styles.viewMapBtn} onPress={() => navigation?.navigate('Map')}>
                                <Text style={styles.viewAll}>Live View</Text>
                            </TouchableOpacity>
                        </View>
                        <View style={styles.mapMock}>
                            <Image 
                                source={require('../Onboarding/assets/authorities_map.png')} 
                                style={styles.mapImage}
                                resizeMode="cover"
                            />
                            <View style={styles.mapOverlay} />
                            <View style={styles.mapStatusBadge}>
                                <View style={[styles.statusDot, { backgroundColor: '#4CAF50' }]} />
                                <Text style={styles.mapStatusText}>3 Active Priority Zones</Text>
                            </View>
                        </View>
                    </View>

                    {/* Quick Actions */}
                    <View style={styles.actionsHeader}>
                        <Text style={styles.label}>Authority Tools</Text>
                    </View>
                    <View style={styles.actionGrid}>
                        <TouchableOpacity 
                            style={styles.actionBtn}
                            onPress={() => navigation?.navigate('AdminWasteReports')}
                        >
                            <View style={[styles.actionIcon, { backgroundColor: '#E8F5E9' }]}>
                                <Svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#2E7D32" strokeWidth="2"><Path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" /></Svg>
                            </View>
                            <Text style={styles.actionText}>Review{'\n'}Reports</Text>
                        </TouchableOpacity>
                        <TouchableOpacity style={styles.actionBtn}>
                            <View style={[styles.actionIcon, { backgroundColor: '#E3F2FD' }]}>
                                <Svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#1565C0" strokeWidth="2"><Path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" /></Svg>
                            </View>
                            <Text style={styles.actionText}>Cleanup{'\n'}Teams</Text>
                        </TouchableOpacity>
                        <TouchableOpacity
                            style={styles.actionBtn}
                            onPress={() => navigation?.navigate('AdminDefectReport')}
                        >
                            <View style={[styles.actionIcon, { backgroundColor: '#FFF3E0' }]}>
                                <Svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#EF6C00" strokeWidth="2"><Circle cx="12" cy="12" r="10" /><Line x1="12" y1="8" x2="12" y2="12" /><Line x1="12" y1="16" x2="12.01" y2="16" /></Svg>
                            </View>
                            <Text style={styles.actionText}>Report{'\n'}Issue</Text>
                        </TouchableOpacity>
                    </View>

                    {/* Logout */}
                    <TouchableOpacity
                        style={styles.logoutBtn}
                        onPress={() => navigation?.replace('Login')}
                    >
                        <Text style={styles.logoutText}>Log Out Account</Text>
                    </TouchableOpacity>
                </View>
            </ScrollView>

            {/* Bottom Navigation */}
            <View style={styles.bottomNav}>
                <TouchableOpacity style={styles.navItem}>
                    <Svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#2E7D32" strokeWidth="2.5">
                        <Path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
                        <Polyline points="9 22 9 12 15 12 15 22" />
                    </Svg>
                    <Text style={[styles.navText, { color: '#2E7D32' }]}>Home</Text>
                </TouchableOpacity>
                <TouchableOpacity 
                    style={styles.navItem}
                    onPress={() => navigation?.navigate('AdminWasteReports')}
                >
                    <Svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#757575" strokeWidth="2">
                        <Path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                        <Path d="M14 2v6h6" />
                        <Line x1="16" y1="13" x2="8" y2="13" />
                    </Svg>
                    <Text style={styles.navText}>Reports</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.navItem}>
                    <Svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#757575" strokeWidth="2">
                        <Path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
                        <Circle cx="9" cy="7" r="4" />
                    </Svg>
                    <Text style={styles.navText}>Teams</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.navItem}>
                    <Svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#757575" strokeWidth="2">
                        <Circle cx="12" cy="12" r="3" />
                        <Path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z" />
                    </Svg>
                    <Text style={styles.navText}>Settings</Text>
                </TouchableOpacity>
            </View>
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#F8FBF8',
    },
    scrollContent: {
        paddingBottom: 110,
    },
    mainContent: {
        paddingTop: 10,
    },
    headerGradient: {
        paddingTop: 0,
        paddingBottom: 25,
        borderBottomLeftRadius: 32,
        borderBottomRightRadius: 32,
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: 24,
        paddingVertical: 20,
    },
    headerLeft: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    headerLogo: {
        width: 35,
        height: 35,
        marginRight: 12,
    },
    headerTextWrapper: {
        justifyContent: 'center',
    },
    greeting: {
        fontSize: 22,
        fontWeight: '800',
        color: '#FFF',
        letterSpacing: -0.5,
    },
    subGreeting: {
        fontSize: 13,
        color: 'rgba(255, 255, 255, 0.8)',
        marginTop: 2,
        fontWeight: '500',
    },
    profileBtn: {
        padding: 5,
    },
    avatar: {
        width: 44,
        height: 44,
        borderRadius: 22,
        backgroundColor: 'rgba(255, 255, 255, 0.2)',
        justifyContent: 'center',
        alignItems: 'center',
        borderWidth: 1.5,
        borderColor: 'rgba(255, 255, 255, 0.3)',
    },
    quickOverview: {
        flexDirection: 'row',
        backgroundColor: 'rgba(255, 255, 255, 0.1)',
        marginHorizontal: 24,
        marginTop: 10,
        borderRadius: 20,
        paddingVertical: 15,
        alignItems: 'center',
        justifyContent: 'space-around',
    },
    overviewItem: {
        alignItems: 'center',
    },
    overviewValue: {
        color: '#FFF',
        fontSize: 18,
        fontWeight: '800',
    },
    overviewLabel: {
        color: 'rgba(255, 255, 255, 0.7)',
        fontSize: 11,
        fontWeight: '600',
        marginTop: 2,
        textTransform: 'uppercase',
    },
    divider: {
        width: 1,
        height: 30,
        backgroundColor: 'rgba(255, 255, 255, 0.2)',
    },
    statsGrid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        paddingHorizontal: 20,
        justifyContent: 'space-between',
        marginTop: 15,
    },
    statCard: {
        width: (width - 56) / 2,
        padding: 18,
        borderRadius: 24,
        marginBottom: 16,
        elevation: 6,
        shadowColor: '#1B3F22',
        shadowOpacity: 0.15,
        shadowRadius: 10,
        shadowOffset: { width: 0, height: 4 },
    },
    statIconWrapper: {
        width: 36,
        height: 36,
        borderRadius: 12,
        backgroundColor: 'rgba(255,255,255,0.25)',
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 12,
    },
    statInfo: {
        marginTop: 2,
    },
    statValue: {
        fontSize: 22,
        fontWeight: '800',
        color: '#FFF',
    },
    statTitle: {
        fontSize: 12,
        color: 'rgba(255, 255, 255, 0.9)',
        fontWeight: '600',
        marginTop: 2,
    },
    sectionCard: {
        backgroundColor: '#FFF',
        marginHorizontal: 20,
        borderRadius: 28,
        padding: 20,
        marginBottom: 25,
        elevation: 4,
        shadowColor: '#1B3F22',
        shadowOpacity: 0.1,
        shadowRadius: 15,
        shadowOffset: { width: 0, height: 8 },
    },
    sectionHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'flex-start',
        marginBottom: 18,
    },
    sectionTitle: {
        fontSize: 19,
        fontWeight: '800',
        color: '#1B3F22',
    },
    sectionSubtitle: {
        fontSize: 13,
        color: '#5C7A63',
        marginTop: 2,
        fontWeight: '500',
    },
    viewMapBtn: {
        backgroundColor: '#F0F7F1',
        paddingHorizontal: 12,
        paddingVertical: 6,
        borderRadius: 10,
    },
    viewAll: {
        color: '#2E7D32',
        fontWeight: '700',
        fontSize: 12,
    },
    mapMock: {
        height: 180,
        borderRadius: 20,
        overflow: 'hidden',
        borderWidth: 1,
        borderColor: '#E8F1F8',
    },
    mapImage: {
        width: '100%',
        height: '100%',
    },
    mapOverlay: {
        ...StyleSheet.absoluteFillObject,
        backgroundColor: 'rgba(27, 63, 34, 0.1)',
    },
    mapStatusBadge: {
        position: 'absolute',
        bottom: 12,
        left: 12,
        backgroundColor: '#FFF',
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 12,
        paddingVertical: 6,
        borderRadius: 12,
        elevation: 4,
        shadowColor: '#000',
        shadowOpacity: 0.1,
        shadowRadius: 4,
        shadowOffset: { width: 0, height: 2 },
    },
    statusDot: {
        width: 8,
        height: 8,
        borderRadius: 4,
        marginRight: 8,
    },
    mapStatusText: {
        fontSize: 11,
        fontWeight: '800',
        color: '#1B3F22',
    },
    actionsHeader: {
        paddingHorizontal: 24,
        marginBottom: 15,
    },
    label: {
        fontSize: 17,
        fontWeight: '800',
        color: '#1B3F22',
    },
    actionGrid: {
        flexDirection: 'row',
        paddingHorizontal: 20,
        justifyContent: 'space-between',
        marginBottom: 35,
    },
    actionBtn: {
        width: (width - 64) / 3,
        backgroundColor: '#FFF',
        paddingVertical: 18,
        borderRadius: 20,
        alignItems: 'center',
        elevation: 2,
        shadowColor: '#1B3F22',
        shadowOpacity: 0.08,
        shadowRadius: 5,
        shadowOffset: { width: 0, height: 2 },
    },
    actionIcon: {
        width: 48,
        height: 48,
        borderRadius: 16,
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 10,
    },
    actionText: {
        fontSize: 11,
        color: '#1B3F22',
        fontWeight: '700',
        textAlign: 'center',
        lineHeight: 14,
    },
    logoutBtn: {
        marginHorizontal: 24,
        paddingVertical: 18,
        borderRadius: 20,
        backgroundColor: '#FFF1F1',
        alignItems: 'center',
        borderWidth: 1,
        borderColor: '#FFE3E3',
        marginBottom: 20,
    },
    logoutText: {
        color: '#D32F2F',
        fontWeight: '800',
        fontSize: 15,
        letterSpacing: 0.3,
    },
    bottomNav: {
        position: 'absolute',
        bottom: 25,
        left: 20,
        right: 20,
        backgroundColor: '#FFF',
        height: 70,
        borderRadius: 35,
        flexDirection: 'row',
        justifyContent: 'space-around',
        alignItems: 'center',
        elevation: 10,
        shadowColor: '#1B3F22',
        shadowOpacity: 0.15,
        shadowRadius: 15,
        shadowOffset: { width: 0, height: 8 },
    },
    navItem: {
        alignItems: 'center',
        justifyContent: 'center',
    },
    navText: {
        fontSize: 10,
        fontWeight: '700',
        color: '#757575',
        marginTop: 4,
    },
});

export default AdminHomeScreen;
