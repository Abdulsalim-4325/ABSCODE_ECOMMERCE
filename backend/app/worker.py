from celery import Celery
from app.config import get_settings

settings = get_settings()

celery_app = Celery(
    "abscode_worker",
    broker=settings.CELERY_BROKER_URL,
    backend=settings.CELERY_RESULT_BACKEND,
)

celery_app.conf.update(
    task_serializer="json",
    result_serializer="json",
    accept_content=["json"],
    timezone="Asia/Kolkata",
    enable_utc=True,
)


@celery_app.task(name="abscode.ping")
def worker_ping() -> dict[str, str]:
    """Health check task for Day 2 worker verification."""
    return {"status": "worker-ready"}
