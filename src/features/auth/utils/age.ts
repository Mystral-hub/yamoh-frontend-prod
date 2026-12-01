export function isAtLeast21(
  dateOfBirth: string,
  currentDate = new Date(),
): boolean {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(dateOfBirth)) return false;

  const birthDate = new Date(`${dateOfBirth}T00:00:00.000Z`);
  if (
    Number.isNaN(birthDate.getTime()) ||
    birthDate.toISOString().slice(0, 10) !== dateOfBirth
  ) {
    return false;
  }

  const age = currentDate.getUTCFullYear() - birthDate.getUTCFullYear();
  if (age !== 21) return age > 21;

  const currentMonth = currentDate.getUTCMonth();
  const birthMonth = birthDate.getUTCMonth();
  return (
    currentMonth > birthMonth ||
    (currentMonth === birthMonth &&
      currentDate.getUTCDate() >= birthDate.getUTCDate())
  );
}

export function maximumDateOfBirth(currentDate = new Date()): string {
  const year = currentDate.getUTCFullYear() - 21;
  const month = currentDate.getUTCMonth();
  const day = Math.min(
    currentDate.getUTCDate(),
    new Date(Date.UTC(year, month + 1, 0)).getUTCDate(),
  );

  return `${year}-${String(month + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
}
