import os
from supabase import Client, create_client
from fastapi import APIRouter, HTTPException
from pydantic import BaseModel
from dotenv import load_dotenv

load_dotenv()

SUPBASE_URL = os.getenv("SUPABASE_URL")
SUPABASE_KEY = os.getenv("SUPABASE_KEY")

supabase: Client = create_client(SUPBASE_URL, SUPABASE_KEY)

router = APIRouter()

class LoginRequest(BaseModel):
    email: str
    password: str

class RegisterRequest(BaseModel):
    email: str
    password: str

@router.post("/login")
def login(user: LoginRequest):
    try:
        response = supabase.auth.sign_in_with_password(
            {"email": user.email, "password": user.password}
        )
    
        if not response or not response.user:
            raise HTTPException(status_code=400, detail="Invalid credentials")
        # change
        user_id = response.user.id
        access_token = response.session.access_token  # Optional if you want to do JWT auth

        return {"user_id": user_id, "access_token": access_token}
        # end change
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


@router.post("/register")
def register(user: RegisterRequest):
    try:
        response = supabase.auth.sign_up({
            "email": user.email,
            "password": user.password,
        })

        # change
        if not response or not response.user:
            raise HTTPException(status_code=400, detail="Registration failed")

        user_id = response.user.id
        return {"user_id": user_id}
        # end change

    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
