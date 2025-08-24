import React from 'react';
import { TouchableOpacity, Text, StyleSheet } from 'react-native';

export default function SpecialButton({ isPressed, onPress, pressIcon, unpressedIcon }) {
    return (
        <TouchableOpacity 
            style={styles.specialButton}
            onPress={onPress}
        >
            <Text style={styles.icon}>{isPressed ? pressIcon : unpressedIcon }</Text>
        </TouchableOpacity>
    );
}

const styles = StyleSheet.create({
    specialButton: {
        // padding: 10,  // reduced from 10
        // marginRight: 12, // reduced from 12
    },
    icon: {
        fontSize: 30,  // reduced from 24
    },
});