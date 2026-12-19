import { Stack, router, useLocalSearchParams } from "expo-router";
import { useState } from "react";
import { Pressable, StyleSheet, Text, TextInput, View } from "react-native";
import { useTasks } from "../context/TasksContext";
import { goBack } from "../utils/navigation";
import { colors, spacing, text } from "../theme";

export default function EditScreen() {
    const { id } = useLocalSearchParams(); //no id = adding a new task
    const { getTask, addTask, updateTask } = useTasks();
    const task = id ? getTask(id) : null;
    const [title, setTitle] = useState(task ? task.title : "");
    const [description, setDescription] = useState(task ? task.description : "");
    const [error, setError] = useState("");

    const handleSave = () => {
        if (title.trim() === "") { //a task needs at least a title
            setError("Please write a title first.");
            return;
        }
        if (task) {
            updateTask(task.id, title.trim(), description.trim());
        } else {
            addTask(title.trim(), description.trim());
        }
        goBack();
    };

    return (
        <View style={styles.screen}>
            <Stack.Screen options={{ title: task ? "Edit Task" : "Add Task" }} />

            <Text style={styles.label}>Title</Text>
            <TextInput
                style={styles.input}
                value={title}
                onChangeText={setTitle}
                placeholder="Give a potion to the soldier"
                placeholderTextColor={colors.inkSoft}
            />
            {error !== "" && <Text style={styles.error}>{error}</Text>}

            <Text style={styles.label}>Description</Text>
            <TextInput
                style={[styles.input, styles.multiline]}
                value={description}
                onChangeText={setDescription}
                placeholder="Write the details here..."
                placeholderTextColor={colors.inkSoft}
                multiline
            />

            {/* save adds a new task or updates the one we are editing, then goes back //Comment with keys and /* */} 
            <Pressable style={styles.button} onPress={handleSave}>
                <Text style={styles.buttonText}>Save</Text>
            </Pressable>
        </View>
    )
}

const styles = StyleSheet.create({
    screen: { flex: 1, padding: spacing.lg, gap: spacing.sm, backgroundColor: colors.parchment },
    label: { fontSize: text.subtitle, fontWeight: "bold", color: colors.ink, marginTop: spacing.sm },
    input: {
        backgroundColor: colors.card, borderWidth: 1, borderColor: colors.border, borderRadius: 8,
        padding: spacing.md, fontSize: text.body, color: colors.ink,
    },
    multiline: { minHeight: 120, textAlignVertical: "top" },
    error: { fontSize: text.subtitle, color: colors.stamp },
    button: {
        alignSelf: "flex-start", marginTop: spacing.md, backgroundColor: colors.gold,
        paddingVertical: 10, paddingHorizontal: spacing.lg, borderRadius: 8,
    },
    buttonText: { fontSize: text.body, fontWeight: "bold", color: colors.cover },
});
