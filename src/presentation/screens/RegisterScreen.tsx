import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Alert,
} from 'react-native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { Input } from '@components/Input';
import { Button } from '@components/Button';
import { Dropdown, DropdownOption } from '@components/Dropdown';
import { Colors, Spacing, FontSizes, BorderRadius } from '@config/theme';
import { useAuth } from '../context/AuthContext';
import { UserRole, ProviderType } from '../../domain/entities';
import type { AuthStackParamList } from '@types/navigation';

type RegisterScreenNavigationProp = NativeStackNavigationProp<AuthStackParamList, 'Register'>;

interface Props {
  navigation: RegisterScreenNavigationProp;
}

const providerTypeOptions: DropdownOption[] = [
  { label: 'Alojamiento', value: ProviderType.ACCOMMODATION },
  { label: 'Servicio de Alimentos y Bebidas', value: ProviderType.FOOD_SERVICE },
  { label: 'Operador de Turismo de Aventura', value: ProviderType.TOUR_OPERATOR },
  { label: 'Transporte Turístico', value: ProviderType.TRANSPORT },
  { label: 'Agencia de Viajes', value: ProviderType.TRAVEL_AGENCY },
  { label: 'Guía de Turismo', value: ProviderType.TOURIST_GUIDE },
  { label: 'Guía de Turismo Cultural', value: ProviderType.CULTURAL_GUIDE },
  { label: 'Guía de Turismo de Naturaleza', value: ProviderType.NATURE_GUIDE },
  { label: 'Otro', value: ProviderType.OTHER },
];

