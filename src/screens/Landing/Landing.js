import React from 'react';
import { StatusBar } from 'react-native';
import { Background, Overlay, Header, Logo, LogoWhite, LogoGreen, LogoSubtitle, MainContent, Title, TitleHighlight, Subtitle, LoginButton, LoginButtonText 
} from './styledLanding';

export default function Landing({ navigation }) {
  return (
    <Background source={require('../../../assets/images/header-img.jpg')}>
    <StatusBar barStyle="light-content" translucent backgroundColor="transparent" /> 
      <Overlay>
        <Header>
            <Logo>
              <LogoWhite>Parcão<LogoGreen>APP</LogoGreen></LogoWhite>
              <LogoSubtitle>um projeto por Olivia D.S</LogoSubtitle>
            </Logo>
          
        </Header>

        <MainContent>
          <Title>A sua partida,</Title>
          <TitleHighlight>no Parcão</TitleHighlight>
          
          <Subtitle>
            Reserve quadras esportivas e veja quem está jogando agora.
          </Subtitle>

          <LoginButton onPress={() => navigation.navigate('Login')}>
            <LoginButtonText>Entrar</LoginButtonText>
          </LoginButton>
        </MainContent>

      </Overlay>
    </Background>
  );
}