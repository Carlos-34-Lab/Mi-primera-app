import { ThemedView } from '@/components/themed-view';
import { Link } from 'expo-router';
import { Button, StyleSheet, Text } from 'react-native';

export default function HomeScreen() {
  return (
    <ThemedView style={styles.container}>
      <Text style={styles.title}>Bienvenido a TechStore ⚡</Text>
      <Text style={styles.subtitle}>
        Explora los mejores productos electrónicos con un diseño minimalista.
      </Text>

      <Link href="/products" asChild>
        <Button title="Ver productos" color="#007AFF" />
      </Link>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
    backgroundColor: '#F9F9F9',
  },
  title: {
    fontSize: 26,
    fontWeight: 'bold',
    marginBottom: 15,
  },
  subtitle: {
    fontSize: 14,
    color: '#555',
    textAlign: 'center',
    marginBottom: 20,
  },
});
