from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from maya_backend.router.users_router import users_router
# from maya_backend import ConfigurationSettings
from maya_backend.router.demo_router import router as demo_router

# settings = Settings
app = FastAPI()

origins = [
    "http://localhost:3001",
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)
app.include_router(demo_router)
app.include_router(users_router)