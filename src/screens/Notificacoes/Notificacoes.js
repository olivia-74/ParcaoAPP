import React from 'react';
import { Text } from 'react-native';
import { Container, PageTitle, SubTitle } from '../../styledGlobal';
import { NotificationList, NotificationCard, NotifHeader,  AvatarSimulado, NotifText, TimeStamp } from './styledNotificacoes';
import Header from '../../components/Header/Header';
import BottomNavbar from '../../components/BottomNavbar/BottomNavbar';

const AVISOS = [
  { 
    id: '1', 
    user: 'Felipe', 
    quadra: 'Campo de Futebol 2', 
    horario: '16:00',
    data: '11/04',
    emoji: '⚽',
    msg: 'abriu 2 vagas na reserva dele' 
  },
];

export default function Notificacoes({ navigation }) {
  return (
    <Container>
      <Header title="Avisos" />
      <PageTitle>🔔 Notificações</PageTitle>
      <SubTitle>Fique por dentro de convites e vagas.</SubTitle>

      <NotificationList
        data={AVISOS}
        keyExtractor={item => item.id}
        renderItem={({ item }) => (
          <NotificationCard onPress={() => navigation.navigate('', { 
            quadra: { name: item.quadra, emoji: item.emoji },
            isGuest: true, 
            horario: item.horario,
            data: item.data,
            owner: item.user
          })}>
            <NotifHeader>
              <AvatarSimulado>
                <Text style={{color: '#fff', fontWeight: 'bold'}}>{item.user.charAt(0)}</Text>
              </AvatarSimulado>
              <NotifText>
                <Text style={{fontWeight: 'bold'}}>{item.user}</Text> {item.msg}
              </NotifText>
            </NotifHeader>
            <Text style={{fontSize: 12, color: '#666'}}>
              Local: {item.quadra} • {item.data} às {item.horario}
            </Text>
            <TimeStamp>Há 5 minutos</TimeStamp>
          </NotificationCard>
        )}
      />

      <BottomNavbar />
    </Container>
  );
}