import React, { useState } from 'react';
import {
    StyleSheet,
    View,
    Text,
    SafeAreaView,
    TouchableOpacity,
    Platform,
    StatusBar,
    TextInput,
} from 'react-native';
import { Svg, Path, Circle, Rect, Polyline, Line } from 'react-native-svg';

// Icons
const BackIcon = () => (
    <Svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#FFF" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
        <Line x1="19" y1="12" x2="5" y2="12"></Line>
        <Polyline points="12 19 5 12 12 5"></Polyline>
    </Svg>
);

const SearchIcon = ({ color = "#BDBDBD", size = 20 }) => (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <Circle cx="11" cy="11" r="8"></Circle>
        <Line x1="21" y1="21" x2="16.65" y2="16.65"></Line>
    </Svg>
);

const MapPin = ({ color = "#4CAF50", size = 40 }) => (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill={color} stroke="#fff" strokeWidth="1.5">
        <Path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></Path>
        <Circle cx="12" cy="10" r="3" fill="#fff" stroke="none"></Circle>
    </Svg>
);

const SmallMapPin = ({ color = "#4CAF50", size = 20 }) => (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <Path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></Path>
        <Circle cx="12" cy="10" r="3"></Circle>
    </Svg>
);

const TargetIcon = () => (
    <Svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#333" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <Circle cx="12" cy="12" r="10"></Circle>
        <Circle cx="12" cy="12" r="3"></Circle>
        <Line x1="12" y1="2" x2="12" y2="6"></Line>
        <Line x1="12" y1="18" x2="12" y2="22"></Line>
        <Line x1="4" y1="12" x2="2" y2="12"></Line>
        <Line x1="22" y1="12" x2="18" y2="12"></Line>
    </Svg>
);

// Mock Map Background matching the eco-friendly Home Screen map style
const MockMapBackground = () => (
    <Svg width="100%" height="100%" viewBox="0 0 400 400" preserveAspectRatio="none">
        <Rect width="100%" height="100%" fill="#E8F5E9" />
        {/* Soft roads/streets */}
        <Path d="M0 100 L200 150 L300 50 L400 100" stroke="#FFF" strokeWidth="12" fill="none" strokeLinejoin="round" />
        <Path d="M100 0 L150 250 L350 300 L400 400" stroke="#FFF" strokeWidth="10" fill="none" strokeLinejoin="round" />
        <Path d="M0 300 L250 230 L400 280" stroke="#FFF" strokeWidth="8" fill="none" strokeLinejoin="round" />
        <Path d="M300 50 L400 0" stroke="#FFF" strokeWidth="12" fill="none" />
        {/* Park Areas */}
        <Path d="M300 300 Q350 250 380 300 Q350 350 300 300 Z" fill="#C8E6C9" />
        <Path d="M80 80 Q120 40 180 100 Q120 160 80 80 Z" fill="#C8E6C9" />
    </Svg>
);

