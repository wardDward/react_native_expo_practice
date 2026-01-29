import { colors } from '@/themes/colors';
import { View } from 'react-native';

export default function Logo() {
    const size = 45;
    return (
        <View
            style={{
                width: size,
                height: size,
                borderRadius: size / 2,
                overflow: 'hidden',
                flexDirection: 'row',
            }}
        >
            <View style={{ flex: 1, backgroundColor: colors.mainWhite }} />
            <View style={{ flex: 1, backgroundColor: colors.mainBlack }} />
        </View>
    );
}
