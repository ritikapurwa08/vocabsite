"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Edit, Trash2, BookOpen, Info } from "lucide-react";
import { Doc } from "@/convex/_generated/dataModel";

interface WordCardProps {
  word: Doc<"words">;
  onEdit?: (word: Doc<"words">) => void;
  onDelete?: (id: string) => void;
}

export function WordCard({ word, onEdit, onDelete }: WordCardProps) {
  return (
    <Card className="hover:shadow-lg transition-shadow">
      <CardHeader>
        <div className="flex justify-between items-start">
          <CardTitle className="text-2xl font-bold">{word.spelling}</CardTitle>
          <Badge variant={word.level <= 2 ? "default" : "destructive"}>
            Level {word.level}
          </Badge>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Meanings */}
        <div>
          <p className="text-sm text-muted-foreground font-medium">
            Hindi Meaning
          </p>
          <p className="text-base">{word.hindiMeaning}</p>
        </div>

        <div>
          <p className="text-sm text-muted-foreground font-medium">
            Webster Meaning
          </p>
          <p className="text-base">{word.websterMeaning}</p>
        </div>

        {/* Description */}
        {word.description && (
          <div className="bg-amber-50 p-3 rounded-md border border-amber-200">
            <div className="flex items-start gap-2">
              <Info className="h-4 w-4 text-amber-600 mt-0.5 flex-shrink-0" />
              <div>
                <p className="text-sm font-medium text-amber-900">
                  Additional Info
                </p>
                <p className="text-sm text-amber-800 mt-1">
                  {word.description}
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Examples in Accordion */}
        {word.examples && word.examples.length > 0 && (
          <Accordion type="single" collapsible className="w-full">
            <AccordionItem value="examples" className="border rounded-md">
              <AccordionTrigger className="px-3 hover:no-underline">
                <div className="flex items-center gap-2">
                  <BookOpen className="h-4 w-4" />
                  <span className="text-sm font-medium">
                    Examples ({word.examples.length})
                  </span>
                </div>
              </AccordionTrigger>
              <AccordionContent className="px-3 pb-3">
                <div className="space-y-3">
                  {word.examples.map((example, index) => (
                    <div
                      key={index}
                      className="bg-blue-50 p-3 rounded-md border border-blue-200"
                    >
                      <p className="text-xs text-blue-600 font-semibold mb-1">
                        Meaning: {example.meaningUsed}
                      </p>
                      <p className="text-sm text-blue-900 italic">
                        {example.sentence}
                      </p>
                    </div>
                  ))}
                </div>
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        )}

        {/* Mnemonic */}
        {word.mnemonic && (
          <div className="bg-purple-50 p-3 rounded-md border border-purple-200">
            <p className="text-sm text-purple-600 font-medium mb-1">Mnemonic</p>
            <p className="text-sm text-purple-900">{word.mnemonic}</p>
          </div>
        )}

        {/* Remembering Phrase */}
        {word.rememberingPhrase && (
          <div className="bg-green-50 p-3 rounded-md border border-green-200">
            <p className="text-sm text-green-600 font-medium mb-1">
              Remembering Phrase
            </p>
            <p className="text-sm text-green-900">{word.rememberingPhrase}</p>
          </div>
        )}

        {/* Additional Notes */}
        {word.additionalNotes && (
          <div className="bg-gray-50 p-3 rounded-md border border-gray-200">
            <p className="text-sm text-gray-600 font-medium mb-1">Notes</p>
            <p className="text-sm text-gray-900">{word.additionalNotes}</p>
          </div>
        )}

        {/* Action Buttons */}
        <div className="flex gap-2 pt-2">
          {onEdit && (
            <Button size="sm" variant="outline" onClick={() => onEdit(word)}>
              <Edit className="h-4 w-4 mr-1" />
              Edit
            </Button>
          )}
          {onDelete && (
            <Button
              size="sm"
              variant="destructive"
              onClick={() => onDelete(word._id)}
            >
              <Trash2 className="h-4 w-4 mr-1" />
              Delete
            </Button>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
