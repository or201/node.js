import { stdin as input, stdout as output } from "process";
import readline from "readline/promises";

import {
    createFile,
    createFileInfolder,
    createfolder,
    deleteFile,
    deleteFileFromfolder,
    deletefolder,
    mergeFiles,
    writeToFile,
} from "./utils.js";

const rl = readline.createInterface({ input, output });

const start = async () => {
  let userInput = "";

  while (userInput !== "9") {
    console.log("\n=================================");
    console.log("    📁 FILE MANAGER SYSTEM 📁    ");
    console.log("=================================");
    console.log(" 1. Delete a file");
    console.log(" 2. Create a file");
    console.log(" 3. Write text to a file");
    console.log(" 4. Create a folder");
    console.log(" 5. Delete a folder");
    console.log(" 6. Create a file inside a folder");
    console.log(" 7. Delete a file from a folder");
    console.log(" 8. Merge two files");
    console.log(" 9. Exit System");
    console.log("=================================");

    userInput = await rl.question("What is your choice? ");

    switch (userInput) {
      case "1":
        {
          const fileName = await rl.question("What is your file name? ");
          await deleteFile(fileName);
        }
        break;

      case "2":
        {
          const fileName = await rl.question("What is your file name? ");
          await createFile(fileName);
        }
        break;

      case "3":
        {
          const fileName = await rl.question("What is your file name? ");
          const text = await rl.question("What is your text? ");
          await writeToFile(text, fileName);
        }
        break;

      case "4":
        {
          const folderName = await rl.question("What is your folder name? ");
          await createfolder(folderName);
        }
        break;

      case "5":
        {
          const folderName = await rl.question("What is your folder name? ");
          await deletefolder(folderName);
        }
        break;

      case "6":
        {
          const fileName = await rl.question("What is your file name? ");
          const folderPath = await rl.question("What is your folder path? ");
          await createFileInfolder(fileName, folderPath);
        }
        break;

      case "7":
        {
          const fileName = await rl.question("What is your file name? ");
          const folderPath = await rl.question("What is your folder path? ");
          await deleteFileFromfolder(fileName, folderPath);
        }
        break;

      case "8":
        {
          const fileName1 = await rl.question("What is your file name1? ");
          const fileName2 = await rl.question("What is your file name2? ");
          await mergeFiles(fileName1, fileName2);
        }
        break;

      case "9":
        console.log("buy");
        break;

      default:
        console.log("Invalid choice, please try again.");
        break;
    }
  }
  rl.close();
};

start();
