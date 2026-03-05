export async function fetchVideos(): Promise<string[]> {
  const res = await fetch('/videos/videos.json');
  if (!res.ok) throw new Error('Failed to load videos.json');
  const files: string[] = await res.json();
  return files.map((file) => `/videos/${file}`);
}
