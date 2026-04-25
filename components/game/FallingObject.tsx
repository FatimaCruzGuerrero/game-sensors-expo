import React from 'react';
import { Image, StyleSheet, View } from 'react-native';

// Tamaño de los objetos
const OBJECT_SIZE = 50;

// Diccionario de imágenes
const SPRITE_MAP: { [key: string]: any } = {
    'flor1': require('@/assets/sprites/flor1.png'),
    'fresa1': require('@/assets/sprites/fresa1.png'),
    'malo1': require('@/assets/sprites/malo1.png'),
};

interface FallingObjectProps {
    obj: {
        x: number;
        y: number;
        type: 'good' | 'bad';
        spriteTag: string;
    };
}

export const FallingObject = ({ obj }: FallingObjectProps) => {
    // Busca la imagen en nuestro mapa usando el tag
    const source = SPRITE_MAP[obj.spriteTag];

    return (
        <View
            style={[
                styles.container,
                { transform: [{ translateX: obj.x }, { translateY: obj.y }] }
            ]}
        >
            <Image
                source={source}
                style={styles.sprite}
                resizeMode="contain"
            />
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        position: 'absolute',
        width: OBJECT_SIZE,
        height: OBJECT_SIZE,
    },
    sprite: {
        width: '100%',
        height: '100%',
    },
});