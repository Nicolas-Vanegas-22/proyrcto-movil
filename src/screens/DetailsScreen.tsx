import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
} from 'react-native';
import { Button } from '@components/index';
import { Colors, Spacing, FontSizes } from '@config/theme';

interface DetailsScreenProps {
  route: any;
  navigation: any;
}

export const DetailsScreen: React.FC<DetailsScreenProps> = ({
  route,
  navigation,
}) => {
  const { id } = route.params;

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Detalles</Text>
      </View>
      <View style={styles.content}>
        <View style={styles.detailsCard}>
          <Text style={styles.label}>ID:</Text>
          <Text style={styles.value}>{id}</Text>
        </View>
        <View style={styles.detailsCard}>
          <Text style={styles.label}>Descripción:</Text>
          <Text style={styles.value}>Este es un elemento de ejemplo</Text>
        </View>
      </View>
      <View style={styles.footer}>
        <Button
          title="Volver"
          onPress={() => navigation.goBack()}
          variant="secondary"
        />
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.light,
  },
  header: {
    padding: Spacing.lg,
    borderBottomWidth: 1,
    borderBottomColor: Colors.gray200,
  },
  title: {
    fontSize: FontSizes.xl,
    fontWeight: '700',
    color: Colors.gray600,
  },
  content: {
    flex: 1,
    padding: Spacing.lg,
    gap: Spacing.md,
  },
  detailsCard: {
    padding: Spacing.md,
    backgroundColor: Colors.gray100,
    borderRadius: 8,
  },
  label: {
    fontSize: FontSizes.sm,
    fontWeight: '600',
    color: Colors.gray600,
    marginBottom: Spacing.xs,
  },
  value: {
    fontSize: FontSizes.md,
    color: Colors.gray500,
  },
  footer: {
    padding: Spacing.lg,
    borderTopWidth: 1,
    borderTopColor: Colors.gray200,
  },
});
