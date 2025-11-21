import { extractRawText } from "mammoth";
import { writeFileSync } from "fs";

async function convertWordToJson() {
  const result = await extractRawText({ path: "list3000.docx" });
  const text = result.value;

  const lines = text.split("\n").filter((line) => line.trim());
  const words_data = [];

  // Process every 4 lines as one word entry
  for (let i = 0; i < lines.length; i += 4) {
    if (i + 3 < lines.length) {
      const word_entry = {
        spelling: lines[i + 1], // "history"
        hindiMeaning: lines[i + 3], // "इतिहास (Itihās)"
        websterMeaning: lines[i + 2], // "The study of..."
        level: 1,
        examples: [],
        description: "",
      };
      words_data.push(word_entry);
    }
  }

  writeFileSync("words.json", JSON.stringify(words_data, null, 2), "utf-8");
  console.log(`Converted ${words_data.length} words successfully!`);
}

convertWordToJson();
