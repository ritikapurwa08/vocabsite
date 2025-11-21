import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";

export default defineSchema({
  // Main vocabulary table with examples and description
  words: defineTable({
    spelling: v.string(),
    hindiMeaning: v.string(),
    websterMeaning: v.string(),
    level: v.number(), // 1-5 (1 = very common, 5 = very rare/formal)
    examples: v.array(
      v.object({
        meaningUsed: v.string(),
        sentence: v.string(),
      })
    ),
    description: v.string(), // Additional facts or uncommon usage notes
    mnemonic: v.optional(v.string()),
    rememberingPhrase: v.optional(v.string()),
    additionalNotes: v.optional(v.string()),
  })
    .index("by_level", ["level"])
    .index("by_spelling", ["spelling"]),

  // Test attempts and scores
  testAttempts: defineTable({
    level: v.number(),
    score: v.number(),
    totalQuestions: v.number(),
    correctAnswers: v.array(v.string()),
    incorrectAnswers: v.array(v.string()),
    completedAt: v.number(),
  })
    .index("by_level", ["level"])
    .index("by_date", ["completedAt"]),

  // User progress tracking
  progress: defineTable({
    totalWordsLearned: v.number(),
    levelProgress: v.object({
      level1: v.number(),
      level2: v.number(),
      level3: v.number(),
      level4: v.number(),
      level5: v.number(),
    }),
    lastPracticed: v.number(),
  }),
});
