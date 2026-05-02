import { Image, StyleSheet, View, Text, TextInput } from "react-native";
import { theme } from "@/theme/index";
import { useNavigation } from "@react-navigation/native";

export function CadastrarRefeicao() {
  const navigation = useNavigation();

  return (
    <View style={styles.container}>
      <Text>Nome:</Text>
      <View>
        <TextInput></TextInput>
      </View>
      <Text>Descrição:</Text>
      <View>
        <TextInput></TextInput>
      </View>
      <View>
        <Text>Data:</Text>
        <View>
          <TextInput></TextInput>
        </View>
        <Text>Hora:</Text>
        <View>
          <TextInput></TextInput>
        </View>
      </View>
      <Text>Está dentro da Dieta?</Text>
      <View>
        
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    margin: 10,
    flex: 1,
  },
});
