/**
 * Sample React Native App
 * https://github.com/facebook/react-native
 *
 * @format
 */

import React, { useState } from 'react';
import { StatusBar, useColorScheme } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import CleanPKSplash from './src/screens/Splash/CleanPKSplash';
import OnboardingScreen1 from './src/screens/Onboarding/OnboardingScreen1';
import OnboardingScreen2 from './src/screens/Onboarding/OnboardingScreen2';
import OnboardingScreen3 from './src/screens/Onboarding/OnboardingScreen3';
import LoginScreen from './src/screens/Auth/LoginScreen';
import SignupScreen from './src/screens/Auth/SignupScreen';
import RoleSelectionScreen from './src/screens/Auth/RoleSelectionScreen';
import AdminLoginScreen from './src/screens/Auth/AdminLoginScreen';
import HomeScreen from './src/screens/Home/HomeScreen';
import CameraScreen from './src/screens/Report/CameraScreen';
import LocationScreen from './src/screens/Report/LocationScreen';
import AddWasteDetails from './src/screens/Report/AddWasteDetails';
import ReviewReportScreen from './src/screens/Report/ReviewReportScreen';
import SuccessScreen from './src/screens/Report/SuccessScreen';
import RewardScreen from './src/screens/Reward/RewardScreen';
import LeaderBoardScreen from './src/screens/Leaderboard/LeaderBoardScreen';
import ProfileScreen from './src/screens/Profile/ProfileScreen';
import SettingsScreen from './src/screens/Settings/SettingsScreen';
import MyReportScreen from './src/screens/MyReports/MyReportScreen';
import ReportDetailsScreen from './src/screens/ReportDetails/ReportDetailsScreen';
import ReportTimelineScreen from './src/screens/ReportTimeline/ReportTimelineScreen';
import AdminHomeScreen from './src/screens/Home/AdminHomeScreen';
import AdminDefectReportScreen from './src/screens/Admin/AdminDefectReportScreen';
import AdminWasteReportsScreen from './src/screens/Admin/AdminWasteReportsScreen';

function App() {
  const isDarkMode = useColorScheme() === 'dark';
  const [currentScreen, setCurrentScreen] = useState('Splash');
  const [history, setHistory] = useState<string[]>([]);

  // Simple mock navigation since React Navigation isn't linked yet
  const mockNavigation = {
    navigate: (screen: string) => {
      setHistory(prev => [...prev, currentScreen]);
      setCurrentScreen(screen);
    },
    replace: (screen: string) => setCurrentScreen(screen),
    goBack: () => {
      if (history.length > 0) {
        const newHistory = [...history];
        const previousScreen = newHistory.pop();
        setHistory(newHistory);
        if (previousScreen) {
          setCurrentScreen(previousScreen);
        }
      } else {
        // Fallback if no history exists (e.g. app opened directly to a screen)
        setCurrentScreen('Home');
      }
    },
  };

  const renderScreen = () => {
    switch (currentScreen) {
      case 'Splash':
        return <CleanPKSplash onFinish={() => setCurrentScreen('Onboarding1')} />;
      case 'Onboarding1':
        return <OnboardingScreen1 navigation={mockNavigation as any} />;
      case 'Onboarding2':
        return <OnboardingScreen2 navigation={mockNavigation as any} />;
      case 'Onboarding3':
        return <OnboardingScreen3 navigation={mockNavigation as any} />;
      case 'RoleSelection':
        return <RoleSelectionScreen navigation={mockNavigation as any} />;
      case 'Login':
        return <LoginScreen navigation={mockNavigation as any} />;
      case 'AdminLogin':
        return <AdminLoginScreen navigation={mockNavigation as any} />;
      case 'Signup':
        return <SignupScreen navigation={mockNavigation as any} />;
      case 'Home':
        return <HomeScreen navigation={mockNavigation as any} />;
      case 'Camera':
        return <CameraScreen navigation={mockNavigation as any} />;
      case 'Location':
        return <LocationScreen navigation={mockNavigation as any} />;
      case 'AddWasteDetails':
        return <AddWasteDetails navigation={mockNavigation as any} />;
      case 'ReviewReport':
        return <ReviewReportScreen navigation={mockNavigation as any} />;
      case 'Success':
        return <SuccessScreen navigation={mockNavigation as any} />;
      case 'Reward':
        return <RewardScreen navigation={mockNavigation as any} />;
      case 'Leaderboard':
        return <LeaderBoardScreen navigation={mockNavigation as any} />;
      case 'Profile':
        return <ProfileScreen navigation={mockNavigation as any} />;
      case 'Settings':
        return <SettingsScreen navigation={mockNavigation as any} />;
      case 'MyReports':
        return <MyReportScreen navigation={mockNavigation as any} />;
      case 'ReportDetails':
        return <ReportDetailsScreen navigation={mockNavigation as any} />;
      case 'ReportTimeline':
        return <ReportTimelineScreen navigation={mockNavigation as any} />;
      case 'AdminHome':
        return <AdminHomeScreen navigation={mockNavigation as any} />;
      case 'AdminDefectReport':
        return <AdminDefectReportScreen navigation={mockNavigation as any} />;
      case 'AdminWasteReports':
        return <AdminWasteReportsScreen navigation={mockNavigation as any} />;
      default:
        return <OnboardingScreen1 navigation={mockNavigation as any} />;
    }
  };

  return (
    <SafeAreaProvider>
      <StatusBar barStyle={isDarkMode ? 'light-content' : 'dark-content'} />
      {renderScreen()}
    </SafeAreaProvider>
  );
}

export default App;
