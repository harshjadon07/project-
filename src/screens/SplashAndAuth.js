import React, { useState, useEffect } from 'react';
import { 
  StyleSheet, 
  View, 
  Text, 
  TextInput, 
  TouchableOpacity, 
  ActivityIndicator, 
  Image,
  ScrollView
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Shield, Mail, Lock, User, ArrowLeft } from 'lucide-react-native';
import { Theme } from '../theme/theme';
import GlassCard from '../components/GlassCard';

export default function SplashAndAuth({ currentScreen, navigateTo }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [loading, setLoading] = useState(false);

  // Auto transition from Splash to Login after 2.5 seconds
  useEffect(() => {
    if (currentScreen === 'SPLASH') {
      const timer = setTimeout(() => {
        navigateTo('LOGIN');
      }, 2500);
      return () => clearTimeout(timer);
    }
  }, [currentScreen]);

  const handleLogin = () => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      navigateTo('DASHBOARD');
    }, 1200);
  };

  const handleSignup = () => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      navigateTo('DASHBOARD');
    }, 1200);
  };

  const handleForgotPassword = () => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      alert('Password reset link sent to: ' + email);
      navigateTo('LOGIN');
    }, 1000);
  };

  if (currentScreen === 'SPLASH') {
    return (
      <View style={styles.container}>
        <LinearGradient
          colors={['#0A0A16', '#121226']}
          style={styles.gradient}
        >
          <View style={styles.logoContainer}>
            <View style={styles.glowingRing}>
              <View style={styles.glowingRingInner}>
                <Shield color={Theme.colors.primary} size={48} />
              </View>
            </View>
            <Text style={styles.logoText}>KnowledgeGraph <Text style={{ color: Theme.colors.primary }}>AI</Text></Text>
            <Text style={styles.tagline}>The Living Company Brain</Text>
          </View>
          <View style={styles.splashFooter}>
            <ActivityIndicator size="small" color={Theme.colors.secondary} />
            <Text style={styles.footerText}>Secure Enterprise Knowledge Graph</Text>
          </View>
        </LinearGradient>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <LinearGradient
        colors={['#080812', '#0F0F25']}
        style={styles.gradient}
      >
        <ScrollView contentContainerStyle={styles.scrollContent}>
          {currentScreen === 'LOGIN' && (
            <GlassCard style={styles.card}>
              <Text style={styles.title}>Welcome Back</Text>
              <Text style={styles.subtitle}>Log in to access your organization's collective intelligence.</Text>

              <View style={styles.inputGroup}>
                <Text style={styles.label}>Email Address</Text>
                <View style={styles.inputContainer}>
                  <Mail color={Theme.colors.textDim} size={18} style={styles.inputIcon} />
                  <TextInput 
                    style={styles.input} 
                    placeholder="name@company.com" 
                    placeholderTextColor={Theme.colors.textDim}
                    value={email}
                    onChangeText={setEmail}
                    keyboardType="email-address"
                    autoCapitalize="none"
                  />
                </View>
              </View>

              <View style={styles.inputGroup}>
                <View style={styles.forgotRow}>
                  <Text style={styles.label}>Password</Text>
                  <TouchableOpacity onPress={() => navigateTo('FORGOT_PASSWORD')}>
                    <Text style={styles.forgotText}>Forgot password?</Text>
                  </TouchableOpacity>
                </View>
                <View style={styles.inputContainer}>
                  <Lock color={Theme.colors.textDim} size={18} style={styles.inputIcon} />
                  <TextInput 
                    style={styles.input} 
                    placeholder="Enter security credentials" 
                    placeholderTextColor={Theme.colors.textDim}
                    value={password}
                    onChangeText={setPassword}
                    secureTextEntry
                    autoCapitalize="none"
                  />
                </View>
              </View>

              <TouchableOpacity style={styles.primaryBtn} onPress={handleLogin} disabled={loading}>
                {loading ? (
                  <ActivityIndicator size="small" color="#FFFFFF" />
                ) : (
                  <Text style={styles.primaryBtnText}>Access System</Text>
                )}
              </TouchableOpacity>

              <View style={styles.socialDivider}>
                <View style={styles.dividerLine} />
                <Text style={styles.socialText}>OR ENTERPRISE LOGIN</Text>
                <View style={styles.dividerLine} />
              </View>

              <View style={styles.socialRow}>
                <TouchableOpacity style={styles.socialBtn} onPress={handleLogin}>
                  <Image source={{ uri: 'https://cdn-icons-png.flaticon.com/512/2991/2991148.png' }} style={styles.socialIcon} />
                  <Text style={styles.socialBtnText}>Google</Text>
                </TouchableOpacity>

                <TouchableOpacity style={styles.socialBtn} onPress={handleLogin}>
                  <Image source={{ uri: 'https://cdn-icons-png.flaticon.com/512/732/732221.png' }} style={styles.socialIcon} />
                  <Text style={styles.socialBtnText}>Microsoft</Text>
                </TouchableOpacity>
              </View>

              <View style={styles.footerRow}>
                <Text style={styles.footerLabel}>New organization?</Text>
                <TouchableOpacity onPress={() => navigateTo('SIGNUP')}>
                  <Text style={styles.footerLink}>Create Brain</Text>
                </TouchableOpacity>
              </View>
            </GlassCard>
          )}

          {currentScreen === 'SIGNUP' && (
            <GlassCard style={styles.card}>
              <Text style={styles.title}>Initialize Brain</Text>
              <Text style={styles.subtitle}>Set up a knowledge repository for your company in seconds.</Text>

              <View style={styles.inputGroup}>
                <Text style={styles.label}>Full Name</Text>
                <View style={styles.inputContainer}>
                  <User color={Theme.colors.textDim} size={18} style={styles.inputIcon} />
                  <TextInput 
                    style={styles.input} 
                    placeholder="Jane Doe" 
                    placeholderTextColor={Theme.colors.textDim}
                    value={name}
                    onChangeText={setName}
                  />
                </View>
              </View>

              <View style={styles.inputGroup}>
                <Text style={styles.label}>Work Email</Text>
                <View style={styles.inputContainer}>
                  <Mail color={Theme.colors.textDim} size={18} style={styles.inputIcon} />
                  <TextInput 
                    style={styles.input} 
                    placeholder="jane@company.com" 
                    placeholderTextColor={Theme.colors.textDim}
                    value={email}
                    onChangeText={setEmail}
                    keyboardType="email-address"
                    autoCapitalize="none"
                  />
                </View>
              </View>

              <View style={styles.inputGroup}>
                <Text style={styles.label}>Choose Password</Text>
                <View style={styles.inputContainer}>
                  <Lock color={Theme.colors.textDim} size={18} style={styles.inputIcon} />
                  <TextInput 
                    style={styles.input} 
                    placeholder="Minimum 8 characters" 
                    placeholderTextColor={Theme.colors.textDim}
                    value={password}
                    onChangeText={setPassword}
                    secureTextEntry
                    autoCapitalize="none"
                  />
                </View>
              </View>

              <TouchableOpacity style={styles.primaryBtn} onPress={handleSignup} disabled={loading}>
                {loading ? (
                  <ActivityIndicator size="small" color="#FFFFFF" />
                ) : (
                  <Text style={styles.primaryBtnText}>Provision Workspace</Text>
                )}
              </TouchableOpacity>

              <View style={styles.footerRow}>
                <Text style={styles.footerLabel}>Already registered?</Text>
                <TouchableOpacity onPress={() => navigateTo('LOGIN')}>
                  <Text style={styles.footerLink}>Login</Text>
                </TouchableOpacity>
              </View>
            </GlassCard>
          )}

          {currentScreen === 'FORGOT_PASSWORD' && (
            <GlassCard style={styles.card}>
              <TouchableOpacity style={styles.backBtn} onPress={() => navigateTo('LOGIN')}>
                <ArrowLeft color={Theme.colors.textMuted} size={16} />
                <Text style={styles.backText}>Return</Text>
              </TouchableOpacity>

              <Text style={styles.title}>Secure Credentials</Text>
              <Text style={styles.subtitle}>Enter your work email. We will dispatch a cryptographically signed recovery token link.</Text>

              <View style={styles.inputGroup}>
                <Text style={styles.label}>Work Email</Text>
                <View style={styles.inputContainer}>
                  <Mail color={Theme.colors.textDim} size={18} style={styles.inputIcon} />
                  <TextInput 
                    style={styles.input} 
                    placeholder="name@company.com" 
                    placeholderTextColor={Theme.colors.textDim}
                    value={email}
                    onChangeText={setEmail}
                    keyboardType="email-address"
                    autoCapitalize="none"
                  />
                </View>
              </View>

              <TouchableOpacity style={styles.primaryBtn} onPress={handleForgotPassword} disabled={loading}>
                {loading ? (
                  <ActivityIndicator size="small" color="#FFFFFF" />
                ) : (
                  <Text style={styles.primaryBtnText}>Request Reset Link</Text>
                )}
              </TouchableOpacity>
            </GlassCard>
          )}
        </ScrollView>
      </LinearGradient>
    </View>
  );
}



