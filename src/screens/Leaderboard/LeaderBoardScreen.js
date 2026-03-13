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
import { Svg, Path, Circle, Polyline, Rect, Line, Defs, LinearGradient, Stop } from 'react-native-svg';

// Custom Icons for Bottom Nav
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



const HeaderBackground = () => (
    <View style={{ position: 'absolute', top: -100, left: 0, right: 0, height: 350 }}>
        <Svg width="100%" height="100%" viewBox="0 0 400 350" preserveAspectRatio="none">
            <Defs>
                <LinearGradient id="bgGradLeaderboard" x1="0%" y1="0%" x2="100%" y2="100%">
                    <Stop offset="0%" stopColor="#4CAF50" />
                    <Stop offset="100%" stopColor="#2E7D32" />
                </LinearGradient>
            </Defs>
            <Rect width="100%" height="350" fill="url(#bgGradLeaderboard)" />
            {/* Organic Shapes for slightly different look than rewards */}
            <Path d="M0 150 Q 150 200 400 50 L 400 0 L 0 0 Z" fill="rgba(255,255,255,0.06)" />
            <Circle cx="80" cy="80" r="120" fill="rgba(255,255,255,0.04)" />

            {/* Wave transition at the bottom */}
            <Path d="M0 300 Q 200 350 400 300 L 400 350 L 0 350 Z" fill="#F5F5F5" />
        </Svg>
    </View>
);

// Mock Data
const TOP_USERS = [
    { id: 2, name: 'Bilal A.', points: 1050, avatar: 'https://i.pravatar.cc/150?u=bilal', rank: 2, color: '#C0C0C0' }, // Silver
    { id: 1, name: 'Ayesha K.', points: 1420, avatar: 'https://i.pravatar.cc/150?u=ayesha', rank: 1, color: '#FFD700' }, // Gold
    { id: 3, name: 'Zain M.', points: 980, avatar: 'https://i.pravatar.cc/150?u=zain', rank: 3, color: '#CD7F32' },  // Bronze
];

const OTHER_USERS = [
    { id: 4, name: 'Fatima S.', points: 840, avatar: 'https://i.pravatar.cc/150?u=fatima' },
    { id: 5, name: 'Omar R.', points: 790, avatar: 'https://i.pravatar.cc/150?u=omar' },
    { id: 6, name: 'Sara J.', points: 650, avatar: 'https://i.pravatar.cc/150?u=sara' },
    { id: 7, name: 'Ahmed Q.', points: 510, avatar: 'https://i.pravatar.cc/150?u=ahmed' },
    { id: 8, name: 'Mariam P.', points: 430, avatar: 'https://i.pravatar.cc/150?u=mariam' },
];

const CURRENT_USER = {
    rank: 18,
    name: 'Amina (You)',
    points: 120,
    avatar: 'https://i.pravatar.cc/150?u=amina'
};

