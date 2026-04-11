import styled from 'styled-components/native';
import { Colors } from '../../styledGlobal';


export const NavbarContainer = styled.View`
  flex-direction: row;
  justify-content: space-around;
  align-items: center;
  background-color: ${Colors.white};
  padding-vertical: 12px;
  border-top-width: 1px;
  border-top-color: #E5E7EB;
  
  /* Sombra para dar destaque sobre o conteúdo da tela */
  elevation: 10; 
  shadow-color: #000;
  shadow-offset: 0px -2px;
  shadow-opacity: 0.1;
  shadow-radius: 4px;
`;

export const NavItem = styled.TouchableOpacity`
  align-items: center;
  justify-content: center;
`;

export const NavText = styled.Text`
  font-size: 12px;
  color: ${Colors.textLight};
  margin-top: 4px;
`;