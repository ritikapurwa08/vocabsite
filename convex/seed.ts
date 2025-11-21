import { mutation } from "./_generated/server";
import { v } from "convex/values";

export const seedWords = mutation({
  args: {
    words: v.array(
      v.object({
        spelling: v.string(),
        hindiMeaning: v.string(),
        websterMeaning: v.string(),
        level: v.number(),
        examples: v.array(
          v.object({
            meaningUsed: v.string(),
            sentence: v.string(),
          })
        ),
        description: v.string(),
        mnemonic: v.optional(v.string()),
        rememberingPhrase: v.optional(v.string()),
        additionalNotes: v.optional(v.string()),
      })
    ),
  },
  handler: async (ctx, args) => {
    const insertedIds = [];

    for (const word of args.words) {
      const id = await ctx.db.insert("words", word);
      insertedIds.push(id);
    }

    return {
      success: true,
      count: insertedIds.length,
      ids: insertedIds,
    };
  },
});

export const clearWords = mutation({
  handler: async (ctx) => {
    const words = await ctx.db.query("words").collect();
    for (const word of words) {
      await ctx.db.delete(word._id);
    }
    return { deleted: words.length };
  },
});
