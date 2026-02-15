# User Workflow / Journey

This diagram illustrates the typical user path through the SkillSync application.

```mermaid
stateDiagram-v2
    [*] --> Login_Page
    
    Login_Page --> Auth_Check: Enter Credentials
    Auth_Check --> Dashboard: Success
    Auth_Check --> Login_Page: Failure (Invalid Credentials)
    
    Dashboard --> Problem_Generation_Modal: Click "Generate New Problem"
    
    state "AI Service Processing" as AI_State {
        Problem_Generation_Modal --> AI_State: Submit Topic & Language
        AI_State --> Dashboard: Returns 3 Problem Options
    }
    
    Dashboard --> Code_Editor_Page: Select Problem
    
    state Code_Visualizer {
        Code_Editor_Page --> Executing: Click "Run"
        Executing --> Output_Panel: Show Result/Error
        
        Code_Editor_Page --> Visualizing: Click "Visualize"
        Visualizing --> Trace_Panel: Show Step-by-Step
    }
    
    Trace_Panel --> Code_Editor_Page: Edit Code & Retry
    
    Code_Editor_Page --> Dashboard: Back to Home
    Dashboard --> [*]: Logout
```

## Description of States

1.  **Login**: Entry point securely protected by JWT.
2.  **Dashboard**: Central hub showing user progress and options to start new tasks.
3.  **Problem Generation**: User inputs a topic (e.g., "Arrays"), and the **AI Service** generates tailored problems.
4.  **Code Editor**: The core workspace where users write code.
5.  **Visualization**: The **Code Visualizer** service takes over to provide deep insights into execution flow.
