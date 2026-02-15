# Frontend Component Architecture

SkillSync's frontend is built with **React** using a component-based architecture. This promotes reusability and isolated testing.

```mermaid
graph TD
    App[App.jsx] --> AuthProvider[AuthContext Provider]
    
    AuthProvider --> Router[React Router]
    
    Router --> PublicRoutes
    Router --> ProtectedRoutes
    
    subgraph Pages
        Login[Login Page]
        Dashboard[Dashboard Page]
        Visualizer[Visualizer App]
        Profile[User Profile]
    end
    
    PublicRoutes --> Login
    ProtectedRoutes --> Dashboard
    ProtectedRoutes --> Visualizer
    ProtectedRoutes --> Profile
    
    %% Visualizer Components
    subgraph Visualizer_Components [Code Visualizer Module]
        Visualizer --> Header[Header.jsx]
        Visualizer --> Layout[PanelGroup Layout]
        
        Layout --> EditorPanel[CodeEditor (Monaco)]
        Layout --> InputPanel[Input Config]
        Layout --> OutputPanel[Console Output]
        
        Layout --> VizView[Visualization View]
        VizView --> ArrayGraph[Array Graph Viz]
        VizView --> StackTrace[Call Stack Viz]
        VizView --> Controls[Stepper Controls]
    end
    
    %% Shared Components
    subgraph UI_Library [Shared UI Components]
        Button
        Input
        Card
        Modal
        Loader
    end
    
    Login --> UI_Library
    Dashboard --> UI_Library
```

## Design Patterns

1.  **Compound Components**: The Visualizer uses a layout composed of multiple specialized panels (`EditorPanel`, `OutputPanel`).
2.  **Context Injection**: `AuthContext` wraps the entire router to provide user session data to any component that needs it.
3.  **Lazy Loading**: Pages like `Visualizer` are lazy-loaded to reduce the initial bundle size.
