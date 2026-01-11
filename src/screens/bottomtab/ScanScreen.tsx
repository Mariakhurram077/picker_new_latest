import { StyleSheet, Text, View } from "react-native";
import { Camera, useCameraDevice, useCodeScanner } from "react-native-vision-camera";
import { useRef, useState } from "react";
import { useProducts } from "../../context/ProductsContext";
import { CameraScreenProps } from "../../types/navigationTypes";
import { Alert } from "react-native";

export default function ScanScreen({ route, navigation }: CameraScreenProps) {
  const device = useCameraDevice("back");
  const scannedRef = useRef(false);
  const [isCameraActive, setIsCameraActive] = useState(true);
  const { mode, itemId } = route.params;
  const { items, scanBarcode, addBag } = useProducts();

  const currentItem = items.find(item => item.id === itemId);
  const scannedQty = currentItem?.scannedQty ?? 0;
  const totalQty = currentItem?.qty ?? 0;

  const codeScanner = useCodeScanner({
    codeTypes: ["ean-13", "ean-8", "code-128", "qr"],

    onCodeScanned: (codes) => {
      if (scannedRef.current) return;

      const value = codes[0]?.value;
      if (!value) return;

      scannedRef.current = true;
      if (mode === "BAG") {
        const result = addBag(value);

        if (!result.success) {
          setIsCameraActive(false);
          let message = "Invalid bag barcode.";

          if (result.reason === "DUPLICATE") {
            message = "This bag has already been scanned.";
          }

          Alert.alert(
            "Cannot scan Item!",
            message,
            [
              {
                text: "OK",
                onPress: () => {
                  scannedRef.current = false;
                  setIsCameraActive(true);
                },
              },
            ]
          );
          return;
        }
        navigation.goBack();
        return;
      }
      const result = scanBarcode(itemId, value);

      if (!result.success) {
        setIsCameraActive(false);

        Alert.alert(
          "Invalid Barcode",
          "This barcode does not match the selected item.",
          [
            {
              text: "OK",
              onPress: () => {
                scannedRef.current = false;
                setIsCameraActive(true);
              },
            },
          ]
        );
        return;
      }


      if (result.isCompleted) {
        navigation.goBack();
      } else {
        setTimeout(() => {
          scannedRef.current = false;
        }, 800);
      }
    },
  });


  if (!device) return null;

  return (
    <View style={styles.container}>
      <Camera
        style={StyleSheet.absoluteFill}
        device={device}
        isActive={isCameraActive}
        codeScanner={codeScanner}
      />
      <View style={styles.overlay}>
        <View style={styles.scanBox} />
      </View>
      <View style={styles.bottomOverlay}>
        {mode != "BAG" && (
          <Text style={styles.counterText}>
            {scannedQty} / {totalQty}
          </Text>
        )}
        <Text style={styles.subText}>{mode == "BAG" ? "Scanned Bags" : "Scanned Items"}</Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },

  overlay: {
    ...StyleSheet.absoluteFillObject,
    alignItems: "center",
    justifyContent: "center",
  },

  scanBox: {
    width: 350,
    height: 250,
    borderWidth: 2,
    borderColor: "orange",
    borderRadius: 12,
    backgroundColor: "transparent",
  },
  bottomOverlay: {
    position: "absolute",
    bottom: 80,
    alignSelf: "center",
    backgroundColor: "rgba(0,0,0,0.6)",
    paddingVertical: 12,
    paddingHorizontal: 30,
    borderRadius: 20,
    alignItems: "center",
  },
  counterText: {
    color: "white",
    fontSize: 28,
    fontWeight: "bold",
  },
  subText: {
    color: "#ddd",
    fontSize: 14,
    marginTop: 4,
  },
});

