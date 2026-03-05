export function setupKeyboardNavigation(cards: HTMLElement[]): () => void {
  let currentIndex = 0;

  const handler = (e: KeyboardEvent) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      currentIndex = (currentIndex + 1) % cards.length;
      cards[currentIndex].scrollIntoView({ behavior: 'smooth' });
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      currentIndex = (currentIndex - 1 + cards.length) % cards.length;
      cards[currentIndex].scrollIntoView({ behavior: 'smooth' });
    }
  };

  document.addEventListener('keydown', handler);
  return () => document.removeEventListener('keydown', handler);
}
