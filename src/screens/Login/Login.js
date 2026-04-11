import React, { useState } from 'react';
import { View, Text } from 'react-native';
import { Tab, TabContainer } from './styledLogin';
import { Container, PageTitle, Colors, InputField, SaveButton, SaveButtonText, Label, FormSection } from '../../styledGlobal';


export default function Login({ navigation }) {
  const [isLogin, setIsLogin] = useState(true);

  const [nome, setNome] = useState('');
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');

  const handleAuthSimulada = () => {
    navigation.reset({
      index: 0,
      routes: [{ name: 'Dashboard' }],
    });
  };

//    const handleAuthReal = async () => { ... }

  return (
    <Container>
      <PageTitle>{isLogin ? 'Bem-vindo de volta' : 'Crie sua conta'}</PageTitle>
      
      <TabContainer>
        <Tab active={isLogin} onPress={() => setIsLogin(true)}>
          <Text style={{ fontWeight: 'bold', color: isLogin ? Colors.primary : '#9CA3AF' }}>Entrar</Text>
        </Tab>
        <Tab active={!isLogin} onPress={() => setIsLogin(false)}>
          <Text style={{ fontWeight: 'bold', color: !isLogin ? Colors.primary : '#9CA3AF' }}>Cadastrar</Text>
        </Tab>
      </TabContainer>

      <FormSection>
        {!isLogin && (
          <View style={{ marginBottom: 15 }}>
            <Label>Nome Completo</Label>
            <InputField placeholder="Seu nome" value={nome} onChangeText={setNome} />
          </View>
        )}
        
        <View style={{ marginBottom: 15 }}>
          <Label>E-mail</Label>
          <InputField placeholder="seu@email.com" keyboardType="email-address" autoCapitalize="none" value={email} onChangeText={setEmail} />
        </View>

        <View style={{ marginBottom: 25 }}>
          <Label>Senha</Label>
          <InputField placeholder="******" secureTextEntry value={senha} onChangeText={setSenha} />
        </View>

        <SaveButton onPress={handleAuthSimulada}>
          <SaveButtonText>{isLogin ? 'Entrar' : 'Criar Conta'}</SaveButtonText>
        </SaveButton>
      </FormSection>
    </Container>
  );
}