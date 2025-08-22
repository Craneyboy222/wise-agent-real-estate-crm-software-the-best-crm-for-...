export type Role = 'Owner' | 'Editor' | 'Viewer';
export function canAccess(role: Role, area: 'admin'|'dashboard'): boolean {
  if (area === 'admin') return role === 'Owner';
  if (area === 'dashboard') return role === 'Owner' || role === 'Editor' || role === 'Viewer';
  return false;
}
