# Code Visualizer Architecture

The **Code Visualizer** is a specialized service designed to provide step-by-step execution debugging of Python code. It bridges a modern React UI with a low-level Python tracing engine.

```mermaid
sequenceDiagram
    participant User
    participant Client as React Client (Monaco Editor)
    participant Server as Node.js Visualizer Server
    participant Tracer as Python Trace Wrapper
    participant Engine as visualizer_tracer.py

    User->>Client: Types Python Code & Clicks "Visualize"
    Client->>Server: POST /api/visualize { code, input }
    
    Note over Server: Validates Code & Language
    
    Server->>Tracer: Spawn Process (python3)
    
    activate Tracer
    Tracer->>Engine: Inject Code + Input
    
    activate Engine
    Engine->>Engine: Compile Code
    Engine->>Engine: sys.settrace(trace_dispatch)
    
    loop Every Line
        Engine->>Engine: Capture Frame State (Locals, Stack, Line #)
        Engine->>Engine: Capture Stdout
    end
    
    Engine-->>Tracer: JSON Trace Data (Array of Steps)
    deactivate Engine
    
    Tracer-->>Server: Parsed Trace Object
    deactivate Tracer
    
    Server-->>Client: HTTP 200 OK { success: true, trace: [...] }
    
    Client->>User: Renders Visualization Pannel
    
    Note over User: User steps through the code (Next/Prev)
    Client->>Client: Updates State (Variables, Stack View) based on Trace Step
```

## Component Details

### 1. `visualizer_tracer.py` (The Engine)
This is the core of the service. It uses Python's built-in `sys.settrace` hook to intercept every line of execution.
-   **Security**: Runs in a sandboxed environment (conceptually, though local for showcase).
-   **Serialization**: Converts complex Python objects (Resources, Lists, Maps) into JSON-safe representations for the frontend.

### 2. React Client
-   **State Management**: Uses a custom `useCodeExecution` hook to manage the `trace` array.
-   **VisualizationView**: Deterministically renders the UI based on the `currentStep` index of the trace array.
