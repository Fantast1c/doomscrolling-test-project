import { VideoPlayer } from './video';

const template = document.getElementById('video-card-template') as HTMLTemplateElement;

export interface VideoCard {
  element: HTMLElement;
  player: VideoPlayer;
}

export function createVideoCard(url: string, index: number): VideoCard {
  const clone = template.content.cloneNode(true) as DocumentFragment;
  const element = clone.querySelector('.video-card') as HTMLElement;
  const videoElement = clone.querySelector('video') as HTMLVideoElement;
  const clickLayer = clone.querySelector('.click-layer') as HTMLElement;

  const player = new VideoPlayer(videoElement);
  player.load(url, index < 2 ? 'auto' : 'metadata');
  clickLayer.onclick = () => player.toggle();

  return { element, player };
}

export function showError(container: HTMLElement, message: string): void {
  const error = document.createElement('div');
  error.className = 'error';
  error.textContent = message;
  container.appendChild(error);
}
