import React, { useRef } from 'react';
import { Modal, StyleSheet, Alert, Text, View, Button } from 'react-native';
import { CameraView, useCameraPermissions } from 'expo-camera';
import { Colors } from '../../styledGlobal';
import { 
  CameraContainer, ControlsView, CaptureButton, 
  CloseCamButton, CloseCamText, PermissionBox 
} from './StyledOpenCamera';

export default function OpenCamera({ 
  visible, 
  onClose, 
  onPictureTaken, 
  onBarcodeScanned, 
  mode = 'photo' // Pode ser 'photo' ou 'qr'
}) {
  const [permission, requestPermission] = useCameraPermissions();
  const cameraRef = useRef(null);

  if (!visible) return null;

  if (!permission || !permission.granted) {
    return (
      <Modal visible={visible} animationType="fade" transparent={true}>
        <CameraContainer style={{ backgroundColor: 'rgba(0,0,0,0.8)' }}>
          <PermissionBox>
            <Text style={{ fontSize: 18, fontWeight: 'bold', marginBottom: 10 }}>Permissão Necessária</Text>
            <Text style={{ textAlign: 'center', marginBottom: 20 }}>
              Precisamos de acesso à sua câmera para {mode === 'qr' ? 'ler o QR Code' : 'tirar a foto'}.
            </Text>
            <Button title="Conceder Permissão" onPress={requestPermission} color={Colors.primary} />
            <View style={{ marginTop: 10 }}>
              <Button title="Cancelar" onPress={onClose} color="#9CA3AF" />
            </View>
          </PermissionBox>
        </CameraContainer>
      </Modal>
    );
  }

  // Função para tirar a foto
  const takePicture = async () => {
    if (cameraRef.current) {
      try {
        const photo = await cameraRef.current.takePictureAsync({ quality: 0.8 });
        if (onPictureTaken) onPictureTaken(photo.uri);
      } catch (error) {
        Alert.alert("Erro", "Não foi possível capturar a imagem.");
      }
    }
  };

  return (
    <Modal visible={visible} animationType="slide" transparent={false}>
      <CameraContainer>
        <CameraView
          ref={cameraRef}
          style={StyleSheet.absoluteFillObject}
          barcodeScannerSettings={mode === 'qr' ? { barcodeTypes: ["qr"] } : undefined}
          onBarcodeScanned={mode === 'qr' ? onBarcodeScanned : undefined}
        >
          <ControlsView>
            
            {mode === 'photo' && (
              <CaptureButton onPress={takePicture} />
            )}

            {mode === 'qr' && (
              <Text style={{ color: 'white', marginBottom: 30, fontSize: 16, fontWeight: 'bold', backgroundColor: 'rgba(0,0,0,0.5)', padding: 10, borderRadius: 8 }}>
                Aponte para o QR Code na quadra
              </Text>
            )}

            <CloseCamButton onPress={onClose}>
              <CloseCamText>Cancelar</CloseCamText>
            </CloseCamButton>

          </ControlsView>
        </CameraView>
      </CameraContainer>
    </Modal>
  );
}