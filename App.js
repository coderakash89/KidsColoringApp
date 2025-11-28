import React, { useState, useCallback } from 'react';
import { StatusBar } from 'expo-status-bar';
import { StyleSheet, View } from 'react-native';
import HomeScreen from './screens/HomeScreen';
import ColoringScreen from './screens/ColoringScreen';

export default function App() {
  const [currentScreen, setCurrentScreen] = useState('Home');
  const [selectedTemplate, setSelectedTemplate] = useState(null);
  const [savedDrawings, setSavedDrawings] = useState({});

  const navigateToColoring = (template) => {
    setSelectedTemplate(template);
    setCurrentScreen('Coloring');
  };

  const handleSaveDrawing = useCallback((templateId, paths, fillColors) => {
    setSavedDrawings((prev) => ({
      ...prev,
      [templateId]: { paths, fillColors },
    }));
  }, []);

  const navigateToHome = () => {
    setCurrentScreen('Home');
    setSelectedTemplate(null);
  };

  return (
    <View style={styles.container}>
      {currentScreen === 'Home' ? (
        <HomeScreen onSelectImage={navigateToColoring} />
      ) : (
        <ColoringScreen
          onBack={navigateToHome}
          template={selectedTemplate}
          initialPaths={savedDrawings[selectedTemplate.id]?.paths || []}
          initialFillColors={savedDrawings[selectedTemplate.id]?.fillColors || {}}
          onSave={handleSaveDrawing}
        />
      )}
      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
});
