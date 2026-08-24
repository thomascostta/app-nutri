import { useState } from 'react';
import { Controller } from 'react-hook-form';
import { KeyboardAvoidingView, Platform, ScrollView, Text, View } from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';

import { Button } from '@/components/ui/Button';
import { IconButton } from '@/components/ui/IconButton';
import { InlineAlert } from '@/components/ui/InlineAlert';
import { Input } from '@/components/ui/Input';
import { useTheme } from '@/theme';

import { createLoginScreenStyles, loginMarkIconSize } from './LoginScreen.styles';
import type { LoginScreenProps } from './LoginScreen.types';

export function LoginScreen({ control, errors, onSubmit, isPending, apiError }: LoginScreenProps) {
  const theme = useTheme();
  const insets = useSafeAreaInsets();
  const styles = createLoginScreenStyles(theme);
  const MarkIcon = theme.brand.MarkIcon;
  const [passwordVisible, setPasswordVisible] = useState(false);
  const hasApiError = Boolean(apiError);

  return (
    <KeyboardAvoidingView
      style={styles.root}
      behavior="padding"
      keyboardVerticalOffset={Platform.OS === 'ios' ? insets.top : 0}
    >
      <SafeAreaView style={styles.flex} edges={['top']}>
        <ScrollView
          contentContainerStyle={styles.scroll}
          keyboardShouldPersistTaps="handled"
          keyboardDismissMode="on-drag"
          bounces={false}
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.hero}>
            <View style={styles.mark} accessibilityElementsHidden>
              <MarkIcon size={loginMarkIconSize} color={theme.colors.surface} />
            </View>
            <Text style={styles.brandName}>{theme.brand.displayName}</Text>
            <Text style={styles.tagline}>{theme.brand.tagline}</Text>
          </View>

          <View
            style={[styles.sheet, { paddingBottom: Math.max(insets.bottom, theme.spacing.lg) }]}
          >
            <View>
              <Text style={styles.title}>Bem-vindo de volta</Text>
              <Text style={styles.subtitle}>Acesse sua conta para continuar</Text>

              <View style={styles.form}>
                {apiError ? <InlineAlert message={apiError} /> : null}

                <Controller
                  control={control}
                  name="email"
                  render={({ field: { onChange, onBlur, value } }) => (
                    <Input
                      label="E-mail"
                      placeholder="seu@email.com"
                      autoCapitalize="none"
                      autoComplete="email"
                      autoCorrect={false}
                      keyboardType="email-address"
                      textContentType="emailAddress"
                      returnKeyType="next"
                      value={value}
                      onBlur={onBlur}
                      onChangeText={onChange}
                      errorText={errors.email?.message}
                      invalid={hasApiError}
                      style={styles.field}
                    />
                  )}
                />

                <Controller
                  control={control}
                  name="password"
                  render={({ field: { onChange, onBlur, value } }) => (
                    <Input
                      label="Senha"
                      placeholder="********"
                      secureTextEntry={!passwordVisible}
                      autoComplete="password"
                      textContentType="password"
                      returnKeyType="go"
                      value={value}
                      onBlur={onBlur}
                      onChangeText={onChange}
                      onSubmitEditing={onSubmit}
                      errorText={errors.password?.message}
                      invalid={hasApiError}
                      style={styles.field}
                      rightAccessory={
                        <IconButton
                          icon={passwordVisible ? 'eye-off-outline' : 'eye-outline'}
                          accessibilityLabel={passwordVisible ? 'Ocultar senha' : 'Mostrar senha'}
                          color={theme.colors.textMuted}
                          onPress={() => setPasswordVisible((visible) => !visible)}
                        />
                      }
                    />
                  )}
                />

                <Button
                  label="Entrar"
                  size="lg"
                  onPress={onSubmit}
                  loading={isPending}
                  disabled={isPending}
                />
              </View>
            </View>
            <Text style={styles.footer}>Na próxima vez, desbloqueie com biometria</Text>
          </View>
        </ScrollView>
      </SafeAreaView>
    </KeyboardAvoidingView>
  );
}
