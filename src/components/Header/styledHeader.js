import styled from 'styled-components/native';
import { Colors } from '../../styledGlobal';

export const HeaderContainer = styled.View`
  flex-direction: row;
  justify-content: space-between;
  align-items: center;
  padding: 20px;
  padding-top: 10px;
  background-color: ${Colors.secondary};
`;

export const LogoText = styled.Text`
  font-size: 22px;
  font-weight: bold;
  color: ${Colors.primary};
`;

// export const AvatarHeader = styled.View`
//   width: 36px;
//   height: 36px;
//   border-radius: 18px;
//   background-color: ${Colors.accent};
//   justify-content: center;
//   align-items: center;
// `;