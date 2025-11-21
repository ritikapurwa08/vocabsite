"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Button } from "@/components/ui/button";
import { CheckCircle, XCircle } from "lucide-react";

interface ScoreDisplayProps {
  score: number;
  total: number;
  correctAnswers: string[];
  incorrectAnswers: string[];
  onRetry: () => void;
  onHome: () => void;
}

export function ScoreDisplay({
  score,
  total,
  correctAnswers,
  incorrectAnswers,
  onRetry,
  onHome,
}: ScoreDisplayProps) {
  const percentage = (score / total) * 100;

  return (
    <Card className="w-full max-w-2xl mx-auto">
      <CardHeader>
        <CardTitle className="text-2xl text-center">Test Completed!</CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="text-center">
          <p className="text-6xl font-bold text-primary">
            {score}/{total}
          </p>
          <p className="text-muted-foreground mt-2">
            {percentage.toFixed(0)}% Correct
          </p>
        </div>

        <Progress value={percentage} className="h-3" />

        <div className="grid grid-cols-2 gap-4">
          <div className="flex items-center gap-2 p-4 bg-green-50 rounded-lg">
            <CheckCircle className="h-8 w-8 text-green-600" />
            <div>
              <p className="text-2xl font-bold">{correctAnswers.length}</p>
              <p className="text-sm text-muted-foreground">Correct</p>
            </div>
          </div>

          <div className="flex items-center gap-2 p-4 bg-red-50 rounded-lg">
            <XCircle className="h-8 w-8 text-red-600" />
            <div>
              <p className="text-2xl font-bold">{incorrectAnswers.length}</p>
              <p className="text-sm text-muted-foreground">Incorrect</p>
            </div>
          </div>
        </div>

        <div className="flex gap-3">
          <Button onClick={onRetry} variant="outline" className="flex-1">
            Retry Test
          </Button>
          <Button onClick={onHome} className="flex-1">
            Go Home
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
