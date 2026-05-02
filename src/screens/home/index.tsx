import { Image, StyleSheet, View, Text } from "react-native";
import logo from "@/assets/dailydiet.png";
import avatar from "@/assets/avatarIcon.png";
import Arrow from "@/assets/arrow-up-right.svg";
import { theme } from "@/theme/index";
import { NovaRefeicao } from "@/components/buttom";

import { useNavigation } from "@react-navigation/native";
import { RootStackParamList } from "@/routes/types";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";

type NavigationProps = NativeStackNavigationProp<RootStackParamList,"home">;

export function Home() {
  const navigation = useNavigation<NavigationProps>();

  function handleNavigate() {
    navigation.navigate("cadastrarRefeicao");
  }

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Image source={logo} style={styles.logo} />
        <Image source={avatar} style={styles.avatar} />
      </View>
      <View style={styles.cardView}>
        <View style={styles.card}>
          <View style={styles.card2}>
            <View />
            <Arrow width={20} height={20} fill={theme.colors.greenDark} />
          </View>
          <View style={styles.cardTxt}>
            <Text style={styles.titulo}>90%</Text>
            <Text style={styles.subTitulo}>das refeições dentro da dieta</Text>
          </View>
        </View>
      </View>
      <Text>Refeições</Text>
      <View style={styles.buttom}>
          <NovaRefeicao title="+ Nova Refeição" activeOpacity={0.6} onPress={handleNavigate}/>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    margin: 10,
    flex: 1,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    height: 100,
  },
  logo: {
    width: "30%",
    height: "30%",
  },
  avatar: {
    width: 50,
    height: 50,
  },
  cardView: {
    alignItems: "center",
    justifyContent: "center",
  },
  card: {
    width: "90%",
    height: 130,
    backgroundColor: theme.colors.greenMid,
    borderRadius: 20,
    padding: 10,
    marginBottom: 20
  },
  card2: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  cardTxt: {
    alignItems: "center",
    justifyContent: "center",
  },
  titulo: {
    fontFamily: theme.font.family.bold,
    fontSize: theme.size.xxl,
    fontWeight: theme.font.weight.bold,
  },
  subTitulo: {
    fontFamily: theme.font.family.regular,
    fontSize: theme.size.lg,
    fontWeight: theme.font.weight.regular,
  },
  buttom: {
    alignItems: 'center',
    justifyContent: 'center'
  }
});
