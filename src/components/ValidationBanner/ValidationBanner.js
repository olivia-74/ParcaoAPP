import React from 'react';
import { TouchableOpacity, Text } from 'react-native';
import { Colors } from '../../styledGlobal';
import { useNavigation } from '@react-navigation/native';

export default function ValidationBanner() {
  const navigation = useNavigation();

  return (
    <TouchableOpacity 
      style={{ backgroundColor: Colors.danger, padding: 15, alignItems: 'center' }}
      onPress={() => navigation.navigate('MinhasReservas')}
    >
      <Text style={{ color: Colors.white, fontWeight: 'bold' }}>⚠️ Confirme sua reserva de hoje ⚠️</Text>
    </TouchableOpacity>
  );
}