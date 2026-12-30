import { useState } from 'react';
import { StyleSheet, StatusBar } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import HomeScreen from './src/screens/HomeScreen';
import LoginScreen from './src/screens/LoginScreen';
import SignupScreen from './src/screens/SignupScreen';
import { logoutUser } from './src/services/api';

const App = () => {
  const [user, setUser] = useState(null);
  const [authScreen, setAuthScreen] = useState('login'); // 'login' | 'signup'

  const handleAuthSuccess = (loggedInUser) => {
    setUser(loggedInUser);
  };

  const handleLogout = () => {
    logoutUser();
    setUser(null);
    setAuthScreen('login');
  };

  return (
    <SafeAreaProvider>
      <SafeAreaView style={styles.safeArea}>
        <StatusBar barStyle="dark-content" backgroundColor="#f3f7f4" />
        {!user ? (
          authScreen === 'login' ? (
            <LoginScreen
              onAuthSuccess={handleAuthSuccess}
              onSwitchToSignup={() => setAuthScreen('signup')}
            />
          ) : (
            <SignupScreen
              onAuthSuccess={handleAuthSuccess}
              onSwitchToLogin={() => setAuthScreen('login')}
            />
          )
        ) : (
          <HomeScreen user={user} onLogout={handleLogout} />
        )}
      </SafeAreaView>
    </SafeAreaProvider>
  );
};

export default App;

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#f3f7f4',
  },
});
