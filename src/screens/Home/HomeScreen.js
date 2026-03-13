import React from 'react';
import {
    StyleSheet,
    View,
    Text,
    SafeAreaView,
    ScrollView,
    TouchableOpacity,
    Image,
    Platform,
    TextInput,
    StatusBar,
    PermissionsAndroid,
    Modal,
} from 'react-native';
import { Svg, Path, Circle, Rect, Polyline, Line, G, Defs, LinearGradient, Stop } from 'react-native-svg';

const CircularProgress = ({ score, total, radius, strokeWidth }) => {
    const circumference = 2 * Math.PI * radius;
    const strokeDashoffset = circumference - (score / total) * circumference;

    return (
        <View style={{ alignItems: 'center', justifyContent: 'center' }}>
            <Svg width={radius * 2 + strokeWidth} height={radius * 2 + strokeWidth} viewBox={`0 0 ${radius * 2 + strokeWidth} ${radius * 2 + strokeWidth}`}>
                {/* Background Circle */}
                <Circle
                    cx={radius + strokeWidth / 2}
                    cy={radius + strokeWidth / 2}
                    r={radius}
                    stroke="#E0E0E0"
                    strokeWidth={strokeWidth}
                    fill="none"
                />
                {/* Progress Circle */}
                <Circle
                    cx={radius + strokeWidth / 2}
                    cy={radius + strokeWidth / 2}
                    r={radius}
                    stroke="#4CAF50"
                    strokeWidth={strokeWidth}
                    fill="none"
                    strokeDasharray={circumference}
                    strokeDashoffset={strokeDashoffset}
                    strokeLinecap="round"
                    transform={`rotate(-90 ${radius + strokeWidth / 2} ${radius + strokeWidth / 2})`}
                />
            </Svg>
            <View style={{ position: 'absolute', alignItems: 'center' }}>
                <Text style={{ fontSize: 24, fontWeight: 'bold', color: '#333' }}>{score}</Text>
                <Text style={{ fontSize: 12, color: '#757575' }}>out of {total}</Text>
            </View>
        </View>
    );
};

// Custom Icons
const BellIcon = ({ color = "#333" }) => (
    <Svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <Path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"></Path>
        <Path d="M13.73 21a2 2 0 0 1-3.46 0"></Path>
    </Svg>
);

const PlusIcon = () => (
    <Svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
        <Line x1="12" y1="5" x2="12" y2="19"></Line>
        <Line x1="5" y1="12" x2="19" y2="12"></Line>
    </Svg>
);

const SearchIcon = ({ color = "#9E9E9E", size = 18 }) => (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <Circle cx="11" cy="11" r="8"></Circle>
        <Line x1="21" y1="21" x2="16.65" y2="16.65"></Line>
    </Svg>
);

const PlusCircleIcon = ({ color = "#FFF", size = 18 }) => (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <Circle cx="12" cy="12" r="10"></Circle>
        <Line x1="12" y1="8" x2="12" y2="16"></Line>
        <Line x1="8" y1="12" x2="16" y2="12"></Line>
    </Svg>
);

const MapPin = ({ color }) => (
    <Svg width="24" height="24" viewBox="0 0 24 24" fill={color} stroke="#fff" strokeWidth="1.5">
        <Path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></Path>
        <Circle cx="12" cy="10" r="3" fill="#fff" stroke="none"></Circle>
    </Svg>
);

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

const MockMapBackground = () => (
    <Svg width="100%" height="100%" viewBox="0 0 400 250" preserveAspectRatio="none">
        <Rect width="100%" height="100%" fill="#E8F1E8" />
        <Path d="M0 50 L100 80 L180 30 L250 100 L400 80" stroke="#FFF" strokeWidth="8" fill="none" strokeLinejoin="round" />
        <Path d="M50 0 L80 150 L200 180 L350 250" stroke="#FFF" strokeWidth="6" fill="none" strokeLinejoin="round" />
        <Path d="M0 200 L150 130 L300 180 L400 150" stroke="#FFF" strokeWidth="5" fill="none" strokeLinejoin="round" />
        <Path d="M180 30 L250 0" stroke="#FFF" strokeWidth="6" fill="none" />
        <Path d="M200 180 Q250 150 280 180 Q250 220 200 180 Z" fill="#Dcedc8" />
        <Path d="M80 50 Q120 20 150 60 Q100 100 80 50 Z" fill="#Dcedc8" />
    </Svg>
);