const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  gradient: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
  },
  logoContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  glowingRing: {
    width: 96,
    height: 96,
    borderRadius: 48,
    backgroundColor: 'rgba(139, 92, 246, 0.12)',
    borderWidth: 1.5,
    borderColor: 'rgba(139, 92, 246, 0.35)',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 20,
    shadowColor: Theme.colors.primary,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.5,
    shadowRadius: 15,
  },
  glowingRingInner: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: 'rgba(59, 130, 246, 0.08)',
    borderWidth: 1,
    borderColor: 'rgba(59, 130, 246, 0.25)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  logoText: {
    color: '#FFFFFF',
    fontSize: 26,
    fontWeight: 'bold',
    letterSpacing: 0.5,
  },
  tagline: {
    color: Theme.colors.textMuted,
    fontSize: Theme.typography.sizes.base,
    marginTop: 8,
    fontWeight: '500',
  },
  splashFooter: {
    paddingBottom: 40,
    alignItems: 'center',
  },
  footerText: {
    color: Theme.colors.textDim,
    fontSize: Theme.typography.sizes.xs,
    marginTop: 10,
    letterSpacing: 0.5,
  },
  card: {
    width: '100%',
    maxWidth: 400,
  },
  title: {
    color: '#FFFFFF',
    fontSize: Theme.typography.sizes.xl,
    fontWeight: 'bold',
    marginBottom: 6,
  },
  subtitle: {
    color: Theme.colors.textMuted,
    fontSize: Theme.typography.sizes.sm,
    lineHeight: 18,
    marginBottom: 24,
  },
  inputGroup: {
    marginBottom: 18,
  },
  label: {
    color: Theme.colors.textMuted,
    fontSize: 12,
    fontWeight: '600',
    marginBottom: 6,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.25)',
    borderWidth: 1,
    borderColor: Theme.colors.glassBorder,
    borderRadius: Theme.roundness.medium,
    height: 48,
    paddingHorizontal: 12,
  },
  inputIcon: {
    marginRight: 10,
  },
  input: {
    flex: 1,
    color: '#FFFFFF',
    fontSize: Theme.typography.sizes.base,
    height: '100%',
  },
  forgotRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 6,
  },
  forgotText: {
    color: Theme.colors.primary,
    fontSize: 11,
    fontWeight: '500',
  },
  primaryBtn: {
    height: 48,
    borderRadius: Theme.roundness.medium,
    backgroundColor: Theme.colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 8,
    shadowColor: Theme.colors.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.35,
    shadowRadius: 8,
  },
  primaryBtnText: {
    color: '#FFFFFF',
    fontSize: Theme.typography.sizes.base,
    fontWeight: 'bold',
  },
  socialDivider: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 20,
  },
  dividerLine: {
    flex: 1,
    height: 1,
    backgroundColor: Theme.colors.glassBorder,
  },
  socialText: {
    color: Theme.colors.textDim,
    fontSize: 9,
    fontWeight: 'bold',
    marginHorizontal: 12,
    letterSpacing: 1,
  },
  socialRow: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 16,
  },
  socialBtn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    height: 44,
    borderRadius: Theme.roundness.medium,
    backgroundColor: 'rgba(255,255,255,0.03)',
    borderWidth: 1,
    borderColor: Theme.colors.glassBorder,
    gap: 8,
  },
  socialIcon: {
    width: 18,
    height: 18,
  },
  socialBtnText: {
    color: '#FFFFFF',
    fontSize: Theme.typography.sizes.sm,
    fontWeight: '600',
  },
  footerRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 12,
    gap: 6,
  },
  footerLabel: {
    color: Theme.colors.textMuted,
    fontSize: 13,
  },
  footerLink: {
    color: Theme.colors.primary,
    fontSize: 13,
    fontWeight: 'bold',
  },
  backBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginBottom: 20,
    alignSelf: 'flex-start',
  },
  backText: {
    color: Theme.colors.textMuted,
    fontSize: Theme.typography.sizes.sm,
  }
});
