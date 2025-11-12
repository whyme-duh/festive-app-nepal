from fastapi import FastAPI
from pydantic import BaseModel
from typing import List, Optional
from fastapi.middleware.cors import CORSMiddleware

class CreateFestival(BaseModel):
    name:str
    description: Optional[str] = None

class Festival(BaseModel):
    id:int
    name:str
    description: Optional[str] = None

db_festival: List[Festival] = [
    Festival(id = 1, name = "Dashain", description = "A long festival of Nepal")
]


app = FastAPI()

@app.get("/")
async def root():
    return {"message": "Welcome to the Festive App."}


@app.get('/api/festivals/', response_model = List[Festival])
def get_festivals():
    return db_festival

@app.post('/api/festivals/', response_model = Festival, status_code = 201)
def create_festival(festival: CreateFestival):
    new_id = db_festival[-1].id + 1

    new_festival = Festival(
        id = new_id,
        name = festival.name,
        description = festival.description
    )

    db_festival.append(new_festival)

    return new_festival


app.add_middleware(
    CORSMiddleware,
    allow_origins = ["http://localhost:3000"],
    allow_credentials = True,
    allow_methods = ["*"],
    allow_headers = ["*"],
)


