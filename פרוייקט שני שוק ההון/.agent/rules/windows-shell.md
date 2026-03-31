# Windows Shell Execution Rule

## Context
In this project environment (Windows), some terminal sessions may become non-interactive or "deadlock" if the process does not terminate correctly or send a clear EOF (End Of File) signal.

## Instructions
1.  **Always use `cmd /c`** for all shell executions using the `run_command` tool.
    -   Example: `cmd /c "npm install"` instead of `npm install`.
2.  **Avoid Interactive Shells**: Do not run commands that expect a persistent interactive input unless explicitly required.
3.  **Self-Terminating Persistent Sessions**: If a persistent session is needed (e.g., `cmd /k`), ensure the command is designed to be self-terminating or handled as a background process.
4.  **Quote Commands**: Wrap the inner command in double quotes to ensure correct parsing by `cmd /c`.
    -   Example: `cmd /c "cd backend && npm run dev"`
