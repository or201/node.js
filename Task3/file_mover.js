import { existsSync, watch } from "fs";
import fs from "fs/promises";
import path from "path";

const source = "Task3/files_to_move";
const destination = "Task3/moved_files";
const logFile = "Task3/moved_files.txt";

const moveFiles = async (fileName) => {
  const fullSource = path.join(source, fileName);
  const fullDestination = path.join(destination, fileName);

  if (existsSync(fullSource)) {
    await fs.rename(fullSource, fullDestination);
    await fs.appendFile(logFile, fileName + "\n");
    console.log(fileName, "moved successfully");
  }
};

const copyFiles = async () => {
  const oldFiles = await fs.readdir(source);
  if (oldFiles.length !== 0) {
    for (const file of oldFiles) {
      await moveFiles(file);
    }
  }

  watch(source, async (event, file) => {
    if (file) {
      await moveFiles(file);
    }
  });
};

copyFiles();
