import { ScrollView, Text } from "react-native";
import * as AC from "@bacons/apple-colors";

export default function IndexRoute() {
  return (
    <ScrollView
      contentInsetAdjustmentBehavior="automatic"
      contentContainerStyle={{
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <Text
        selectable
        style={{
          fontSize: 32,
          fontWeight: "700",
          color: AC.label,
        }}
      >
        Hello, World!
      </Text>
      <Text
        selectable
        style={{
          fontSize: 17,
          color: AC.secondaryLabel,
          marginTop: 8,
        }}
      >
        Welcome to Expo
      </Text>
    </ScrollView>
  );
}
