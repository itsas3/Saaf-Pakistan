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
import { Svg, Path, Circle, Polyline, Rect, Line, Defs, LinearGradient, Stop } from 'react-native-svg';

// Reusing some base icons from HomeScreen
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

const StarIcon = ({ color = "#FFC107", size = 24 }) => (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill={color} stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <Polyline points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></Polyline>
    </Svg>
);

const TicketIcon = ({ color = "#4CAF50", size = 24 }) => (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <Rect x="3" y="10" width="18" height="12" rx="2" ry="2"></Rect>
        <Path d="M7 10V6a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v4"></Path>
    </Svg>
);

const HeaderBackground = () => (
    <View style={{ position: 'absolute', top: -100, left: 0, right: 0, height: 350 }}>
        <Svg width="100%" height="100%" viewBox="0 0 400 350" preserveAspectRatio="none">
            <Defs>
                <LinearGradient id="bgGradReward" x1="0%" y1="0%" x2="100%" y2="100%">
                    <Stop offset="0%" stopColor="#4CAF50" />
                    <Stop offset="100%" stopColor="#2E7D32" />
                </LinearGradient>
            </Defs>
            <Rect width="100%" height="350" fill="url(#bgGradReward)" />
            {/* Organic Shapes */}
            <Path d="M0 100 Q 200 150 400 50 L 400 0 L 0 0 Z" fill="rgba(255,255,255,0.06)" />
            <Path d="M-50 200 Q 150 100 300 250 T 500 150 L 500 0 L -50 0 Z" fill="rgba(255,255,255,0.03)" />
            <Circle cx="320" cy="50" r="80" fill="rgba(255,255,255,0.08)" />

            {/* Wave transition at the bottom */}
            <Path d="M0 300 Q 150 350 400 300 L 400 350 L 0 350 Z" fill="#F5F5F5" />
        </Svg>
    </View>
);

const RewardItemConfig = {
    'Discount Coupons': { icon: <TicketIcon size={28} color="#FF9800" />, bg: '#FFF3E0' },
    'Free Bus Pass': { icon: <RewardIcon active={true} size={28} color="#2196F3" />, bg: '#E3F2FD' },
    'Free Tree Sapling': { icon: <StarIcon size={28} color="#4CAF50" />, bg: '#E8F5E9' },
    'Cafe Voucher': { icon: <TicketIcon size={28} color="#E91E63" />, bg: '#FCE4EC' },
};

const RewardCard = ({ title, points, redeemable }) => {
    const config = RewardItemConfig[title] || RewardItemConfig['Discount Coupons'];

    return (
        <View style={styles.rewardCard}>
            <View style={[styles.rewardIconWrapper, { backgroundColor: config.bg }]}>
                {config.icon}
            </View>
            <View style={styles.rewardInfo}>
                <Text style={styles.rewardTitle}>{title}</Text>
                <Text style={styles.rewardPoints}>{points} points required</Text>
            </View>
            <TouchableOpacity
                style={[styles.redeemButton, !redeemable && styles.redeemButtonDisabled]}
                disabled={!redeemable}
            >
                <Text style={[styles.redeemButtonText, !redeemable && styles.redeemTextDisabled]}>
                    Redeem
                </Text>
            </TouchableOpacity>
        </View>
    );
};

const HistoryItem = ({ activity, points, date, isEarned }) => (
    <View style={styles.historyItem}>
        <View style={[styles.historyIconWrapper, { backgroundColor: isEarned ? '#E8F5E9' : '#FFEBEE' }]}>
            {isEarned ? (
                <PlusIcon color="#4CAF50" size={18} />
            ) : (
                <MinusIcon color="#F44336" size={18} />
            )}
        </View>
        <View style={styles.historyInfo}>
            <Text style={styles.historyActivity}>{activity}</Text>
            <Text style={styles.historyDate}>{date}</Text>
        </View>
        <Text style={[styles.historyPoints, { color: isEarned ? '#4CAF50' : '#F44336' }]}>
            {isEarned ? '+' : '-'}{points} pts
        </Text>
    </View>
);

const PlusIcon = ({ color, size }) => (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
        <Line x1="12" y1="5" x2="12" y2="19"></Line>
        <Line x1="5" y1="12" x2="19" y2="12"></Line>
    </Svg>
);

const MinusIcon = ({ color, size }) => (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
        <Line x1="5" y1="12" x2="19" y2="12"></Line>
    </Svg>
);

