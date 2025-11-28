import React from 'react';
import { View, Text, StyleSheet, SafeAreaView, TouchableOpacity, ScrollView } from 'react-native';
import { templates } from '../assets/images/templates';

export default function HomeScreen({ onSelectImage }) {
    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.content}>
                <Text style={styles.title}>Kids Coloring App</Text>
                <Text style={styles.subtitle}>Select a picture to start coloring!</Text>
                <ScrollView style={styles.list} contentContainerStyle={styles.listContent}>
                    <TouchableOpacity
                        style={styles.card}
                        onPress={() => onSelectImage({ id: 'blank', name: 'Blank Sheet', viewBox: '0 0 300 300', paths: [] })}
                    >
                        <Text style={styles.cardText}>Blank Sheet</Text>
                    </TouchableOpacity>
                    {templates.map((template) => (
                        <TouchableOpacity
                            key={template.id}
                            style={styles.card}
                            onPress={() => onSelectImage(template)}
                        >
                            <Text style={styles.cardText}>{template.name}</Text>
                        </TouchableOpacity>
                    ))}
                </ScrollView>
            </View>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#fff',
    },
    content: {
        flex: 1,
        alignItems: 'center',
        paddingTop: 50,
    },
    title: {
        fontSize: 24,
        fontWeight: 'bold',
        marginBottom: 10,
    },
    subtitle: {
        fontSize: 16,
        marginBottom: 30,
        color: '#666',
    },
    list: {
        width: '100%',
    },
    listContent: {
        alignItems: 'center',
        paddingBottom: 20,
    },
    card: {
        backgroundColor: '#f0f0f0',
        padding: 20,
        marginVertical: 10,
        width: '80%',
        borderRadius: 10,
        alignItems: 'center',
        borderWidth: 1,
        borderColor: '#ddd',
    },
    cardText: {
        fontSize: 18,
        fontWeight: 'bold',
    },
});
