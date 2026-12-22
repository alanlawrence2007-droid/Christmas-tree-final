export type TreeTheme = 'classic' | 'gold' | 'winter' | 'candy' | 'midnight';
export type Gift = { id: string; sender: string; anonymous: boolean; message: string; wrap: string; createdAt: string; opened: boolean };
export type Tree = { id: string; username: string; ownerName: string; welcome: string; theme: TreeTheme; unlockDate: string; gifts: Gift[]; createdAt: string };