const RewardScreen = ({ navigation }) => {
    const userPoints = 120;
    const nextMilestone = 200;
    const progressPercentage = (userPoints / nextMilestone) * 100;

    return (
        <SafeAreaView style={styles.container}>
            <StatusBar barStyle="light-content" backgroundColor="#4CAF50" />
            <HeaderBackground />

            {/* Header */}
            <View style={styles.header}>
                <Text style={styles.headerTitle}>My Rewards</Text>
            </View>

            <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>

                {/* Summary Card */}
                <View style={styles.summaryCard}>
                    <View style={styles.pointsBadge}>
                        <StarIcon size={28} color="#FFD700" />
                    </View>
                    <Text style={styles.pointsValue}>{userPoints} Points</Text>
                    <Text style={styles.pointsSubtitle}>
                        Earn points by reporting waste and participating in community clean-up efforts.
                    </Text>

                    {/* Progress Bar */}
                    <View style={styles.progressContainer}>
                        <View style={styles.progressTextRow}>
                            <Text style={styles.progressText}>
                                {userPoints} / {nextMilestone} points to unlock Free Bus Pass
                            </Text>
                        </View>
                        <View style={styles.progressBarBackground}>
                            <View style={[styles.progressBarFill, { width: `${progressPercentage}%` }]} />
                        </View>
                    </View>
                </View>

                {/* Available Rewards */}
                <View style={styles.sectionHeader}>
                    <Text style={styles.sectionTitle}>Available Rewards</Text>
                </View>

                <View style={styles.rewardsList}>
                    <RewardCard title="Discount Coupons" points={50} redeemable={userPoints >= 50} />
                    <RewardCard title="Free Tree Sapling" points={100} redeemable={userPoints >= 100} />
                    <RewardCard title="Cafe Voucher" points={150} redeemable={userPoints >= 150} />
                    <RewardCard title="Free Bus Pass" points={200} redeemable={userPoints >= 200} />
                </View>

                {/* Points History */}
                <View style={styles.sectionHeader}>
                    <Text style={styles.sectionTitle}>Points History</Text>
                </View>

                <View style={styles.historyList}>
                    <HistoryItem
                        activity="Report verified by authority"
                        points={20}
                        date="Today, 02:30 PM"
                        isEarned={true}
                    />
                    <HistoryItem
                        activity="Waste report submitted"
                        points={10}
                        date="Today, 10:15 AM"
                        isEarned={true}
                    />
                    <HistoryItem
                        activity="Community clean-up reward"
                        points={50}
                        date="Mar 5, 09:00 AM"
                        isEarned={true}
                    />
                    <HistoryItem
                        activity="Redeemed Discount Coupon"
                        points={50}
                        date="Mar 2, 11:00 AM"
                        isEarned={false}
                    />
                </View>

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
                <TouchableOpacity style={styles.navItem}>
                    <RewardIcon active={true} />
                    <Text style={[styles.navText, styles.navTextActive]}>Rewards</Text>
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
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#F5F5F5',
    },
    header: {
        alignItems: 'center',
        justifyContent: 'center',
        paddingVertical: Platform.OS === 'android' ? 20 : 10,
    },
    headerTitle: {
        fontSize: 22,
        fontWeight: 'bold',
        color: '#FFF',
    },
    scrollContent: {
        paddingHorizontal: 20,
        paddingTop: 10,
    },
    summaryCard: {
        backgroundColor: '#FFF',
        borderRadius: 20,
        padding: 24,
        alignItems: 'center',
        marginBottom: 25,
        elevation: 5,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.1,
        shadowRadius: 10,
    },
    pointsBadge: {
        backgroundColor: '#FFF9C4',
        padding: 12,
        borderRadius: 40,
        marginBottom: 12,
    },
    pointsValue: {
        fontSize: 32,
        fontWeight: '900',
        color: '#333',
        marginBottom: 8,
    },
    pointsSubtitle: {
        fontSize: 14,
        color: '#757575',
        textAlign: 'center',
        lineHeight: 20,
        marginBottom: 24,
        paddingHorizontal: 10,
    },
    progressContainer: {
        width: '100%',
    },
    progressTextRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: 8,
    },
    progressText: {
        fontSize: 13,
        color: '#333',
        fontWeight: '600',
    },
    progressBarBackground: {
        height: 10,
        backgroundColor: '#E0E0E0',
        borderRadius: 5,
        width: '100%',
        overflow: 'hidden',
    },
    progressBarFill: {
        height: '100%',
        backgroundColor: '#4CAF50',
        borderRadius: 5,
    },
    sectionHeader: {
        marginBottom: 15,
    },
    sectionTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#333',
    },
    rewardsList: {
        gap: 12,
        marginBottom: 25,
    },
    rewardCard: {
        flexDirection: 'row',
        backgroundColor: '#FFF',
        borderRadius: 16,
        padding: 16,
        alignItems: 'center',
        elevation: 2,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 5,
    },
    rewardIconWrapper: {
        width: 50,
        height: 50,
        borderRadius: 25,
        justifyContent: 'center',
        alignItems: 'center',
    },
    rewardInfo: {
        flex: 1,
        marginLeft: 15,
    },
    rewardTitle: {
        fontSize: 16,
        fontWeight: 'bold',
        color: '#333',
        marginBottom: 4,
    },
    rewardPoints: {
        fontSize: 13,
        color: '#757575',
        fontWeight: '500',
    },
    redeemButton: {
        backgroundColor: '#4CAF50',
        paddingHorizontal: 16,
        paddingVertical: 8,
        borderRadius: 20,
    },
    redeemButtonDisabled: {
        backgroundColor: '#E0E0E0',
    },
    redeemButtonText: {
        color: '#FFF',
        fontWeight: 'bold',
        fontSize: 13,
    },
    redeemTextDisabled: {
        color: '#9E9E9E',
    },
    historyList: {
        backgroundColor: '#FFF',
        borderRadius: 16,
        padding: 16,
        gap: 16,
        elevation: 2,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 5,
    },
    historyItem: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    historyIconWrapper: {
        width: 36,
        height: 36,
        borderRadius: 18,
        justifyContent: 'center',
        alignItems: 'center',
    },
    historyInfo: {
        flex: 1,
        marginLeft: 12,
    },
    historyActivity: {
        fontSize: 14,
        fontWeight: '600',
        color: '#333',
        marginBottom: 2,
    },
    historyDate: {
        fontSize: 12,
        color: '#9E9E9E',
    },
    historyPoints: {
        fontSize: 14,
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
});

export default RewardScreen;
