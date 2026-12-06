import io
from typing import List
from PIL import Image
from fastapi import APIRouter, UploadFile, File, Form
from routers.ws import manager
from models import ItemResponse, WSNewItemEvent, WSNotificationEvent

router = APIRouter(prefix="/api/items", tags=["Items"])
items_db: List[ItemResponse] = []

@router.get("/", response_model=List[ItemResponse])
async def get_items():
    return items_db

@router.post("/", response_model=ItemResponse)
async def create_item(
    title: str = Form(...),
    author_id: str = Form(...),
    file: UploadFile = File(None)
):
    image_url = None
    if file and file.filename:
        contents = await file.read()
        img = Image.open(io.BytesIO(contents))
        img.thumbnail((400, 400))
        file_path = f"static/{file.filename}"
        img.save(file_path)
        image_url = f"http://localhost:8000/{file_path}"

    new_item = ItemResponse(
        id=len(items_db) + 1,
        title=title,
        author_id=author_id,
        image_url=image_url
    )
    items_db.insert(0, new_item)

    broadcast_event = WSNewItemEvent(data=new_item)
    await manager.broadcast(broadcast_event.model_dump())

    personal_event = WSNotificationEvent(
        text=f"Ваша карточка '{title}' опубликована!"
    )
    await manager.send_personal_message(author_id, personal_event.model_dump())

    return new_item
