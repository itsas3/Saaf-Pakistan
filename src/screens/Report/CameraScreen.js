import React, { useState, useRef } from 'react';
import {
    StyleSheet,
    View,
    Text,
    SafeAreaView,
    TouchableOpacity,
    Platform,
    StatusBar,
    Dimensions,
    ActivityIndicator,
    Image,
} from 'react-native';
import { Svg, Path, Circle, Rect, Polyline, Line } from 'react-native-svg';
import { Camera, useCameraDevice, useCameraPermission } from 'react-native-vision-camera';

const { width } = Dimensions.get('window');

// Icons
const BackIcon = () => (
    <Svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#FFF" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
        <Line x1="19" y1="12" x2="5" y2="12"></Line>
        <Polyline points="12 19 5 12 12 5"></Polyline>
    </Svg>
);

const CameraIconOutline = () => (
    <Svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#4CAF50" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <Path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"></Path>
        <Circle cx="12" cy="13" r="4"></Circle>
    </Svg>
);

const GalleryIcon = () => (
    <Svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#4CAF50" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <Rect x="3" y="3" width="18" height="18" rx="2" ry="2"></Rect>
        <Circle cx="8.5" cy="8.5" r="1.5"></Circle>
        <Polyline points="21 15 16 10 5 21"></Polyline>
    </Svg>
);

const CheckIcon = () => (
    <Svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#FFF" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
        <Polyline points="20 6 9 17 4 12"></Polyline>
    </Svg>
);

const CloseIcon = () => (
    <Svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="#FFF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <Line x1="18" y1="6" x2="6" y2="18"></Line>
        <Line x1="6" y1="6" x2="18" y2="18"></Line>
    </Svg>
);

