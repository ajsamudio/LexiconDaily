import { fetchTodaysWordWithFallback } from "@/lib/dictionary"
import WordCard from "@/components/WordCard"

export default async function Home() {
  const date = new Date().toISOString().split("T")[0]
  const word = await fetchTodaysWordWithFallback(date)

  return <WordCard word={word} />
}
