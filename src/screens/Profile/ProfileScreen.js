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
import { Svg, Path, Circle, Polyline, Rect, Line, Defs, LinearGradient, Stop, Polygon } from 'react-native-svg';

// Reusing Icons for Bottom Nav
const HomeIcon = ({ active }) => (
    <Svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke={active ? "#4CAF50" : "#9E9E9E"} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
        <Path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></Path>
        <Polyline points="9 22 9 12 15 12 15 22"></Polyline>
    </Svg>
);

const CameraIcon = ({ active }) => (
    <Svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke={active ? "#4CAF50" : "#9E9E9E"} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
        <Path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"></Path>
        <Circle cx="12" cy="13" r="4"></Circle>
    </Svg>
);

const RewardIcon = ({ active }) => (
    <Svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke={active ? "#4CAF50" : "#9E9E9E"} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
        <Circle cx="12" cy="8" r="7"></Circle>
        <Polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88"></Polyline>
    </Svg>
);

const LeaderboardIcon = ({ active }) => (
    <Svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke={active ? "#4CAF50" : "#9E9E9E"} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
        <Rect x="18" y="3" width="4" height="18"></Rect>
        <Rect x="10" y="8" width="4" height="13"></Rect>
        <Rect x="2" y="13" width="4" height="8"></Rect>
    </Svg>
);

const ProfileIcon = ({ active }) => (
    <Svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke={active ? "#4CAF50" : "#9E9E9E"} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
        <Path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></Path>
        <Circle cx="12" cy="7" r="4"></Circle>
    </Svg>
);

// Specific Icons for Profile
const SettingsIcon = ({ color = "#FFF" }) => (
    <Svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <Circle cx="12" cy="12" r="3"></Circle>
        <Path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"></Path>
    </Svg>
);

const EditIcon = ({ color = "#4CAF50" }) => (
    <Svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <Path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></Path>
        <Path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></Path>
    </Svg>
);

const MapPin = ({ color }) => (
    <Svg width="14" height="14" viewBox="0 0 24 24" fill={color} stroke={color} strokeWidth="2">
        <Path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></Path>
        <Circle cx="12" cy="10" r="3" fill="#FFF" stroke="#FFF"></Circle>
    </Svg>
);





const ImagePlaceholder = () => (
    <Svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#ddd" strokeWidth="1.5">
        <Rect x="3" y="3" width="18" height="18" rx="2" ry="2"></Rect>
        <Circle cx="8.5" cy="8.5" r="1.5"></Circle>
        <Polyline points="21 15 16 10 5 21"></Polyline>
    </Svg>
);

const HeaderBackground = () => (
    <View style={{ position: 'absolute', top: -100, left: 0, right: 0, height: 350 }}>
        <Svg width="100%" height="100%" viewBox="0 0 400 350" preserveAspectRatio="none">
            <Defs>
                <LinearGradient id="bgGradProfile" x1="0%" y1="0%" x2="100%" y2="100%">
                    <Stop offset="0%" stopColor="#4CAF50" />
                    <Stop offset="100%" stopColor="#2E7D32" />
                </LinearGradient>
            </Defs>
            <Rect width="100%" height="350" fill="url(#bgGradProfile)" />
            <Path d="M0 150 Q 150 200 400 50 L 400 0 L 0 0 Z" fill="rgba(255,255,255,0.06)" />
            {/* Wave transition at the bottom */}
            <Path d="M0 300 Q 200 350 400 300 L 400 350 L 0 350 Z" fill="#F5F5F5" />
        </Svg>
    </View>
);

const StatCard = ({ title, value }) => (
    <View style={styles.statCard}>
        <Text style={styles.statValue}>{value}</Text>
        <Text style={styles.statTitle}>{title}</Text>
    </View>
);

const ReportItem = ({ title, location, date, status, statusColor }) => (
    <View style={styles.reportCard}>
        <View style={styles.reportImagePlaceholder}>
            <ImagePlaceholder />
        </View>
        <View style={styles.reportContent}>
            <Text style={styles.reportTitle} numberOfLines={1}>{title}</Text>
            <View style={styles.reportLocationRow}>
                <MapPin color="#9E9E9E" />
                <Text style={styles.reportLocation} numberOfLines={1}>{location}</Text>
            </View>
            <Text style={styles.reportDate}>{date}</Text>
        </View>
        <View style={[styles.statusBadge, { backgroundColor: statusColor + '20' }]}>
            <Text style={[styles.statusText, { color: statusColor }]}>{status}</Text>
        </View>
    </View>
);

