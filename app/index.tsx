import { View, Text, StyleSheet, TouchableOpacity, ImageBackground } from 'react-native';
import { useRouter } from 'expo-router';
import { useState, useEffect } from 'react'; 
import AsyncStorage from '@react-native-async-storage/async-storage'; // Librería para guardar puntajes

export default function MainMenu() {
    const router = useRouter();
    const [highScore, setHighScore] = useState(0); // Estado para el récord

    // Función para cargar el récord del almacenamiento
    const loadHighScore = async () => {
        try {
            const savedScore = await AsyncStorage.getItem('highScore');
            if (savedScore !== null) {
                setHighScore(parseInt(savedScore));
            }
        } catch (e) {
            console.error("Error cargando el récord", e);
        }
    };

    // Se carga el score cada vez que el usuario vuelve a esta pantalla
    useEffect(() => {
        loadHighScore();
    }, []);

    return (
        <ImageBackground
            source={require('@/assets/sprites/fondo1.jpg')}
            style={styles.container}
        >
            <View style={styles.content}>
                <Text style={styles.title}>BERRY FOREST</Text>

                <View style={styles.scoreBox}>
                    <Text style={styles.scoreLabel}>MEJOR PUNTUACIÓN</Text>
                    {/* Aquí muestra el score más alto */}
                    <Text style={styles.scoreValue}>{highScore}</Text>
                </View>

                <TouchableOpacity
                    style={styles.button}
                    onPress={() => router.push('/game-screen')}
                >
                    <Text style={styles.buttonText}>INICIAR JUEGO</Text>
                </TouchableOpacity>
            </View>
        </ImageBackground>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1
    },
    content: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: 'rgba(0,0,0,0.2)'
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
        fontSize: 32,
        fontWeight: 'bold',
        color: '#2D5A27'
    },
    button: {
        backgroundColor: '#A5D6A7',
        paddingVertical: 15,
        paddingHorizontal: 40,
        borderRadius: 30,
        elevation: 5
    },
    buttonText: {
        fontSize: 20,
        fontWeight: 'bold',
        color: '#fff'
    }
});