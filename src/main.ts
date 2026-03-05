import './css/style.css';
import { fetchVideos } from './api/fetchVideos';
import { createVideoObserver } from './js/observer';
import { setupKeyboardNavigation } from './js/navigation';
import { createVideoCard, showError } from './js/feed';

const feedElement = document.getElementById('feed')!;
const observer = createVideoObserver();
const cards: HTMLElement[] = [];

async function init(): Promise<void> {
  try {
    const videos = await fetchVideos();

    if (!videos.length) {
      showError(feedElement, 'No videos found in public/videos/');
      return;
    }

    videos.forEach((url, index) => {
      const card = createVideoCard(url, index);
      feedElement.appendChild(card.element);
      observer.observe(card.element);
      cards.push(card.element);
    });

    setupKeyboardNavigation(cards);
  } catch (err) {
    showError(feedElement, 'Error loading videos.');
  }
}

init();
