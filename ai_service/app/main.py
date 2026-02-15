import os
import uuid
from fastapi import FastAPI, Form, BackgroundTasks, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from typing import Dict, Any, Optional

# --- Import Mocked Agent ---
from app.core.problem_agent import ProgrammingProblemAgent

# In-memory storage for background jobs
jobs: Dict[str, Dict[str, Any]] = {}

# --- Initialize Agent ---
# In showcase mode, we don't enforce API keys
GROQ_API_KEY = os.getenv("GROQ_API_KEY", "mock_key")
GOOGLE_API_KEY = os.getenv("GOOGLE_API_KEY", "mock_key")

problem_generation_agent = ProgrammingProblemAgent(
    groq_api_key=GROQ_API_KEY,
    google_api_key=GOOGLE_API_KEY
)

app = FastAPI(title="SkillSync AI Service (Showcase)")

# --- CORS Middleware ---
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"], # Allow all for showcase convenience
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# --- Background Task Function ---
def run_problem_generation(job_id: str, user_prompt: str, program_name: str):
    """Background task for generating programming problems from a prompt."""
    def progress_callback(text: str, value: float):
        if job_id in jobs:
            jobs[job_id]["status"] = "processing"
            jobs[job_id]["message"] = text
            jobs[job_id]["progress"] = value

    try:
        generated_problems = problem_generation_agent.generate_problems_from_prompt(
            user_prompt=user_prompt,
            language=program_name,
            progress_callback=progress_callback
        )
        jobs[job_id]["status"] = "completed"
        jobs[job_id]["result"] = generated_problems
    except Exception as e:
        jobs[job_id]["status"] = "failed"
        jobs[job_id]["message"] = str(e)

# --- API Endpoints ---
@app.post("/api/v1/problems/generate")
async def generate_problems_endpoint(
    background_tasks: BackgroundTasks,
    user_prompt: str = Form(...),
    programName: str = Form(...)
):
    """Starts the programming problem generation process from a text prompt."""
    job_id = str(uuid.uuid4())
    jobs[job_id] = {"status": "processing", "message": "Initializing problem generation job..."}
    background_tasks.add_task(run_problem_generation, job_id, user_prompt, programName)
    return {"job_id": job_id}

@app.get("/api/v1/status/{job_id}")
async def get_job_status(job_id: str):
    job = jobs.get(job_id)
    if not job:
        raise HTTPException(status_code=404, detail="Job not found")
    return job

@app.get("/")
def read_root():
    return {"status": "Programming Problem AI Server is running (Showcase Mode)"}
