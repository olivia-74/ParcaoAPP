import styled from 'styled-components/native';

export const Background = styled.ImageBackground`
  flex: 1;
  width: 100%;
  height: 100%;
`;

export const Overlay = styled.View`
  flex: 1;
  background-color: rgba(0, 0, 0, 0.5); /* Camada escura para dar leitura ao texto */
`;

/* --- HEADER --- */
export const Header = styled.View`
  flex-direction: row;
  justify-content: space-between;
  align-items: flex-start;
  padding: 50px 20px 20px 20px; /* 50px de topo para afastar da bateria/sinal do celular */
  width: 100%;
`;

export const BrandArea = styled.View`
  flex-direction: row;
  align-items: center;
`;

export const LogoIcon = styled.View`
  background-color: #FFF;
  width: 36px;
  height: 36px;
  border-radius: 10px;
  justify-content: center;
  align-items: center;
  margin-right: 10px;
`;

export const Logo = styled.View`
  flex-direction: column;
`;

export const LogoWhite = styled.Text`
  color: #FFF;
  font-size: 20px;
  font-weight: bold;
`;

export const LogoGreen = styled.Text`
  color: #4ADE80; /* Verde do texto WEB */
`;

export const LogoSubtitle = styled.Text`
  color: rgba(255, 255, 255, 0.7);
  font-size: 11px;
  margin-top: -2px;
`;

export const HeaderButtons = styled.View`
  flex-direction: row;
  align-items: center;
`;

export const HeaderBtn = styled.TouchableOpacity`
  background-color: ${props => props.primary ? '#F97316' : 'transparent'};
  border-width: ${props => props.outline ? '1px' : '0px'};
  border-color: rgba(255, 255, 255, 0.5);
  padding: 8px 12px;
  border-radius: 6px;
  margin-left: 8px; /* Espaço entre os botões */
`;

export const HeaderBtnText = styled.Text`
  color: #FFF;
  font-weight: bold;
  font-size: 14px;
`;

/* --- CONTEÚDO CENTRAL --- */
export const MainContent = styled.View`
  flex: 1;
  justify-content: center;
  align-items: center;
  padding: 20px;
  margin-bottom: 60px; /* Sobe o texto um pouco para não ficar exatamente no meio */
`;

export const Title = styled.Text`
  color: #FFF;
  font-size: 42px;
  font-weight: 900;
  text-align: center;
  letter-spacing: -1px;
`;

export const TitleHighlight = styled.Text`
  color: #4ADE80;
  font-size: 42px;
  font-weight: 900;
  text-align: center;
  margin-bottom: 15px;
  letter-spacing: -1px;
`;

export const Subtitle = styled.Text`
  color: #E5E7EB;
  font-size: 16px;
  text-align: center;
  line-height: 24px;
  margin-bottom: 40px;
  padding-horizontal: 10px;
`;

export const LoginButton = styled.TouchableOpacity`
  background-color: #F97316;
  padding: 16px 40px;
  border-radius: 12px;
  elevation: 8; /* Sombra no Android */
  shadow-color: #F97316; /* Sombra no iOS */
  shadow-offset: 0px 4px;
  shadow-opacity: 0.4;
  shadow-radius: 8px;
`;

export const LoginButtonText = styled.Text`
  color: #FFF;
  font-size: 18px;
  font-weight: bold;
`;