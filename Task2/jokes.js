import dotenv from "dotenv";
import fs from "fs/promises";
import oneLinerJoke from "one-liner-joke";
import { tags } from "./tags.js";

dotenv.config({ path: "task2/.env" });

const amount = Number(process.env.JOKE_AMOUNT) || 50;

const MAX_TRIES = process.env.MAX_TRIES;

let attempts = 0;

if (amount < 50) {
  console.error("Error: JOKE_AMOUNT must be at least 50");
  process.exit(1);
}
if (!tags.includes(process.env.JOKE_SUBJECT)) {
  console.error("Error: JOKE_SUBJECT not found");
  process.exit(1);
}

const jokes = new Set();

while (jokes.size < amount && attempts < MAX_TRIES) {
  attempts++;

  const randomJoke = oneLinerJoke.getRandomJoke({
    exclude_tags: ["dirty", "sex", "marriage", "rude"],
  });

  if (randomJoke.tags.includes(process.env.JOKE_SUBJECT)) {
    jokes.add(randomJoke.body);
  }
}

if (attempts === 10000 && jokes.size === 0) {
  console.log("Not Found Subject");
} else {
  const fileContent = Array.from(jokes).join("\n");
  await fs.writeFile("task2/jokes.txt", fileContent);
  console.log(`Saved ${jokes.size} jokes successfully!`);
}
