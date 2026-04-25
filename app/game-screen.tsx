import { StyleSheet, Dimensions } from 'react-native';
import { useState, useEffect } from 'react';
import { Accelerometer } from 'expo-sensors';
import AsyncStorage from '@react-native-async-storage/async-storage';   // Librería para guardar puntajes

import { Background } from '@/components/game/Background';
import { FallingObject } from '@/components/game/FallingObject';
import { ScoreBoard } from '@/components/game/ScoreBoard';
import { GameOver } from '@/components/game/GameOver';
import { Player } from '@/components/game/Player';
import { useGameLoop } from '@/hooks/useGameLoop';

const { width } = Dimensions.get('window'); // Ancho real de la pantalla
const PLAYER_SIZE = 60;

export default function Game() {
    const [playerX, setPlayerX] = useState((width - PLAYER_SIZE) / 2);
    const [isRunning, setIsRunning] = useState(true);

    const { objects, score, gameOver, resetGame } = useGameLoop(playerX, isRunning);

    useEffect(() => {
        Accelerometer.setUpdateInterval(16);
        const sub = Accelerometer.addListener(({ x }) => {
            if (!gameOver) {
                setPlayerX(prev => {
                    const nextX = prev - x * 30;
                    // Ajuste dinámico: el límite es el ancho de pantalla menos el tamaño de la canasta
                    return Math.max(0, Math.min(nextX, width - PLAYER_SIZE));
                });
            }
        });
        return () => sub.remove();
    }, [gameOver]);

    const handleRestart = () => {
        resetGame();
        setIsRunning(true);
        setPlayerX((width - PLAYER_SIZE) / 2); // Resetear posición al centro
    };

    useEffect(() => {
        if (gameOver) {
            saveHighScore(score);
        }
    }, [gameOver]);

    const saveHighScore = async (currentScore: number) => {
        try {
            const savedScore = await AsyncStorage.getItem('highScore');
            const topScore = savedScore ? parseInt(savedScore) : 0;

            if (currentScore > topScore) {
                await AsyncStorage.setItem('highScore', currentScore.toString());
                console.log("¡Nuevo récord guardado!");
            }
        } catch (e) {
            console.error("Error guardando el récord", e);
        }
    };

    return (
        <Background>
            <ScoreBoard score={score} />

            {objects.map(obj => (
                <FallingObject key={obj.id} obj={obj} />
            ))}

            <Player x={playerX} />

            {/* Se pasa el score aquí para que se muestre en el cartel */}
            {gameOver && (
                <GameOver
                    score={score}
                    onRestart={handleRestart}
                />
            )}
        </Background>
    );
}