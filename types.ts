
export interface ManifestoItem {
  id: number;
  text: string;
}

export interface FeedbackData {
  name: string;
  message: string;
}

export interface FrameConfig {
  userImage: string | null;
  userName: string;
  zoom: number;
  offsetX: number;
  offsetY: number;
}
