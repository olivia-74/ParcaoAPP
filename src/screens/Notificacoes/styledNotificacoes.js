import styled from 'styled-components/native';
import { Colors } from '../../styledGlobal';

export const NotificationList = styled.FlatList`
  padding: 20px;
`;

export const NotificationCard = styled.TouchableOpacity`
  background-color: ${Colors.white};
  border-radius: 12px;
  padding: 16px;
  margin-bottom: 12px;
  border-left-width: 5px;
  border-left-color: ${Colors.accent}; /* Laranja para destacar convite */
  elevation: 2;
`;

export const NotifHeader = styled.View`
  flex-direction: row;
  align-items: center;
  margin-bottom: 8px;
`;

export const AvatarSimulado = styled.View`
  width: 35px;
  height: 35px;
  border-radius: 17.5px;
  background-color: ${Colors.primary};
  justify-content: center;
  align-items: center;
  margin-right: 10px;
`;

export const NotifText = styled.Text`
  font-size: 14px;
  color: ${Colors.textDark};
  flex: 1;
`;

export const TimeStamp = styled.Text`
  font-size: 11px;
  color: ${Colors.textLight};
  margin-top: 5px;
`;