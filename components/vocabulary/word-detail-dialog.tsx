"use client";

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Edit, BookOpen, Info } from "lucide-react";
import { Doc } from "@/convex/_generated/dataModel";

interface WordDetailDialogProps {
  word: Doc<"words"> | null;
  open: boolean;
  onClose: () => void;
  onEdit: (word: Doc<"words">) => void;
}

export function WordDetailDialog({
  word,
  open,
  onClose,
  onEdit,
}: WordDetailDialogProps) {
  if (!word) return null;

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <div className="flex items-center justify-between">
            <DialogTitle className="text-3xl font-bold">
              {word.spelling}
            </DialogTitle>
            <Badge variant={word.level <= 2 ? "default" : "destructive"}>
              Level {word.level}
            </Badge>
          </div>
        </DialogHeader>

        <div className="space-y-6">
          {/* Meanings Section */}
          <div className="space-y-4">
            <div>
              <h3 className="text-sm font-semibold text-muted-foreground mb-2">
                Hindi Meaning
              </h3>
              <p className="text-lg">{word.hindiMeaning}</p>
            </div>

            <div>
              <h3 className="text-sm font-semibold text-muted-foreground mb-2">
                Webster Meaning
              </h3>
              <p className="text-lg">{word.websterMeaning}</p>
            </div>
          </div>

          <Separator />

          {/* Description */}
          {word.description && (
            <>
              <div className="bg-amber-50 p-4 rounded-lg border border-amber-200">
                <div className="flex items-start gap-3">
                  <Info className="h-5 w-5 text-amber-600 mt-0.5 flex-shrink-0" />
                  <div>
                    <h3 className="text-sm font-semibold text-amber-900 mb-2">
                      Additional Information
                    </h3>
                    <p className="text-sm text-amber-800">{word.description}</p>
                  </div>
                </div>
              </div>
              <Separator />
            </>
          )}

          {/* Examples */}
          {word.examples && word.examples.length > 0 && (
            <>
              <div>
                <div className="flex items-center gap-2 mb-4">
                  <BookOpen className="h-5 w-5" />
                  <h3 className="text-lg font-semibold">
                    Examples ({word.examples.length})
                  </h3>
                </div>
                <div className="space-y-3">
                  {word.examples.map((example, index) => (
                    <div
                      key={index}
                      className="bg-blue-50 p-4 rounded-lg border border-blue-200"
                    >
                      <p className="text-xs text-blue-600 font-semibold mb-2">
                        {example.meaningUsed}
                      </p>
                      <p className="text-sm text-blue-900 italic">
                        {example.sentence}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
              <Separator />
            </>
          )}

          {/* Learning Aids */}
          {(word.mnemonic ||
            word.rememberingPhrase ||
            word.additionalNotes) && (
            <div className="space-y-3">
              <h3 className="text-lg font-semibold">Learning Aids</h3>

              {word.mnemonic && (
                <div className="bg-purple-50 p-4 rounded-lg border border-purple-200">
                  <p className="text-sm text-purple-600 font-semibold mb-1">
                    Mnemonic
                  </p>
                  <p className="text-sm text-purple-900">{word.mnemonic}</p>
                </div>
              )}

              {word.rememberingPhrase && (
                <div className="bg-green-50 p-4 rounded-lg border border-green-200">
                  <p className="text-sm text-green-600 font-semibold mb-1">
                    Remembering Phrase
                  </p>
                  <p className="text-sm text-green-900">
                    {word.rememberingPhrase}
                  </p>
                </div>
              )}

              {word.additionalNotes && (
                <div className="bg-gray-50 p-4 rounded-lg border border-gray-200">
                  <p className="text-sm text-gray-600 font-semibold mb-1">
                    Additional Notes
                  </p>
                  <p className="text-sm text-gray-900">
                    {word.additionalNotes}
                  </p>
                </div>
              )}
            </div>
          )}
        </div>

        <DialogFooter className="gap-2">
          <Button variant="outline" onClick={onClose}>
            Close
          </Button>
          <Button onClick={() => onEdit(word)}>
            <Edit className="h-4 w-4 mr-2" />
            Edit Details
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
