import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Colors, FontSizes, Spacing } from '@config/theme';

interface ErrorProps {
  message?: string;
}

export const Error: React.FC<ErrorProps> = ({
  message = 'Ocurrió un error inesperado',
}) => {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>{message}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: Spacing.lg,
    backgroundColor: Colors.gray100,
  },
  text: {
    fontSize: FontSizes.md,
    color: Colors.error,
    textAlign: 'center',
  },
});
