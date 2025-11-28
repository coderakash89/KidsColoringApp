import React, { useRef } from 'react';
import { View, StyleSheet, PanResponder } from 'react-native';
import Svg, { Path, G } from 'react-native-svg';

export default function ColoringCanvas({
    template,
    selectedTool,
    selectedColor,
    fillColors,
    setFillColors,
    paths,
    setPaths
}) {
    const currentPath = useRef([]);

    const handlePathPress = (pathId) => {
        if (selectedTool === 'Fill') {
            setFillColors((prev) => ({
                ...prev,
                [pathId]: selectedColor,
            }));
        } else if (selectedTool === 'Eraser') {
            setFillColors((prev) => {
                const newColors = { ...prev };
                delete newColors[pathId];
                return newColors;
            });
        }
    };

    const panResponder = PanResponder.create({
        onStartShouldSetPanResponder: () => selectedTool === 'Pencil' || selectedTool === 'Eraser',
        onPanResponderGrant: (evt) => {
            const { locationX, locationY } = evt.nativeEvent;
            currentPath.current = [`M${locationX} ${locationY}`];
        },
        onPanResponderMove: (evt) => {
            const { locationX, locationY } = evt.nativeEvent;
            currentPath.current.push(`L${locationX} ${locationY}`);
            // Force update to show drawing in progress
            setPaths((prev) => [...prev]);
        },
        onPanResponderRelease: () => {
            if (currentPath.current.length > 0) {
                setPaths((prev) => {
                    return [
                        ...prev,
                        {
                            d: currentPath.current.join(' '),
                            stroke: selectedTool === 'Eraser' ? 'white' : selectedColor,
                            strokeWidth: selectedTool === 'Eraser' ? 20 : 5,
                        },
                    ];
                });
                currentPath.current = [];
            }
        },
    });

    // Helper to render current path being drawn
    const renderCurrentPath = () => {
        if (currentPath.current.length > 0) {
            return (
                <Path
                    d={currentPath.current.join(' ')}
                    stroke={selectedTool === 'Eraser' ? 'white' : selectedColor}
                    strokeWidth={selectedTool === 'Eraser' ? 20 : 5}
                    fill="none"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                />
            );
        }
        return null;
    };

    const viewBox = template ? template.viewBox : '0 0 300 300';
    const templatePaths = template ? template.paths : [];

    return (
        <View style={styles.container} {...panResponder.panHandlers}>
            <Svg height="100%" width="100%" viewBox={viewBox}>
                <G>
                    {templatePaths.map((path) => (
                        <Path
                            key={path.id}
                            d={path.d}
                            fill={fillColors[path.id] || path.fill}
                            stroke={path.stroke}
                            strokeWidth="1"
                            onPress={() => handlePathPress(path.id)}
                        />
                    ))}
                </G>
                <G>
                    {paths.map((path, index) => (
                        <Path
                            key={index}
                            d={path.d}
                            stroke={path.stroke}
                            strokeWidth={path.strokeWidth}
                            fill="none"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                        />
                    ))}
                    {renderCurrentPath()}
                </G>
            </Svg>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#fff',
        borderWidth: 1,
        borderColor: '#ccc',
        margin: 10,
    },
});
