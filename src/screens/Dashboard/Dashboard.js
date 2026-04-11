import React from 'react';
import { View, Button } from 'react-native';
import Header from '../../components/Header/Header';
import BottomNavbar from '../../components/BottomNavbar/BottomNavbar';
import { Container, SubTitle, Colors } from '../../styledGlobal';
import { useReservas } from '../MinhasReservas/ReservaContext';
import ValidationBanner from '../../components/ValidationBanner/ValidationBanner';
import { 
  CourtList, CourtCard, CourtImage, CourtHeaderOverlay, 
  CourtEmoji, StatusTag, StatusText, CourtInfo, CourtTitle 
} from './styledDashboard';

const COURTS = [
  { id: 1, name: 'Campo de Futebol 1', emoji: '⚽', available: false, image: require('../../../assets/images/soccer-field-1.jpg') },
  { id: 2, name: 'Campo de Futebol 2', emoji: '⚽', available: false, image: require('../../../assets/images/soccer-field-2.jpg') },
  { id: 3, name: 'Quadra 1 - Basquete', emoji: '🏀', available: true, image: require('../../../assets/images/basketball-court.jpg') },
  { id: 4, name: 'Quadra 2 - Poliesportiva', emoji: '🏐', available: true, image: require('../../../assets/images/multi-sports-court-2.jpg') },
  { id: 5, name: 'Quadra 3 - Poliesportiva', emoji: '🏐', available: true, image: require('../../../assets/images/multi-sports-court-3.jpg') },
];

export default function Dashboard({ navigation }) {
  const { reservaParaValidar } = useReservas();

  const renderCourt = ({ item }) => (
    <CourtCard>
      <CourtImage source={item.image} resizeMode="cover" />
      
      <CourtHeaderOverlay>
        <StatusTag available={item.available}>
          <StatusText available={item.available}>
            {item.available ? 'Livre' : 'Ocupada'}
          </StatusText>
        </StatusTag>
        <CourtEmoji>{item.emoji}</CourtEmoji>
      </CourtHeaderOverlay>
      
      <CourtInfo>
        <CourtTitle>{item.name}</CourtTitle>
        {item.available ? (
          <Button 
            title="Reservar agora" 
            color={Colors.primary} 
            onPress={() => navigation.navigate('Reserva', { quadra: item })}
          />
        ) : (
          <Button 
            title="Indisponível no momento" 
            color="#9CA3AF" 
            disabled={true}
          />
        )}
      </CourtInfo>
    </CourtCard>
  );

  return (
    <Container style={{ backgroundColor: Colors.secondary }}>
      {reservaParaValidar && <ValidationBanner />}

      <Header title="🏟️ Quadras" />
      <SubTitle>Veja o estado das quadras agora e faça sua reserva.</SubTitle>

      <CourtList 
        data={COURTS}
        keyExtractor={(item) => item.id.toString()}
        renderItem={renderCourt}
        showsVerticalScrollIndicator={false}
      />

      <BottomNavbar />
    </Container>
  );
}