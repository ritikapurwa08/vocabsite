import { mutation, query } from "./_generated/server";
import { v } from "convex/values";

// Save test attempt
export const saveTestAttempt = mutation({
  args: {
    level: v.number(),
    score: v.number(),
    totalQuestions: v.number(),
    correctAnswers: v.array(v.string()),
    incorrectAnswers: v.array(v.string()),
  },
  handler: async (ctx, args) => {
    return await ctx.db.insert("testAttempts", {
      ...args,
      completedAt: Date.now(),
    });
  },
});

// Get test history
export const getTestHistory = query({
  args: { limit: v.optional(v.number()) },
  handler: async (ctx, args) => {
    const limit = args.limit ?? 50;
    return await ctx.db
      .query("testAttempts")
      .withIndex("by_date")
      .order("desc")
      .take(limit);
  },
});

// Get test history by level
export const getTestsByLevel = query({
  args: { level: v.number() },
  handler: async (ctx, args) => {
    return await ctx.db
      .query("testAttempts")
      .withIndex("by_level", (q) => q.eq("level", args.level))
      .collect();
  },
});

// Get statistics
export const getStatistics = query({
  handler: async (ctx) => {
    const attempts = await ctx.db.query("testAttempts").collect();
    const totalWords = await ctx.db.query("words").collect();

    return {
      totalTests: attempts.length,
      totalWords: totalWords.length,
      averageScore:
        attempts.length > 0
          ? attempts.reduce((sum, a) => sum + a.score, 0) / attempts.length
          : 0,
      levelStats: [1, 2, 3, 4, 5].map((level) => {
        const levelAttempts = attempts.filter((a) => a.level === level);
        return {
          level,
          attempts: levelAttempts.length,
          avgScore:
            levelAttempts.length > 0
              ? levelAttempts.reduce((sum, a) => sum + a.score, 0) /
                levelAttempts.length
              : 0,
        };
      }),
    };
  },
});