const CameraScreen = ({ navigation }) => {
    // Basic state to simulate taking a photo versus previewing
    const [photoCaptured, setPhotoCaptured] = useState(false);
    const [capturedPhotoUri, setCapturedPhotoUri] = useState(null);
    const device = useCameraDevice('back');
    const { hasPermission, requestPermission } = useCameraPermission();
    const camera = useRef(null);

    React.useEffect(() => {
        if (!hasPermission) {
            requestPermission();
        }
    }, [hasPermission, requestPermission]);

    const handleShutter = async () => {
        try {
            if (camera.current) {
                const photo = await camera.current.takePhoto({
                    flash: 'off'
                });
                setCapturedPhotoUri(`file://${photo.path}`);
                setPhotoCaptured(true);
            }
        } catch (error) {
            console.error('Error taking photo:', error);
        }
    };

    const handleRetake = () => {
        setPhotoCaptured(false);
        setCapturedPhotoUri(null);
    };

    if (device == null) {
        return (
            <SafeAreaView style={styles.container}>
                <StatusBar barStyle="light-content" backgroundColor="#4CAF50" />
                <View style={styles.header}>
                    <TouchableOpacity style={styles.backButton} onPress={() => navigation?.goBack()} activeOpacity={0.7}>
                        <BackIcon />
                    </TouchableOpacity>
                    <Text style={styles.headerTitle}>Capture Waste Photo</Text>
                    <View style={styles.headerPlaceholder} />
                </View>
                <View style={[styles.content, { justifyContent: 'center', alignItems: 'center' }]}>
                    <CameraIconOutline />
                    <Text style={{ color: '#333', fontSize: 18, fontWeight: 'bold', marginTop: 20 }}>No Camera Detected</Text>
                    <Text style={{ color: '#757575', textAlign: 'center', marginTop: 10, paddingHorizontal: 40 }}>
                        If you are on an emulator, please enable the camera in settings or use the mock button below.
                    </Text>
                    <TouchableOpacity
                        style={[styles.nextButton, { marginTop: 30, width: '80%' }]}
                        onPress={() => {
                            setCapturedPhotoUri('https://via.placeholder.com/600x800.png?text=Mock+Waste+Photo');
                            setPhotoCaptured(true);
                        }}
                    >
                        <Text style={styles.nextButtonText}>Use Mock Photo</Text>
                    </TouchableOpacity>
                </View>
            </SafeAreaView>
        );
    }

    if (!hasPermission) return <View style={styles.container}><Text style={{ color: 'black', textAlign: 'center', marginTop: '50%' }}>Waiting for Camera Permission...</Text></View>;

    return (
        <SafeAreaView style={styles.container}>
            <StatusBar barStyle="light-content" backgroundColor="#4CAF50" />

            {/* Header */}
            <View style={styles.header}>
                <TouchableOpacity style={styles.backButton} onPress={() => navigation?.goBack()} activeOpacity={0.7}>
                    <BackIcon />
                </TouchableOpacity>
                <Text style={styles.headerTitle}>Capture Waste Photo</Text>
                <View style={styles.headerPlaceholder} />
            </View>

            <View style={styles.content}>
                {/* Camera Preview Area */}
                <View style={styles.cameraPreviewContainer}>
                    {photoCaptured && capturedPhotoUri ? (
                        // Captured Photo State
                        <View style={[styles.cameraPreview, styles.capturedState]}>
                            <Image
                                source={{ uri: capturedPhotoUri }}
                                style={StyleSheet.absoluteFill}
                                resizeMode="cover"
                            />
                            <TouchableOpacity style={styles.closePreviewBtn} onPress={handleRetake}>
                                <CloseIcon />
                            </TouchableOpacity>
                        </View>
                    ) : (
                        // Live Viewfinder State
                        <View style={styles.cameraPreview}>
                            <Camera
                                ref={camera}
                                style={StyleSheet.absoluteFill}
                                device={device}
                                isActive={true}
                                photo={true}
                            />
                            {/* Frame Guidelines */}
                            <View style={[styles.cornerBracket, styles.topLeft]} />
                            <View style={[styles.cornerBracket, styles.topRight]} />
                            <View style={[styles.cornerBracket, styles.bottomLeft]} />
                            <View style={[styles.cornerBracket, styles.bottomRight]} />

                            <Text style={styles.previewHelperText}>Make sure the waste is clearly visible</Text>
                        </View>
                    )}
                </View>

                {/* Camera Controls */}
                <View style={styles.controlsSection}>
                    {!photoCaptured ? (
                        <View style={styles.captureControls}>
                            <TouchableOpacity style={styles.secondaryOptionBtn}>
                                <GalleryIcon />
                                <Text style={styles.optionText}>Gallery</Text>
                            </TouchableOpacity>

                            {/* Shutter Button */}
                            <TouchableOpacity style={styles.shutterWrapper} onPress={handleShutter} activeOpacity={0.7}>
                                <View style={styles.shutterButton} />
                            </TouchableOpacity>

                            <View style={styles.secondaryOptionBtnPlaceholder}>
                                {/* Invisible placeholder for flex alignment */}
                            </View>
                        </View>
                    ) : (
                        <View style={styles.capturedControls}>
                            <TouchableOpacity style={styles.retakeBtn} onPress={handleRetake}>
                                <Text style={styles.retakeText}>Retake</Text>
                            </TouchableOpacity>
                        </View>
                    )}
                </View>

                {/* Primary Action Button */}
                <TouchableOpacity
                    style={[styles.nextButton, !photoCaptured && styles.nextButtonDisabled]}
                    activeOpacity={photoCaptured ? 0.8 : 1}
                    onPress={() => {
                        if (photoCaptured) {
                            navigation?.navigate('Location');
                        }
                    }}
                >
                    <Text style={styles.nextButtonText}>Next</Text>
                    {photoCaptured && <CheckIcon />}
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
        justifyContent: 'space-between',
        paddingHorizontal: 20,
        paddingTop: Platform.OS === 'android' ? 15 : 10,
        paddingBottom: 15,
        borderBottomWidth: 1,
        borderBottomColor: '#388E3C',
        backgroundColor: '#4CAF50',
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
        width: 34, // Matches backButton width to center title perfectly
    },
    content: {
        flex: 1,
        padding: 20,
        justifyContent: 'space-between',
    },
    cameraPreviewContainer: {
        flex: 1,
        maxHeight: Dimensions.get('window').height * 0.55,
        borderRadius: 20,
        overflow: 'hidden',
        backgroundColor: '#333',
        elevation: 5,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.2,
        shadowRadius: 8,
        position: 'relative',
    },
    cameraPreview: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
    },
    capturedState: {
        backgroundColor: '#E0E0E0',
    },
    cornerBracket: {
        position: 'absolute',
        width: 40,
        height: 40,
        borderColor: 'rgba(255,255,255,0.6)',
    },
    topLeft: {
        top: 20,
        left: 20,
        borderTopWidth: 3,
        borderLeftWidth: 3,
        borderTopLeftRadius: 10,
    },
    topRight: {
        top: 20,
        right: 20,
        borderTopWidth: 3,
        borderRightWidth: 3,
        borderTopRightRadius: 10,
    },
    bottomLeft: {
        bottom: 20,
        left: 20,
        borderBottomWidth: 3,
        borderLeftWidth: 3,
        borderBottomLeftRadius: 10,
    },
    bottomRight: {
        bottom: 20,
        right: 20,
        borderBottomWidth: 3,
        borderRightWidth: 3,
        borderBottomRightRadius: 10,
    },
    previewHelperText: {
        color: 'rgba(255,255,255,0.8)',
        fontSize: 14,
        fontWeight: '500',
        backgroundColor: 'rgba(0,0,0,0.5)',
        paddingHorizontal: 15,
        paddingVertical: 8,
        borderRadius: 20,
    },
    closePreviewBtn: {
        position: 'absolute',
        top: 15,
        right: 15,
        backgroundColor: 'rgba(0,0,0,0.4)',
        borderRadius: 20,
        padding: 5,
    },
    controlsSection: {
        height: 100,
        justifyContent: 'center',
        marginVertical: 10,
    },
    captureControls: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
    },
    secondaryOptionBtn: {
        alignItems: 'center',
        justifyContent: 'center',
        width: 80,
    },
    secondaryOptionBtnPlaceholder: {
        width: 80,
    },
    optionText: {
        color: '#4CAF50',
        fontSize: 12,
        fontWeight: '600',
        marginTop: 6,
    },
    shutterWrapper: {
        width: 80,
        height: 80,
        borderRadius: 40,
        borderWidth: 4,
        borderColor: '#4CAF50',
        padding: 4,
        justifyContent: 'center',
        alignItems: 'center',
    },
    shutterButton: {
        width: '100%',
        height: '100%',
        borderRadius: 40,
        backgroundColor: '#4CAF50',
    },
    capturedControls: {
        alignItems: 'center',
    },
    retakeBtn: {
        paddingVertical: 12,
        paddingHorizontal: 30,
        borderRadius: 25,
        borderWidth: 1.5,
        borderColor: '#757575',
    },
    retakeText: {
        fontSize: 16,
        color: '#333',
        fontWeight: '600',
    },
    nextButton: {
        height: 60,
        backgroundColor: '#4CAF50',
        borderRadius: 16,
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        elevation: 2,
        shadowColor: '#4CAF50',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 5,
    },
    nextButtonDisabled: {
        backgroundColor: '#C8E6C9',
        elevation: 0,
        shadowOpacity: 0,
    },
    nextButtonText: {
        color: '#FFF',
        fontSize: 18,
        fontWeight: 'bold',
        marginRight: 8,
    },
});

export default CameraScreen;
