import { spawn } from "node:child_process";
import { existsSync, readFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const isWindows = process.platform === "win32";
const npmCommand = isWindows ? "npm.cmd" : "npm";
const npmOptions = { stdio: "inherit", shell: isWindows };
const children = new Set();
const backendEnvPath = path.join(root, "backend", ".env");
const backendEnvText = existsSync(backendEnvPath) ? readFileSync(backendEnvPath, "utf8") : "";
const backendPort = Number(process.env.PORT || backendEnvText.match(/^PORT=(\d+)\s*$/m)?.[1] || 5001);
let stopping = false;
let backendExited = false;

const stopAll = (exitCode = 0) => {
    if (stopping) return;
    stopping = true;
    for (const child of children) child.kill("SIGINT");
    const timeout = setTimeout(() => process.exit(exitCode), 1500);
    timeout.unref();
    if (children.size === 0) process.exit(exitCode);
};

process.on("SIGINT", () => stopAll(0));
process.on("SIGTERM", () => stopAll(0));

for (const directory of ["backend", "fronted"]) {
    if (!existsSync(path.join(root, directory, "node_modules"))) {
        console.error(`Dependencies are missing in ${directory}. Run: npm install --prefix ${directory}`);
        process.exit(1);
    }
}

if (!existsSync(backendEnvPath)) {
    console.error("backend/.env is missing. Copy backend/.env.example to backend/.env and set the local database and admin values first.");
    process.exit(1);
}

console.log("Starting the backend and waiting for MongoDB/API readiness…");
const backend = spawn(npmCommand, ["run", "dev"], {
    ...npmOptions,
    cwd: path.join(root, "backend"),
});
children.add(backend);

backend.once("error", (error) => {
    console.error(`Could not start the backend: ${error.message}`);
    stopAll(1);
});
backend.once("exit", (code) => {
    backendExited = true;
    if (!stopping) {
        console.error(`Backend stopped${code ? ` with exit code ${code}` : ""}.`);
        stopAll(code || 1);
    }
});

const waitForBackend = async () => {
    for (let attempt = 0; attempt < 90; attempt += 1) {
        if (backendExited) throw new Error("Backend exited before it became ready. Check MongoDB and backend/.env.");
        try {
            const response = await fetch(`http://127.0.0.1:${backendPort}/`);
            if (response.ok) return;
        } catch {
            // The backend is still connecting to MongoDB or starting its listener.
        }
        await new Promise((resolve) => setTimeout(resolve, 500));
    }
    throw new Error("Backend did not become ready. Make sure MongoDB is running and backend/.env has a valid MONGO_URI.");
};

try {
    await waitForBackend();
} catch (error) {
    console.error(error.message);
    stopAll(1);
}

if (!stopping) {
    let frontendAlreadyRunning = false;
    try {
        const response = await fetch("http://localhost:5173/");
        const page = response.ok ? await response.text() : "";
        frontendAlreadyRunning = page.includes("/@vite/client");
    } catch {
        frontendAlreadyRunning = false;
    }

    if (frontendAlreadyRunning) {
        console.log("Frontend is already running at http://localhost:5173/. Backend is ready at http://localhost:" + backendPort + ".");
    } else {
        console.log("Backend is ready. Starting the frontend…");
        const frontend = spawn(npmCommand, ["run", "dev"], {
            ...npmOptions,
            cwd: path.join(root, "fronted"),
            env: {
                ...process.env,
                VITE_API_URL: process.env.VITE_API_URL || `http://localhost:${backendPort}`,
            },
        });
        children.add(frontend);
        frontend.once("error", (error) => {
            console.error(`Could not start the frontend: ${error.message}`);
            stopAll(1);
        });
        frontend.once("exit", (code) => {
            if (!stopping) {
                console.error(`Frontend stopped${code ? ` with exit code ${code}` : ""}.`);
                stopAll(code || 1);
            }
        });
    }
}
