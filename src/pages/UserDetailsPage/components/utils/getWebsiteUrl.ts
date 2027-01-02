export const getWebsiteUrl = (website: string) =>
  website.startsWith('http') ? website : `https://${website}`;
