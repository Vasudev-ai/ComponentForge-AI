export interface Component {
  id: string;
  name: string;
  prompt: string;
  creatorId: string;
  creatorName: string;
  creatorAvatar: string;
  previewUrl: string;
  likes: number;
  remixes: number;
  tags: string[];
  dataAiHint?: string;
  code: string;
  techStack: string;
  createdAt: string;
}
