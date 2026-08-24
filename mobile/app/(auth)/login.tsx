import { useForm } from 'react-hook-form';

import { LoginScreen } from '@/components/auth/LoginScreen';
import { getLoginErrorMessage, useLoginMutation } from '@/queries/auth';
import { loginRequestSchema, type LoginRequest } from '@/schemas/auth.schema';
import { zodResolver } from '@/utils/zod-resolver';

export default function LoginRoute() {
  const loginMutation = useLoginMutation();

  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginRequest>({
    resolver: zodResolver(loginRequestSchema),
    defaultValues: {
      email: '',
      password: '',
    },
  });

  const onSubmit = handleSubmit((values) => {
    loginMutation.mutate(values);
  });

  const apiError = loginMutation.isError ? getLoginErrorMessage(loginMutation.error) : null;

  return (
    <LoginScreen
      control={control}
      errors={errors}
      onSubmit={onSubmit}
      isPending={loginMutation.isPending}
      apiError={apiError}
    />
  );
}
