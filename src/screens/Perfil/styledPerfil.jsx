import styled from 'styled-components/native';
import { Colors } from '../../styledGlobal';

export const ProfileContainer = styled.ScrollView`
  flex: 1;
  background-color: ${Colors.secondary};
`;

export const AvatarSection = styled.View`
  align-items: center;
  margin-top: 30px;
  margin-bottom: 30px;
`;

export const AvatarWrap = styled.View`
  width: 120px;
  height: 120px;
  position: relative;
`;

export const AvatarImage = styled.Image`
  width: 120px;
  height: 120px;
  border-radius: 60px;
  background-color: #E5E7EB;
`;

export const AvatarPlaceholder = styled.View`
  width: 120px;
  height: 120px;
  border-radius: 60px;
  background-color: ${Colors.primary};
  justify-content: center;
  align-items: center;
`;

export const EditBadge = styled.TouchableOpacity`
  position: absolute;
  bottom: 0;
  right: 0;
  background-color: ${Colors.accent};
  width: 36px;
  height: 36px;
  border-radius: 18px;
  justify-content: center;
  align-items: center;
  border-width: 3px;
  border-color: ${Colors.secondary};
`;


export const InputGroup = styled.View`
  margin-bottom: 20px;
`;

export const Label = styled.Text`
  font-size: 14px;
  color: ${Colors.textLight};
  margin-bottom: 8px;
  font-weight: bold;
`;

// Substitui a tag <input> do HTML
export const InputField = styled.TextInput`
  background-color: ${Colors.white};
  border-width: 1px;
  border-color: #E5E7EB;
  border-radius: 12px;
  padding: 15px;
  font-size: 16px;
  color: ${Colors.textDark};
`;

export const SaveButton = styled.TouchableOpacity`
  background-color: ${Colors.primary};
  padding: 16px;
  border-radius: 12px;
  align-items: center;
  margin-top: 10px;
`;

export const SaveButtonText = styled.Text`
  color: ${Colors.white};
  font-size: 16px;
  font-weight: bold;
`;

export const LogoutButton = styled.TouchableOpacity`
  background-color: transparent;
  padding: 16px;
  border-radius: 12px;
  align-items: center;
  margin-top: 15px;
  border-width: 1px;
  border-color: ${Colors.danger};
`;

export const LogoutButtonText = styled.Text`
  color: ${Colors.danger};
  font-size: 16px;
  font-weight: bold;
`;