const BadgeItem = ({ name, icon, color }) => (
    <View style={styles.badgeItem}>
        <View style={[styles.badgeIconWrapper, { backgroundColor: color + '20' }]}>
            {icon}
        </View>
        <Text style={styles.badgeName}>{name}</Text>
    </View>
);

const ProfileScreen = ({ navigation }) => {
    // Current User Mock Data
    const USER = {
        name: 'Amina',
        location: 'Rawalpindi, PK',
        reports: 12,
        points: 840,
        rank: 18,
    };

    const getInitials = (name) => name ? name.charAt(0).toUpperCase() : '';

    return (
        <SafeAreaView style={styles.container}>
            <StatusBar barStyle="light-content" backgroundColor="#4CAF50" />
            <HeaderBackground />

            {/* Header */}
            <View style={styles.header}>
                <Text style={styles.headerTitle}>Profile</Text>
                <TouchableOpacity
                    style={styles.headerIconContainer}
                    onPress={() => navigation?.navigate('Settings')}
                >
                    <SettingsIcon color="#FFF" />
                </TouchableOpacity>
            </View>

            <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>

                {/* Profile Card */}
                <View style={styles.profileCard}>
                    <View style={styles.avatarWrapper}>
                        <View style={[styles.avatar, { backgroundColor: '#E8F5E9', justifyContent: 'center', alignItems: 'center' }]}>
                            <Text style={{ color: '#4CAF50', fontWeight: 'bold', fontSize: 32 }}>
                                {getInitials(USER.name)}
                            </Text>
                        </View>
                    </View>
                    <Text style={styles.userName}>{USER.name}</Text>
                    <View style={styles.userLocationRow}>
                        <MapPin color="#757575" />
                        <Text style={styles.userLocation}>{USER.location}</Text>
                    </View>

                    <TouchableOpacity style={styles.editProfileBtn}>
                        <EditIcon color="#FFF" />
                        <Text style={styles.editProfileText}>Edit Profile</Text>
                    </TouchableOpacity>
                </View>

                {/* Statistics Section */}
                <View style={styles.statsContainer}>
                    <StatCard title="Reports" value={USER.reports} />
                    <StatCard title="Points" value={USER.points} />
                    <StatCard title="Rank" value={`#${USER.rank}`} />
                </View>

                {/* My Reports */}
                <View style={styles.sectionHeader}>
                    <Text style={styles.sectionTitle}>My Reports</Text>
                    <TouchableOpacity onPress={() => navigation?.navigate('MyReports')}>
                        <Text style={styles.seeAllText}>See All</Text>
                    </TouchableOpacity>
                </View>

                <View style={styles.reportsList}>
                    <ReportItem
                        title="Illegal Dump in Park"
                        location="Ayub National Park"
                        date="Today, 10:30 AM"
                        status="Pending"
                        statusColor="#F44336"
                    />
                    <ReportItem
                        title="Debris on Sidewalk"
                        location="Commercial Market"
                        date="Mar 5, 09:00 AM"
                        status="Resolved"
                        statusColor="#4CAF50"
                    />
                </View>

                {/* Achievements */}
                <View style={styles.sectionHeader}>
                    <Text style={styles.sectionTitle}>Achievements</Text>
                </View>

                <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.badgesList}>
                    <BadgeItem
                        name="First Report"
                        color="#2196F3"
                        icon={<Svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#2196F3" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><Path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></Path><Polyline points="22 4 12 14.01 9 11.01"></Polyline></Svg>}
                    />
                    <BadgeItem
                        name="Clean Hero"
                        color="#4CAF50"
                        icon={<Svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#4CAF50" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><Path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"></Path></Svg>}
                    />
                    <BadgeItem
                        name="Top Reporter"
                        color="#FF9800"
                        icon={<Svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#FF9800" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><Polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></Polygon></Svg>}
                    />
                </ScrollView>



                {/* Spacer for bottom nav */}
                <View style={{ height: 100 }} />
            </ScrollView>

            {/* Bottom Navigation */}
            <View style={styles.bottomNav}>
                <TouchableOpacity style={styles.navItem} onPress={() => navigation?.navigate('Home')}>
                    <HomeIcon active={false} />
                    <Text style={styles.navText}>Home</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.navItem} onPress={() => navigation?.navigate('Camera')}>
                    <CameraIcon active={false} />
                    <Text style={styles.navText}>Report</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.navItem} onPress={() => navigation?.navigate('Reward')}>
                    <RewardIcon active={false} />
                    <Text style={styles.navText}>Rewards</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.navItem} onPress={() => navigation?.navigate('Leaderboard')}>
                    <LeaderboardIcon active={false} />
                    <Text style={styles.navText}>Leaderboard</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.navItem}>
                    <ProfileIcon active={true} />
                    <Text style={[styles.navText, styles.navTextActive]}>Profile</Text>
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
        justifyContent: 'center',
        paddingVertical: Platform.OS === 'android' ? 20 : 10,
    },
    headerTitle: {
        fontSize: 22,
        fontWeight: 'bold',
        color: '#FFF',
    },
    headerIconContainer: {
        position: 'absolute',
        right: 20,
        padding: 5,
    },
    scrollContent: {
        paddingHorizontal: 20,
        paddingTop: 10,
    },
    profileCard: {
        backgroundColor: '#FFF',
        borderRadius: 20,
        padding: 24,
        alignItems: 'center',
        marginBottom: 20,
        elevation: 5,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.1,
        shadowRadius: 10,
        marginTop: 10,
    },
    avatarWrapper: {
        marginBottom: 15,
        borderRadius: 40,
        backgroundColor: '#FFF',
        padding: 4,
        elevation: 3,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 5,
    },
    avatar: {
        width: 80,
        height: 80,
        borderRadius: 40,
        borderWidth: 2,
        borderColor: '#E8F5E9',
    },
    userName: {
        fontSize: 22,
        fontWeight: 'bold',
        color: '#333',
        marginBottom: 4,
    },
    userLocationRow: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 16,
    },
    userLocation: {
        fontSize: 13,
        color: '#757575',
        marginLeft: 4,
    },
    editProfileBtn: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#4CAF50',
        paddingHorizontal: 20,
        paddingVertical: 10,
        borderRadius: 25,
    },
    editProfileText: {
        color: '#FFF',
        fontWeight: 'bold',
        fontSize: 14,
        marginLeft: 8,
    },
    statsContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: 25,
    },
    statCard: {
        flex: 1,
        backgroundColor: '#FFF',
        borderRadius: 16,
        paddingVertical: 16,
        paddingHorizontal: 10,
        marginHorizontal: 4,
        alignItems: 'center',
        elevation: 2,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 4,
    },
    statValue: {
        fontSize: 20,
        fontWeight: '900',
        color: '#4CAF50',
        marginBottom: 4,
    },
    statTitle: {
        fontSize: 11,
        color: '#757575',
        fontWeight: '500',
        textAlign: 'center',
    },
    sectionHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 15,
    },
    sectionTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#333',
    },
    seeAllText: {
        fontSize: 13,
        color: '#4CAF50',
        fontWeight: '600',
    },
    reportsList: {
        gap: 12,
        marginBottom: 25,
    },
    reportCard: {
        flexDirection: 'row',
        backgroundColor: '#FFF',
        borderRadius: 12,
        padding: 12,
        alignItems: 'center',
        elevation: 1,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.05,
        shadowRadius: 2,
    },
    reportImagePlaceholder: {
        width: 60,
        height: 60,
        backgroundColor: '#F5F5F5',
        borderRadius: 8,
        justifyContent: 'center',
        alignItems: 'center',
    },
    reportContent: {
        flex: 1,
        marginLeft: 12,
        paddingRight: 8,
    },
    reportTitle: {
        fontSize: 15,
        fontWeight: '600',
        color: '#333',
        marginBottom: 4,
    },
    reportLocationRow: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 4,
    },
    reportLocation: {
        fontSize: 12,
        color: '#757575',
        marginLeft: 4,
        flex: 1,
    },
    reportDate: {
        fontSize: 11,
        color: '#9E9E9E',
    },
    statusBadge: {
        paddingHorizontal: 10,
        paddingVertical: 5,
        borderRadius: 12,
        alignSelf: 'flex-start',
    },
    statusText: {
        fontSize: 10,
        fontWeight: 'bold',
    },
    badgesList: {
        paddingBottom: 25,
        gap: 15,
    },
    badgeItem: {
        alignItems: 'center',
        width: 80,
    },
    badgeIconWrapper: {
        width: 60,
        height: 60,
        borderRadius: 30,
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 8,
    },
    badgeName: {
        fontSize: 12,
        color: '#333',
        fontWeight: '500',
        textAlign: 'center',
    },

    bottomNav: {
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        height: 70,
        backgroundColor: '#FFF',
        flexDirection: 'row',
        justifyContent: 'space-around',
        alignItems: 'center',
        borderTopWidth: 1,
        borderTopColor: '#EEE',
        paddingBottom: Platform.OS === 'ios' ? 20 : 0,
        elevation: 10,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: -2 },
        shadowOpacity: 0.05,
        shadowRadius: 5,
    },
    navItem: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
    },
    navText: {
        fontSize: 10,
        marginTop: 4,
        color: '#9E9E9E',
        fontWeight: '500',
    },
    navTextActive: {
        color: '#4CAF50',
        fontWeight: 'bold',
    },
});

export default ProfileScreen;
