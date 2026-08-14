import { StyleSheet, Text, View } from 'react-native';

export default function ExploreScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Grab library</Text>
      <Text style={styles.body}>Selections received from other apps will appear here.</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#101113', padding: 24, paddingTop: 80 },
  title: { color: '#F4F4EF', fontSize: 28, fontWeight: '700' },
  body: { color: '#A0A2A6', fontSize: 15, lineHeight: 22, marginTop: 12 },
});