const HeaderBackground = () => (
    <View style={{ position: 'absolute', top: -100, left: 0, right: 0, height: 440 }}>
        <Svg width="100%" height="100%" viewBox="0 0 400 440" preserveAspectRatio="none">
            <Defs>
                <LinearGradient id="bgGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                    <Stop offset="0%" stopColor="#4CAF50" />
                    <Stop offset="100%" stopColor="#2E7D32" />
                </LinearGradient>
            </Defs>
            <Rect width="100%" height="440" fill="url(#bgGrad)" />
            {/* Organic Shapes */}
            <Path d="M0 150 Q 150 200 400 100 L 400 0 L 0 0 Z" fill="rgba(255,255,255,0.06)" />
            <Path d="M-50 250 Q 100 150 250 280 T 500 200 L 500 0 L -50 0 Z" fill="rgba(255,255,255,0.03)" />
            <Circle cx="350" cy="50" r="100" fill="rgba(255,255,255,0.08)" />
            <Circle cx="50" cy="250" r="80" fill="rgba(255,255,255,0.05)" />

            {/* Wave transition at the bottom */}
            <Path d="M0 390 Q 100 440 250 390 T 400 440 L 400 440 L 0 440 Z" fill="#F5F5F5" />
            <Path d="M0 440 L 400 440 L 400 440 L 0 440 Z" fill="#F5F5F5" />
        </Svg>
    </View>
);

const StatCard = ({ title, value, color }) => (
    <View style={styles.statCard}>
        <Text style={[styles.statValue, { color }]}>{value}</Text>
        <Text style={styles.statTitle}>{title}</Text>
    </View>
);

