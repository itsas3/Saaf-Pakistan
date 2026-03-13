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
    Switch,
} from 'react-native';
import { Svg, Path, Line, Polyline, Circle, Rect } from 'react-native-svg';

// Icons
const ArrowLeft = ({ color = "#333" }) => (
    <Svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
        <Line x1="19" y1="12" x2="5" y2="12"></Line>
        <Polyline points="12 19 5 12 12 5"></Polyline>
    </Svg>
);

const UserIcon = ({ color = "#757575" }) => (
    <Svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <Path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></Path>
        <Circle cx="12" cy="7" r="4"></Circle>
    </Svg>
);

const LockIcon = ({ color = "#757575" }) => (
    <Svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <Rect x="3" y="11" width="18" height="11" rx="2" ry="2"></Rect>
        <Path d="M7 11V7a5 5 0 0 1 10 0v4"></Path>
    </Svg>
);

const BellIcon = ({ color = "#757575" }) => (
    <Svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <Path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"></Path>
        <Path d="M13.73 21a2 2 0 0 1-3.46 0"></Path>
    </Svg>
);

const GlobeIcon = ({ color = "#757575" }) => (
    <Svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <Circle cx="12" cy="12" r="10"></Circle>
        <Line x1="2" y1="12" x2="22" y2="12"></Line>
        <Path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></Path>
    </Svg>
);

const MoonIcon = ({ color = "#757575" }) => (
    <Svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <Path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></Path>
    </Svg>
);

const HelpIcon = ({ color = "#757575" }) => (
    <Svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <Circle cx="12" cy="12" r="10"></Circle>
        <Path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"></Path>
        <Line x1="12" y1="17" x2="12.01" y2="17"></Line>
    </Svg>
);

const ShieldIcon = ({ color = "#757575" }) => (
    <Svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <Path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></Path>
    </Svg>
);

const FileTextIcon = ({ color = "#757575" }) => (
    <Svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <Path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></Path>
        <Polyline points="14 2 14 8 20 8"></Polyline>
        <Line x1="16" y1="13" x2="8" y2="13"></Line>
        <Line x1="16" y1="17" x2="8" y2="17"></Line>
        <Polyline points="10 9 9 9 8 9"></Polyline>
    </Svg>
);

const LogoutIcon = ({ color = "#FFF" }) => (
    <Svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <Path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"></Path>
        <Polyline points="16 17 21 12 16 7"></Polyline>
        <Line x1="21" y1="12" x2="9" y2="12"></Line>
    </Svg>
);

const ChevronRight = ({ color = "#9E9E9E" }) => (
    <Svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <Polyline points="9 18 15 12 9 6"></Polyline>
    </Svg>
);

const SettingsItem = ({ icon, title, value, hasSwitch, switchValue, onSwitchChange }) => (
    <TouchableOpacity style={styles.settingsItem} disabled={hasSwitch} activeOpacity={0.6}>
        <View style={styles.settingsIconWrapper}>
            {icon}
        </View>
        <Text style={styles.settingsTitle}>{title}</Text>

        {value && <Text style={styles.settingsValue}>{value}</Text>}

        {hasSwitch ? (
            <Switch
                trackColor={{ false: "#E0E0E0", true: "#A5D6A7" }}
                thumbColor={switchValue ? "#4CAF50" : "#F5F5F5"}
                ios_backgroundColor="#E0E0E0"
                onValueChange={onSwitchChange}
                value={switchValue}
            />
        ) : (
            <ChevronRight />
        )}
    </TouchableOpacity>
);

const SettingsScreen = ({ navigation }) => {
    // Mock States for toggles
    const [notificationsEnabled, setNotificationsEnabled] = useState(true);
    const [darkModeEnabled, setDarkModeEnabled] = useState(false);

    return (
        <SafeAreaView style={styles.container}>
            <StatusBar barStyle="dark-content" backgroundColor="#F5F5F5" />

            {/* Header */}
            <View style={styles.header}>
                <TouchableOpacity onPress={() => navigation?.goBack()} style={styles.backButton}>
                    <ArrowLeft color="#333" />
                </TouchableOpacity>
                <Text style={styles.headerTitle}>Settings</Text>
                <View style={{ width: 40 }} />
            </View>

            <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>

                {/* Account Section */}
                <Text style={styles.sectionTitle}>Account</Text>
                <View style={styles.sectionCard}>
                    <SettingsItem title="Edit Profile" icon={<UserIcon />} />
                    <View style={styles.divider} />
                    <SettingsItem title="Change Password" icon={<LockIcon />} />
                </View>

                {/* App Preferences Section */}
                <Text style={styles.sectionTitle}>App Preferences</Text>
                <View style={styles.sectionCard}>
                    <SettingsItem
                        title="Notifications"
                        icon={<BellIcon />}
                        hasSwitch={true}
                        switchValue={notificationsEnabled}
                        onSwitchChange={setNotificationsEnabled}
                    />
                    <View style={styles.divider} />
                    <SettingsItem
                        title="Language Selection"
                        icon={<GlobeIcon />}
                        value="English"
                    />
                    <View style={styles.divider} />
                    <SettingsItem
                        title="Dark Mode"
                        icon={<MoonIcon />}
                        hasSwitch={true}
                        switchValue={darkModeEnabled}
                        onSwitchChange={setDarkModeEnabled}
                    />
                </View>

                {/* Support & Information Section */}
                <Text style={styles.sectionTitle}>Support & Information</Text>
                <View style={styles.sectionCard}>
                    <SettingsItem title="Help & Support" icon={<HelpIcon />} />
                    <View style={styles.divider} />
                    <SettingsItem title="Terms & Conditions" icon={<FileTextIcon />} />
                    <View style={styles.divider} />
                    <SettingsItem title="Privacy Policy" icon={<ShieldIcon />} />
                </View>

                {/* Logout Button */}
                <TouchableOpacity style={styles.logoutButton}>
                    <LogoutIcon />
                    <Text style={styles.logoutText}>Logout</Text>
                </TouchableOpacity>

                {/* Spacer */}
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
        fontSize: 15,
        fontWeight: 'bold',
        color: '#757575',
        marginTop: 15,
        marginBottom: 10,
        marginLeft: 4,
        textTransform: 'uppercase',
    },
    sectionCard: {
        backgroundColor: '#FFF',
        borderRadius: 16,
        overflow: 'hidden',
        elevation: 2,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 5,
        marginBottom: 10,
    },
    settingsItem: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: 14,
        paddingHorizontal: 16,
    },
    settingsIconWrapper: {
        width: 36,
        height: 36,
        borderRadius: 18,
        backgroundColor: '#F5F5F5',
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 15,
    },
    settingsTitle: {
        flex: 1,
        fontSize: 16,
        fontWeight: '500',
        color: '#333',
    },
    settingsValue: {
        fontSize: 14,
        color: '#757575',
        marginRight: 10,
    },
    divider: {
        height: 1,
        backgroundColor: '#F0F0F0',
        marginLeft: 67, // aligns with text
    },
    logoutButton: {
        flexDirection: 'row',
        backgroundColor: '#F44336',
        borderRadius: 16,
        paddingVertical: 16,
        justifyContent: 'center',
        alignItems: 'center',
        marginTop: 30,
        elevation: 3,
        shadowColor: '#F44336',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.2,
        shadowRadius: 8,
    },
    logoutText: {
        color: '#FFF',
        fontSize: 16,
        fontWeight: 'bold',
        marginLeft: 10,
    },
});

export default SettingsScreen;
