// utils/fileHandler.js
import fs from "fs";
import path from "path";

const uploadDir = path.join(process.cwd(), "uploads");

export function saveUserCode(code) {
  if (!fs.existsSync(uploadDir)) {
    fs.mkdirSync(uploadDir);
  }

  const filePath = path.join(uploadDir, "userUploadedCode.js");
  fs.writeFileSync(filePath, code, "utf-8");

  return filePath;
}
