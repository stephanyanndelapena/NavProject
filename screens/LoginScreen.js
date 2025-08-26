import { StyleSheet, Text, View, TextInput, Button } from 'react-native';

export default function LoginScreen({ navigation }) {
  return (
    <View style={styles.container}>
      <Text>Login</Text>

      <TextInput placeholder="Enter Username" style={styles.input} />
      <TextInput placeholder="Enter Password" secureTextEntry style={styles.input} />

      <Button title="Login" onPress={() => navigation.navigate('Home')} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ffffffff',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  input: {
    padding:10,
    marginBottom: 10,
    borderRadius: 5,
  }
});
