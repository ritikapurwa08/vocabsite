"use client";

import { useQuery } from "convex/react";
import { api } from "@/convex/_generated/api";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";
import {
  BookOpen,
  Target,
  TrendingUp,
  Award,
  Play,
  Library,
} from "lucide-react";

export default function HomePage() {
  const router = useRouter();
  const statistics = useQuery(api.tests.getStatistics);
  const progress = useQuery(api.userProgress.getProgress);
  const allWords = useQuery(api.words.getAllWords);

  const levelCounts = [1, 2, 3, 4, 5].map((level) => {
    return {
      level,
      count: allWords?.filter((word) => word.level === level).length || 0,
    };
  });

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800">
      {/* Hero Section */}
      <section className="py-12 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-5xl font-bold mb-4">Vocabulary Mastery</h1>
          <p className="text-xl text-muted-foreground mb-8">
            Master English vocabulary with personalized learning and practice
          </p>
          <div className="flex gap-4 justify-center">
            <Button size="lg" onClick={() => router.push("/test")}>
              <Play className="mr-2 h-5 w-5" />
              Start Test
            </Button>
            <Button
              size="lg"
              variant="outline"
              onClick={() => router.push("/vocabulary")}
            >
              <Library className="mr-2 h-5 w-5" />
              Browse Words
            </Button>
          </div>
        </div>
      </section>

      {/* Statistics Cards */}
      <section className="py-8 px-4">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-2xl font-semibold mb-6">Your Progress</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Total Words */}
            <Card>
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium">
                  Total Words
                </CardTitle>
                <BookOpen className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold">
                  {allWords?.length || 0}
                </div>
                <p className="text-xs text-muted-foreground mt-1">
                  in your library
                </p>
              </CardContent>
            </Card>

            {/* Total Tests */}
            <Card>
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium">
                  Tests Completed
                </CardTitle>
                <Target className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold">
                  {statistics?.totalTests || 0}
                </div>
                <p className="text-xs text-muted-foreground mt-1">
                  practice sessions
                </p>
              </CardContent>
            </Card>

            {/* Average Score */}
            <Card>
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium">
                  Average Score
                </CardTitle>
                <TrendingUp className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold">
                  {statistics?.averageScore
                    ? `${statistics.averageScore.toFixed(0)}%`
                    : "0%"}
                </div>
                <p className="text-xs text-muted-foreground mt-1">
                  across all levels
                </p>
              </CardContent>
            </Card>

            {/* Words Learned */}
            <Card>
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium">
                  Words Learned
                </CardTitle>
                <Award className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold">
                  {progress?.totalWordsLearned || 0}
                </div>
                <p className="text-xs text-muted-foreground mt-1">
                  mastered so far
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Level-wise Breakdown */}
      <section className="py-8 px-4">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-2xl font-semibold mb-6">Practice by Level</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-4">
            {levelCounts.map(({ level, count }) => {
              const levelStats = statistics?.levelStats.find(
                (s) => s.level === level
              );
              return (
                <Card
                  key={level}
                  className="hover:shadow-lg transition-shadow cursor-pointer"
                  onClick={() => router.push(`/practice/${level}`)}
                >
                  <CardHeader>
                    <CardTitle className="text-center">Level {level}</CardTitle>
                  </CardHeader>
                  <CardContent className="text-center space-y-2">
                    <div className="text-4xl font-bold text-primary">
                      {count}
                    </div>
                    <p className="text-sm text-muted-foreground">words</p>
                    {levelStats && levelStats.attempts > 0 && (
                      <div className="pt-2 border-t">
                        <p className="text-xs text-muted-foreground">
                          Avg: {levelStats.avgScore.toFixed(0)}%
                        </p>
                        <p className="text-xs text-muted-foreground">
                          {levelStats.attempts} tests
                        </p>
                      </div>
                    )}
                    <Button size="sm" className="w-full mt-2">
                      Practice
                    </Button>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Recent Activity */}
      <section className="py-8 px-4 pb-16">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-2xl font-semibold mb-6">Quick Actions</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <CardTitle className="text-lg">Add New Words</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-4">
                  Import new vocabulary or add words manually
                </p>
                <Button
                  className="w-full"
                  onClick={() => router.push("/vocabulary")}
                >
                  Manage Vocabulary
                </Button>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <CardTitle className="text-lg">Take a Test</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-4">
                  Choose a level and test your knowledge
                </p>
                <Button className="w-full" onClick={() => router.push("/test")}>
                  Start Testing
                </Button>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <CardTitle className="text-lg">View Progress</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-4">
                  Check your test history and performance
                </p>
                <Button
                  className="w-full"
                  variant="outline"
                  onClick={() => router.push("/progress")}
                >
                  See Progress
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </div>
  );
}
