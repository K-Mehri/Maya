import logging
from logging import Logger

logging.basicConfig(
    level=logging.INFO,
    format="level: %(levelname)s - %(asctime)s - name: %(name)s - funcName: %(funcName)s - log: %(message)s"
)

def get_logger(name: str) -> Logger:
    return logging.getLogger(name)