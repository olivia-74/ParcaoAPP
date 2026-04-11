import styled from 'styled-components/native';
import { FlatList, Image } from 'react-native';
import { View } from 'react-native';
import { Colors } from '../../styledGlobal';

export const CourtList = styled(FlatList)`
  padding-horizontal: 20px;
  margin-top: 10px;
`;

export const CourtCard = styled.View`
  background-color: ${Colors.white};
  border-radius: 12px;
  margin-bottom: 20px;
  /* overflow: hidden garante que a imagem não vaze para fora das bordas arredondadas */
  overflow: hidden; 
  elevation: 4; 
  shadow-color: #000; 
  shadow-offset: 0px 2px;
  shadow-opacity: 0.1;
  shadow-radius: 4px;
`;

// Substitui a tag <img> do HTML
export const CourtImage = styled(Image)`
  width: 100%;
  height: 160px;
`;

// Elementos flutuantes em cima da imagem (Badge e Emoji)
export const CourtHeaderOverlay = styled.View`
  position: absolute;
  top: 12px;
  left: 12px;
  right: 12px;
  flex-direction: row;
  justify-content: space-between;
  align-items: flex-start;
`;

export const StatusTag = styled.View`
  background-color: ${props => props.available ? '#E8F5E9' : '#FFEBEE'};
  padding-vertical: 6px;
  padding-horizontal: 12px;
  border-radius: 8px;
`;

export const StatusText = styled.Text`
  font-size: 12px;
  font-weight: bold;
  color: ${props => props.available ? Colors.primary : Colors.danger};
`;

export const CourtEmoji = styled.Text`
  font-size: 24px;
  background-color: ${Colors.white};
  border-radius: 20px;
  padding: 4px;
  overflow: hidden;
`;

export const CourtInfo = styled.View`
  padding: 16px;
`;

export const CourtTitle = styled.Text`
  font-size: 18px;
  font-weight: bold;
  color: ${Colors.textDark};
  margin-bottom: 12px;
`;