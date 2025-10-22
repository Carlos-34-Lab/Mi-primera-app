// components/ui/Header.tsx
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { StyleSheet, Text } from 'react-native';

export default function Header() {
    return (
        <ThemedView style={styles.container}>
            <ThemedText type="title" style={styles.title}>
                TechStore
            </ThemedText>
            <Text style={styles.subtitle}>Tu tienda de tecnología minimalista ⚡</Text>
        </ThemedView>
    );
}

const styles = StyleSheet.create({
    container: {
        paddingTop: 60,
        paddingBottom: 20,
        alignItems: 'center',
        borderBottomWidth: 0.3,
        borderBottomColor: '#ccc',
    },
    title: {
        fontSize: 26,
        fontWeight: 'bold',
    },
    subtitle: {
        color: '#777',
        fontSize: 13,
        marginTop: 4,
    },
});
