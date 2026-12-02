
from fastapi import APIRouter

from backend.schemas.crop_schema import CropInput
from backend.services.crop_service import recommend_crop

router = APIRouter(
    prefix="/api/crops",
    tags=["Crop Recommendation"]
)


@router.post("/recommend")
def crop_recommendation(data: CropInput):

    result = recommend_crop(data.model_dump())

    return {
        "success": True,
        "message": "Crop recommendation generated successfully",
        "data": result
    }
