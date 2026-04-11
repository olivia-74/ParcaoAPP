import styled from 'styled-components/native';
import { Colors } from '../../styledGlobal';

export const ResList = styled.FlatList`
  padding: 20px;
`;

// O Card agora é um TouchableOpacity para podermos clicar nele
export const ResCard = styled.TouchableOpacity`
  background-color: ${Colors.white};
  border-radius: 12px;
  padding: 16px;
  margin-bottom: 16px;
  elevation: 2;
  flex-direction: row;
  align-items: center;
  /* Se estiver cancelado, o card fica mais apagadinho (opacidade) */
  opacity: ${props => props.isCancelled ? 0.6 : 1};
`;

export const ResImage = styled.Image`
  width: 70px;
  height: 70px;
  border-radius: 12px;
  margin-right: 16px;
`;

export const ResInfo = styled.View`
  flex: 1;
`;

export const ResHeader = styled.View`
  flex-direction: row;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 8px;
`;

export const StatusBadge = styled.View`
  background-color: ${props => props.active ? 'rgba(34,197,94,.1)' : '#F3F4F6'};
  padding: 4px 10px;
  border-radius: 100px;
`;

export const StatusText = styled.Text`
  color: ${props => props.active ? '#16A34A' : '#6B7280'};
  font-size: 11px;
  font-weight: bold;
`;

// --- ESTILOS DO MODAL DE DETALHES ---

export const ModalOverlay = styled.View`
  flex: 1;
  background-color: rgba(0, 0, 0, 0.5);
  justify-content: center;
  align-items: center;
  padding: 20px;
`;

export const ModalBox = styled.View`
  background-color: ${Colors.white};
  width: 100%;
  border-radius: 16px;
  padding: 24px;
  elevation: 5;
`;

export const ModalTitle = styled.Text`
  font-size: 20px;
  font-weight: bold;
  color: ${Colors.textDark};
  margin-bottom: 16px;
  text-align: center;
`;

export const DetailRow = styled.View`
  flex-direction: row;
  justify-content: space-between;
  margin-bottom: 12px;
  padding-bottom: 8px;
  border-bottom-width: 1px;
  border-bottom-color: #F3F4F6;
`;

export const DetailLabel = styled.Text`
  color: ${Colors.textLight};
  font-size: 14px;
`;

export const DetailValue = styled.Text`
  color: ${Colors.textDark};
  font-weight: bold;
  font-size: 14px;
`;

export const CancelButton = styled.TouchableOpacity`
  background-color: ${Colors.danger};
  padding: 15px;
  border-radius: 8px;
  align-items: center;
  margin-top: 20px;
`;

export const CloseButton = styled.TouchableOpacity`
  padding: 15px;
  align-items: center;
  margin-top: 10px;
`;

export const QrCodeButton = styled.TouchableOpacity`
  background-color: ${Colors.accent};
  padding: 15px;
  border-radius: 8px;
  align-items: center;
  margin-top: 20px;
  flex-direction: row;
  justify-content: center;
`;