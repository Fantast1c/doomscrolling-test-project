export class VideoPlayer {
  private video: HTMLVideoElement;

  constructor(video: HTMLVideoElement) {
    this.video = video;
    this.video.muted = true;
    this.video.loop = true;
    this.video.playsInline = true;
  }

  load(url: string, preload: 'auto' | 'metadata' = 'metadata'): void {
    this.video.preload = preload;
    this.video.src = url;
  }

  play(): void {
    if (this.video.paused) {
      this.video.play().catch(() => {});
    }
  }

  pause(): void {
    if (!this.video.paused) {
      this.video.pause();
    }
  }

  toggle(): void {
    this.video.paused ? this.play() : this.pause();
  }

  get element(): HTMLVideoElement {
    return this.video;
  }
}
