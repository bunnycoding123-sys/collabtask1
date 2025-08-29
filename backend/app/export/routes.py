from fastapi import APIRouter, Response
import pandas as pd
from io import BytesIO

router = APIRouter()

@router.get("/excel")
def export_excel():
    data = {"Task": ["Design", "Develop"], "Status": ["Done", "In Progress"]}
    df = pd.DataFrame(data)

    output = BytesIO()
    df.to_excel(output, index=False)
    output.seek(0)

    return Response(
        content=output.read(),
        media_type="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
        headers={"Content-Disposition": "attachment; filename=tasks.xlsx"}
    )
