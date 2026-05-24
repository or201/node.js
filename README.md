# Node.js Project - Scripts and Tasks

> ⚠️ **Important Running Note:**
> Open the terminal and run all commands from the project's main root directory (**`Node.js`**).
> Do not `cd` into any task subdirectories (task1, task2, etc.), as file paths and environment variables are defined relative to the root directory.

## Installation

Before running the scripts, install the project dependencies:

```bash
npm install
```

## Task 1 - File Generator (`file_generator`)

An async script called `file_generator` that accepts 2 command-line arguments and creates files in a directory named `created_files`.

- **First argument:** Number of files to create.
- **Second argument:** Number of random words the first file will contain.
- Each subsequent file will contain double the word count of the previous one.
- The script prints to the console the name of each created file and its word count.

### Run:

```bash
node task1/file_generator.js 3 4
```

*(In this example, 3 files will be created: the first with 4 words, the second with 8, and the third with 16.)*

---

## task 2 - Joke Fetcher (`jokes`)

A script that reads data from a `.env` file and writes a list of jokes on a chosen subject to a file, without duplicates. The project uses the `one-liner-joke` package.

### Environment variables in `.env`:

- `JOKE_AMOUNT`: Number of jokes to fetch (default: 50).
- `JOKE_SUBJECT`: The subject of the jokes.

### Behavior:

- Validates that the joke count is at least 50; if not, an appropriate error is printed.
- Validates that the chosen subject exists; if not, an error is printed.
- Writes the jokes to a file with no duplicates.

### Run:

```bash
node task2/jokes.js
```

---

## Task 3 - File Mover (`file_mover`)

A script that moves files and folders from a directory named `files_to_move` to a directory named `moved_files`.

### Behavior:

- Moves all content (files and folders) found in `files_to_move` to the `moved_files` directory.
- Listens in real time for changes: any new file or folder created in the source directory will be automatically moved to the destination, without restarting the script.
- Prints to the console the name of each moved file or folder.
- Logs operations: records the names of moved files and folders to a file named `moved_files.txt`.

### Run:

```bash
node task3/file_mover.js
```

---

## General Notes

- The project uses `ES Modules` (`"type": "module"` is set in `package.json`).
- It is recommended to ensure the `.env` file is created in the `Task2` directory before running Task 2.