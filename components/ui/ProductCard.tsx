// components/ui/ProductCard.tsx
import { ThemedView } from '@/components/themed-view';
import { Image, StyleSheet, Text } from 'react-native';

interface ProductCardProps {
    name: string;
    price: string;
    image: string;
}

export default function ProductCard({ name, price, image }: ProductCardProps) {
    return (
        <ThemedView style={styles.card}>
            <Image source={{ uri: image }} style={styles.image} resizeMode="contain" />
            <Text style={styles.name}>{name}</Text>
            <Text style={styles.price}>{price}</Text>
        </ThemedView>
    );
}

const styles = StyleSheet.create({
    card: {
        width: '48%',
        backgroundColor: '#fff',
        borderRadius: 12,
        padding: 10,
        alignItems: 'center',
        marginVertical: 8,
        shadowColor: '#000',
        shadowOpacity: 0.05,
        shadowRadius: 4,
        elevation: 2,
    },
    image: {
        width: 90,
        height: 90,
    },
    name: {
        marginTop: 8,
        fontWeight: '600',
        textAlign: 'center',
    },
    price: {
        color: '#007AFF',
        marginTop: 4,
        fontWeight: 'bold',
    },
});
