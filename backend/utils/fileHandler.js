import fs from "fs";
import path from "path";
import { v4 as uuid } from "uuid";

const codeDir = path.resolve("uploads");
if (!fs.existsSync(codeDir)) fs.mkdirSync(codeDir);

export function saveUserCode(code, language) {
  const id = uuid();
  let ext;

  switch (language) {
    case "javascript": ext = "js"; break;
    case "python": ext = "py"; break;
    case "cpp": ext = "cpp"; break;
    case "c": ext = "c"; break;
    case "java": ext = "java"; break;
    default: throw new Error("Unsupported language");
  }

  const filePath = path.join(codeDir, `${id}.${ext}`);
  fs.writeFileSync(filePath, code);
  return filePath;
}



/*
import fs from "fs/promises";

// Save code/content to a temporary file
export async function saveTempFile(filename, content) {
  await fs.writeFile(filename, content, "utf-8");
}

// Read from file
export async function readTempFile(filename) {
  return await fs.readFile(filename, "utf-8");
}

// Delete file
export async function deleteTempFile(filename) {
  await fs.unlink(filename);
}
*/