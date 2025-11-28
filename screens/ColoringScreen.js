import React, { useState, useEffect } from 'react';
import { View, StyleSheet, SafeAreaView, Button } from 'react-native';
import ColoringCanvas from '../components/ColoringCanvas';
import ToolPalette from '../components/ToolPalette';
import ColorPicker from '../components/ColorPicker';

export default function ColoringScreen({ onBack, template, initialPaths, initialFillColors, onSave }) {
    const [selectedTool, setSelectedTool] = useState('Fill');
    const [selectedColor, setSelectedColor] = useState('#FF0000');
    const [fillColors, setFillColors] = useState(initialFillColors || {});
    const [paths, setPaths] = useState(initialPaths || []);

    useEffect(() => {
        if (template && template.id) {
            onSave(template.id, paths, fillColors);
        }
    }, [paths, fillColors, onSave, template]);

    const handleUndo = () => {
        if (paths.length > 0) {
            setPaths((prev) => prev.slice(0, -1));
        } else {
            // For fill undo, we could implement a history stack, but for now we just handle paths.
            // If we wanted to undo fills, we'd need to track history of fillColors.
        }
    };

    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.header}>
                <Button title="Back" onPress={onBack} />
            </View>
            <View style={styles.canvasContainer}>
                <ColoringCanvas
                    template={template}
                    selectedTool={selectedTool}
                    selectedColor={selectedColor}
                    fillColors={fillColors}
                    setFillColors={setFillColors}
                    paths={paths}
                    setPaths={setPaths}
                />
            </View>
            <ToolPalette
                selectedTool={selectedTool}
                onSelectTool={setSelectedTool}
                onUndo={handleUndo}
            />
            <ColorPicker selectedColor={selectedColor} onSelectColor={setSelectedColor} />
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#fff',
    },
    header: {
        padding: 10,
        borderBottomWidth: 1,
        borderBottomColor: '#ccc',
    },
    canvasContainer: {
        flex: 1,
    },
});
