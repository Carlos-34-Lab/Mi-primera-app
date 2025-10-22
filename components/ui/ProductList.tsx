// components/ui/ProductList.tsx
import { FlatList, StyleSheet } from 'react-native';
import ProductCard from './ProductCard';

const PRODUCTS = [
    { id: '1', name: 'Auriculares Bluetooth', price: 'S/ 120', image: 'https://i.imgur.com/1KegWPz.png' },
    { id: '2', name: 'Teclado Mecánico RGB', price: 'S/ 250', image: 'https://i.imgur.com/l49aYS3.png' },
    { id: '3', name: 'Mouse Gamer', price: 'S/ 90', image: 'https://i.imgur.com/I80W1Q0.png' },
    { id: '4', name: 'Laptop Lenovo 14"', price: 'S/ 1999', image: 'https://i.imgur.com/6pO5e8R.png' },
];

export default function ProductList() {
    return (
        <FlatList
            data={PRODUCTS}
            renderItem={({ item }) => (
                <ProductCard name={item.name} price={item.price} image={item.image} />
            )}
            keyExtractor={(item) => item.id}
            numColumns={2}
            columnWrapperStyle={styles.row}
            contentContainerStyle={styles.list}
        />
    );
}

const styles = StyleSheet.create({
    row: {
        justifyContent: 'space-between',
    },
    list: {
        paddingHorizontal: 10,
        paddingBottom: 100,
    },
});
