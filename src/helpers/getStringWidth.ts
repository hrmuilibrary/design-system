/** Width in pixels of `text` rendered in Arial at `fontSize`. */
export const getStringWidth = (text: string, fontSize: number): number => {
  const context = document.createElement('canvas').getContext('2d');
  if (!context) {
    return 0;
  }
  context.font = `${fontSize}px Arial`;
  return context.measureText(text).width;
};
