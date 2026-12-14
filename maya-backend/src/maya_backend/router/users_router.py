from fastapi import APIRouter

users_router = APIRouter(prefix="/users", tags=["users controller"])


# @router.get("/{id}", response_model=DemoGetModel)
# def demo_get(name: str):
#     return service.demo_get(name)