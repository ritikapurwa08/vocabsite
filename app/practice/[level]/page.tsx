"use client";

import { use } from "react"; // Import use from React
import { useQuery } from "convex/react";
import { api } from "@/convex/_generated/api";
import { WordCard } from "@/components/vocabulary/word-card";
import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";
import { ArrowLeft } from "lucide-react";

export default function PracticeLevelPage({
  params,
}: {
  params: Promise<{ level: string }>; // Update type to Promise
}) {
  const router = useRouter();

  // Unwrap params using React.use()
  const { level: levelString } = use(params);
  const level = parseInt(levelString);

  const words = useQuery(api.words.getWordsByLevel, { level });

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-8 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center gap-4 mb-8">
          <Button variant="ghost" size="icon" onClick={() => router.push("/")}>
            <ArrowLeft className="h-4 w-4" />
          </Button>
          <div>
            <h1 className="text-4xl font-bold">Level {level} Practice</h1>
            <p className="text-muted-foreground">
              {words?.length || 0} words to practice
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {words?.map((word) => (
            <WordCard key={word._id} word={word} />
          ))}
        </div>

        {words?.length === 0 && (
          <div className="text-center py-12">
            <p className="text-muted-foreground">
              No words available for this level
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
