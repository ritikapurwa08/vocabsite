"use client";

import { useState } from "react";
import { useQuery, useMutation } from "convex/react";
import { api } from "@/convex/_generated/api";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Search, Eye, Trash2, Plus } from "lucide-react";
import { Doc } from "@/convex/_generated/dataModel";

import { WordEditor } from "@/components/vocabulary/word-editor";
import { WordDetailDialog } from "@/components/vocabulary/word-detail-dialog";

export default function VocabularyPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedLevel, setSelectedLevel] = useState<string>("all");
  const [viewingWord, setViewingWord] = useState<Doc<"words"> | null>(null);
  const [editingWord, setEditingWord] = useState<Doc<"words"> | null>(null);
  const [isDetailOpen, setIsDetailOpen] = useState(false);
  const [isEditorOpen, setIsEditorOpen] = useState(false);

  const allWords = useQuery(api.words.getAllWords);
  const updateWordLevel = useMutation(api.words.updateWordLevel);
  const deleteWordMutation = useMutation(api.words.deleteWord);

  const filteredWords = allWords?.filter((word) => {
    const matchesSearch = word.spelling
      .toLowerCase()
      .includes(searchTerm.toLowerCase());
    const matchesLevel =
      selectedLevel === "all" || word.level === parseInt(selectedLevel);
    return matchesSearch && matchesLevel;
  });

  const handleLevelChange = async (wordId: string, newLevel: number) => {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    await updateWordLevel({ id: wordId as any, level: newLevel });
  };

  const handleViewDetails = (word: Doc<"words">) => {
    setViewingWord(word);
    setIsDetailOpen(true);
  };

  const handleEdit = (word: Doc<"words">) => {
    setEditingWord(word);
    setIsEditorOpen(true);
  };

  const handleDelete = async (id: string) => {
    if (confirm("Are you sure you want to delete this word?")) {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      await deleteWordMutation({ id: id as any });
    }
  };

  const handleAddNew = () => {
    setEditingWord(null);
    setIsEditorOpen(true);
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-8 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-4xl font-bold mb-2">Vocabulary Library</h1>
            <p className="text-muted-foreground">
              {filteredWords?.length || 0} words found
            </p>
          </div>
          <Button onClick={handleAddNew}>
            <Plus className="mr-2 h-4 w-4" />
            Add Word
          </Button>
        </div>

        {/* Filters */}
        <div className="flex gap-4 mb-6">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search words..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
          <Select value={selectedLevel} onValueChange={setSelectedLevel}>
            <SelectTrigger className="w-[180px]">
              <SelectValue placeholder="Filter by level" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Levels</SelectItem>
              <SelectItem value="1">Level 1</SelectItem>
              <SelectItem value="2">Level 2</SelectItem>
              <SelectItem value="3">Level 3</SelectItem>
              <SelectItem value="4">Level 4</SelectItem>
              <SelectItem value="5">Level 5</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Words Table */}
        <div className="bg-white rounded-lg shadow overflow-hidden">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="w-[200px]">Spelling</TableHead>
                <TableHead className="w-[300px]">Hindi Meaning</TableHead>
                <TableHead className="w-[150px]">Level</TableHead>
                <TableHead className="text-right w-[200px]">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredWords?.map((word) => (
                <TableRow key={word._id} className="hover:bg-gray-50">
                  <TableCell className="font-medium">{word.spelling}</TableCell>
                  <TableCell className="text-muted-foreground">
                    {word.hindiMeaning}
                  </TableCell>
                  <TableCell>
                    <Select
                      value={word.level.toString()}
                      onValueChange={(value) =>
                        handleLevelChange(word._id, parseInt(value))
                      }
                    >
                      <SelectTrigger className="w-[120px]">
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
                  </TableCell>
                  <TableCell className="text-right">
                    <div className="flex justify-end gap-2">
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => handleViewDetails(word)}
                      >
                        <Eye className="h-4 w-4 mr-1" />
                        View
                      </Button>
                      <Button
                        size="sm"
                        variant="ghost"
                        onClick={() => handleDelete(word._id)}
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>

          {/* Empty State */}
          {filteredWords?.length === 0 && (
            <div className="text-center py-12">
              <p className="text-muted-foreground mb-4">No words found</p>
              <Button onClick={handleAddNew}>Add Your First Word</Button>
            </div>
          )}
        </div>
      </div>

      {/* Detail Dialog */}
      <WordDetailDialog
        word={viewingWord}
        open={isDetailOpen}
        onClose={() => setIsDetailOpen(false)}
        onEdit={(word) => {
          setIsDetailOpen(false);
          handleEdit(word);
        }}
      />

      {/* Editor Dialog */}
      <WordEditor
        word={editingWord}
        open={isEditorOpen}
        onClose={() => setIsEditorOpen(false)}
      />
    </div>
  );
}
