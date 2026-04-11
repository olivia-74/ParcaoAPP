import React, { useState, useRef } from 'react';
import { View, Text, Alert, Modal, TouchableOpacity } from 'react-native';

import { Container, PageTitle, Colors } from '../../styledGlobal';
import Header from '../../components/Header/Header';
import BottomNavbar from '../../components/BottomNavbar/BottomNavbar';
import OpenCamera from '../../components/OpenCamera/OpenCamera'; 

import { 
  ResList, ResCard, ResImage, ResInfo, ResHeader, 
  StatusBadge, StatusText, ModalOverlay, ModalBox, 
  ModalTitle, DetailRow, DetailLabel, DetailValue, 
  CancelButton, CloseButton, QrCodeButton 
} from './styledMinhasReservas';

const HISTORICO = [
  { 
    id: '1', 
    quadraName: 'Campo de Futebol 1', 
    emoji: '⚽', 
    image: require('../../../assets/images/soccer-field-1.jpg'),
    status: 'active',
    date: '11/04/2026',
    time: '15:00',
    duration: 1.5,
    people: 12,
  },
  { 
    id: '2', 
    quadraName: 'Quadra 1 - Basquete', 
    emoji: '🏀', 
    image: require('../../../assets/images/basketball-court.jpg'),
    status: 'cancelled',
    date: '10/02/2026',
    time: '17:00',
    duration: 1,
    people: 4,
  }
];

export default function MinhasReservas() {
  const [reservas, setReservas] = useState(HISTORICO);
  const [modalVisible, setModalVisible] = useState(false);
  const [reservaSelecionada, setReservaSelecionada] = useState(null);

  const [scanning, setScanning] = useState(false);
  const isScannedRef = useRef(false); 
  const openDetails = (reserva) => {
    setReservaSelecionada(reserva);
    setModalVisible(true);
  };

  const handleCancel = () => {
    Alert.alert(
      "Cancelar Reserva",
      "Tem certeza que deseja cancelar essa reserva? A quadra voltará a ficar disponível para outras pessoas.",
      [
        { text: "Não, manter", style: "cancel" },
        { 
          text: "Sim, cancelar", 
          style: "destructive",
          onPress: () => {
            const novaLista = reservas.map(r => {
              if (r.id === reservaSelecionada.id) {
                return { ...r, status: 'cancelled' };
              }
              return r;
            });
            
            setReservas(novaLista);
            setModalVisible(false); 
          }
        }
      ]
    );
  };

  const handleOpenScanner = () => {
    setModalVisible(false);
    isScannedRef.current = false; 
    setTimeout(() => setScanning(true), 300);
  };

  const onBarcodeScanned = ({ data }) => {
    if (isScannedRef.current) return; 
    
    isScannedRef.current = true; 
    
    setScanning(false);
    
    setTimeout(() => {
      Alert.alert("Sucesso!", `QR Code lido!\nPresença validada.`);
    }, 500); 
  };

  const renderReserva = ({ item }) => {
    const isAtiva = item.status === 'active';

    return (
      <ResCard 
        isCancelled={!isAtiva} 
        onPress={() => openDetails(item)}
      >
        <ResImage source={item.image} />
        <ResInfo>
          <ResHeader>
            <Text style={{ fontSize: 16, fontWeight: 'bold', color: Colors.textDark, flex: 1 }}>
              {item.emoji} {item.quadraName}
            </Text>
            <StatusBadge active={isAtiva}>
              <StatusText active={isAtiva}>{isAtiva ? 'Ativa' : 'Cancelada'}</StatusText>
            </StatusBadge>
          </ResHeader>
          <Text style={{ marginTop: 4, color: Colors.textDark }}>
            <Text style={{ fontWeight: 'bold' }}>Duração:</Text> {item.duration}h
          </Text>
          <Text style={{ marginTop: 2, color: Colors.textDark }}>
            <Text style={{ fontWeight: 'bold' }}>Data:</Text> {item.date} às {item.time}
          </Text>
        </ResInfo>
      </ResCard>
    );
  };

  return (
    <Container>
      <Header title="Minhas Reservas" />
      <PageTitle>Histórico</PageTitle>

      <ResList 
        data={reservas}
        keyExtractor={i => i.id}
        renderItem={renderReserva}
        showsVerticalScrollIndicator={false}
      />

      <Modal visible={modalVisible} transparent={true} animationType="fade">
        <ModalOverlay>
          <ModalBox>
            {reservaSelecionada && (
              <>
                <ModalTitle>{reservaSelecionada.emoji} {reservaSelecionada.quadraName}</ModalTitle>
                
                <DetailRow>
                  <DetailLabel>Status</DetailLabel>
                  <DetailValue style={{ color: reservaSelecionada.status === 'active' ? Colors.primary : Colors.textLight }}>
                    {reservaSelecionada.status === 'active' ? 'Ativa ✅' : 'Cancelada ❌'}
                  </DetailValue>
                </DetailRow>

                <DetailRow>
                  <DetailLabel>Data e Hora</DetailLabel>
                  <DetailValue>{reservaSelecionada.date} - {reservaSelecionada.time}</DetailValue>
                </DetailRow>

                <DetailRow>
                  <DetailLabel>Duração</DetailLabel>
                  <DetailValue>{reservaSelecionada.duration} horas</DetailValue>
                </DetailRow>

                <DetailRow>
                  <DetailLabel>Participantes</DetailLabel>
                  <DetailValue>{reservaSelecionada.people} pessoas</DetailValue>
                </DetailRow>

          

                {reservaSelecionada.status === 'active' && (
                  <>
                    <QrCodeButton onPress={handleOpenScanner}>
                      <Text style={{ fontSize: 18, marginRight: 8 }}>📷</Text>
                      <Text style={{ color: 'white', fontWeight: 'bold', fontSize: 16 }}>Validar Presença (QR Code)</Text>
                    </QrCodeButton>

                    <CancelButton onPress={handleCancel}>
                      <Text style={{ color: 'white', fontWeight: 'bold', fontSize: 16 }}>Cancelar Reserva</Text>
                    </CancelButton>
                  </>
                )}

                <CloseButton onPress={() => setModalVisible(false)}>
                  <Text style={{ color: Colors.textLight, fontWeight: 'bold' }}>Fechar</Text>
                </CloseButton>
              </>
            )}
          </ModalBox>
        </ModalOverlay>
      </Modal>

      <OpenCamera 
        visible={scanning} 
        onClose={() => setScanning(false)} 
        mode="qr"
        onBarcodeScanned={onBarcodeScanned} 
      />

      <BottomNavbar />
    </Container>
  );
}