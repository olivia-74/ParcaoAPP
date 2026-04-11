import styled from 'styled-components/native';
import { Colors } from '../../styledGlobal';

export const FormScroll = styled.ScrollView`
  flex: 1;
  padding: 20px;
`;

export const Section = styled.View`
  background-color: ${Colors.white};
  padding: 20px;
  border-radius: 12px;
  margin-bottom: 20px;
  elevation: 2;
`;

export const SectionTitle = styled.Text`
  font-size: 18px;
  font-weight: bold;
  color: ${Colors.textDark};
  margin-bottom: 15px;
`;

export const RowConfig = styled.View`
  flex-direction: row;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 15px;
`;

export const ConfigLabel = styled.Text`
  font-size: 16px;
  color: ${Colors.textDark};
`;

export const DurationRow = styled.View`
  flex-direction: row;
  gap: 10px;
  margin-bottom: 20px;
`;

export const DurationButton = styled.TouchableOpacity`
  flex: 1;
  padding: 12px;
  border-radius: 8px;
  align-items: center;
  background-color: ${props => props.active ? Colors.primary : '#F3F4F6'};
  border-width: 1px;
  border-color: ${props => props.active ? Colors.primary : '#E5E7EB'};
`;

export const DurationText = styled.Text`
  color: ${props => props.active ? Colors.white : Colors.textDark};
  font-weight: bold;
`;

export const CounterRow = styled.View`
  flex-direction: row;
  align-items: center;
  gap: 15px;
`;

export const CounterBtn = styled.TouchableOpacity`
  width: 36px;
  height: 36px;
  border-radius: 18px;
  background-color: #E5E7EB;
  justify-content: center;
  align-items: center;
`;

export const TextInputStyled = styled.TextInput`
  background-color: #F3F4F6;
  padding: 15px;
  border-radius: 8px;
  height: 80px;
  text-align-vertical: top;
  margin-top: 10px;
`;
export const DateScroll = styled.ScrollView`
  margin-bottom: 20px;
`;

export const DateCard = styled.TouchableOpacity`
  background-color: ${props => props.active ? Colors.primary : '#F3F4F6'};
  padding: 12px 16px;
  border-radius: 12px;
  margin-right: 12px;
  align-items: center;
  border-width: 1px;
  border-color: ${props => props.active ? Colors.primary : '#E5E7EB'};
  min-width: 70px;
`;

export const DateText = styled.Text`
  color: ${props => props.active ? Colors.white : Colors.textDark};
  font-weight: bold;
  font-size: 18px;
`;

export const DayText = styled.Text`
  color: ${props => props.active ? 'rgba(255,255,255,0.8)' : Colors.textLight};
  font-size: 12px;
  margin-top: 4px;
`;

export const TimeCard = styled.TouchableOpacity`
  background-color: ${props => props.active ? Colors.primary : '#F3F4F6'};
  padding: 10px 20px;
  border-radius: 8px;
  margin-right: 10px;
  align-items: center;
  border-width: 1px;
  border-color: ${props => props.active ? Colors.primary : '#E5E7EB'};
`;

export const TimeText = styled.Text`
  color: ${props => props.active ? Colors.white : Colors.textDark};
  font-weight: bold;
  font-size: 16px;
`;