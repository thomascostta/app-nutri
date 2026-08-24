import type { Control, FieldErrors } from 'react-hook-form';

import type { LoginRequest } from '@/schemas/auth.schema';

export type LoginScreenProps = {
  control: Control<LoginRequest>;
  errors: FieldErrors<LoginRequest>;
  onSubmit: () => void;
  isPending: boolean;
  apiError: string | null;
};
