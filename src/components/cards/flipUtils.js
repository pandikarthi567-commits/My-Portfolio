// Elements INSIDE a FlipCard (links, buttons) must not trigger the card's
// drag / flip handlers. Spread these props onto them: <a {...stopFlip}>
export const stopFlip = {
  onPointerDown: (e) => e.stopPropagation(),
  onPointerUp: (e) => e.stopPropagation(),
  onClick: (e) => e.stopPropagation(),
  onKeyDown: (e) => e.stopPropagation(),
};