const LeaderBoardScreen = ({ navigation }) => {
    const [filter, setFilter] = useState('This Month');

    const getInitials = (name) => name ? name.charAt(0).toUpperCase() : '';

    const renderTopUser = (user, isFirst) => (
        <View key={user.id} style={[styles.topUserCard, isFirst && styles.topUserCardFirst]}>
            <View style={styles.avatarContainer}>
                <View style={[styles.avatar, isFirst && styles.avatarFirst, { backgroundColor: '#E8F5E9', justifyContent: 'center', alignItems: 'center' }]}>
                    <Text style={{ color: '#4CAF50', fontWeight: 'bold', fontSize: isFirst ? 32 : 24 }}>
                        {getInitials(user.name)}
                    </Text>
                </View>
                <View style={[styles.medalBadge, { backgroundColor: user.color }]}>
                    <Text style={styles.medalBadgeText}>{user.rank}</Text>
                </View>
            </View>
            <Text style={styles.topUserName} numberOfLines={1}>{user.name}</Text>
            <Text style={styles.topUserPoints}>{user.points} pts</Text>
        </View>
    );

    return (
        <SafeAreaView style={styles.container}>
            <StatusBar barStyle="light-content" backgroundColor="#4CAF50" />
            <HeaderBackground />

            {/* Header */}
            <View style={styles.header}>
                <Text style={styles.headerTitle}>Leaderboard</Text>
                <Text style={styles.headerSubtitle}>Top contributors keeping the city clean</Text>
            </View>

            {/* Filter Tabs */}
            <View style={styles.filterContainer}>
                {['This Week', 'This Month', 'All Time'].map((tab) => (
                    <TouchableOpacity
                        key={tab}
                        style={[styles.filterTab, filter === tab && styles.filterTabActive]}
                        onPress={() => setFilter(tab)}
                    >
                        <Text style={[styles.filterText, filter === tab && styles.filterTextActive]}>
                            {tab}
                        </Text>
                    </TouchableOpacity>
                ))}
            </View>

            <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>

                {/* Top 3 Section */}
                <View style={styles.topThreeContainer}>
                    {renderTopUser(TOP_USERS[0], false)}
                    {renderTopUser(TOP_USERS[1], true)}
                    {renderTopUser(TOP_USERS[2], false)}
                </View>

                {/* List of other users */}
                <View style={styles.listContainer}>
                    {OTHER_USERS.map((user, index) => (
                        <View key={user.id} style={styles.listItem}>
                            <Text style={styles.listRank}>#{index + 4}</Text>
                            <View style={[styles.listAvatar, { backgroundColor: '#E8F5E9', justifyContent: 'center', alignItems: 'center' }]}>
                                <Text style={{ color: '#4CAF50', fontWeight: 'bold', fontSize: 18 }}>
                                    {getInitials(user.name)}
                                </Text>
                            </View>
                            <Text style={styles.listName}>{user.name}</Text>
                            <Text style={styles.listPoints}>{user.points} pts</Text>
                        </View>
                    ))}
                </View>

                {/* Spacer for bottom nav & fixed card */}
                <View style={{ height: 160 }} />
            </ScrollView>

            {/* Current User Fixed Card */}
            <View style={styles.currentUserCardWrapper}>
                <View style={styles.currentUserCard}>
                    <View style={[styles.listAvatar, { backgroundColor: '#4CAF50', justifyContent: 'center', alignItems: 'center' }]}>
                        <Text style={{ color: '#FFF', fontWeight: 'bold', fontSize: 18 }}>
                            {getInitials(CURRENT_USER.name)}
                        </Text>
                    </View>
                    <View style={{ flex: 1 }}>
                        <Text style={[styles.listName, { fontWeight: 'bold' }]}>{CURRENT_USER.name}</Text>
                        <Text style={{ color: '#4CAF50', fontWeight: 'bold', marginTop: 2, fontSize: 13 }}>
                            Your Rank – #{CURRENT_USER.rank} with {CURRENT_USER.points} points
                        </Text>
                    </View>
                </View>
            </View>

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
                <TouchableOpacity style={styles.navItem}>
                    <LeaderboardIcon active={true} />
                    <Text style={[styles.navText, styles.navTextActive]}>Leaderboard</Text>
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
        fontSize: 24,
        fontWeight: 'bold',
        color: '#FFF',
    },
    headerSubtitle: {
        fontSize: 14,
        color: 'rgba(255,255,255,0.9)',
        marginTop: 4,
    },
    filterContainer: {
        flexDirection: 'row',
        justifyContent: 'center',
        paddingHorizontal: 20,
        marginBottom: 20,
        marginTop: 10,
    },
    filterTab: {
        paddingHorizontal: 16,
        paddingVertical: 8,
        borderRadius: 20,
        marginHorizontal: 4,
        backgroundColor: 'rgba(255,255,255,0.2)',
    },
    filterTabActive: {
        backgroundColor: '#FFF',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 2,
    },
    filterText: {
        color: '#FFF',
        fontWeight: '600',
        fontSize: 13,
    },
    filterTextActive: {
        color: '#4CAF50',
    },
    scrollContent: {
        paddingTop: 10,
    },
    topThreeContainer: {
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'flex-end',
        paddingHorizontal: 20,
        marginBottom: 30,
        height: 180,
    },
    topUserCard: {
        alignItems: 'center',
        backgroundColor: '#FFF',
        borderRadius: 16,
        paddingVertical: 15,
        paddingHorizontal: 10,
        width: 100,
        marginHorizontal: 5,
        elevation: 4,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.1,
        shadowRadius: 8,
        height: 140,
        justifyContent: 'center',
    },
    topUserCardFirst: {
        height: 160,
        width: 110,
        zIndex: 10,
    },
    avatarContainer: {
        position: 'relative',
        marginBottom: 10,
    },
    avatar: {
        width: 60,
        height: 60,
        borderRadius: 30,
        borderWidth: 3,
        borderColor: '#E0E0E0',
    },
    avatarFirst: {
        width: 76,
        height: 76,
        borderRadius: 38,
        borderColor: '#FFD700',
    },
    medalBadge: {
        position: 'absolute',
        bottom: -5,
        alignSelf: 'center',
        width: 24,
        height: 24,
        borderRadius: 12,
        justifyContent: 'center',
        alignItems: 'center',
        borderWidth: 2,
        borderColor: '#FFF',
    },
    medalBadgeText: {
        color: '#FFF',
        fontWeight: 'bold',
        fontSize: 12,
    },
    topUserName: {
        fontSize: 13,
        fontWeight: 'bold',
        color: '#333',
        marginBottom: 4,
    },
    topUserPoints: {
        fontSize: 12,
        color: '#4CAF50',
        fontWeight: '600',
    },
    listContainer: {
        paddingHorizontal: 20,
        gap: 12,
        backgroundColor: '#F5F5F5',
    },
    listItem: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#FFF',
        padding: 12,
        borderRadius: 12,
        elevation: 1,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.05,
        shadowRadius: 3,
    },
    listRank: {
        width: 30,
        fontSize: 14,
        fontWeight: 'bold',
        color: '#9E9E9E',
    },
    listAvatar: {
        width: 40,
        height: 40,
        borderRadius: 20,
        marginRight: 12,
    },
    listName: {
        flex: 1,
        fontSize: 15,
        fontWeight: '500',
        color: '#333',
    },
    listPoints: {
        fontSize: 14,
        fontWeight: '600',
        color: '#757575',
    },
    currentUserCardWrapper: {
        position: 'absolute',
        bottom: 70, // right above bottom nav
        left: 0,
        right: 0,
        paddingHorizontal: 15,
        paddingBottom: 15,
    },
    currentUserCard: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#E8F5E9',
        padding: 16,
        borderRadius: 16,
        borderWidth: 1,
        borderColor: '#A5D6A7',
        elevation: 5,
        shadowColor: '#4CAF50',
        shadowOffset: { width: 0, height: -2 },
        shadowOpacity: 0.1,
        shadowRadius: 8,
    },
    currentUserRank: {
        width: 40,
        fontSize: 16,
        fontWeight: 'bold',
        color: '#4CAF50',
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

export default LeaderBoardScreen;
