import styled from 'styled-components/native';
import { Colors } from '../../styledGlobal';

export const CameraContainer = styled.View`
  flex: 1;
  background-color: #000;
  justify-content: center;
`;

export const ControlsView = styled.View`
  flex: 1;
  justify-content: flex-end;
  align-items: center;
  padding-bottom: 50px;
`;

export const CaptureButton = styled.TouchableOpacity`
  width: 70px;
  height: 70px;
  border-radius: 35px;
  background-color: ${Colors.white};
  border-width: 5px;
  border-color: ${Colors.primary};
  margin-bottom: 30px;
`;

export const CloseCamButton = styled.TouchableOpacity`
  padding: 15px 30px;
  background-color: rgba(0,0,0,0.6);
  border-radius: 12px;
`;

export const CloseCamText = styled.Text`
  color: ${Colors.white};
  font-weight: bold;
  font-size: 16px;
`;

export const PermissionBox = styled.View`
  background-color: ${Colors.white};
  padding: 20px;
  border-radius: 12px;
  align-items: center;
  margin: 20px;
`;