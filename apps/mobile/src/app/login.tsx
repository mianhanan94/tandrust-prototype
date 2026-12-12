import { router, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { KeyboardAvoidingView, Platform, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Svg, { Path } from 'react-native-svg';

import { Field } from '@/components/tandrust/field';
import { Icon } from '@/components/tandrust/icons';
import { C, F } from '@/constants/tandrust';
import { useAppState } from '@/state/app-state';

const PAD = 18;
type Mode = 'login' | 'signup';

const goBack = () => (router.canGoBack() ? router.back() : router.replace('/'));

// Sample login (D-010: email + password, D-034: asked only at checkout). Nothing is sent to a server.
export default function LoginScreen() {
  const { next } = useLocalSearchParams<{ next?: string }>();
  const { logIn, showToast } = useAppState();
  const [mode, setMode] = useState<Mode>('login');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('ali@example.com');
  const [password, setPassword] = useState('password');
  const [tried, setTried] = useState(false);

  const errors = {
    name: mode === 'signup' && !name.trim() ? 'Enter your name.' : undefined,
    email: /^\S+@\S+\.\S+$/.test(email.trim()) ? undefined : 'Enter a valid email address.',
    password: password.length >= 6 ? undefined : 'Password must be at least 6 characters.',
  };
  const valid = !errors.name && !errors.email && !errors.password;

  const submit = () => {
    setTried(true);
    if (!valid) return;
    logIn({ name: mode === 'signup' ? name.trim() : 'Ali Raza', email: email.trim() });
    showToast(mode === 'signup' ? 'Account created' : 'Logged in');
    if (next === 'checkout') router.replace('/checkout');
    else goBack();
  };

  return (
    <SafeAreaView style={styles.screen} edges={['top', 'bottom']}>
      <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <View style={styles.topBar}>
          <Pressable style={styles.round} onPress={goBack} accessibilityRole="button" accessibilityLabel="Back">
            <Icon name="back" color={C.ink} />
          </Pressable>
        </View>
        <ScrollView contentContainerStyle={styles.body} keyboardShouldPersistTaps="handled">
          {next === 'checkout' && (
            <View style={styles.notice}>
              <Text style={styles.noticeText}>Log in to place your order. Your cart is saved.</Text>
            </View>
          )}

          <View style={{ alignItems: 'center', marginVertical: 8 }}>
            <View style={styles.logo}>
              <Svg width={46} height={46} viewBox="0 0 24 24" fill="none">
                <Path
                  d="M5 19C5 9 11 4 20 4c0 9-5 15-15 15zM5 19c3-5 6-8 10-10"
                  stroke={C.onPrimary}
                  strokeWidth={1.6}
                  strokeLinecap="round"
                />
              </Svg>
            </View>
            <Text style={styles.brand}>Tandrust</Text>
            <Text style={styles.muted}>Fresh juice, delivered in Lahore</Text>
          </View>

          {mode === 'signup' && (
            <Field
              label="Name"
              value={name}
              onChangeText={setName}
              autoComplete="name"
              textContentType="name"
              error={tried ? errors.name : undefined}
            />
          )}
          <Field
            label="Email"
            value={email}
            onChangeText={setEmail}
            keyboardType="email-address"
            autoCapitalize="none"
            autoComplete="email"
            textContentType="emailAddress"
            error={tried ? errors.email : undefined}
          />
          <Field
            label="Password"
            value={password}
            onChangeText={setPassword}
            secureTextEntry
            autoComplete={mode === 'login' ? 'current-password' : 'new-password'}
            textContentType={mode === 'login' ? 'password' : 'newPassword'}
            returnKeyType="go"
            onSubmitEditing={submit}
            error={tried ? errors.password : undefined}
          />

          <Pressable
            style={({ pressed }) => [styles.btn, pressed && { opacity: 0.85 }]}
            onPress={submit}
            accessibilityRole="button">
            <Text style={styles.btnText}>{mode === 'login' ? 'Log in' : 'Create account'}</Text>
          </Pressable>
          <Pressable
            style={styles.link}
            onPress={() => {
              setMode(mode === 'login' ? 'signup' : 'login');
              setTried(false);
            }}
            accessibilityRole="button">
            <Text style={styles.linkText}>
              {mode === 'login' ? 'New here? Create an account' : 'Already have an account? Log in'}
            </Text>
          </Pressable>
          <Text style={styles.disc}>Sample prototype. No real login. Cash on delivery only.</Text>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: C.bg },
  topBar: { paddingHorizontal: PAD, paddingTop: 8 },
  round: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: C.card,
    alignItems: 'center',
    justifyContent: 'center',
  },
  body: { flexGrow: 1, justifyContent: 'center', paddingHorizontal: PAD, paddingBottom: 24, gap: 6 },
  notice: { padding: 12, borderRadius: 14, backgroundColor: C.tint, marginBottom: 6 },
  noticeText: { fontFamily: F.bodyBold, fontSize: 13, color: C.ink, textAlign: 'center' },
  logo: {
    width: 84,
    height: 84,
    borderRadius: 26,
    backgroundColor: C.primary,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 10,
  },
  brand: { fontFamily: F.headBold, fontSize: 32, color: C.primary },
  muted: { fontFamily: F.body, fontSize: 13, color: C.muted, marginTop: 4, marginBottom: 12 },
  btn: {
    minHeight: 52,
    borderRadius: 16,
    backgroundColor: C.primary,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 4,
  },
  btnText: { fontFamily: F.head, fontSize: 15, color: C.onPrimary },
  link: { minHeight: 44, alignItems: 'center', justifyContent: 'center' },
  linkText: { fontFamily: F.bodyBold, fontSize: 13, color: C.muted },
  disc: { fontFamily: F.body, fontSize: 11, color: C.muted, textAlign: 'center' },
});
