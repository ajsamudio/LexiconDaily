"use client"

import { DailyWord } from "@/lib/types"
import ThemeToggle from "@/components/ThemeToggle"

export default function WordCard({ word }: { word: DailyWord }) {
  return (
    <div className="relative min-h-screen flex items-center justify-center p-4 overflow-hidden bg-stone-50 dark:bg-stone-950">

      {/* Green ambient blur */}
      <div
        aria-hidden
        className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2
          w-[600px] h-[600px] rounded-full
          bg-emerald-500/[0.18] dark:bg-emerald-500/[0.14]
          blur-[100px]"
      />

      {/* Theme toggle — top right */}
      <div className="absolute top-4 right-4 z-10">
        <ThemeToggle />
      </div>

      <div className="relative max-w-lg w-full z-10">
        <p className="text-stone-400 dark:text-stone-500 text-xs uppercase tracking-widest mb-5 text-center">
          Word of the Day
        </p>

        <div className="bg-white dark:bg-stone-900 rounded-2xl p-8 border border-stone-200 dark:border-stone-800 shadow-sm">

          {/* 1. Word */}
          <h1 className="text-4xl font-bold text-stone-900 dark:text-white tracking-tight mb-4">
            {word.word}
          </h1>

          {/* 2. Definition */}
          <p className="text-stone-700 dark:text-stone-200 text-lg leading-relaxed mb-5">
            {word.definition}
          </p>

          {/* 3. Part of speech */}
          {word.part_of_speech && (
            <div className="mb-4">
              <span className="text-amber-600 dark:text-amber-500 text-xs uppercase tracking-wider font-semibold px-2.5 py-1 bg-amber-50 dark:bg-amber-500/10 rounded-full border border-amber-200 dark:border-amber-500/20">
                {word.part_of_speech}
              </span>
            </div>
          )}

          {/* 4. Phonetic + audio */}
          {word.phonetic && (
            <div className="flex items-center gap-3 mb-5">
              <span className="text-stone-500 dark:text-stone-400 text-sm font-mono">
                {word.phonetic}
              </span>
              {word.audio_url && (
                <button
                  onClick={() => new Audio(word.audio_url).play()}
                  aria-label="Play pronunciation"
                  className="text-stone-400 hover:text-emerald-500 dark:hover:text-emerald-400 transition-colors text-xs flex items-center gap-1"
                >
                  <span>▶</span> listen
                </button>
              )}
            </div>
          )}

          {/* 5. Etymology */}
          {word.etymology && (
            <div className="border-t border-stone-100 dark:border-stone-800 pt-5 mb-5">
              <p className="text-stone-400 dark:text-stone-500 text-xs uppercase tracking-widest mb-2">
                Origin
              </p>
              <p className="text-stone-500 dark:text-stone-400 text-sm leading-relaxed">
                {word.etymology}
              </p>
            </div>
          )}

          {/* Examples */}
          {word.examples.length > 0 && (
            <div className="border-t border-stone-100 dark:border-stone-800 pt-5">
              <p className="text-stone-400 dark:text-stone-500 text-xs uppercase tracking-widest mb-3">
                Examples
              </p>
              <ul className="space-y-2">
                {word.examples.map((ex, i) => (
                  <li key={i} className="text-stone-500 dark:text-stone-400 text-sm italic leading-relaxed">
                    &ldquo;{ex}&rdquo;
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        <p className="text-stone-400 dark:text-stone-700 text-xs text-center mt-5">
          {new Date(word.date + "T12:00:00").toLocaleDateString("en-US", {
            weekday: "long",
            year: "numeric",
            month: "long",
            day: "numeric",
          })}
        </p>
      </div>
    </div>
  )
}
