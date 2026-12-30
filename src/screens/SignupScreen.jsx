import { useState } from 'react';
import {
  StyleSheet,
  Text,
  View,
  TextInput,
  Pressable,
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
} from 'react-native';
import { signupUser } from '../services/api';

const SignupScreen = ({ onAuthSuccess, onSwitchToLogin }) => {
  const [name, setName] = useState('');
  const [shopName, setShopName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSignup = async () => {
    setError('');
    if (!name.trim() || !shopName.trim() || !email.trim() || !password.trim()) {
      setError('All fields are required.');
      return;
    }
    if (password.length < 6) {
      setError('Password must be at least 6 characters.');
      return;
    }

    try {
      setLoading(true);
      const data = await signupUser({
        name: name.trim(),
        shopName: shopName.trim(),
        email: email.trim(),
        password,
      });
      onAuthSuccess(data.user);
    } catch (err) {
      setError(err.message || 'Signup failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView
      style={styles.flex}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScrollView
        contentContainerStyle={styles.container}
        keyboardShouldPersistTaps="handled"
      >
        <View style={styles.brandBox}>
          <View style={styles.logoCircle}>
            <Text style={styles.logoEmoji}>🛒</Text>
          </View>
          <Text style={styles.brandTitle}>Register Your Shop</Text>
          <Text style={styles.brandSubtitle}>Start managing your general store smartly</Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>Create Account</Text>
          <Text style={styles.cardSubtitle}>Fill in your shop details below</Text>

          {error ? (
            <View style={styles.errorBox}>
              <Text style={styles.errorText}>{error}</Text>
            </View>
          ) : null}

          <Text style={styles.label}>Owner Name</Text>
          <TextInput
            placeholder="e.g. Ashish Sharma"
            placeholderTextColor="#9ca3af"
            style={styles.input}
            value={name}
            onChangeText={setName}
          />

          <Text style={styles.label}>Shop / Store Name</Text>
          <TextInput
            placeholder="e.g. Sharma General Store"
            placeholderTextColor="#9ca3af"
            style={styles.input}
            value={shopName}
            onChangeText={setShopName}
          />

          <Text style={styles.label}>Email Address</Text>
          <TextInput
            placeholder="owner@store.com"
            placeholderTextColor="#9ca3af"
            style={styles.input}
            value={email}
            onChangeText={setEmail}
            autoCapitalize="none"
            keyboardType="email-address"
          />

          <Text style={styles.label}>Password (min 6 chars)</Text>
          <TextInput
            placeholder="Create a strong password"
            placeholderTextColor="#9ca3af"
            style={styles.input}
            value={password}
            onChangeText={setPassword}
            secureTextEntry
          />

          <Pressable
            style={[styles.primaryBtn, loading && styles.disabledBtn]}
            onPress={handleSignup}
            disabled={loading}
          >
            {loading ? (
              <ActivityIndicator color="#ffffff" />
            ) : (
              <Text style={styles.primaryBtnText}>Create Shop Account</Text>
            )}
          </Pressable>

          <View style={styles.switchRow}>
            <Text style={styles.switchLabel}>Already have an account? </Text>
            <Pressable onPress={onSwitchToLogin}>
              <Text style={styles.switchLink}>Login</Text>
            </Pressable>
          </View>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

export default SignupScreen;

const styles = StyleSheet.create({
  flex: {
    flex: 1,
    backgroundColor: '#f3f7f4',
  },
  container: {
    flexGrow: 1,
    justifyContent: 'center',
    padding: 20,
  },
  brandBox: {
    alignItems: 'center',
    marginBottom: 20,
  },
  logoCircle: {
    width: 68,
    height: 68,
    borderRadius: 34,
    backgroundColor: '#1b8a4b',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 10,
    elevation: 4,
  },
  logoEmoji: {
    fontSize: 32,
  },
  brandTitle: {
    fontSize: 24,
    fontWeight: '800',
    color: '#114d2b',
  },
  brandSubtitle: {
    fontSize: 13,
    color: '#526b5c',
    marginTop: 4,
  },
  card: {
    backgroundColor: '#ffffff',
    borderRadius: 20,
    padding: 22,
    elevation: 3,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 4 },
  },
  cardTitle: {
    fontSize: 21,
    fontWeight: '700',
    color: '#1f2937',
  },
  cardSubtitle: {
    fontSize: 13,
    color: '#6b7280',
    marginTop: 4,
    marginBottom: 14,
  },
  errorBox: {
    backgroundColor: '#fee2e2',
    borderRadius: 10,
    padding: 10,
    marginBottom: 10,
  },
  errorText: {
    color: '#b91c1c',
    fontSize: 13,
    fontWeight: '500',
  },
  label: {
    fontSize: 13,
    fontWeight: '600',
    color: '#374151',
    marginBottom: 5,
    marginTop: 8,
  },
  input: {
    borderWidth: 1.2,
    borderColor: '#d1d5db',
    backgroundColor: '#f9fafb',
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 11,
    fontSize: 14,
    color: '#111827',
  },
  primaryBtn: {
    backgroundColor: '#1b8a4b',
    borderRadius: 12,
    paddingVertical: 14,
    alignItems: 'center',
    marginTop: 20,
    elevation: 2,
  },
  disabledBtn: {
    opacity: 0.7,
  },
  primaryBtnText: {
    color: '#ffffff',
    fontSize: 15,
    fontWeight: '700',
  },
  switchRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 16,
  },
  switchLabel: {
    fontSize: 13,
    color: '#6b7280',
  },
  switchLink: {
    fontSize: 13,
    fontWeight: '700',
    color: '#1b8a4b',
  },
});
