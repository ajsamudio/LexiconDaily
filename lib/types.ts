export type DailyWord = {
  word: string;
  phonetic: string;
  part_of_speech: string;
  definition: string;
  etymology: string;
  examples: string[];
  audio_url: string;
  date: string;
}

export type PushSubscriptionRecord = {
  endpoint: string;
  keys: {
    p256dh: string;
    auth: string;
  }
}
