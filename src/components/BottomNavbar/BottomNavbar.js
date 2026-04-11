import React from 'react';
import { Text } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NavbarContainer, NavItem, NavText} from '../BottomNavbar/styledBottomNavbar'; 


export default function BottomNavbar() {
  const navigation = useNavigation();

  // reseta a pilha de navegacao
  const trocarAba = (nomeDaTela) => {
    navigation.reset({
      index: 0,
      routes: [{ name: nomeDaTela }],
    });
  };

  return (
    <NavbarContainer>
      <NavItem onPress={() => trocarAba('Dashboard')}>
        <Text style={{ fontSize: 22 }}>🏟️</Text>
        <NavText>Quadras</NavText>
      </NavItem>
      
      <NavItem onPress={() => trocarAba('MinhasReservas')}>
        <Text style={{ fontSize: 22 }}>📅</Text>
        <NavText>Reservas</NavText>
      </NavItem>
      
      <NavItem onPress={() => trocarAba('Notificacoes')}>
        <Text style={{ fontSize: 22 }}>🔔</Text>
        <NavText>Avisos</NavText>
      </NavItem>
      
      <NavItem onPress={() => trocarAba('Perfil')}>
        <Text style={{ fontSize: 22 }}>👤</Text>
        <NavText>Perfil</NavText>
      </NavItem>
    </NavbarContainer>
  );
}