import { Text } from 'react-native';

export const ScoreBoard = ({ score }: { score: number }) => {
    return (
        <Text style={{ position: 'absolute', top: 50, left: 20 }}>
            Score: {score}
        </Text>
    );
};