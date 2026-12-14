from logging import Logger

from maya_backend.model.demo.demo_get_model import DemoGetModel
from maya_backend.core import get_logger

logger: Logger = get_logger(__name__)

def demo_get(name: str) -> DemoGetModel:
    logger.info(f"start of process with name: {name}")
    return DemoGetModel(data = f"hello {name}", status = "success", statusCode=200)