const ReportCard = ({ title, location, status, statusColor, date }) => (
    <View style={styles.reportCard}>
        <View style={styles.reportImagePlaceholder}>
            <Svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="#ddd" strokeWidth="1.5">
                <Rect x="3" y="3" width="18" height="18" rx="2" ry="2"></Rect>
                <Circle cx="8.5" cy="8.5" r="1.5"></Circle>
                <Polyline points="21 15 16 10 5 21"></Polyline>
            </Svg>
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

const HomeScreen = ({ navigation }) => {
    const [permissionModalVisible, setPermissionModalVisible] = React.useState(false);

    const handleCameraNavigation = async () => {
        if (Platform.OS === 'android') {
            try {
                const cameraGranted = await PermissionsAndroid.check(PermissionsAndroid.PERMISSIONS.CAMERA);
                const locationGranted = await PermissionsAndroid.check(PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION);

                if (cameraGranted && locationGranted) {
                    navigation?.navigate('Camera');
                } else {
                    setPermissionModalVisible(true);
                }
            } catch (err) {
                console.warn(err);
            }
        } else {
            setPermissionModalVisible(true);
        }
    };

    const requestPermissions = async () => {
        setPermissionModalVisible(false);
        if (Platform.OS === 'android') {
            try {
                const granted = await PermissionsAndroid.requestMultiple([
                    PermissionsAndroid.PERMISSIONS.CAMERA,
                    PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION,
                ]);
                if (
                    granted[PermissionsAndroid.PERMISSIONS.CAMERA] === PermissionsAndroid.RESULTS.GRANTED &&
                    granted[PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION] === PermissionsAndroid.RESULTS.GRANTED
                ) {
                    navigation?.navigate('Camera');
                }
            } catch (err) {
                console.warn(err);
            }
        }
    };

    return (
        <SafeAreaView style={styles.container}>
            <StatusBar barStyle="light-content" backgroundColor="#4CAF50" />
            <HeaderBackground />

            {/* Header */}
            <View style={styles.header}>
                <View style={styles.headerLeft}>
                    <Image
                        source={require('./assets/icon_new.jpg')}
                        style={[styles.headerLogo, { borderRadius: 8 }]}
                        resizeMode="contain"
                    />
                    <Text style={[styles.headerTitle, { color: '#FFF' }]}>Saaf Pakistan</Text>
                </View>
                <TouchableOpacity style={styles.bellIconWrapper}>
                    <BellIcon color="#FFF" />
                    <View style={[styles.notificationBadge, { borderColor: '#4CAF50' }]} />
                </TouchableOpacity>
            </View>

            <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
                {/* Welcome Message */}
                <Text style={[styles.welcomeText, { color: '#FFF' }]}>Hello Amina,</Text>
                <Text style={[styles.subtitleText, { color: 'rgba(255,255,255,0.9)' }]}>Let's keep Rawalpindi clean today.</Text>

                {/* Score Card Using Circular Progress */}
                <View style={styles.scoreCard}>
                    <View style={styles.scoreContentRow}>
                        <View style={styles.scoreTextCol}>
                            <Text style={styles.scoreTitle}>Cleanliness{'\n'}Score</Text>
                            <Text style={styles.scoreSubtext}>Great job! Your area is improving.</Text>
                        </View>
                        <View style={styles.scoreChartCol}>
                            <CircularProgress score={85} total={100} radius={40} strokeWidth={8} />
                        </View>
                    </View>
                </View>

                {/* Map Section Mockup */}
                <View style={styles.mapContainer}>
                    <View style={styles.mapBackground}>
                        <MockMapBackground />
                    </View>

                    {/* Search Bar matching screenshot */}
                    <View style={styles.searchBar}>
                        <SearchIcon size={18} color="#9E9E9E" />
                        <TextInput placeholder="Search" placeholderTextColor="#9E9E9E" style={styles.searchInput} />
                    </View>

                    {/* Custom Map Markers with Tooltips */}
                    {/* Red Pin - Pending */}
                    <View style={[styles.customPin, { top: 70, left: 30 }]}>
                        <View style={[styles.tooltipCard, styles.shadow]}>
                            <Text style={[styles.tooltipTitle, { color: '#F44336' }]}>Pending</Text>
                            <Text style={styles.tooltipSubtitle}>Illegal Dump near PWD</Text>
                        </View>
                        <View style={[styles.pinDot, { backgroundColor: '#F44336', marginTop: 10, alignSelf: 'flex-end', marginRight: 20 }]} />
                    </View>

                    {/* Yellow Pin - Under Review */}
                    <View style={[styles.customPin, { top: 90, left: 160 }]}>
                        <View style={[styles.tooltipCard, styles.shadow]}>
                            <Text style={[styles.tooltipTitle, { color: '#FFB300' }]}>Under Review</Text>
                            <Text style={styles.tooltipSubtitle}>Overflowing Bin</Text>
                        </View>
                        <View style={[styles.pinDot, { backgroundColor: '#FFB300', marginTop: 10, alignSelf: 'flex-start', marginLeft: 20 }]} />
                    </View>

                    {/* Green Pin - Resolved */}
                    <View style={[styles.customPin, { bottom: 50, left: 130 }]}>
                        <View style={[styles.tooltipCard, styles.shadow]}>
                            <Text style={[styles.tooltipTitle, { color: '#4CAF50' }]}>Resolved</Text>
                            <Text style={styles.tooltipSubtitle}>Construction Waste{'\n'}Cleaned</Text>
                        </View>
                        <View style={[styles.pinDot, { backgroundColor: '#4CAF50', marginTop: -20, alignSelf: 'flex-start', marginLeft: -10 }]} />
                    </View>

                    <TouchableOpacity style={styles.fabReportMock} onPress={handleCameraNavigation}>
                        <PlusCircleIcon size={18} color="#FFF" />
                        <Text style={styles.fabTextMock}>Report Waste</Text>
                    </TouchableOpacity>
                </View>

                {/* Stats Section */}
                <View style={styles.statsContainer}>
                    <StatCard title="Reports Today" value="12" color="#2196F3" />
                    <StatCard title="Waste Spots Cleaned" value="156" color="#4CAF50" />
                    <StatCard title="Your Points" value="840" color="#FF9800" />
                </View>

                {/* Recent Reports Section */}
                <View style={styles.sectionHeader}>
                    <Text style={styles.sectionTitle}>Recent Reports</Text>
                    <TouchableOpacity onPress={() => navigation?.navigate('MyReports')}>
                        <Text style={styles.seeAllText}>See All</Text>
                    </TouchableOpacity>
                </View>

                <View style={styles.reportsList}>
                    <ReportCard
                        title="Illegal Dump in Park"
                        location="Ayub National Park, Rawalpindi"
                        status="Pending"
                        statusColor="#F44336"
                        date="Today, 10:30 AM"
                    />
                    <ReportCard
                        title="Overflowing Bin"
                        location="Saddar Bazaar, Rawalpindi"
                        status="Under Review"
                        statusColor="#FFC107"
                        date="Yesterday, 4:15 PM"
                    />
                    <ReportCard
                        title="Debris on Sidewalk"
                        location="Commercial Market, Rawalpindi"
                        status="Resolved"
                        statusColor="#4CAF50"
                        date="Mar 5, 09:00 AM"
                    />
                </View>

                {/* Spacer for bottom nav */}
                <View style={{ height: 100 }} />
            </ScrollView>



            {/* Bottom Navigation */}
            <View style={styles.bottomNav}>
                <TouchableOpacity style={styles.navItem}>
                    <HomeIcon active={true} />
                    <Text style={[styles.navText, styles.navTextActive]}>Home</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.navItem} onPress={handleCameraNavigation}>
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
                <TouchableOpacity style={styles.navItem} onPress={() => navigation?.navigate('Profile')}>
                    <ProfileIcon active={false} />
                    <Text style={styles.navText}>Profile</Text>
                </TouchableOpacity>
            </View>

            {/* Permission Modal */}
            <Modal
                transparent={true}
                visible={permissionModalVisible}
                animationType="fade"
                onRequestClose={() => setPermissionModalVisible(false)}
            >
                <View style={styles.modalOverlay}>
                    <View style={styles.modalContent}>
                        <View style={styles.iconContainer}>
                            <CameraIcon active={true} />
                        </View>
                        <Text style={styles.modalTitle}>Camera & Location Needed</Text>
                        <Text style={styles.modalText}>
                            Saaf Pakistan needs your camera to take photos of waste, and your location to accurately report where the issue is.
                        </Text>
                        <View style={styles.modalActions}>
                            <TouchableOpacity style={[styles.modalButton, styles.cancelButton]} onPress={() => setPermissionModalVisible(false)}>
                                <Text style={styles.cancelButtonText}>Not Now</Text>
                            </TouchableOpacity>
                            <TouchableOpacity style={[styles.modalButton, styles.allowButton]} onPress={requestPermissions}>
                                <Text style={styles.allowButtonText}>Allow</Text>
                            </TouchableOpacity>
                        </View>
                    </View>
                </View>
            </Modal>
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
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: 20,
        paddingTop: Platform.OS === 'android' ? 15 : 10,
        paddingBottom: 10,
    },
    headerLeft: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    headerLogo: {
        width: 36,
        height: 36,
        marginRight: 8,
    },
    headerTitle: {
        fontSize: 22,
        fontWeight: 'bold',
        color: '#4CAF50',
    },
    bellIconWrapper: {
        padding: 5,
        position: 'relative',
    },
    notificationBadge: {
        position: 'absolute',
        top: 6,
        right: 6,
        width: 10,
        height: 10,
        borderRadius: 5,
        backgroundColor: '#F44336',
        borderWidth: 2,
        borderColor: '#F5F5F5',
    },
    scrollContent: {
        paddingHorizontal: 20,
        paddingTop: 10,
    },
    welcomeText: {
        fontSize: 24,
        fontWeight: 'bold',
        color: '#333',
    },
    subtitleText: {
        fontSize: 16,
        color: '#757575',
        marginTop: 4,
        marginBottom: 20,
    },
    scoreCard: {
        backgroundColor: '#FFF',
        borderRadius: 16,
        padding: 20,
        marginBottom: 20,
        elevation: 3,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 8,
    },
    scoreContentRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    scoreTextCol: {
        flex: 1,
        paddingRight: 15,
    },
    scoreTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#333',
        marginBottom: 8,
    },
    scoreSubtext: {
        fontSize: 13,
        color: '#757575',
        lineHeight: 18,
    },
    scoreChartCol: {
        justifyContent: 'center',
        alignItems: 'center',
    },
    mapContainer: {
        height: 260,
        borderRadius: 16,
        overflow: 'hidden',
        marginBottom: 20,
        backgroundColor: '#E3F2FD',
        position: 'relative',
        elevation: 2,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 5,
    },
    mapBackground: {
        ...StyleSheet.absoluteFillObject
    },
    searchBar: {
        position: 'absolute', top: 15, left: 15, right: 15, zIndex: 10,
        backgroundColor: '#FFF', flexDirection: 'row', alignItems: 'center',
        paddingHorizontal: 15, borderRadius: 12, height: 45, elevation: 3,
        shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.1, shadowRadius: 4
    },
    searchInput: { flex: 1, marginLeft: 10, fontSize: 15, color: '#333' },

    customPin: {
        position: 'absolute',
        alignItems: 'center', zIndex: 5,
    },
    tooltipCard: {
        backgroundColor: '#FFF', paddingHorizontal: 10, paddingVertical: 8,
        borderRadius: 10, minWidth: 100,
    },
    tooltipTitle: { fontSize: 11, fontWeight: 'bold', marginBottom: 2 },
    tooltipSubtitle: { fontSize: 11, color: '#333', fontWeight: '500' },
    pinDot: { width: 14, height: 14, borderRadius: 7, borderColor: '#FFF', borderWidth: 2, elevation: 2 },
    shadow: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 3,
    },
    fabReportMock: {
        position: 'absolute', bottom: 15, right: 15, backgroundColor: '#4CAF50',
        flexDirection: 'row', alignItems: 'center', paddingHorizontal: 16,
        paddingVertical: 12, borderRadius: 30, elevation: 5, zIndex: 10,
        shadowColor: '#4CAF50', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.3, shadowRadius: 5
    },
    fabTextMock: { color: '#FFF', fontWeight: 'bold', marginLeft: 8, fontSize: 13 },

    statsContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: 25,
    },
    statCard: {
        backgroundColor: '#FFF',
        borderRadius: 12,
        padding: 15,
        flex: 1,
        marginHorizontal: 4,
        alignItems: 'center',
        elevation: 2,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.05,
        shadowRadius: 3,
    },
    statValue: {
        fontSize: 22,
        fontWeight: 'bold',
        marginBottom: 4,
    },
    statTitle: {
        fontSize: 11,
        color: '#757575',
        textAlign: 'center',
        fontWeight: '500',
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
        fontSize: 14,
        color: '#4CAF50',
        fontWeight: '600',
    },
    reportsList: {
        gap: 12,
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
        marginLeft: 2,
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
    modalOverlay: {
        flex: 1,
        backgroundColor: 'rgba(0,0,0,0.5)',
        justifyContent: 'center',
        alignItems: 'center',
    },
    modalContent: {
        width: '85%',
        backgroundColor: '#FFF',
        borderRadius: 16,
        padding: 24,
        alignItems: 'center',
        elevation: 5,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.25,
        shadowRadius: 4,
    },
    iconContainer: {
        width: 60,
        height: 60,
        borderRadius: 30,
        backgroundColor: '#E8F5E9',
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 16,
    },
    modalTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#333',
        marginBottom: 8,
        textAlign: 'center',
    },
    modalText: {
        fontSize: 14,
        color: '#757575',
        textAlign: 'center',
        lineHeight: 20,
        marginBottom: 24,
    },
    modalActions: {
        flexDirection: 'row',
        width: '100%',
        justifyContent: 'space-between',
    },
    modalButton: {
        flex: 1,
        paddingVertical: 12,
        borderRadius: 8,
        alignItems: 'center',
    },
    cancelButton: {
        backgroundColor: '#F5F5F5',
        marginRight: 8,
    },
    allowButton: {
        backgroundColor: '#4CAF50',
        marginLeft: 8,
    },
    cancelButtonText: {
        color: '#757575',
        fontWeight: '600',
        fontSize: 15,
    },
    allowButtonText: {
        color: '#FFF',
        fontWeight: 'bold',
        fontSize: 15,
    },
});

export default HomeScreen;
