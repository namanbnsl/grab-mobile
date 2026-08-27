import { StatusBar } from 'expo-status-bar';
import { useCallback, useEffect, useState } from 'react';
import {
  Alert,
  AppState,
  Image,
  NativeModules,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

type GrabScreenBridge = {
  startSelection: () => Promise<boolean>;
  hasOverlayPermission: () => Promise<boolean>;
  getLatestSelection: () => Promise<string | null>;
  clearLatestSelection: () => Promise<boolean>;
};

const grabScreen = NativeModules.GrabScreen as GrabScreenBridge | undefined;

export default function HomeScreen() {
  const [selectionPath, setSelectionPath] = useState<string | null>(null);
  const [status, setStatus] = useState('Ready');
  const [isStarting, setIsStarting] = useState(false);
  const [hasOverlayPermission, setHasOverlayPermission] = useState<boolean | null>(null);
  const [isArmed, setIsArmed] = useState(false);

  const refreshSelection = useCallback(async () => {
    if (!grabScreen) return;
    const path = await grabScreen.getLatestSelection();
    if (path) {
      setSelectionPath(path);
      setStatus('Selection received');
    }
  }, []);

  const refreshSetup = useCallback(async () => {
    if (!grabScreen || Platform.OS !== 'android') return;
    try {
      setHasOverlayPermission(await grabScreen.hasOverlayPermission());
    } catch {
      setHasOverlayPermission(null);
    }
  }, []);

  useEffect(() => {
    let isMounted = true;
    const initialize = async () => {
      if (!isMounted || !grabScreen) return;
      const path = await grabScreen.getLatestSelection();
      if (isMounted && path) {
        setSelectionPath(path);
        setStatus('Selection received');
      }
      if (Platform.OS === 'android') {
        try {
          const perm = await grabScreen.hasOverlayPermission();
          if (isMounted) setHasOverlayPermission(perm);
        } catch {
          if (isMounted) setHasOverlayPermission(null);
        }
      }
    };

    void initialize();

    const subscription = AppState.addEventListener('change', (nextState) => {
      if (nextState === 'active') {
        void refreshSelection();
        void refreshSetup();
      }
    });
    return () => {
      isMounted = false;
      subscription.remove();
    };
  }, [refreshSelection, refreshSetup]);

  async function armGrab() {
    if (Platform.OS !== 'android') {
      Alert.alert('Android prototype', 'The cross-app selector is available on Android only.');
      return;
    }
    if (!grabScreen) {
      Alert.alert('Native build required', 'Install the Android development build to test Grab.');
      return;
    }

    setIsStarting(true);
    setStatus(
      hasOverlayPermission === false
        ? 'Opening Android settings…'
        : 'Waiting for Android screen access…'
    );
    try {
      await grabScreen.startSelection();
      setIsArmed(true);
      setStatus('Finish the Android prompt, then tap the floating G.');
    } catch (error) {
      const message = error instanceof Error ? error.message : String(error);
      if (message.includes('OVERLAY_PERMISSION_REQUIRED')) {
        setHasOverlayPermission(false);
        setStatus('Enable the floating G, then return here.');
      } else if (message.includes('SCREEN_CAPTURE_DENIED')) {
        setStatus('Screen access was canceled.');
      } else {
        setStatus('Screen access was not enabled.');
        Alert.alert('Could not start Grab', message);
      }
    } finally {
      setIsStarting(false);
    }
  }

  async function clearSelection() {
    await grabScreen?.clearLatestSelection();
    setSelectionPath(null);
    setIsArmed(false);
    setStatus('Ready');
  }

  const setupButtonLabel = isStarting
    ? 'Opening setup…'
    : hasOverlayPermission === false
      ? 'Enable floating G'
      : hasOverlayPermission === true
        ? 'Approve screen capture'
        : 'Set up Grab';

  return (
    <View style={styles.container}>
      <StatusBar style="light" />
      <SafeAreaView style={styles.safeArea}>
        <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
          <Text style={styles.kicker}>GRAB / ANDROID</Text>
          <Text style={styles.title}>Select anything.{"\n"}Send it to Grab.</Text>
          <Text style={styles.description}>
            Set up Grab once. Then use the floating G to draw around anything in any app.
          </Text>

          <View style={styles.setupCard}>
            <View style={styles.setupHeader}>
              <View>
                <Text style={styles.setupEyebrow}>ONE-TIME SETUP</Text>
                <Text style={styles.setupTitle}>Two permissions. One simple gesture.</Text>
              </View>
              <Text style={styles.setupCount}>
                {isArmed ? '2 / 2' : hasOverlayPermission ? '1 / 2' : '2 steps'}
              </Text>
            </View>

            <View style={styles.permissionRow}>
              <View style={[styles.permissionNumber, hasOverlayPermission && styles.permissionDone]}>
                <Text style={styles.permissionNumberText}>{hasOverlayPermission ? '✓' : '1'}</Text>
              </View>
              <View style={styles.permissionCopy}>
                <Text style={styles.permissionTitle}>Allow the floating G</Text>
                <Text style={styles.permissionDescription}>
                  Lets Grab place its button above other apps.
                </Text>
              </View>
            </View>

            <View style={styles.permissionRow}>
              <View style={[styles.permissionNumber, isArmed && styles.permissionDone]}>
                <Text style={styles.permissionNumberText}>{isArmed ? '✓' : '2'}</Text>
              </View>
              <View style={styles.permissionCopy}>
                <Text style={styles.permissionTitle}>Approve screen capture</Text>
                <Text style={styles.permissionDescription}>
                  Lets Grab read the screen only when you choose a selection.
                </Text>
              </View>
            </View>
          </View>

          <Pressable
            disabled={isStarting}
            onPress={armGrab}
            style={({ pressed }) => [styles.primaryButton, pressed && styles.pressed]}>
            <Text style={styles.primaryButtonText}>{setupButtonLabel}</Text>
            <Text style={styles.primaryButtonArrow}>→</Text>
          </Pressable>

          <View style={styles.statusCard}>
            <View style={[styles.statusDot, status === 'Ready' && styles.statusDotReady]} />
            <View style={styles.statusCopy}>
              <Text style={styles.statusLabel}>STATUS</Text>
              <Text style={styles.statusText}>{status}</Text>
            </View>
          </View>

          {selectionPath ? (
            <View style={styles.resultCard}>
              <View style={styles.resultHeader}>
                <View>
                  <Text style={styles.resultLabel}>LATEST SELECTION</Text>
                  <Text style={styles.resultTitle}>Image received by Grab</Text>
                </View>
                <Pressable onPress={clearSelection}>
                  <Text style={styles.clearText}>Clear</Text>
                </Pressable>
              </View>
              <Image source={{ uri: `file://${selectionPath}` }} style={styles.preview} resizeMode="contain" />
              <Text style={styles.pathText} numberOfLines={1}>{selectionPath}</Text>
            </View>
          ) : null}

          <View style={styles.steps}>
            <Text style={styles.stepsTitle}>Once setup is complete</Text>
            <Text style={styles.step}>1  Leave Grab and open any app.</Text>
            <Text style={styles.step}>2  Tap the floating G when you see something useful.</Text>
            <Text style={styles.step}>3  Draw a free-hand loop around it, then release.</Text>
            <Text style={styles.step}>4  Your selection comes back here for the next AI step.</Text>
          </View>
        </ScrollView>
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#101113' },
  safeArea: { flex: 1 },
  content: { padding: 24, paddingBottom: 42 },
  kicker: { color: '#A6C941', fontSize: 11, fontWeight: '800', letterSpacing: 1.4, marginTop: 18 },
  title: { color: '#F4F4EF', fontSize: 38, lineHeight: 41, fontWeight: '800', marginTop: 18 },
  description: { color: '#A0A2A6', fontSize: 16, lineHeight: 23, marginTop: 17, maxWidth: 350 },
  setupCard: { backgroundColor: '#191A1C', borderColor: '#2A2B2D', borderWidth: 1, borderRadius: 16, padding: 16, marginTop: 26 },
  setupHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', gap: 12, paddingBottom: 15, borderBottomColor: '#2A2B2D', borderBottomWidth: 1 },
  setupEyebrow: { color: '#A6C941', fontSize: 9, fontWeight: '800', letterSpacing: 1.2 },
  setupTitle: { color: '#F4F4EF', fontSize: 15, fontWeight: '700', marginTop: 5, maxWidth: 220 },
  setupCount: { color: '#737579', fontSize: 11, fontWeight: '700' },
  permissionRow: { flexDirection: 'row', alignItems: 'flex-start', marginTop: 16 },
  permissionNumber: { width: 24, height: 24, borderRadius: 12, backgroundColor: '#2A2B2D', alignItems: 'center', justifyContent: 'center', marginRight: 12 },
  permissionDone: { backgroundColor: '#A6C941' },
  permissionNumberText: { color: '#F4F4EF', fontSize: 12, fontWeight: '800' },
  permissionCopy: { flex: 1, paddingTop: 1 },
  permissionTitle: { color: '#E9E9E4', fontSize: 14, fontWeight: '700' },
  permissionDescription: { color: '#85878B', fontSize: 12, lineHeight: 17, marginTop: 3 },
  primaryButton: { height: 58, borderRadius: 14, backgroundColor: '#D7FF53', marginTop: 14, paddingHorizontal: 20, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  primaryButtonText: { color: '#101113', fontSize: 16, fontWeight: '800' },
  primaryButtonArrow: { color: '#101113', fontSize: 24 },
  pressed: { opacity: 0.75 },
  statusCard: { backgroundColor: '#191A1C', borderColor: '#2A2B2D', borderWidth: 1, borderRadius: 14, padding: 15, flexDirection: 'row', alignItems: 'center', marginTop: 12 },
  statusDot: { width: 9, height: 9, borderRadius: 5, backgroundColor: '#D18448', marginRight: 12 },
  statusDotReady: { backgroundColor: '#D7FF53' },
  statusCopy: { gap: 3 },
  statusLabel: { color: '#737579', fontSize: 9, fontWeight: '800', letterSpacing: 1.2 },
  statusText: { color: '#E9E9E4', fontSize: 13 },
  resultCard: { backgroundColor: '#191A1C', borderColor: '#3A4720', borderWidth: 1, borderRadius: 14, padding: 15, marginTop: 12 },
  resultHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start' },
  resultLabel: { color: '#A6C941', fontSize: 9, fontWeight: '800', letterSpacing: 1.2 },
  resultTitle: { color: '#F4F4EF', fontSize: 15, fontWeight: '700', marginTop: 5 },
  clearText: { color: '#A6C941', fontSize: 12, fontWeight: '700' },
  preview: { width: '100%', height: 180, backgroundColor: '#0B0C0D', borderRadius: 10, marginTop: 14 },
  pathText: { color: '#66686C', fontSize: 9, marginTop: 8 },
  steps: { marginTop: 36, gap: 12 },
  stepsTitle: { color: '#F4F4EF', fontSize: 15, fontWeight: '700', marginBottom: 3 },
  step: { color: '#85878B', fontSize: 13, lineHeight: 18 },
});
