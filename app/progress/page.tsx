"use client";

import { useQuery } from "convex/react";
import { api } from "@/convex/_generated/api";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";
import { ArrowLeft, Calendar, Target, TrendingUp } from "lucide-react";

export default function ProgressPage() {
  const router = useRouter();
  const testHistory = useQuery(api.tests.getTestHistory, { limit: 20 });
  const statistics = useQuery(api.tests.getStatistics);

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-8 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center gap-4 mb-8">
          <Button variant="ghost" size="icon" onClick={() => router.push("/")}>
            <ArrowLeft className="h-4 w-4" />
          </Button>
          <h1 className="text-4xl font-bold">Your Progress</h1>
        </div>

        {/* Overall Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium">Total Tests</CardTitle>
              <Target className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold">
                {statistics?.totalTests || 0}
              </div>
            </CardContent>
          </Card>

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
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium">Total Words</CardTitle>
              <Calendar className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold">
                {statistics?.totalWords || 0}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Level Performance */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle>Performance by Level</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {statistics?.levelStats.map((stat) => (
                <div key={stat.level} className="flex items-center gap-4">
                  <div className="w-24 font-medium">Level {stat.level}</div>
                  <div className="flex-1">
                    <div className="flex justify-between text-sm mb-1">
                      <span>{stat.attempts} attempts</span>
                      <span>{stat.avgScore.toFixed(0)}%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div
                        className="bg-primary h-2 rounded-full"
                        style={{ width: `${stat.avgScore}%` }}
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Test History */}
        <Card>
          <CardHeader>
            <CardTitle>Recent Test History</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {testHistory?.map((test) => (
                <div
                  key={test._id}
                  className="flex justify-between items-center p-3 border rounded-lg"
                >
                  <div>
                    <p className="font-medium">Level {test.level}</p>
                    <p className="text-sm text-muted-foreground">
                      {new Date(test.completedAt).toLocaleDateString()}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-2xl font-bold">
                      {test.score.toFixed(0)}%
                    </p>
                    <p className="text-sm text-muted-foreground">
                      {test.correctAnswers.length}/{test.totalQuestions}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
