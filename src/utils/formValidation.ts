export function validateText(
  value: string,
  minLength: number,
  maxLength: number,
  fieldName: string
): string {
  const trimmed = value.trim();

  if (!trimmed) {
    return `${fieldName} es obligatorio.`;
  }

  if (trimmed.length < minLength) {
    return `${fieldName} debe tener al menos ${minLength} caracteres.`;
  }

  if (trimmed.length > maxLength) {
    return `${fieldName} debe tener máximo ${maxLength} caracteres.`;
  }

  return '';
}

export function validateUrl(value: string): string {
  const trimmed = value.trim();

  if (!trimmed) {
    return 'El enlace es obligatorio.';
  }

  try {
    const url = new URL(trimmed);
    if (url.protocol !== 'http:' && url.protocol !== 'https:') {
      return 'Introduce una URL válida (http o https).';
    }
  } catch {
    return 'Introduce una URL válida.';
  }

  return '';
}
