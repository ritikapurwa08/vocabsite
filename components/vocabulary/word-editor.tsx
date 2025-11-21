"use client";

import { useState, useEffect } from "react";
import { useMutation } from "convex/react";
import { api } from "@/convex/_generated/api";
import { Doc } from "@/convex/_generated/dataModel";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { Plus, X } from "lucide-react";

interface WordEditorProps {
  word?: Doc<"words"> | null;
  open: boolean;
  onClose: () => void;
}

interface Example {
  meaningUsed: string;
  sentence: string;
}

export function WordEditor({ word, open, onClose }: WordEditorProps) {
  const updateWord = useMutation(api.words.updateWord);
  const addWord = useMutation(api.words.addWord);

  const [formData, setFormData] = useState({
    spelling: "",
    hindiMeaning: "",
    websterMeaning: "",
    level: 1,
    description: "",
    mnemonic: "",
    rememberingPhrase: "",
    additionalNotes: "",
  });

  const [examples, setExamples] = useState<Example[]>([
    { meaningUsed: "", sentence: "" },
  ]);

  // Populate form when word changes (deferred to avoid synchronous setState in effect)
  useEffect(() => {
    let timerId: number | undefined;

    if (word) {
      timerId = window.setTimeout(() => {
        setFormData({
          spelling: word.spelling,
          hindiMeaning: word.hindiMeaning,
          websterMeaning: word.websterMeaning,
          level: word.level,
          description: word.description,
          mnemonic: word.mnemonic || "",
          rememberingPhrase: word.rememberingPhrase || "",
          additionalNotes: word.additionalNotes || "",
        });
        setExamples(
          word.examples && word.examples.length > 0
            ? word.examples
            : [{ meaningUsed: "", sentence: "" }]
        );
      }, 0);
    } else {
      // Reset for new word
      timerId = window.setTimeout(() => {
        setFormData({
          spelling: "",
          hindiMeaning: "",
          websterMeaning: "",
          level: 1,
          description: "",
          mnemonic: "",
          rememberingPhrase: "",
          additionalNotes: "",
        });
        setExamples([{ meaningUsed: "", sentence: "" }]);
      }, 0);
    }

    return () => {
      if (timerId !== undefined) {
        clearTimeout(timerId);
      }
    };
  }, [word, open]);

  const addExample = () => {
    setExamples([...examples, { meaningUsed: "", sentence: "" }]);
  };

  const removeExample = (index: number) => {
    setExamples(examples.filter((_, i) => i !== index));
  };

  const updateExample = (
    index: number,
    field: keyof Example,
    value: string
  ) => {
    const updated = [...examples];
    updated[index][field] = value;
    setExamples(updated);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const validExamples = examples.filter(
      (ex) => ex.meaningUsed.trim() && ex.sentence.trim()
    );

    if (word) {
      // Update existing word (no spelling/meanings update)
      await updateWord({
        id: word._id,
        description: formData.description,
        examples: validExamples,
        mnemonic: formData.mnemonic,
        rememberingPhrase: formData.rememberingPhrase,
        additionalNotes: formData.additionalNotes,
        level: formData.level,
      });
    } else {
      // Add new word (all fields required)
      await addWord({
        ...formData,
        examples: validExamples,
      });
    }

    onClose();
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>
            {word ? `Edit: ${word.spelling}` : "Add New Word"}
          </DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Show spelling/meanings only for new words */}
          {!word && (
            <>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="spelling">Spelling *</Label>
                  <Input
                    id="spelling"
                    value={formData.spelling}
                    onChange={(e) =>
                      setFormData({ ...formData, spelling: e.target.value })
                    }
                    required
                  />
                </div>

                <div>
                  <Label htmlFor="level">Level *</Label>
                  <Select
                    value={formData.level.toString()}
                    onValueChange={(value) =>
                      setFormData({ ...formData, level: parseInt(value) })
                    }
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="1">Level 1</SelectItem>
                      <SelectItem value="2">Level 2</SelectItem>
                      <SelectItem value="3">Level 3</SelectItem>
                      <SelectItem value="4">Level 4</SelectItem>
                      <SelectItem value="5">Level 5</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div>
                <Label htmlFor="hindiMeaning">Hindi Meaning *</Label>
                <Input
                  id="hindiMeaning"
                  value={formData.hindiMeaning}
                  onChange={(e) =>
                    setFormData({ ...formData, hindiMeaning: e.target.value })
                  }
                  required
                />
              </div>

              <div>
                <Label htmlFor="websterMeaning">Webster Meaning *</Label>
                <Textarea
                  id="websterMeaning"
                  value={formData.websterMeaning}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      websterMeaning: e.target.value,
                    })
                  }
                  required
                />
              </div>
            </>
          )}

          {/* Level selector for editing existing words */}
          {word && (
            <div>
              <Label htmlFor="level">Level</Label>
              <Select
                value={formData.level.toString()}
                onValueChange={(value) =>
                  setFormData({ ...formData, level: parseInt(value) })
                }
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="1">Level 1 - Very Common</SelectItem>
                  <SelectItem value="2">Level 2 - Common</SelectItem>
                  <SelectItem value="3">Level 3 - Moderate</SelectItem>
                  <SelectItem value="4">Level 4 - Rare</SelectItem>
                  <SelectItem value="5">Level 5 - Very Rare</SelectItem>
                </SelectContent>
              </Select>
            </div>
          )}

          <div>
            <Label htmlFor="description">Description *</Label>
            <Textarea
              id="description"
              value={formData.description}
              onChange={(e) =>
                setFormData({ ...formData, description: e.target.value })
              }
              placeholder="Synonyms, antonyms, usage notes..."
              required
            />
          </div>

          {/* Examples Section */}
          <div className="space-y-3">
            <div className="flex justify-between items-center">
              <Label>Examples</Label>
              <Button
                type="button"
                size="sm"
                variant="outline"
                onClick={addExample}
              >
                <Plus className="h-4 w-4 mr-1" />
                Add
              </Button>
            </div>

            {examples.map((example, index) => (
              <div
                key={index}
                className="border rounded-lg p-3 space-y-2 bg-gray-50"
              >
                <div className="flex justify-between items-center">
                  <span className="text-sm font-medium">
                    Example {index + 1}
                  </span>
                  {examples.length > 1 && (
                    <Button
                      type="button"
                      size="sm"
                      variant="ghost"
                      onClick={() => removeExample(index)}
                    >
                      <X className="h-4 w-4" />
                    </Button>
                  )}
                </div>

                <div>
                  <Label className="text-xs">Meaning Used</Label>
                  <Input
                    value={example.meaningUsed}
                    onChange={(e) =>
                      updateExample(index, "meaningUsed", e.target.value)
                    }
                    placeholder="Specific meaning"
                  />
                </div>

                <div>
                  <Label className="text-xs">Sentence</Label>
                  <Textarea
                    value={example.sentence}
                    onChange={(e) =>
                      updateExample(index, "sentence", e.target.value)
                    }
                    placeholder="Example sentence"
                    rows={2}
                  />
                </div>
              </div>
            ))}
          </div>

          <div>
            <Label htmlFor="mnemonic">Mnemonic</Label>
            <Textarea
              id="mnemonic"
              value={formData.mnemonic}
              onChange={(e) =>
                setFormData({ ...formData, mnemonic: e.target.value })
              }
            />
          </div>

          <div>
            <Label htmlFor="rememberingPhrase">Remembering Phrase</Label>
            <Textarea
              id="rememberingPhrase"
              value={formData.rememberingPhrase}
              onChange={(e) =>
                setFormData({ ...formData, rememberingPhrase: e.target.value })
              }
            />
          </div>

          <div>
            <Label htmlFor="additionalNotes">Additional Notes</Label>
            <Textarea
              id="additionalNotes"
              value={formData.additionalNotes}
              onChange={(e) =>
                setFormData({ ...formData, additionalNotes: e.target.value })
              }
            />
          </div>

          <DialogFooter>
            <Button type="button" variant="outline" onClick={onClose}>
              Cancel
            </Button>
            <Button type="submit">{word ? "Update" : "Add"}</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
