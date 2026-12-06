from typing import Literal, Optional
from pydantic import BaseModel, Field


class ItemResponse(BaseModel):
    id: int
    title: str = Field(..., min_length=1, max_length=200)
    author_id: str
    image_url: Optional[str] = None


class WSNewItemEvent(BaseModel):
    type: Literal["NEW_ITEM"] = "NEW_ITEM"
    data: ItemResponse


class WSNotificationEvent(BaseModel):
    type: Literal["NOTIFICATION"] = "NOTIFICATION"
    text: str
