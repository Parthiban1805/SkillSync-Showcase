// pythonTracer.js
// Wraps the Python execution to capture line-by-line execution traces.

const { spawn } = require('child_process');
const fs = require('fs/promises');
const path = require('path');
const short = require('short-uuid');

async function tracePython(code, input) {
    const dirPath = path.join(__dirname, 'temp_viz', short.generate());
    await fs.mkdir(dirPath, { recursive: true });

    const codeFilePath = path.join(dirPath, 'script.py');
    const inputFilePath = path.join(dirPath, 'input.txt');

    // Automatically append a call to main() if it is defined in the script
    let codeToExecute = code;
    if (codeToExecute.includes('def main(') && !codeToExecute.includes('if __name__ == "__main__":')) {
        codeToExecute += '\n\n# Injected by tracer to run the main function\nif __name__ == "__main__":\n    main()\n';
    }

    await fs.writeFile(codeFilePath, codeToExecute);
    await fs.writeFile(inputFilePath, input || '');

    return new Promise((resolve, reject) => {
        const pythonCommand = 'python'; // Assume python is in PATH
        const tracerProcess = spawn(pythonCommand, [
            path.join(__dirname, 'visualizer_tracer.py'),
            codeFilePath,
            inputFilePath
        ]);

        let fullTrace = '';
        let errorOutput = '';

        tracerProcess.stdout.on('data', (data) => {
            fullTrace += data.toString();
        });
        tracerProcess.stderr.on('data', (data) => {
            errorOutput += data.toString();
        });

        tracerProcess.on('close', async (exitCode) => {
            // Cleanup temp files
            await fs.rm(dirPath, { recursive: true, force: true }).catch(() => { });

            if (errorOutput) {
                // Try to parse JSON error from tracer
                try {
                    const parsedError = JSON.parse(errorOutput);
                    if (parsedError[0]?.error) {
                        // It's a structured error from our tracer
                        return reject(new Error(parsedError[0].error));
                    }
                } catch (e) {
                    // It's a raw stderr (syntax error, etc.)
                    return reject(new Error(errorOutput));
                }
            }

            if (fullTrace) {
                try {
                    const parsedTrace = JSON.parse(fullTrace);
                    if (parsedTrace.length === 0) {
                        return reject(new Error('Visualization produced an empty trace.'));
                    }
                    if (parsedTrace[parsedTrace.length - 1]?.error) {
                        return reject(new Error(parsedTrace[parsedTrace.length - 1].error));
                    }
                    return resolve(parsedTrace);
                } catch (e) {
                    return reject(new Error('Failed to parse Python visualization trace.'));
                }
            }

            reject(new Error('Python visualization produced no output.'));
        });

        tracerProcess.on('error', (err) => {
            reject(new Error(`Failed to spawn Python tracer. Is '${pythonCommand}' installed? Error: ${err.message}`));
        });
    });
}

module.exports = { tracePython };
