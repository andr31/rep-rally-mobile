import { LinearGradient } from 'expo-linear-gradient';
import { StatusBar } from 'expo-status-bar';
import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';

type Accent = 'purple' | 'blue';
type Mode = 'dark' | 'light';

export default function App() {
  const [accent, setAccent] = useState<Accent>('purple');
  const [mode, setMode] = useState<Mode>('dark');
  const isDark = mode === 'dark';
  const gradient: readonly [string, string, string] = accent === 'purple'
    ? (isDark ? ['#583273', '#24213f', '#0c0b17'] : ['#e7cef7', '#e4e6ff', '#f6f3fb'])
    : (isDark ? ['#193d72', '#1a2645', '#0c0b17'] : ['#cde8ff', '#e4e8ff', '#f6f3fb']);
  const colors = {
    background: isDark ? '#0c0b17' : '#f6f3fb',
    surface: isDark ? '#1b192a' : '#ffffff',
    border: isDark ? '#35304a' : '#ded8eb',
    text: isDark ? '#f8f6ff' : '#211b32',
    muted: isDark ? '#beb7d0' : '#635c70',
    accent: accent === 'purple' ? (isDark ? '#e5b4ff' : '#7136aa') : (isDark ? '#a8d7ff' : '#2766ac'),
  } as const;

  return (
    <SafeAreaProvider>
      <View style={[styles.root, { backgroundColor: colors.background }]}>
        <LinearGradient
          colors={gradient}
          style={styles.gradient}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
        />
        <SafeAreaView style={styles.root}>
          <StatusBar style={isDark ? 'light' : 'dark'} />
          <ScrollView contentContainerStyle={styles.content}>
            <View style={styles.header}>
              <View style={[styles.mark, { borderColor: colors.accent }]}>
                <Text style={[styles.markText, { color: colors.accent }]}>R</Text>
              </View>
              <Text style={[styles.brand, { color: colors.text }]}>REP RALLY</Text>
              <Text style={[styles.preview, { color: colors.muted }]}>MOBILE PREVIEW</Text>
            </View>

            <View style={styles.hero}>
              <Text style={[styles.eyebrow, { color: colors.accent }]}>YOUR PROGRESS, YOUR PACE</Text>
              <Text style={[styles.title, { color: colors.text }]}>A little stronger,{'\n'}every day.</Text>
              <Text style={[styles.description, { color: colors.muted }]}>
                A new home for your challenges is taking shape.
              </Text>
            </View>

            <View style={[styles.card, { backgroundColor: colors.surface, borderColor: colors.border }]}>
              <Text style={[styles.cardLabel, { color: colors.accent }]}>FIRST LOOK</Text>
              <Text style={[styles.cardTitle, { color: colors.text }]}>Find your atmosphere</Text>
              <Text style={[styles.body, { color: colors.muted }]}>
                Preview the two color directions and light or dark mode.
              </Text>

              <Text style={[styles.controlLabel, { color: colors.text }]}>COLOR</Text>
              <View style={styles.options}>
                {(['purple', 'blue'] as const).map((option) => (
                  <Pressable
                    key={option}
                    accessibilityRole="radio"
                    accessibilityState={{ checked: accent === option }}
                    onPress={() => setAccent(option)}
                    style={[
                      styles.option,
                      { borderColor: accent === option ? colors.accent : colors.border },
                    ]}
                  >
                    <View style={[styles.swatch, { backgroundColor: option === 'purple' ? '#b77bea' : '#6aaff4' }]} />
                    <Text style={[styles.optionText, { color: colors.text }]}>
                      {option === 'purple' ? 'Purple glow' : 'Blue glow'}
                    </Text>
                  </Pressable>
                ))}
              </View>

              <Text style={[styles.controlLabel, { color: colors.text }]}>APPEARANCE</Text>
              <View style={styles.options}>
                {(['dark', 'light'] as const).map((option) => (
                  <Pressable
                    key={option}
                    accessibilityRole="radio"
                    accessibilityState={{ checked: mode === option }}
                    onPress={() => setMode(option)}
                    style={[
                      styles.option,
                      { borderColor: mode === option ? colors.accent : colors.border },
                    ]}
                  >
                    <Text style={[styles.optionText, { color: colors.text }]}>
                      {option === 'dark' ? 'Dark' : 'Light'}
                    </Text>
                  </Pressable>
                ))}
              </View>
            </View>

            <Text style={[styles.note, { color: colors.muted }]}>
              Design preview only. Sessions, accounts and an isolated backend are not connected yet. Appearance selections reset when the app restarts.
            </Text>
          </ScrollView>
        </SafeAreaView>
      </View>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  gradient: { position: 'absolute', top: 0, left: 0, right: 0, height: 520 },
  content: { flexGrow: 1, paddingHorizontal: 24, paddingTop: 16, paddingBottom: 36, width: '100%', maxWidth: 560, alignSelf: 'center' },
  header: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  mark: { width: 36, height: 36, borderRadius: 12, borderWidth: 1, alignItems: 'center', justifyContent: 'center' },
  markText: { fontSize: 18, fontWeight: '800' },
  brand: { fontSize: 13, fontWeight: '800', letterSpacing: 1.5 },
  preview: { marginLeft: 'auto', fontSize: 10, fontWeight: '700', letterSpacing: 1 },
  hero: { paddingTop: 70, paddingBottom: 40 },
  eyebrow: { fontSize: 11, fontWeight: '800', letterSpacing: 1.4, marginBottom: 16 },
  title: { fontSize: 39, lineHeight: 46, letterSpacing: -1.5, fontWeight: '700' },
  description: { fontSize: 16, lineHeight: 25, marginTop: 14, maxWidth: 320 },
  card: { borderWidth: 1, borderRadius: 24, padding: 22 },
  cardLabel: { fontSize: 10, fontWeight: '800', letterSpacing: 1.4, marginBottom: 10 },
  cardTitle: { fontSize: 22, fontWeight: '700', letterSpacing: -0.5 },
  body: { fontSize: 14, lineHeight: 21, marginTop: 8 },
  controlLabel: { fontSize: 11, fontWeight: '700', letterSpacing: 1, marginTop: 24, marginBottom: 10 },
  options: { flexDirection: 'row', gap: 10 },
  option: { flex: 1, minHeight: 48, borderWidth: 1, borderRadius: 12, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8, paddingHorizontal: 8 },
  optionText: { fontSize: 13, fontWeight: '600', flexShrink: 1 },
  swatch: { width: 12, height: 12, borderRadius: 6 },
  note: { fontSize: 12, lineHeight: 19, marginTop: 24 },
});
