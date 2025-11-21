import { mutation, query } from "./_generated/server";
import { v } from "convex/values";

// Get or create progress
export const getProgress = query({
  handler: async (ctx) => {
    const progress = await ctx.db.query("progress").first();
    if (!progress) {
      return {
        totalWordsLearned: 0,
        levelProgress: {
          level1: 0,
          level2: 0,
          level3: 0,
          level4: 0,
          level5: 0,
        },
        lastPracticed: Date.now(),
      };
    }
    return progress;
  },
});

// Update progress
export const updateProgress = mutation({
  args: {
    totalWordsLearned: v.number(),
    levelProgress: v.object({
      level1: v.number(),
      level2: v.number(),
      level3: v.number(),
      level4: v.number(),
      level5: v.number(),
    }),
  },
  handler: async (ctx, args) => {
    const existing = await ctx.db.query("progress").first();
    if (existing) {
      await ctx.db.patch(existing._id, {
        ...args,
        lastPracticed: Date.now(),
      });
    } else {
      await ctx.db.insert("progress", {
        ...args,
        lastPracticed: Date.now(),
      });
    }
  },
});
