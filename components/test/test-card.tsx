"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { Doc } from "@/convex/_generated/dataModel";

interface TestCardProps {
  word: Doc<"words">;
  options: string[];
  onAnswer: (isCorrect: boolean, wordId: string) => void;
}

export function TestCard({ word, options, onAnswer }: TestCardProps) {
  const [selectedAnswer, setSelectedAnswer] = useState<string>("");
  const [answered, setAnswered] = useState(false);

  const handleSubmit = () => {
    const isCorrect = selectedAnswer === word.hindiMeaning;
    setAnswered(true);
    onAnswer(isCorrect, word._id);
  };

  return (
    <Card className="w-full max-w-2xl mx-auto">
      <CardHeader>
        <CardTitle className="text-3xl text-center">{word.spelling}</CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        <div>
          <p className="text-sm text-muted-foreground mb-3">
            Select the correct Hindi meaning:
          </p>
          <RadioGroup
            value={selectedAnswer}
            onValueChange={setSelectedAnswer}
            disabled={answered}
          >
            {options.map((option, index) => (
              <div
                key={index}
                className={`flex items-center space-x-2 p-3 rounded-md border ${
                  answered
                    ? option === word.hindiMeaning
                      ? "bg-green-50 border-green-500"
                      : option === selectedAnswer
                        ? "bg-red-50 border-red-500"
                        : ""
                    : "hover:bg-gray-50"
                }`}
              >
                <RadioGroupItem value={option} id={`option-${index}`} />
                <Label
                  htmlFor={`option-${index}`}
                  className="flex-1 cursor-pointer"
                >
                  {option}
                </Label>
              </div>
            ))}
          </RadioGroup>
        </div>

        {!answered && (
          <Button
            onClick={handleSubmit}
            disabled={!selectedAnswer}
            className="w-full"
          >
            Submit Answer
          </Button>
        )}

        {answered && (
          <div className="space-y-2">
            <p className="text-sm font-medium">Webster Meaning:</p>
            <p className="text-sm text-muted-foreground">
              {word.websterMeaning}
            </p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
