// utils/sandbox.js
import { exec } from "child_process";
import fs from "fs/promises";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export async function runInSandbox(code, language, input) {
  return new Promise(async (resolve, reject) => {
    try {
      let fileName, filePath;

      // Decide file extension
      switch (language) {
        case "javascript":
          fileName = "temp.js";
          break;
        case "python":
          fileName = "temp.py";
          break;
        case "cpp":
          fileName = "Temp.cpp";
          break;
        case "c":
          fileName = "Temp.c";
          break;
        case "java":
          fileName = "Temp.java";
          break;
        default:
          return reject(new Error("Unsupported language"));
      }

      filePath = path.join(__dirname, "../uploads", fileName);

      // Save raw code for compiled langs; wrap for scripting langs
      if (language === "javascript") {
        const wrappedCode = `
function userFunction(data) {
${code.split("\n").map(line => "  " + line).join("\n")}
}
const start = Date.now();
userFunction(${JSON.stringify(input)});
const end = Date.now();
console.log((end - start));
`;
        await fs.writeFile(filePath, wrappedCode);
      } else if (language === "python") {
        const wrappedCode = `
import time

def user_function(data):
${code.split("\n").map(line => "    " + line).join("\n")}

start = time.time()
user_function(${JSON.stringify(input)})
end = time.time()
print(int((end-start)*1000))
`;
        await fs.writeFile(filePath, wrappedCode);
      } else {
        await fs.writeFile(filePath, code);
      }

      // Build execution command
      let command;
      switch (language) {
        case "javascript":
          command = `node ${filePath}`;
          break;
        case "python":
          command = `python ${filePath}`;
          break;
        case "cpp":
          command = `g++ ${filePath} -o ${filePath}.out && ${filePath}.out`;
          break;
        case "c":
          command = `gcc ${filePath} -o ${filePath}.out && ${filePath}.out`;
          break;
        case "java":
          command = `javac ${filePath} && java -cp ${path.dirname(filePath)} Temp`;
          break;
      }

      const start = Date.now();
      const proc = exec(command, (err, stdout, stderr) => {
        const end = Date.now();
        if (err) return reject(stderr || err.message);

        // For compiled langs → ignore program output, return runtime
        if (["c", "cpp", "java"].includes(language)) {
          resolve(end - start); // ms
        } else {
          resolve(parseFloat(stdout.trim())); // already prints runtime
        }
      });

      // Provide input through stdin for compiled langs
      if (["c", "cpp", "java"].includes(language) && proc.stdin) {
        proc.stdin.write(input.toString() + "\n");
        proc.stdin.end();
      }
    } catch (error) {
      reject(error);
    }
  });
}










/*
// utils/sandbox.js
import { exec } from "child_process";
import fs from "fs/promises";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export async function runInSandbox(code, language, input) {
  return new Promise(async (resolve, reject) => {
    try {
      let fileName, filePath, wrappedCode;

      // Decide file extension
      switch (language) {
        case "javascript":
          fileName = "temp.js";
          break;
        case "python":
          fileName = "temp.py";
          break;
        case "cpp":
          fileName = "Temp.cpp";
          break;
        case "c":
          fileName = "Temp.c";
          break;
        case "java":
          fileName = "Temp.java";
          break;
        default:
          return reject(new Error("Unsupported language"));
      }

      filePath = path.join(__dirname, "../uploads", fileName);

      // Wrap only for JS and Python (to measure time)
      if (language === "javascript") {
        wrappedCode = `
function userFunction(data) {
${code.split("\n").map(line => "  " + line).join("\n")}
}
const start = Date.now();
userFunction(${JSON.stringify(input)});
const end = Date.now();
console.log((end - start) / 1000);
`;
        await fs.writeFile(filePath, wrappedCode);

      } else if (language === "python") {
        wrappedCode = `
import time

def user_function(data):
${code.split("\n").map(line => "    " + line).join("\n")}

start = time.time()
user_function(${JSON.stringify(input)})
end = time.time()
print(end-start)
`;
        await fs.writeFile(filePath, wrappedCode);

      } else {
        // For C, C++, Java → just save raw user code
        await fs.writeFile(filePath, code);
      }

      // Build execution command
      let command;
      switch (language) {
        case "javascript":
          command = `node ${filePath}`;
          break;
        case "python":
          command = `python ${filePath}`;
          break;
        case "cpp":
          command = `g++ ${filePath} -o ${filePath}.out && ${filePath}.out`;
          break;
        case "c":
          command = `gcc ${filePath} -o ${filePath}.out && ${filePath}.out`;
          break;
        case "java":
          command = `javac ${filePath} && java -cp ${path.dirname(filePath)} Temp`;
          break;
      }

      const proc = exec(command, (err, stdout, stderr) => {
        if (err) return reject(stderr || err.message);
        resolve(stdout.trim());
      });

      // Feed input through stdin for compiled langs
      if (["c", "cpp", "java"].includes(language) && proc.stdin) {
        proc.stdin.write(input.toString());
        proc.stdin.end();
      }

    } catch (error) {
      reject(error);
    }
  });
}





/*
// utils/sandbox.js
import { exec } from "child_process";
import fs from "fs/promises";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export async function runInSandbox(code, language, input) {
  return new Promise(async (resolve, reject) => {
    try {
      const fileName = language === "python" ? "temp.py" : "temp.js";
      const filePath = path.join(__dirname, "../uploads", fileName);

      // Wrap user function
      let wrappedCode = "";
      if (language === "python") {
        wrappedCode = `
import time

def user_function(data):
${code.split("\n").map(line => "    " + line).join("\n")}

start = time.time()
user_function(${JSON.stringify(input)})
end = time.time()
print(end-start)
`;
      } else if (language === "javascript") {
        wrappedCode = `
function userFunction(data) {
${code.split("\n").map(line => "  " + line).join("\n")}
}
const start = Date.now();
userFunction(${JSON.stringify(input)});
const end = Date.now();
console.log((end-start)/1000);
`;
      }

      await fs.writeFile(filePath, wrappedCode);

      const cmd = language === "python" ? `python ${filePath}` : `node ${filePath}`;
      exec(cmd, (err, stdout) => {
        if (err) return reject(err);
        const duration = parseFloat(stdout.trim());
        resolve(duration);
      });
    } catch (error) {
      reject(error);
    }
  });
}
*/