export const RegisterScreen: React.FC<Props> = ({ navigation }) => {
  const { register } = useAuth();
  const [selectedRole, setSelectedRole] = useState<UserRole | null>(null);
  const [selectedProviderType, setSelectedProviderType] = useState<ProviderType | null>(null);
  const [formData, setFormData] = useState({
    username: '',
    firstName: '',
    lastName: '',
    documentId: '',
    phone: '',
    email: '',
    password: '',
    confirmPassword: '',
  });
  const [isLoading, setIsLoading] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const updateField = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const newErrors = { ...prev };
        delete newErrors[field];
        return newErrors;
      });
    }
  };

  const validate = (): boolean => {
    const newErrors: Record<string, string> = {};

    if (!selectedRole) {
      newErrors.role = 'Debe seleccionar un tipo de cuenta';
    }

    if (selectedRole === UserRole.PROVIDER && !selectedProviderType) {
      newErrors.providerType = 'Debe seleccionar el tipo de prestador';
    }

    if (!formData.username || formData.username.length < 3) {
      newErrors.username = 'El nombre de usuario debe tener al menos 3 caracteres';
    }

    if (!formData.firstName) {
      newErrors.firstName = 'El nombre es requerido';
    }

    if (!formData.lastName) {
      newErrors.lastName = 'Los apellidos son requeridos';
    }

    if (!formData.documentId) {
      newErrors.documentId = 'El documento es requerido';
    }

    if (!formData.phone) {
      newErrors.phone = 'El teléfono es requerido';
    }

    if (!formData.email) {
      newErrors.email = 'El email es requerido';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Email inválido';
    }

    if (!formData.password) {
      newErrors.password = 'La contraseña es requerida';
    } else if (formData.password.length < 6) {
      newErrors.password = 'La contraseña debe tener al menos 6 caracteres';
    }

    if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = 'Las contraseñas no coinciden';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleRegister = async () => {
    if (!validate()) return;

    setIsLoading(true);
    try {
      await register({
        username: formData.username,
        firstName: formData.firstName,
        lastName: formData.lastName,
        documentId: formData.documentId,
        phone: formData.phone,
        email: formData.email,
        password: formData.password,
        role: selectedRole!,
        providerType: selectedProviderType || undefined,
      });
    } catch (error: any) {
      Alert.alert('Error', error.message || 'Error al registrarse');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
      >
        <View style={styles.header}>
          <TouchableOpacity
            style={styles.backButton}
            onPress={() => navigation.goBack()}
          >
            <Text style={styles.backIcon}>←</Text>
            <Text style={styles.backText}>Volver al inicio</Text>
          </TouchableOpacity>

          <View style={styles.logoContainer}>
            <View style={styles.logo}>
              <Text style={styles.logoIcon}>👤</Text>
            </View>
          </View>
          <Text style={styles.title}>Únete a la aventura</Text>
          <Text style={styles.subtitle}>Crea tu cuenta y descubre Colombia</Text>
        </View>

        <View style={styles.form}>
          {/* Selección de Rol */}
          <Text style={styles.sectionTitle}>Tipo de cuenta</Text>
          {errors.role && <Text style={styles.errorText}>{errors.role}</Text>}
          <View style={styles.roleSelector}>
            <TouchableOpacity
              style={[
                styles.roleCard,
                selectedRole === UserRole.TOURIST && styles.roleCardSelected,
              ]}
              onPress={() => setSelectedRole(UserRole.TOURIST)}
            >
              <View
                style={[
                  styles.roleIcon,
                  selectedRole === UserRole.TOURIST && styles.roleIconSelected,
                ]}
              >
                <Text style={styles.roleEmoji}>🎒</Text>
              </View>
              <Text
                style={[
                  styles.roleTitle,
                  selectedRole === UserRole.TOURIST && styles.roleTextSelected,
                ]}
              >
                Turista
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[
                styles.roleCard,
                selectedRole === UserRole.PROVIDER && styles.roleCardSelected,
              ]}
              onPress={() => setSelectedRole(UserRole.PROVIDER)}
            >
              <View
                style={[
                  styles.roleIcon,
                  selectedRole === UserRole.PROVIDER && styles.roleIconSelected,
                ]}
              >
                <Text style={styles.roleEmoji}>⛰️</Text>
              </View>
              <Text
                style={[
                  styles.roleTitle,
                  selectedRole === UserRole.PROVIDER && styles.roleTextSelected,
                ]}
              >
                Prestador
              </Text>
            </TouchableOpacity>
          </View>

          {/* Dropdown de Tipo de Prestador - Solo si es PROVIDER */}
          {selectedRole === UserRole.PROVIDER && (
            <Dropdown
              label="Tipo de Prestador (Según RNT)"
              placeholder="Selecciona el tipo de prestador..."
              options={providerTypeOptions}
              value={selectedProviderType || ''}
              onSelect={(value) => {
                setSelectedProviderType(value as ProviderType);
                if (errors.providerType) {
                  setErrors((prev) => {
                    const newErrors = { ...prev };
                    delete newErrors.providerType;
                    return newErrors;
                  });
                }
              }}
              error={errors.providerType}
            />
          )}

          {/* Formulario */}
          <Input
            label="Nombre de usuario"
            placeholder="juan_perez"
            value={formData.username}
            onChangeText={(value) => updateField('username', value)}
            autoCapitalize="none"
            error={errors.username}
          />

          <View style={styles.row}>
            <View style={styles.halfInput}>
              <Input
                label="Nombres"
                placeholder="Juan"
                value={formData.firstName}
                onChangeText={(value) => updateField('firstName', value)}
                error={errors.firstName}
              />
            </View>
            <View style={styles.halfInput}>
              <Input
                label="Apellidos"
                placeholder="Pérez"
                value={formData.lastName}
                onChangeText={(value) => updateField('lastName', value)}
                error={errors.lastName}
              />
            </View>
          </View>

          <View style={styles.row}>
            <View style={styles.halfInput}>
              <Input
                label="Documento (Cédula)"
                placeholder="1234567890"
                value={formData.documentId}
                onChangeText={(value) => updateField('documentId', value)}
                keyboardType="numeric"
                error={errors.documentId}
              />
            </View>
            <View style={styles.halfInput}>
              <Input
                label="Teléfono"
                placeholder="3001234567"
                value={formData.phone}
                onChangeText={(value) => updateField('phone', value)}
                keyboardType="phone-pad"
                error={errors.phone}
              />
            </View>
          </View>

          <Input
            label="Correo electrónico"
            placeholder="tu@email.com"
            value={formData.email}
            onChangeText={(value) => updateField('email', value)}
            keyboardType="email-address"
            autoCapitalize="none"
            error={errors.email}
          />

          <Input
            label="Contraseña"
            placeholder="••••••••"
            value={formData.password}
            onChangeText={(value) => updateField('password', value)}
            secureTextEntry
            error={errors.password}
          />

          <Input
            label="Confirmar contraseña"
            placeholder="••••••••"
            value={formData.confirmPassword}
            onChangeText={(value) => updateField('confirmPassword', value)}
            secureTextEntry
            error={errors.confirmPassword}
          />

          <View style={styles.termsContainer}>
            <Text style={styles.termsText}>
              Acepto los{' '}
              <Text style={styles.termsLink}>términos y condiciones</Text> y la{' '}
              <Text style={styles.termsLink}>política de privacidad</Text>
            </Text>
          </View>

          <Button
            title="Crear cuenta"
            onPress={handleRegister}
            loading={isLoading}
            style={styles.registerButton}
          />

          <TouchableOpacity
            style={styles.loginLink}
            onPress={() => navigation.navigate('Login')}
          >
            <Text style={styles.loginText}>
              ¿Ya tienes cuenta?{' '}
              <Text style={styles.loginTextBold}>Inicia sesión aquí</Text>
            </Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.light,
  },
  scrollContent: {
    flexGrow: 1,
    paddingHorizontal: Spacing.xl,
    paddingTop: Spacing.xl,
    paddingBottom: Spacing.xl,
  },
  header: {
    alignItems: 'center',
    marginBottom: Spacing.lg,
  },
  backButton: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    marginBottom: Spacing.md,
  },
  backIcon: {
    fontSize: FontSizes.xl,
    marginRight: Spacing.xs,
    color: Colors.textSecondary,
  },
  backText: {
    fontSize: FontSizes.sm,
    color: Colors.textSecondary,
  },
  logoContainer: {
    marginBottom: Spacing.md,
  },
  logo: {
    width: 60,
    height: 60,
    borderRadius: BorderRadius.lg,
    backgroundColor: Colors.secondary,
    justifyContent: 'center',
    alignItems: 'center',
  },
  logoIcon: {
    fontSize: 30,
  },
  title: {
    fontSize: FontSizes.xl,
    fontWeight: '700',
    color: Colors.textPrimary,
    marginBottom: Spacing.xs,
  },
  subtitle: {
    fontSize: FontSizes.sm,
    color: Colors.textSecondary,
    textAlign: 'center',
  },
  form: {
    flex: 1,
  },
  sectionTitle: {
    fontSize: FontSizes.sm,
    fontWeight: '600',
    color: Colors.textPrimary,
    marginBottom: Spacing.sm,
  },
  roleSelector: {
    flexDirection: 'row',
    gap: Spacing.md,
    marginBottom: Spacing.lg,
  },
  roleCard: {
    flex: 1,
    backgroundColor: Colors.light,
    borderWidth: 2,
    borderColor: Colors.gray300,
    borderRadius: BorderRadius.md,
    padding: Spacing.md,
    alignItems: 'center',
  },
  roleCardSelected: {
    borderColor: Colors.primary,
    backgroundColor: '#F5EDE5',
  },
  roleIcon: {
    width: 50,
    height: 50,
    borderRadius: BorderRadius.md,
    backgroundColor: Colors.gray100,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: Spacing.sm,
  },
  roleIconSelected: {
    backgroundColor: Colors.secondary,
  },
  roleEmoji: {
    fontSize: 24,
  },
  roleTitle: {
    fontSize: FontSizes.sm,
    fontWeight: '600',
    color: Colors.textSecondary,
  },
  roleTextSelected: {
    color: Colors.primary,
  },
  row: {
    flexDirection: 'row',
    gap: Spacing.md,
  },
  halfInput: {
    flex: 1,
  },
  termsContainer: {
    marginTop: Spacing.sm,
    marginBottom: Spacing.xl,
  },
  termsText: {
    fontSize: FontSizes.xs,
    color: Colors.textSecondary,
    textAlign: 'center',
    lineHeight: 18,
  },
  termsLink: {
    color: Colors.primary,
    textDecorationLine: 'underline',
  },
  registerButton: {
    marginBottom: Spacing.lg,
  },
  loginLink: {
    alignItems: 'center',
  },
  loginText: {
    fontSize: FontSizes.md,
    color: Colors.textSecondary,
  },
  loginTextBold: {
    color: Colors.primary,
    fontWeight: '600',
  },
  errorText: {
    color: Colors.error,
    fontSize: FontSizes.xs,
    marginBottom: Spacing.xs,
  },
});
