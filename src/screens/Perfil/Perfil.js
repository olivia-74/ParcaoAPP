import React, { useState } from 'react';
import { Alert, Text, View } from 'react-native';
import * as ImagePicker from 'expo-image-picker';

import Header from '../../components/Header/Header';
import BottomNavbar from '../../components/BottomNavbar/BottomNavbar';
import OpenCamera from '../../components/OpenCamera/OpenCamera'; 

import { 
  Container, Colors, FormSection, InputGroup, Label, InputField, 
  SaveButton, SaveButtonText, DangerButton, DangerButtonText 
} from '../../styledGlobal';

import { 
  ProfileContainer, AvatarSection, AvatarWrap, AvatarImage, 
  AvatarPlaceholder, EditBadge 
} from './styledPerfil';

export default function Perfil({ navigation }) {
  const [image, setImage] = useState(null);
  const [nome, setNome] = useState('Olivia Dresch');
  const [apelido, setApelido] = useState('Olivia');
  const [email, setEmail] = useState('olivia@email.com');

  const [isCameraVisible, setIsCameraVisible] = useState(false);

  const handleEditAvatar = () => {
    Alert.alert(
      "Foto de Perfil",
      "Escolha de onde quer pegar a foto",
      [
        { text: "Câmera", onPress: () => setIsCameraVisible(true) }, 
        { text: "Galeria", onPress: pickImage },
        { text: "Cancelar", style: "cancel" }
      ]
    );
  };

  const pickImage = async () => {
    let result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [1, 1],
      quality: 0.8,
    });

    if (!result.canceled) {
      setImage(result.assets[0].uri);
    }
  };

  const handleSave = () => {
    Alert.alert("Sucesso!", "Suas informações foram salvas.");
  };

  const handleLogout = () => {
    Alert.alert(
      "Sair da Conta",
      "Tem certeza que deseja desconectar do Parcão APP?",
      [
        { text: "Cancelar", style: "cancel" },
        { 
          text: "Sair", 
          style: "destructive", 
          onPress: () => {
            navigation.reset({
              index: 0,
              routes: [{ name: 'Landing' }],
            });
          }
        }
      ]
    );
  };

  return (
    <Container>
      <OpenCamera 
        visible={isCameraVisible} 
        onClose={() => setIsCameraVisible(false)} 
        mode="photo"
        onPictureTaken={(uri) => {
          setImage(uri);
          setIsCameraVisible(false);
        }} 
      />

      <Header title="Editar Perfil" />

      <ProfileContainer showsVerticalScrollIndicator={false}>
        <AvatarSection>
          <AvatarWrap>
            {image ? (
              <AvatarImage source={{ uri: image }} />
            ) : (
              <AvatarPlaceholder>
                <Text style={{ fontSize: 48, color: Colors.white, fontWeight: 'bold' }}>
                  {nome.charAt(0)}
                </Text>
              </AvatarPlaceholder>
            )}
            
            <EditBadge onPress={handleEditAvatar}>
              <Text style={{ fontSize: 16 }}>✏️</Text>
            </EditBadge>
          </AvatarWrap>
        </AvatarSection>

        <FormSection>
          <InputGroup>
            <Label>Nome Completo</Label>
            <InputField 
              value={nome} 
              onChangeText={setNome} 
              placeholder="Digite seu nome" 
            />
          </InputGroup>

          <InputGroup>
            <Label>Apelido</Label>
            <InputField 
              value={apelido} 
              onChangeText={setApelido} 
              placeholder="Como quer ser chamado?" 
            />
          </InputGroup>

          <InputGroup>
            <Label>E-mail</Label>
            <InputField 
              value={email} 
              onChangeText={setEmail} 
              keyboardType="email-address" 
              autoCapitalize="none"
            />
          </InputGroup>

          <SaveButton onPress={handleSave}>
            <SaveButtonText>Salvar Alterações</SaveButtonText>
          </SaveButton>

          <DangerButton onPress={handleLogout}>
            <DangerButtonText>Sair da Conta</DangerButtonText>
          </DangerButton>

        </FormSection>
      </ProfileContainer>

      <BottomNavbar />
    </Container>
  );
}