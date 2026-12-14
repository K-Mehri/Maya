from fastapi import APIRouter
import maya_backend.service.demo_service as service
from maya_backend.model.demo.demo_get_model import DemoGetModel

router = APIRouter(prefix="/demo", tags=["demo-tag"])

@router.get("/get/{name}", response_model=DemoGetModel)
def demo_get(name: str):
    return service.demo_get(name)