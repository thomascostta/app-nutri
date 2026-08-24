import type { FieldErrors, FieldValues, Resolver } from 'react-hook-form';
import type { z } from 'zod';

/**
 * Resolver mínimo Zod ↔ RHF (sem @hookform/resolvers).
 *
 * Limitação: usa apenas `issue.path[0]` — suporta só forms planos. Em campos
 * aninhados (ex.: `address.street`), o erro não é associado ao input registrado.
 */
export function zodResolver<T extends z.ZodType<FieldValues>>(schema: T): Resolver<z.infer<T>> {
  return async (values) => {
    const parsed = schema.safeParse(values);
    if (parsed.success) {
      return { values: parsed.data, errors: {} };
    }

    const errors = {} as FieldErrors<z.infer<T>>;
    for (const issue of parsed.error.issues) {
      const key = issue.path[0];
      if (typeof key === 'string' && !(key in errors)) {
        Object.assign(errors, {
          [key]: { type: issue.code, message: issue.message },
        });
      }
    }

    return { values: {}, errors };
  };
}
