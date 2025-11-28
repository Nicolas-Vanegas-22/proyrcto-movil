import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  SafeAreaView,
} from 'react-native';
import { Button } from '@components/index';
import { Colors, Spacing, FontSizes } from '@config/theme';

interface HomeScreenProps {
  navigation: any;
}

export const HomeScreen: React.FC<HomeScreenProps> = ({ navigation }) => {
  const [items, setItems] = useState<string[]>([]);

  useEffect(() => {
    // Cargar datos iniciales
    setItems(['Item 1', 'Item 2', 'Item 3']);
  }, []);

  const handlePress = (item: string) => {
    navigation.navigate('Details', { id: item });
  };

  const renderItem = ({ item }: { item: string }) => (
    <View style={styles.item}>
      <Text style={styles.itemText}>{item}</Text>
      <Button
        title="Ver"
        onPress={() => handlePress(item)}
        variant="primary"
      />
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Inicio</Text>
      </View>
      <FlatList
        data={items}
        keyExtractor={(item, index) => `${item}-${index}`}
        renderItem={renderItem}
        contentContainerStyle={styles.listContent}
      />
      <View style={styles.footer}>
        <Button
          title="Ir a Configuración"
          onPress={() => navigation.navigate('Settings')}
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
  listContent: {
    padding: Spacing.lg,
    gap: Spacing.md,
  },
  item: {
    padding: Spacing.md,
    backgroundColor: Colors.gray100,
    borderRadius: 8,
    gap: Spacing.md,
  },
  itemText: {
    fontSize: FontSizes.md,
    color: Colors.gray600,
  },
  footer: {
    padding: Spacing.lg,
    borderTopWidth: 1,
    borderTopColor: Colors.gray200,
  },
});
