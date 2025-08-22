export function uniqueArray(arr: any[]): any[] {
  return [...new Set(arr)];
}

export function flattenArray(arr: any[]): any[] {
  return arr.reduce((flat, toFlatten) => flat.concat(Array.isArray(toFlatten) ? flattenArray(toFlatten) : toFlatten), []);
}