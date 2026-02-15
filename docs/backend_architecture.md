# Backend Architecture (Node.js/Express)

The backend follows a strict **MVC (Model-View-Controller)** pattern, enhanced with a Service layer for business logic abstraction.

```mermaid
classDiagram
    %% Core Components
    class Server {
        +start()
        +connectDB()
    }
    
    class Middleware {
        +authMiddleware()
        +errorMiddleware()
        +logger()
    }

    class Router {
        +UserRoutes
        +AuthRoutes
    }

    class Controller {
        +getAllUsers()
        +loginUser()
        +registerUser()
    }

    class Model {
        +UserSchema
        +save()
        +find()
    }

    %% Relationships
    Server --> Router : Mounts
    Server --> Middleware : Uses
    Router --> Controller : Dispatches
    Controller --> Model : Queries/Updates
    Controller ..> Middleware : Validates

    %% Notes
    note for Controller "Handles Request/Response lifecycle.\nDelegates logic to Services (if complex)."
    note for Model "Mongoose Schema definitions.\nInterface to MongoDB."
```

## Request Lifecycle

1.  **Incoming Request**: A request hits `server.js`.
2.  **Security/Logging**: Global middleware (`cors`, `helmet`, `logger`) processes the request.
3.  **Routing**: `routes/userRoutes.js` matches the URL path.
4.  **Local Middleware**: `authMiddleware` verifies the JWT token if the route is protected.
5.  **Controller**: `userController.js` executes the business logic.
6.  **Database**: The controller calls `User` model to interact with MongoDB.
7.  **Response**: Data is formatted and sent back to the client.
