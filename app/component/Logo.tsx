import { colors } from '@/themes/colors';
import { StyleSheet, useWindowDimensions, View } from 'react-native';
export default function Logo() {
    const {width, height} = useWindowDimensions()
    return (
        <View style={styles.container}>
            <View style={[styles.whiteSide, {width: width * 0.05, height: height * 0.04}]}></View>
            <View style={[styles.darkSide, {width: width * 0.05, height: height * 0.04}]}></View>
        </View>
    )
}

const styles = StyleSheet.create({
    container: {flexDirection: 'row',alignItems: 'center'},
    whiteSide: {backgroundColor: colors.mainWhite, borderTopLeftRadius: 120, borderBottomLeftRadius: 120},
    darkSide: {backgroundColor: colors.mainBlack,borderTopRightRadius: 120, borderBottomRightRadius: 120}
})