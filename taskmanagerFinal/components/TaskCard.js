import { Link } from "expo-router";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { colors, spacing, text } from "../theme";
import { useTasks } from "../context/TasksContext";
import Checkbox from "./Checkbox";

//Inspired from Bombers notebook style
export default function TaskCard({ task }) { 
    const { toggleTask } = useTasks();

    return (
        <Link href={`/task/${task.id}`} asChild>
            <Pressable style={styles.row}>
                <View style={styles.info}>
                    <Text style={styles.title}>{task.title}</Text>
                    <Text style={styles.subtitle}>{task.description}</Text>
                </View>
                <Checkbox done={task.done} onToggle={() => toggleTask(task.id)} />
            </Pressable>
        </Link>
    );
}

const styles = StyleSheet.create({
    row: {
        flexDirection: "row",
        alignItems: "center",
        gap: spacing.md,
        padding: spacing.md,
        borderRadius: 12,
        backgroundColor: colors.card,
        borderWidth: 1,
        borderColor: colors.border,
        borderLeftWidth: 6,
        borderLeftColor: colors.stamp,
    },
    info: { flex: 1, gap: 4 },
    title: { fontSize: text.title, fontWeight: "bold", color: colors.ink },
    subtitle: { fontSize: text.subtitle, color: colors.inkSoft },
});
