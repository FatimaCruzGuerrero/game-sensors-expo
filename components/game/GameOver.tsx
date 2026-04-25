import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';

interface GameOverProps {
    score: number;
    onRestart: () => void;
}

export const GameOver = ({ score, onRestart }: GameOverProps) => {
    const router = useRouter();

    return (
        <View style={styles.overlay}>
            <Text style={styles.title}>GAME OVER</Text>

            <View style={styles.scoreBox}>
                <Text style={styles.scoreLabel}>PUNTUACIÓN OBTENIDA</Text>
                {/* Aquí muestra el score obtenido */}
                <Text style={styles.scoreValue}>{score}</Text>
            </View>

            <View style={styles.buttonContainer}>
                <TouchableOpacity
                    style={styles.button}
                    onPress={onRestart}
                >
                    <Text style={styles.buttonText}>REINTENTAR</Text>
                </TouchableOpacity>

                <TouchableOpacity
                    style={[styles.button, styles.button]}
                    onPress={() => router.replace('/')}
                >
                    <Text style={styles.buttonText}>MENÚ PRINCIPAL</Text>
                </TouchableOpacity>
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    overlay: {
        ...StyleSheet.absoluteFillObject,
        backgroundColor: 'rgba(0,0,0,0.5)', 
        justifyContent: 'center',
        alignItems: 'center',
        zIndex: 1000,
    },
    title: {
        fontSize: 48,
        color: '#fff',
        fontWeight: 'bold',
        marginBottom: 40,
        textAlign: 'center'
    },
    scoreBox: {
        backgroundColor: 'rgba(255,255,255,0.8)',
        padding: 20,
        borderRadius: 15,
        alignItems: 'center',
        marginBottom: 40
    },
    scoreLabel: {
        fontSize: 14,
        color: '#555'
    },
    scoreValue: {
        fontSize: 42,
        fontWeight: 'bold',
        color: '#2D5A27'
    },
    button: {
        backgroundColor: '#A5D6A7',
        paddingVertical: 15,
        paddingHorizontal: 40,
        borderRadius: 30,
        elevation: 5,
        marginBottom: 15,
        width: 250,
        alignItems: 'center'
    },
    buttonText: {
        fontSize: 20,
        fontWeight: 'bold',
        color: '#fff'
    },
    buttonContainer: {
        alignItems: 'center',
        width: '100%'
    }
});