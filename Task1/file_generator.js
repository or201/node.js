import fs from "fs/promises";
import { makeWord } from "./words_craetor.js";

const arg1 = parseInt(process.argv[2]);
const arg2 = parseInt(process.argv[3]);

const file_generator = async (num_created_files, sum_random_words) => {
  await fs.mkdir("Task1/created_files", { recursive: true });

  for (let i = 0; i < num_created_files; i++) {
    let wordsAmount = sum_random_words * 2 ** i;

    let content = "";

    for (let j = 0; j < wordsAmount; j++) {
      content += `${makeWord(3)} `;
    }

    await fs.writeFile(`Task1/created_files/${i + 1}.txt`, content.trim());

    console.log(`Created file: ${i + 1}.txt with ${wordsAmount} words`);
  }
};

file_generator(arg1, arg2);
