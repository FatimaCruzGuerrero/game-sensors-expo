import { View, Image, StyleSheet } from 'react-native';

interface PlayerProps {
    x: number;
}

// Tamaño de la canasta
const PLAYER_SIZE = 95;

export const Player = ({ x }: PlayerProps) => {
    return (
        <View
            style={[
                styles.container,
                {
                    left: x,
                        bottom: 40,
                },
            ]}
        >
            <Image
                source={require('@/assets/sprites/canasta1.png')}
                style={styles.sprite}
            />
            {/* Descomenta esto para ver la caja: */}
            {/* <View style={styles.debugFrame} /> */}
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        position: 'absolute',
        width: PLAYER_SIZE,
        height: PLAYER_SIZE,
        justifyContent: 'flex-end',
        alignItems: 'center',
        // Activa esto para ver la caja:
        // borderWidth: 1, borderColor: 'red', 
    },
    sprite: {
        width: '100%',
        height: '100%',
        // Evita que se vea borroso en pantallas de alta resolución
        resizeMode: 'contain',
    },
    debugFrame: {
        ...StyleSheet.absoluteFillObject,
        borderWidth: 1,
        borderColor: 'red',
        opacity: 0.5,
    }
});