const SPECIAL_SIGN_LABELS = {
  c_cedilha: 'Ç',
  brincar_jogar: 'Brincar / Jogar',
  com_licenca: 'Com Licença',
};

export function formatSignLabel(rawLabel) {
  if (!rawLabel || rawLabel === '--' || rawLabel === 'Aguardando...' || rawLabel === 'Desconhecido') {
    return rawLabel;
  }

  const trimmed = String(rawLabel).trim();
  const lower = trimmed.toLowerCase();

  if (SPECIAL_SIGN_LABELS[lower]) {
    return SPECIAL_SIGN_LABELS[lower];
  }

  if (trimmed.length === 1) {
    return trimmed.toUpperCase();
  }

  return trimmed
    .split('_')
    .filter(Boolean)
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
    .join(' ');
}
