import { Link, Stack, router, useLocalSearchParams } from "expo-router";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { useTasks } from "../../context/TasksContext";
import { goBack } from "../../utils/navigation";
import { colors, spacing, text } from "../../theme";

export default function TaskScreen() {
    //id contains word e.g. earth //example from planets in class
    const { id } = useLocalSearchParams();
    const { getTask, toggleTask, deleteTask } = useTasks();
    const task = getTask(id); //contains the id of the names, like the one wwe put in planet.js

    if (!task) {
        return (
            <View style={styles.screen}>
                <Text style={styles.name}>No task called {id}</Text>
                <Link href="/">Back home</Link>
            </View>
        );
    }

    const handleDelete = () => {
        goBack(); //leave the screen first, then remove the task
        deleteTask(task.id);
    };

    return (
        <View style={styles.screen}>
            <Stack.Screen options={{ title: task.title }} />
            <Text style={styles.name}>{task.title}</Text>
            <Text style={styles.description}>{task.description}</Text>

            <Pressable style={[styles.stamp, task.done && styles.stampDone]} onPress={() => toggleTask(task.id)}>
                <Text style={[styles.stampText, task.done && styles.stampTextDone]}>{task.done ? "✓ Done" : "Not done"}</Text>
            </Pressable>

            <View style={styles.buttons}>
                <Pressable style={styles.button} onPress={goBack}>
                    <Text style={styles.buttonText}>Back</Text>
                </Pressable>
                <Pressable style={styles.button} onPress={() => router.push({ pathname: "/edit", params: { id: task.id } })}>
                    <Text style={styles.buttonText}>Edit</Text>
                </Pressable>
                <Pressable style={[styles.button, styles.deleteButton]} onPress={handleDelete}>
                    <Text style={[styles.buttonText, styles.deleteText]}>Delete</Text>
                </Pressable>
            </View>
        </View>
    )
}

const styles = StyleSheet.create({
    screen: { flex: 1, padding: spacing.lg, gap: spacing.md, backgroundColor: colors.parchment },
    name: { fontSize: text.big, fontWeight: "bold", color: colors.ink },
    description: { fontSize: text.body, color: colors.inkSoft },
    stamp: {
        alignSelf: "flex-start", paddingVertical: spacing.sm, paddingHorizontal: spacing.md,
        borderWidth: 2, borderColor: colors.inkSoft, borderRadius: 8,
    },
    stampDone: { borderColor: colors.stamp },
    stampText: { fontSize: text.title, fontWeight: "bold", color: colors.inkSoft },
    stampTextDone: { color: colors.stamp },
    buttons: { flexDirection: "row", gap: spacing.md },
    button: { backgroundColor: colors.gold, paddingVertical: 10, paddingHorizontal: spacing.lg, borderRadius: 8 },
    buttonText: { fontSize: text.body, fontWeight: "bold", color: colors.cover },
    deleteButton: { backgroundColor: colors.stamp },
    deleteText: { color: colors.card },
});
