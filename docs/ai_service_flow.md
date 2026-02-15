# AI Service Logic Flow

This diagram details the internal logic of the **Problem Generation Agent**. Even though it is mocked in the showcase, the architecture for the real implementation is preserved.

```mermaid
flowchart TD
    Start([Start Request]) --> Validate{Validate API Key?}
    
    Validate -- No --> Error[Return 401 Unauthorized]
    Validate -- Yes --> RateLimit{Rate Limit Check}
    
    RateLimit -- Exceeded --> Error429[Return 429 Too Many Requests]
    RateLimit -- OK --> Parse[Parse Topic & Difficulty]
    
    subgraph Agent_Core [Agent Core Logic]
        Parse --> Context[Build System Context]
        Context --> Prompt[Construct LLM Prompt]
        
        Note[Add 'JSON Format' Instruction] -.-> Prompt
        
        Prompt --> CallLLM[Call Mocked LLM Provider]
        
        CallLLM --> RawOutput[Receive Raw Text]
        RawOutput --> JsonExtract[Extract JSON Block]
        
        JsonExtract --> SchemaCheck{Validate Schema?}
    end
    
    SchemaCheck -- Invalid --> Retry[Retry Logic (Max 3)]
    Retry --> CallLLM
    
    SchemaCheck -- Valid --> Sanitize[Sanitize Content]
    Sanitize --> Format[Format Response]
    
    Format --> End([Return Final Problem Set])
```

## Agent Strategy

1.  **Prompt Engineering**: The agent constructs a strict prompt ensuring the LLM returns data in a parseable JSON format.
2.  **Validation Loop**: If the LLM generates malformed JSON, the agent creates a "Repair Prompt" containing the error and asks the LLM to fix it (simulated in the architecture).
3.  **Sanitization**: Ensures no harmful code injection or inappropriate content is passed to the frontend.
