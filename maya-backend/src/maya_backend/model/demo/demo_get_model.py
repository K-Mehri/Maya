from pydantic import BaseModel


class DemoGetModel(BaseModel):
    data: str
    statusCode: int
    status: str
