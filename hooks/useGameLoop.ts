import { useEffect, useRef, useState } from 'react';
import { Dimensions } from 'react-native';

const { width, height } = Dimensions.get('window');

const PLAYER_SIZE = 60;
const OBJECT_SIZE = 40;
const PLAYER_BOTTOM_DISTANCE = 40;
const GAME_SPEED = 20;

interface GameObject {
    id: number;
    x: number;
    y: number;
    type: 'good' | 'bad';
    spriteTag: string;
}

export const useGameLoop = (playerX: number, isRunning: boolean) => {
    const [objects, setObjects] = useState<GameObject[]>([]);
    const [score, setScore] = useState(0);
    const [gameOver, setGameOver] = useState(false);

    const playerXRef = useRef(playerX);
    const intervalRef = useRef<NodeJS.Timeout | null>(null);
    const gameOverRef = useRef(false);

    useEffect(() => { playerXRef.current = playerX; }, [playerX]);
    useEffect(() => { gameOverRef.current = gameOver; }, [gameOver]);

    useEffect(() => {
        if (!isRunning) {
            if (intervalRef.current) clearInterval(intervalRef.current);
            return;
        }

        intervalRef.current = setInterval(() => {
            if (gameOverRef.current) return;

            setObjects(prev => {
                // 1. Mover objetos hacia abajo
                let updated = prev.map(obj => ({ ...obj, y: obj.y + 7 }));

                // 2. Generar nuevos objetos
                if (Math.random() < 0.05) {
                    const isGood = Math.random() > 0.3; // 70% buenos, 30% malos

                    // Listas de sprites
                    const goodSprites = ['flor1', 'fresa1'];
                    const badSprites = ['malo1'];

                    const randomSprite = isGood
                        ? goodSprites[Math.floor(Math.random() * goodSprites.length)]
                        : badSprites[Math.floor(Math.random() * badSprites.length)];

                    updated.push({
                        id: Date.now() + Math.random(),
                        x: Math.random() * (width - OBJECT_SIZE),
                        y: -OBJECT_SIZE,
                        type: isGood ? 'good' : 'bad',
                        spriteTag: randomSprite, // Guardamos cuál le tocó
                    });
                }

                const playerTopY = height - PLAYER_BOTTOM_DISTANCE - PLAYER_SIZE;

                return updated.filter(obj => {
                    const pLeft = playerXRef.current;
                    const pRight = playerXRef.current + PLAYER_SIZE;

                    const oBottom = obj.y + OBJECT_SIZE;
                    const oLeft = obj.x;
                    const oRight = obj.x + OBJECT_SIZE;

                    // Lógica de la canasta
                    const isWithinWidth = oLeft > pLeft - 10 && oRight < pRight + 10;
                    const isCrossingTop = oBottom >= playerTopY && oBottom <= playerTopY + 15;

                    const caught = isWithinWidth && isCrossingTop;

                    if (caught) {
                        if (obj.type === 'good') {
                            setScore(s => s + 1);
                            return false; // Objeto atrapado: desaparece
                        } else {
                            gameOverRef.current = true;
                            setGameOver(true);
                            return false; // Objeto malo atrapado: pierde
                        }
                    }

                    // Limpieza: Si el objeto sale de la pantalla por debajo, se borra
                    return obj.y < height;
                });
            });
        }, GAME_SPEED);

        return () => { if (intervalRef.current) clearInterval(intervalRef.current); };
    }, [isRunning]);

    const resetGame = () => {
        gameOverRef.current = false;
        setObjects([]);
        setScore(0);
        setGameOver(false);
    };

    return { objects, score, gameOver, resetGame };
};