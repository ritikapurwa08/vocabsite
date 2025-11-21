import { mutation, query } from "./_generated/server";
import { v } from "convex/values";

// Get all words
export const getAllWords = query({
  handler: async (ctx) => {
    return await ctx.db.query("words").collect();
  },
});

// Get words by level
export const getWordsByLevel = query({
  args: { level: v.number() },
  handler: async (ctx, args) => {
    return await ctx.db
      .query("words")
      .withIndex("by_level", (q) => q.eq("level", args.level))
      .collect();
  },
});

// Get single word
export const getWord = query({
  args: { id: v.id("words") },
  handler: async (ctx, args) => {
    return await ctx.db.get(args.id);
  },
});

// Add new word
export const addWord = mutation({
  args: {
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
  },
  handler: async (ctx, args) => {
    return await ctx.db.insert("words", args);
  },
});

// Update word
export const updateWord = mutation({
  args: {
    id: v.id("words"),
    examples: v.optional(
      v.array(
        v.object({
          meaningUsed: v.string(),
          sentence: v.string(),
        })
      )
    ),
    description: v.optional(v.string()),
    mnemonic: v.optional(v.string()),
    rememberingPhrase: v.optional(v.string()),
    additionalNotes: v.optional(v.string()),
    level: v.optional(v.number()),
  },
  handler: async (ctx, args) => {
    const { id, ...updates } = args;
    await ctx.db.patch(id, updates);
  },
});

// Delete word
export const deleteWord = mutation({
  args: { id: v.id("words") },
  handler: async (ctx, args) => {
    await ctx.db.delete(args.id);
  },
});

// Search words
export const searchWords = query({
  args: { searchTerm: v.string() },
  handler: async (ctx, args) => {
    const allWords = await ctx.db.query("words").collect();
    return allWords.filter((word) =>
      word.spelling.toLowerCase().includes(args.searchTerm.toLowerCase())
    );
  },
});
// Quick level update mutation
export const updateWordLevel = mutation({
  args: {
    id: v.id("words"),
    level: v.number(),
  },
  handler: async (ctx, args) => {
    await ctx.db.patch(args.id, { level: args.level });
  },
});
