import time
import uuid

class ProgrammingProblemAgent:
    def __init__(self, groq_api_key: str = None, google_api_key: str = None):
        self.groq_api_key = groq_api_key
        self.google_api_key = google_api_key

    def generate_problems_from_prompt(self, user_prompt: str, language: str, progress_callback=None):
        """
        Mock implementation of problem generation.
        Simulates AI processing and returns sample problems.
        """
        if progress_callback:
            progress_callback("Allocating resources...", 0.1)
            time.sleep(1)
            progress_callback("Analyzing prompt topics...", 0.3)
            time.sleep(1)
            progress_callback(f"Generating {language} problems...", 0.6)
            time.sleep(1)
            progress_callback("Formatting output...", 0.9)
            time.sleep(0.5)

        # distinct sample problems
        return [
            {
                "id": str(uuid.uuid4()),
                "title": f"Intro to {language}",
                "description": f"Write a foundational program in {language} that demonstrates basic syntax.",
                "difficulty": "Easy",
                "tags": [language, "Basics"]
            },
            {
                "id": str(uuid.uuid4()),
                "title": "Data Structures",
                "description": f"Implement a linked list in {language}.",
                "difficulty": "Medium",
                "tags": [language, "Data Structures"]
            },
             {
                "id": str(uuid.uuid4()),
                "title": "Algorithm Challenge",
                "description": f"Solve the traveling salesman problem using dynamic programming in {language}.",
                "difficulty": "Hard",
                "tags": [language, "Algorithms", "DP"]
            }
        ]
