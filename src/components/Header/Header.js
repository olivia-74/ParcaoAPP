import React from 'react';
import { View, Text } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { HeaderContainer, LogoText } from './styledHeader';
import { Colors } from '../../styledGlobal';

export default function Header({ title }) {
  return (
    <HeaderContainer>
      <LogoText>{title || "Parcão APP"}</LogoText>
      
    </HeaderContainer>
  );
}