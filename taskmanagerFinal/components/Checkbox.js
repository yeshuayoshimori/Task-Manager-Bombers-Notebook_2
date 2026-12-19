import { Pressable, StyleSheet, Text } from "react-native";
import { colors } from "../theme";

export default function Checkbox({ done = false, onToggle, size = 30 }) { //the task in context controls if its done
    return (
        <Pressable
            onPress={(event) => {
                event.stopPropagation?.(); //tapping the checkbox doesnt open the task
                event.preventDefault?.();
                onToggle();
            }}
            style={[styles.box, { width: size, height: size, borderRadius: size / 2 }]}
        >
            {done && <Text style={[styles.check, { fontSize: size * 0.7 }]}>✓</Text>}
        </Pressable>
    );
}

const styles = StyleSheet.create({
    box: { borderWidth: 2, borderColor: colors.stamp, alignItems: "center", justifyContent: "center" },
    check: { color: colors.stamp, fontWeight: "bold" },
});
