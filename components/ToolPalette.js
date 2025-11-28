import React from 'react';
import { View, TouchableOpacity, StyleSheet } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';

export default function ToolPalette({ onSelectTool, selectedTool, onUndo }) {
    const tools = [
        { name: 'Pencil', icon: 'pencil' },
        { name: 'Eraser', icon: 'eraser' },
        { name: 'Fill', icon: 'format-color-fill' },
    ];

    return (
        <View style={styles.container}>
            {tools.map((tool) => (
                <TouchableOpacity
                    key={tool.name}
                    style={[
                        styles.toolButton,
                        selectedTool === tool.name && styles.selectedTool,
                    ]}
                    onPress={() => onSelectTool(tool.name)}
                >
                    <MaterialCommunityIcons
                        name={tool.icon}
                        size={24}
                        color={selectedTool === tool.name ? '#007bff' : '#333'}
                    />
                </TouchableOpacity>
            ))}
            <TouchableOpacity style={styles.toolButton} onPress={onUndo}>
                <MaterialCommunityIcons name="undo" size={24} color="#333" />
            </TouchableOpacity>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        justifyContent: 'space-around',
        padding: 10,
        backgroundColor: '#eee',
        borderTopWidth: 1,
        borderTopColor: '#ccc',
    },
    toolButton: {
        padding: 10,
        borderRadius: 5,
        backgroundColor: '#fff',
        borderWidth: 1,
        borderColor: '#ddd',
    },
    selectedTool: {
        backgroundColor: '#cce5ff',
        borderColor: '#007bff',
    },

});
