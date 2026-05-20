import fs from "fs/promises";
import path from "path";

const pfp = "./finalTask/"; // = pathForProject

export const deleteFile = async (fileName) => {
  try {
    await fs.unlink(path.join(pfp, fileName));
    console.log(fileName, "deleted successfully");
  } catch (error) {
    console.log(error + "\n" + `file "${fileName}" not found`);
  }
};

export const createFile = async (fileName) => {
  try {
    await fs.writeFile(path.join(pfp, fileName), "");
    console.log("File", fileName, "created successfully");
  } catch (error) {
    console.log(error);
  }
};

export const writeToFile = async (text, fileName) => {
  try {
    await fs.access(path.join(pfp, fileName));
    await fs.appendFile(path.join(pfp, fileName), text + "\n");
    console.log("File", fileName, "Written successfully");
  } catch (error) {
    console.log(error + "\n" + `file "${fileName}" not found`);
  }
};

export const createFolder = async (folderName) => {
  try {
    await fs.mkdir(path.join(pfp, folderName));
    console.log("Folder", folderName, "created successfully");
  } catch (error) {
    if (error.code === "EEXIST") {
      console.log("Folder", folderName, "already exist");
    } else {
      console.log(error);
    }
  }
};

export const deleteFolder = async (folderName) => {
  try {
    await fs.rmdir(path.join(pfp, folderName));
    console.log(folderName, "deleted successfully");
  } catch (error) {
    if (error.code === "ENOENT") {
      console.log("Folder", folderName, "not exist");
    } else {
      console.log(error);
    }
  }
};
export const createFileInFolder = async (fileName, folderPath) => {
  await createFolder(folderPath);
  await createFile(path.join(folderPath, fileName));
};

export const deleteFileFromFolder = async (fileName, folderPath) => {
  const delFile = path.join(folderPath, fileName);
  await deleteFile(delFile);
};

export const mergeFiles = async (fileName1, fileName2) => {
  try {
    const content = await fs.readFile(path.join(pfp, fileName2), "utf-8");
    try {
      await fs.access(path.join(pfp, fileName1));
      await fs.appendFile(path.join(pfp, fileName1), content, "\n");
      console.log("File", fileName1, "Written successfully");
      await fs.unlink(path.join(pfp, fileName2));
      console.log(fileName2, "deleted successfully");
    } catch (error) {
      console.log(fileName1, "not found", "\n", error);
    }
  } catch (error) {
    console.log(fileName2, "not found", "\n", error);
  }
};
