import React from 'react';
import { View, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';

const COLORS = [
    '#FF0000', '#00FF00', '#0000FF', '#FFFF00', '#FFA500', '#800080',
    '#FFC0CB', '#A52A2A', '#000000', '#FFFFFF', '#808080', '#00FFFF'
];

export default function ColorPicker({ selectedColor, onSelectColor }) {
    return (
        <View style={styles.container}>
            <ScrollView horizontal showsHorizontalScrollIndicator={false}>
                {COLORS.map((color) => (
                    <TouchableOpacity
                        key={color}
                        style={[
                            styles.colorButton,
                            { backgroundColor: color },
                            selectedColor === color && styles.selectedColor,
                        ]}
                        onPress={() => onSelectColor(color)}
                    />
                ))}
            </ScrollView>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        height: 60,
        backgroundColor: '#eee',
        borderTopWidth: 1,
        borderTopColor: '#ccc',
        paddingVertical: 10,
    },
    colorButton: {
        width: 40,
        height: 40,
        borderRadius: 20,
        marginHorizontal: 5,
        borderWidth: 2,
        borderColor: '#fff',
    },
    selectedColor: {
        borderColor: '#000',
        borderWidth: 3,
    },
});
