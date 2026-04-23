import { DailyWord } from "@/lib/types"
import { WORD_LIST, getTodaysWord } from "@/lib/words"

type DictPhonetic = { text?: string; audio?: string }
type DictDefinition = { definition: string; example?: string }
type DictMeaning = { partOfSpeech: string; definitions: DictDefinition[] }
type DictEntry = {
  word: string
  phonetics: DictPhonetic[]
  meanings: DictMeaning[]
  origin?: string
}

export async function fetchWordDefinition(
  word: string,
  date: string
): Promise<DailyWord | null> {
  try {
    const res = await fetch(
      `https://api.dictionaryapi.dev/api/v2/entries/en/${encodeURIComponent(word)}`,
      { next: { revalidate: 86400 } }
    )

    if (!res.ok) return null

    const data: DictEntry[] = await res.json()
    const entry = data[0]
    if (!entry) return null

    const phonetic =
      entry.phonetics.find((p) => p.text)?.text ?? ""
    const audio_url =
      entry.phonetics.find((p) => p.audio)?.audio ?? ""

    const firstMeaning = entry.meanings[0]
    const part_of_speech = firstMeaning?.partOfSpeech ?? ""
    const definition = firstMeaning?.definitions[0]?.definition ?? ""

    const examples: string[] = entry.meanings
      .flatMap((m) => m.definitions.map((d) => d.example).filter(Boolean))
      .slice(0, 3) as string[]

    return {
      word: entry.word,
      phonetic,
      part_of_speech,
      definition,
      etymology: entry.origin ?? "",
      examples,
      audio_url,
      date,
    }
  } catch {
    return null
  }
}

export async function fetchTodaysWordWithFallback(date: string): Promise<DailyWord> {
  const primary = getTodaysWord()
  const dayOfYear = Math.floor(
    (new Date().getTime() - new Date(new Date().getFullYear(), 0, 0).getTime()) / 86400000
  )

  for (let offset = 0; offset < WORD_LIST.length; offset++) {
    const candidate = WORD_LIST[(dayOfYear + offset) % WORD_LIST.length]
    const result = await fetchWordDefinition(candidate, date)
    if (result) return result
  }

  // Last-resort static fallback
  return {
    word: primary,
    phonetic: "",
    part_of_speech: "unknown",
    definition: "Definition temporarily unavailable.",
    etymology: "",
    examples: [],
    audio_url: "",
    date,
  }
}
