export const formatDate = (date: string | null | undefined) =>
  date ? new Date(date).toLocaleDateString() : 'Unknown';
