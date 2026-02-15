# System Architecture

The following diagram illustrates the high-level architecture of the **SkillSync** platform (Showcase Version). It demonstrates a **Microservices-inspired** approach where distinct functional domains are separated into independent services.

```mermaid
graph TD
    %% Actors
    User([User / Developer])

    %% Frontend Layer
    subgraph Frontend_Layer [Frontend Layer]
        Client_App[React Client App]
        Viz_Client[Code Visualizer UI]
    end

    %% Backend Layer
    subgraph Backend_Layer [Backend Layer]
        API_Gateway[Node.js API Server]
        Auth_Service[Auth Middleware]
        Viz_Server[Visualizer Server]
    end

    %% Microservices Layer
    subgraph Service_Layer [Microservices]
        AI_Service[Python AI Service]
        Mock_LLM[(Mocked LLM Engine)]
    end

    %% Data Layer
    subgraph Data_Layer [Data Persistence]
        MongoDB[(MongoDB Database)]
    end

    %% Connections
    User -->|Interacts| Client_App
    User -->|Uses| Viz_Client

    Client_App -->|HTTP/REST| API_Gateway
    Client_App -->|Auth Requests| Auth_Service

    Viz_Client -->|Executes Code| Viz_Server
    
    API_Gateway -->|CRUD Operations| MongoDB
    API_Gateway -->|Generates Problems| AI_Service
    
    AI_Service -->|Simulates Inference| Mock_LLM
    
    Viz_Server -->|Local Tracing| Python_Tracer(Python Tracer Script)
    
    %% Styling
    style User fill:#f9f,stroke:#333
    style Frontend_Layer fill:#e1f5fe,stroke:#01579b
    style Backend_Layer fill:#fff3e0,stroke:#ff6f00
    style Service_Layer fill:#f3e5f5,stroke:#4a148c
    style Data_Layer fill:#e8f5e9,stroke:#2e7d32
```

## Key Flows

1.  **User Authentication**: The User logs in via the `React Client App`. The request is handled by the `Node.js API Server`, verified by `Auth Middleware`, and session data is stored in `MongoDB`.
2.  **Problem Generation**: When a user requests a new coding problem, the `API Server` delegates this task to the `Python AI Service` via an internal HTTP call.
3.  **Code Visualization**: Users interact with the `Visualizer UI`. Code is sent to the `Visualizer Server`, which spawns a secure local process (`Python Tracer`) to execute the code and capture frame-by-frame state data.
