import React from 'react';
import { ImageBackground, StyleSheet, View, Dimensions } from 'react-native';

const { width, height } = Dimensions.get('window');

interface Props {
    children: React.ReactNode;
}

export const Background = ({ children }: Props) => {
    return (
        <ImageBackground
            source={require('@/assets/sprites/fondo1.jpg')}
            style={styles.background}
            resizeMode="cover"
        >
            {/* Overlay para que el fondo no distraiga tanto */}
            <View style={styles.overlay}>
                {children}
            </View>
        </ImageBackground>
    );
};

const styles = StyleSheet.create({
    background: {
        width: width,
        height: height,
        flex: 1,
    },
    overlay: {
        flex: 1,
        // backgroundColor: 'rgba(255, 255, 255, 0.05)', 
    },
});