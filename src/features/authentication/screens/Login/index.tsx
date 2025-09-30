import React, { useState } from 'react';
import {
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  useColorScheme,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useAppSelector } from '../../../../store';
import { useLogin } from '../../hooks';

import InputRow from './InputRow';

const Login = () => {
  const isDarkMode = useColorScheme() === 'dark';
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const { submit } = useLogin({ email, password });
  const authStatus = useAppSelector((state) => (state as any).auth.status);
  const authError = useAppSelector((state) => (state as any).auth.error);

  function onChangePassword(newpass: string) {
    setPassword(newpass);
  }

  function onChangeUsername(newemail: string) {
    setEmail(newemail);
  }

  const styles = StyleSheet.create({
    container: {
      flex: 1,
      padding: 24,
      justifyContent: 'center',
      backgroundColor: isDarkMode ? '#121212' : '#f5f5f5',
      minHeight: '100%',
    },
    btn: {
      backgroundColor: '#007AFF',
      paddingVertical: 14,
      paddingHorizontal: 16,
      borderRadius: 8,
      alignItems: 'center',
      marginTop: 12,
    },
    txt: {
      color: '#fff',
      fontSize: 16,
      fontWeight: '600',
    },
    error: {
      color: 'red',
      marginVertical: 8,
      textAlign: 'center',
    },
    title: {
      fontSize: 28,
      fontWeight: '700',
      marginBottom: 24,
      color: isDarkMode ? '#fff' : '#000',
      textAlign: 'center',
    },
  });

  return (
    <SafeAreaView style={{ flex: 1 }}>
      <StatusBar barStyle={isDarkMode ? 'light-content' : 'dark-content'} />
      <ScrollView
        contentContainerStyle={{
          flexGrow: 1,
          justifyContent: 'center',
          padding: 24,
          backgroundColor: isDarkMode ? '#121212' : '#f5f5f5',
        }}
        keyboardShouldPersistTaps="handled"
      >
        <Text style={[styles.title, { color: isDarkMode ? '#fff' : '#000' }]}>Login</Text>

        <InputRow
          label="Email"
          value={email}
          onChangeText={onChangeUsername}
          keyboardType="email-address"
          autoCapitalize="none"
        />
        <InputRow
          label="Password"
          value={password}
          onChangeText={onChangePassword}
          secureTextEntry
        />
        {!!authError && <Text style={styles.error}>{authError}</Text>}

        <TouchableOpacity
          onPress={submit}
          disabled={authStatus === 'loading'}
          activeOpacity={0.8} // делает кнопку отзывчивой
          style={styles.btn}
        >
          <Text style={styles.txt}>{authStatus === 'loading' ? 'Loading…' : 'Login'}</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
};

export default Login;
