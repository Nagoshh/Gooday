import React from 'react';
import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, Image, TouchableOpacity, Dimensions } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import LoginScreen from './screens/LoginScreen';

function HomeScreen({ navigation }) {
  return (
    <View style={styles.container}>
      <StatusBar style="auto" />
      
      {/* Imagem do cachorro */}
      <View style={styles.dogContainer}>
        <Image 
          source={require('./assets/casual_dog.png')} 
          style={styles.dogImage}
          resizeMode="contain"
        />
      </View>
      
      {/* Saudação */}
      <View style={styles.welcomeContainer}>
        <Text style={styles.greeting}>Ótimo dia!</Text>
      </View>
      
      {/* Área de login */}
      <View style={styles.loginContainer}>
        <Text style={styles.loginText}>Como deseja acessar?</Text>
        
        <TouchableOpacity style={styles.googleButton}>
          <View style={styles.iconContainer}>
            <Image 
              source={require('./assets/Google.png')} 
              style={styles.googleIcon}
            />
          </View>
          <Text style={styles.googleButtonText}>Continuar com o Google</Text>
        </TouchableOpacity>
        
        <TouchableOpacity 
          style={styles.otherOptionsButton}
          onPress={() => navigation.navigate('Login')}
        >
          <Text style={styles.otherOptionsText}>Outras opções</Text>
        </TouchableOpacity>
      </View>
      
      {/* Rodapé */}
      <View style={styles.footer}>
        <Text style={styles.footerText}>Ao continuar, você concorda com nossos</Text>
        <View style={styles.termsContainer}>
          <Text style={styles.termsText}>Termos de Serviço</Text>
          <Text style={styles.termsText}> e </Text>
          <Text style={styles.termsText}>Política de Privacidade</Text>
        </View>
      </View>
    </View>
  );
}

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{
        headerShown: false
      }}>
        <Stack.Screen name="Home" component={HomeScreen} />
        <Stack.Screen name="Login" component={LoginScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

const { width, height } = Dimensions.get('window');

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    paddingTop: 200 , /* Aumentei o padding no topo */
  },
  greeting: {
    fontSize: 40, /* Aumentei o tamanho da fonte */
    fontWeight: 'bold',
    color: '#333',
    textAlign: 'center',
    marginTop: 12, /* Adicionei margem superior */
  },
  dogContainer: {
    width: '100%',
    height: 'auto',
    aspectRatio: 1.5, /* Proporção mais horizontal */
    maxHeight: height * 0.3, /* Altura máxima reduzida */
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 10,
    marginTop: 10,
    paddingHorizontal: 20, /* Adiciona um pouco de padding nas laterais */
  },
  dogImage: {
    width: '100%',
    height: '100%',
    paddingTop: 20,
  },
  welcomeContainer: {
    alignItems: 'center',
    marginBottom: 16,
  },
  welcomeText: {
    fontSize: 20,
    color: '#666',
    marginBottom: 5,
  },
  appName: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#FF6B6B',
  },
  loginContainer: {
    width: '100%',
    paddingHorizontal: 30,
    marginBottom: 30,
  },
  loginText: {
    fontSize: 16,
    textAlign: 'center',
    marginBottom: 25,
    fontWeight: 'bold',
    color: '#555',
  },
  googleButton: {
    flexDirection: 'row',
    backgroundColor: '#00ff67',
    borderRadius: 10,
    padding: 15,
    alignItems: 'center',
    paddingLeft: 12,
    marginBottom: 15,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    width: '100%',
    height: 56,
  },
  googleIcon: {
    width: 20,
    height: 20 ,
  },
  iconContainer: {
    backgroundColor: '#fff',
    padding: 8,
    borderRadius: 8,
    marginRight: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  googleButtonText: {
    fontSize: 16,
    fontWeight: '60',
    color: '#fff',
    paddingLeft: 32,
  },

  otherOptionsButton: {
    padding: 15,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#00ff67',
    borderRadius: 10,
    backgroundColor: '#fff',
    width: '100%',
    justifyContent: 'center',
    flexDirection: 'row',
    height: 56,
  },
  otherOptionsText: {
    fontSize: 14,
    color: '#000000', /* Texto preto */
    fontWeight: '60',
  },
  footer: {
    position: 'absolute',
    bottom: 20,
    alignItems: 'center',
    width: '100%',
  },
  footerText: {
    fontSize: 12,
    color: '#999',
    textAlign: 'center',
    marginBottom: 5,
  },
  termsContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    flexWrap: 'wrap',
  },
  termsText: {
    fontSize: 12,
    color: '#666',
    textDecorationLine: 'underline',
  },
});
