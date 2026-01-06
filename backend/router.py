from typing import Annotated

from fastapi import APIRouter, Body

from state_storage import state_storage
from auth_generate_google import generate_google_auth

from fastapi.responses import RedirectResponse

import aiohttp

from config import settings

import jwt

router = APIRouter(prefix="/auth", tags=["auth"])

@router.get("/google/url")
async def get_google_auth():
    url = generate_google_auth()
    return RedirectResponse(url=url,status_code=302)


@router.post("/google/callback")
async def google_auth_callback(
        code: Annotated[str, Body()],
        state: Annotated[str, Body()],


):
    if state not in state_storage:
        raise
    else:
        print("Correct state")
    google_token_url = "https://oauth2.googleapis.com/token"

    async with aiohttp.ClientSession() as session:
        async with session.post(
                url=google_token_url,
           data={
               "client_id": settings.AUTH_GOOGLE_CLIENT_ID,
               "client_secret": settings.AUTH_GOOGLE_SECRET_ID,
               "redirect_uri": "http://localhost:3000/google/auth",
               "grant_type": "authorization_code",
               "code": code
           },
        ssl=False
        ) as response:
            res = await response.json()
            print(res)
            id_token = res["id_token"]
            access_token = res["access_token"]
            user_data = jwt.decode(id_token,
                       algorithms=["HS256"],
                       options={"verify_signature": False})

        async with aiohttp.ClientSession() as session:
            async with session.get(
                    url="https://www.googleapis.com/drive/v3/files",
                    headers={"Authorization": f"Bearer {access_token}"},
                    ssl=False
            ) as response:
                res = await response.json()
                print(res)
                files = [item["name"] for item in res["files"]]



    return {
        "user": user_data,
        "files": files,
    }

