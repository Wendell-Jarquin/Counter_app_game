import { Pressable, StyleProp, StyleSheet, Text, TextStyle, ViewStyle } from 'react-native';

interface Props {
    label: string;
    onPress: () => void;
    backgroundColor?: string;
    textColor?: string;
    disabled?: boolean;
    style?: StyleProp<ViewStyle>;
    textStyle?: StyleProp<TextStyle>;
}

export default function FAB({
    label,
    onPress,
    backgroundColor = '#1E88E5',
    textColor = '#FFFFFF',
    disabled = false,
    style,
    textStyle,
}: Props) {
    return (
        <Pressable
            disabled={disabled}
            onPress={onPress}
            style={({ pressed }) => [
                styles.button,
                { backgroundColor },
                style,
                pressed && styles.buttonPressed,
                disabled && styles.buttonDisabled,
            ]}
        >
            <Text style={[styles.label, { color: textColor }, textStyle]}>{label}</Text>
        </Pressable>
    );
}

const styles = StyleSheet.create({
    button: {
        minWidth: 74,
        height: 56,
        borderRadius: 16,
        alignItems: 'center',
        justifyContent: 'center',
        paddingHorizontal: 14,
    },
    buttonPressed: {
        opacity: 0.85,
    },
    buttonDisabled: {
        opacity: 0.45,
    },
    label: {
        fontSize: 24,
        fontWeight: '700',
    },
});