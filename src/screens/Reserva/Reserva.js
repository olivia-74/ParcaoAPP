import React, { useState, useMemo } from 'react';
import { View, Text, Switch, Alert } from 'react-native';
import { Container, PageTitle, Colors } from '../../styledGlobal';
import { SaveButton, SaveButtonText } from '../Perfil/styledPerfil';
import Header from '../../components/Header/Header';
import { FormScroll, Section, SectionTitle, RowConfig, ConfigLabel, DurationRow, DurationButton, DurationText, CounterRow, CounterBtn, TextInputStyled, DateScroll, DateCard, DateText, DayText, TimeCard, TimeText
} from './styledReserva';

export default function Reserva({ route, navigation }) {
  const { quadra = {} } = route.params || {};

  const [duracao, setDuracao] = useState(1);
  const [abrirVaga, setAbrirVaga] = useState(false);
  const [pessoasComigo, setPessoasComigo] = useState(1); 
  const [nota, setNota] = useState('');
  
  const [selectedDateIndex, setSelectedDateIndex] = useState(0);
  const [selectedTime, setSelectedTime] = useState('18:00');

  const next7Days = useMemo(() => {
    const dates = [];
    const today = new Date();
    const diasSemana = ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'];
    
    for (let i = 0; i < 7; i++) {
      const nextDate = new Date(today);
      nextDate.setDate(today.getDate() + i);
      dates.push({
        fullDate: nextDate,
        dayNumber: nextDate.getDate(),
        dayName: i === 0 ? 'Hoje' : diasSemana[nextDate.getDay()],
      });
    }
    return dates;
  }, []);

  const timeSlots = ['14:00', '15:00', '18:00', '19:00', '20:00', '21:00', '22:00'];

  const handleConfirmar = async () => {
    const dataEscolhida = next7Days[selectedDateIndex];
    
    Alert.alert(
      "Sucesso", 
      `Reserva confirmada para ${dataEscolhida.dayName} (${dataEscolhida.dayNumber}) às ${selectedTime}!`, 
      [{ text: "OK", onPress: () => navigation.navigate('MinhasReservas') }]
    );
  };

  return (
    <Container>
      <Header title="Nova Reserva" />
      <PageTitle>{quadra.emoji} {quadra.name || 'Quadra'}</PageTitle>

      <FormScroll showsVerticalScrollIndicator={false}>
        
        <Section>
          <SectionTitle>Quando você quer jogar?</SectionTitle>
          
          <DateScroll horizontal showsHorizontalScrollIndicator={false}>
            {next7Days.map((dateObj, index) => (
              <DateCard 
                key={index} 
                active={selectedDateIndex === index}
                onPress={() => setSelectedDateIndex(index)}
              >
                <DateText active={selectedDateIndex === index}>{dateObj.dayNumber}</DateText>
                <DayText active={selectedDateIndex === index}>{dateObj.dayName}</DayText>
              </DateCard>
            ))}
          </DateScroll>

          <ConfigLabel style={{ marginBottom: 10 }}>Horário</ConfigLabel>
          <DateScroll horizontal showsHorizontalScrollIndicator={false}>
            {timeSlots.map((time, index) => (
              <TimeCard 
                key={index} 
                active={selectedTime === time}
                onPress={() => setSelectedTime(time)}
              >
                <TimeText active={selectedTime === time}>{time}</TimeText>
              </TimeCard>
            ))}
          </DateScroll>
        </Section>

        <Section>
          <SectionTitle>Detalhes da Partida</SectionTitle>
          
          <ConfigLabel style={{ marginBottom: 10 }}>Duração</ConfigLabel>
          <DurationRow>
            {[1, 1.5, 2].map(val => (
              <DurationButton key={val} active={duracao === val} onPress={() => setDuracao(val)}>
                <DurationText active={duracao === val}>{val}h</DurationText>
              </DurationButton>
            ))}
          </DurationRow>

        </Section>

        <Section>
          <SectionTitle style={{ marginBottom: 20 }}>Participantes</SectionTitle>

          <RowConfig>
            <ConfigLabel>Quantos vão com você?</ConfigLabel>
            <CounterRow>
              <CounterBtn onPress={() => setPessoasComigo(Math.max(1, pessoasComigo - 1))}>
                <Text style={{ fontSize: 20 }}>-</Text>
              </CounterBtn>
              <Text style={{ fontSize: 18, fontWeight: 'bold' }}>{pessoasComigo}</Text>
              <CounterBtn onPress={() => setPessoasComigo(pessoasComigo + 1)}>
                <Text style={{ fontSize: 20 }}>+</Text>
              </CounterBtn>
            </CounterRow>
          </RowConfig>

          <RowConfig style={{ marginTop: 10, marginBottom: 0 }}>
            <View>
              <SectionTitle style={{ marginBottom: 0, fontSize: 16 }}>Convidar mais pessoas?</SectionTitle>
              <Text style={{ color: Colors.textLight, fontSize: 12 }}>Deixar a partida pública no app</Text>
            </View>
            <Switch value={abrirVaga} onValueChange={setAbrirVaga} trackColor={{ true: Colors.accent }} />
          </RowConfig>

          {abrirVaga && (
            <View style={{ marginTop: 15 }}>
              <ConfigLabel>Nota do convite</ConfigLabel>
              <TextInputStyled 
                placeholder="Ex: precisamos de goleiro..." 
                multiline
                value={nota}
                onChangeText={setNota}
              />
            </View>
          )}
        </Section>

        <SaveButton onPress={handleConfirmar} style={{ marginBottom: 40 }}>
          <SaveButtonText>Confirmar e Agendar</SaveButtonText>
        </SaveButton>
        
      </FormScroll>
    </Container>
  );
}