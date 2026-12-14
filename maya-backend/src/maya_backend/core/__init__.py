from .logger import get_logger
from .config import Settings, settings

logger = get_logger(__name__)

ConfigurationSettings: Settings = settings

logger.info("core package initialized")