const LocationScreen = ({ navigation }) => {
    return (
        <SafeAreaView style={styles.container}>
            <StatusBar barStyle="light-content" backgroundColor="#4CAF50" />

            {/* Header */}
            <View style={styles.header}>
                <TouchableOpacity style={styles.backButton} onPress={() => navigation?.goBack()} activeOpacity={0.7}>
                    <BackIcon />
                </TouchableOpacity>
                <Text style={styles.headerTitle}>Confirm Location</Text>
                <View style={styles.headerPlaceholder} />
            </View>

            <View style={styles.content}>

                {/* Search Bar */}
                <View style={styles.searchContainer}>
                    <View style={styles.searchBar}>
                        <SearchIcon />
                        <TextInput
                            placeholder="Search location manualy..."
                            placeholderTextColor="#9E9E9E"
                            style={styles.searchInput}
                            defaultValue="Street 12, Saddar, Rawalpindi"
                        />
                    </View>
                </View>

                {/* Map Section */}
                <View style={styles.mapContainer}>
                    <View style={styles.mapBackground}>
                        <MockMapBackground />
                    </View>

                    {/* The Center Draggable Pin */}
                    <View style={styles.centerPinWrapper}>
                        <View style={styles.tooltipBox}>
                            <Text style={styles.tooltipText}>Drag map to adjust</Text>
                        </View>
                        <MapPin size={50} color="#F44336" />
                    </View>

                    {/* Current Location Button */}
                    <TouchableOpacity style={styles.currentLocationBtn} activeOpacity={0.8}>
                        <TargetIcon />
                    </TouchableOpacity>
                </View>

                {/* Bottom Details Section */}
                <View style={styles.bottomSection}>

                    <View style={styles.addressCard}>
                        <Text style={styles.addressLabel}>Detected Location</Text>
                        <View style={styles.addressRow}>
                            <View style={styles.addressIconWrapper}>
                                <SmallMapPin />
                            </View>
                            <Text style={styles.addressText}>Street 12, Saddar, Rawalpindi</Text>
                        </View>
                    </View>

                    <Text style={styles.helperNote}>
                        * Authorities will use this exact location to identify and clean the waste area. Please ensure it is accurate.
                    </Text>

                    {/* Primary Action Button */}
                    <TouchableOpacity
                        style={styles.confirmButton}
                        activeOpacity={0.8}
                        onPress={() => navigation?.navigate('AddWasteDetails')}
                    >
                        <Text style={styles.confirmButtonText}>Confirm Location</Text>
                    </TouchableOpacity>
                </View>

            </View>
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#FFF',
    },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: 20,
        paddingTop: Platform.OS === 'android' ? 15 : 10,
        paddingBottom: 15,
        backgroundColor: '#4CAF50',
        borderBottomWidth: 1,
        borderBottomColor: '#388E3C',
    },
    backButton: {
        padding: 5,
        marginLeft: -5,
    },
    headerTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#FFF',
    },
    headerPlaceholder: {
        width: 34,
    },
    content: {
        flex: 1,
        backgroundColor: '#F5F5F5',
    },
    searchContainer: {
        padding: 20,
        backgroundColor: '#FFF',
        borderBottomLeftRadius: 20,
        borderBottomRightRadius: 20,
        elevation: 4,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.05,
        shadowRadius: 5,
        zIndex: 10,
    },
    searchBar: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#F5F5F5',
        borderRadius: 12,
        paddingHorizontal: 15,
        height: 50,
        borderWidth: 1,
        borderColor: '#EEEEEE',
    },
    searchInput: {
        flex: 1,
        marginLeft: 10,
        fontSize: 15,
        color: '#333',
        fontWeight: '500',
    },
    mapContainer: {
        flex: 1,
        position: 'relative',
        backgroundColor: '#E8F5E9',
    },
    mapBackground: {
        ...StyleSheet.absoluteFillObject,
    },
    centerPinWrapper: {
        position: 'absolute',
        top: '50%',
        left: '50%',
        transform: [{ translateX: -25 }, { translateY: -50 }], // Center based on pin size
        alignItems: 'center',
        zIndex: 5,
    },
    tooltipBox: {
        backgroundColor: '#333',
        paddingHorizontal: 10,
        paddingVertical: 6,
        borderRadius: 8,
        marginBottom: 8,
    },
    tooltipText: {
        color: '#FFF',
        fontSize: 11,
        fontWeight: 'bold',
    },
    currentLocationBtn: {
        position: 'absolute',
        bottom: 20,
        right: 20,
        backgroundColor: '#FFF',
        width: 50,
        height: 50,
        borderRadius: 25,
        justifyContent: 'center',
        alignItems: 'center',
        elevation: 4,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.15,
        shadowRadius: 4,
        zIndex: 10,
    },
    bottomSection: {
        backgroundColor: '#FFF',
        padding: 25,
        borderTopLeftRadius: 24,
        borderTopRightRadius: 24,
        elevation: 10,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: -4 },
        shadowOpacity: 0.1,
        shadowRadius: 10,
        marginTop: -20, // Overlap the map slightly
        zIndex: 15,
    },
    addressCard: {
        backgroundColor: '#F9F9F9',
        borderRadius: 12,
        padding: 16,
        marginBottom: 15,
        borderWidth: 1,
        borderColor: '#EFEFEF',
    },
    addressLabel: {
        fontSize: 12,
        color: '#757575',
        marginBottom: 6,
        fontWeight: '600',
        textTransform: 'uppercase',
    },
    addressRow: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    addressIconWrapper: {
        width: 32,
        height: 32,
        borderRadius: 16,
        backgroundColor: '#E8F5E9',
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 10,
    },
    addressText: {
        fontSize: 16,
        color: '#333',
        fontWeight: 'bold',
        flex: 1,
    },
    helperNote: {
        fontSize: 12,
        color: '#9E9E9E',
        lineHeight: 18,
        marginBottom: 20,
    },
    confirmButton: {
        height: 60,
        backgroundColor: '#4CAF50',
        borderRadius: 16,
        justifyContent: 'center',
        alignItems: 'center',
        elevation: 3,
        shadowColor: '#4CAF50',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 6,
    },
    confirmButtonText: {
        color: '#FFF',
        fontSize: 18,
        fontWeight: 'bold',
    },
});

export default LocationScreen;
