"use client";

import { useState } from "react";
import { useQuery, useMutation } from "convex/react";
import { api } from "@/convex/_generated/api";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { TestCard } from "@/components/test/test-card";
import { ScoreDisplay } from "@/components/test/score-display";
import { useRouter } from "next/navigation";
import { Target } from "lucide-react";

export default function TestPage() {
  const router = useRouter();
  const [selectedLevel, setSelectedLevel] = useState<number | null>(null);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [correctAnswers, setCorrectAnswers] = useState<string[]>([]);
  const [incorrectAnswers, setIncorrectAnswers] = useState<string[]>([]);
  const [isTestComplete, setIsTestComplete] = useState(false);

  const allWords = useQuery(api.words.getAllWords);
  const saveTestAttempt = useMutation(api.tests.saveTestAttempt);

  const levelWords = selectedLevel
    ? allWords?.filter((word) => word.level === selectedLevel)
    : [];

  const testWords = levelWords?.slice(0, 10); // Take 10 words for test

  const generateOptions = (correctAnswer: string) => {
    const otherAnswers = allWords
      ?.filter((w) => w.hindiMeaning !== correctAnswer)
      .map((w) => w.hindiMeaning)
      .sort(() => Math.random() - 0.5)
      .slice(0, 3);

    return [correctAnswer, ...(otherAnswers || [])].sort(
      () => Math.random() - 0.5
    );
  };

  const handleAnswer = (isCorrect: boolean, wordId: string) => {
    if (isCorrect) {
      setCorrectAnswers([...correctAnswers, wordId]);
    } else {
      setIncorrectAnswers([...incorrectAnswers, wordId]);
    }

    setTimeout(() => {
      if (currentQuestionIndex < (testWords?.length || 0) - 1) {
        setCurrentQuestionIndex(currentQuestionIndex + 1);
      } else {
        // Test complete
        finishTest();
      }
    }, 2000);
  };

  const finishTest = async () => {
    if (selectedLevel && testWords) {
      await saveTestAttempt({
        level: selectedLevel,
        score: (correctAnswers.length / testWords.length) * 100,
        totalQuestions: testWords.length,
        correctAnswers,
        incorrectAnswers,
      });
      setIsTestComplete(true);
    }
  };

  const resetTest = () => {
    setSelectedLevel(null);
    setCurrentQuestionIndex(0);
    setCorrectAnswers([]);
    setIncorrectAnswers([]);
    setIsTestComplete(false);
  };

  // Level Selection Screen
  if (!selectedLevel) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-12 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <Target className="h-16 w-16 mx-auto mb-4 text-primary" />
            <h1 className="text-4xl font-bold mb-2">Choose Your Level</h1>
            <p className="text-muted-foreground">
              Select a difficulty level to start your test
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-4">
            {[1, 2, 3, 4, 5].map((level) => {
              const count =
                allWords?.filter((w) => w.level === level).length || 0;
              return (
                <Card
                  key={level}
                  className="hover:shadow-lg transition-shadow cursor-pointer"
                  onClick={() => count > 0 && setSelectedLevel(level)}
                >
                  <CardHeader>
                    <CardTitle className="text-center text-2xl">
                      Level {level}
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="text-center">
                    <p className="text-3xl font-bold text-primary mb-2">
                      {count}
                    </p>
                    <p className="text-sm text-muted-foreground mb-4">
                      words available
                    </p>
                    <Button className="w-full" disabled={count === 0}>
                      Start Test
                    </Button>
                  </CardContent>
                </Card>
              );
            })}
          </div>

          <div className="text-center mt-8">
            <Button variant="outline" onClick={() => router.push("/")}>
              Back to Home
            </Button>
          </div>
        </div>
      </div>
    );
  }

  // Test Complete Screen
  if (isTestComplete && testWords) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-12 px-4">
        <ScoreDisplay
          score={correctAnswers.length}
          total={testWords.length}
          correctAnswers={correctAnswers}
          incorrectAnswers={incorrectAnswers}
          onRetry={resetTest}
          onHome={() => router.push("/")}
        />
      </div>
    );
  }

  // Test in Progress
  const currentWord = testWords?.[currentQuestionIndex];
  if (!currentWord) return null;

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-12 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Progress Bar */}
        <div className="mb-8">
          <div className="flex justify-between text-sm text-muted-foreground mb-2">
            <span>
              Question {currentQuestionIndex + 1} of {testWords?.length}
            </span>
            <span>Level {selectedLevel}</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div
              className="bg-primary h-2 rounded-full transition-all"
              style={{
                width: `${
                  ((currentQuestionIndex + 1) / (testWords?.length || 1)) * 100
                }%`,
              }}
            />
          </div>
        </div>

        {/* Test Card */}
        <TestCard
          word={currentWord}
          options={generateOptions(currentWord.hindiMeaning)}
          onAnswer={handleAnswer}
        />
      </div>
    </div>
  );
}
