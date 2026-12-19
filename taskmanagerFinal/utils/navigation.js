import { router } from "expo-router";

//Go back, otherwise go to home //for the GO_BACK warning
export function goBack() {
    if (router.canGoBack()) {
        router.back();
    } else {
        router.replace("/");
    }
}
