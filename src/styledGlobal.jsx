import styled from 'styled-components/native';
import { SafeAreaView } from 'react-native-safe-area-context'; // 👈 Importamos daqui

export const Colors = {
  primary: '#2E7D32',
  secondary: '#F4F6F8',
  accent: '#FF9800',
  textDark: '#1A2332',
  textLight: '#9CA3AF',
  white: '#FFFFFF',
  danger: '#EF4444',
  success: '#25D366'
};

// 👇 Usamos styled(SafeAreaView) ao invés de styled.SafeAreaView
export const Container = styled(SafeAreaView)`
  flex: 1;
  background-color: ${Colors.secondary};
`;

export const PageTitle = styled.Text`
  font-size: 24px;
  font-weight: bold;
  color: ${Colors.textDark};
  margin-top: 20px;
  margin-bottom: 8px;
  padding-horizontal: 20px;
`;

export const SubTitle = styled.Text`
  font-size: 14px;
  color: ${Colors.textLight};
  padding-horizontal: 20px;
  margin-bottom: 20px;
`;

export const FormSection = styled.View`
  padding: 20px;
`;


export const InputGroup = styled.View`
  margin-bottom: 20px;
`;

export const Label = styled.Text`
  font-size: 14px;
  color: #374151;
  margin-bottom: 8px;
  font-weight: 600;
`;

export const InputField = styled.TextInput`
  background-color: #F9FAFB;
  border-width: 1px;
  border-color: #E5E7EB;
  border-radius: 12px;
  padding: 15px;
  font-size: 16px;
  color: ${Colors.textDark};
`;

export const SaveButton = styled.TouchableOpacity`
  background-color: ${Colors.primary};
  padding: 18px;
  border-radius: 12px;
  align-items: center;
  margin-top: 10px;
`;

export const SaveButtonText = styled.Text`
  color: ${Colors.white};
  font-size: 16px;
  font-weight: bold;
`;

export const DangerButton = styled.TouchableOpacity`
  background-color: transparent;
  padding: 18px;
  border-radius: 12px;
  align-items: center;
  margin-top: 10px;
  border-width: 1px;
  border-color: ${Colors.danger};
`;

export const DangerButtonText = styled.Text`
  color: ${Colors.danger};
  font-size: 16px;
  font-weight: bold;
`;