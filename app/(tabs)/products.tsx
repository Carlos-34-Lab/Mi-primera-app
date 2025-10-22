import { ThemedView } from '@/components/themed-view';
import Header from '@/components/ui/header';
import ProductList from '@/components/ui/ProductList';
import { ScrollView, StyleSheet } from 'react-native';

export default function ProductsScreen() {
    return (
        <ThemedView style={styles.container}>
            <ScrollView>
                <Header />
                <ProductList />
            </ScrollView>
        </ThemedView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#F9F9F9',
    },
});
