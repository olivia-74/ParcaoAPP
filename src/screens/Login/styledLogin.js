import styled from 'styled-components/native';
import { Colors } from '../../styledGlobal';

export const TabContainer = styled.View`
  flex-direction: row;
  margin-horizontal: 20px;
  margin-bottom: 30px;
  border-bottom-width: 1px;
  border-bottom-color: #E5E7EB;
`;

export const Tab = styled.TouchableOpacity`
  flex: 1;
  padding-vertical: 15px;
  align-items: center;
  border-bottom-width: 2px;
  border-bottom-color: ${props => props.active ? Colors.primary : 'transparent'};
`;