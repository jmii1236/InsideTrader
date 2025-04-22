import os
from supabase import Client, create_client
from fastapi import APIRouter, HTTPException, Depends
from pydantic import BaseModel
from dotenv import load_dotenv
from fastapi.security import OAuth2PasswordBearer
import json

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
    
class TickerRequest(BaseModel):
    ticker: str
    user_id: str

oauth2_scheme = OAuth2PasswordBearer(tokenUrl="token")

@router.post("/login")
def login(user: LoginRequest):
    try:
        response = supabase.auth.sign_in_with_password(
            {"email": user.email, "password": user.password}
        )
    
        if not response or not response.user:
            raise HTTPException(status_code=400, detail="Invalid credentials")
        
        access_token = response.session.access_token
        refresh_token = response.session.refresh_token
        user_id = response.user.id
        
        # Log the current timestamp
        import time
        login_time = int(time.time())
        print(f"Login time: {login_time}, Access token: {access_token}")
         
        supabase.auth.set_session(access_token, refresh_token)
        
        return {"user_id": user_id, "access_token": access_token, "refresh_token": refresh_token, "expires_in": 3600}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@router.post("/refresh")
async def refresh_token(refresh_token: str):
    try:
        # Exchange refresh token for new access token
        response = supabase.auth.refresh_session(refresh_token)
        
        if not response or not response.session:
            raise HTTPException(status_code=401, detail="Invalid refresh token")
            
        return {
            "access_token": response.session.access_token,
            "refresh_token": response.session.refresh_token
        }
    except Exception as e:
        raise HTTPException(status_code=401, detail="Token refresh failed")
    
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

@router.post("/add_ticker")
async def add_ticker(request: TickerRequest):
    ticker = request.ticker
    user_id = request.user_id

    if not ticker or not user_id:
        raise HTTPException(status_code=400, detail="Missing ticker or user_id")

    try:
        tickers = (supabase.table('recent_tickers').
                select('ticker').
                eq('user_id', user_id).
                single().
                execute())
        print(tickers)
        print(tickers.data)
        
        current_tickers = []
        if tickers.data:
            stored_tickers = tickers.data.get('ticker', [])
            current_tickers = [t for t in stored_tickers if t is not None]
        print(current_tickers)
        
        current_tickers.insert(0, ticker)
        
        if( len(current_tickers) > 1): 
            for i in range(1,len(current_tickers) - 1):
                if(current_tickers[i] == ticker):
                    current_tickers.pop(i)
        
        if len(current_tickers) > 5:
            current_tickers = current_tickers[:5]
            
        supabase.table('recent_tickers').upsert([{'user_id': user_id, 'ticker': current_tickers}]).execute()

        return {"message": "Ticker added successfully"}
    
    except Exception as e:
        print(f"Exception details: {str(e)}")
        raise HTTPException(status_code=500, detail=f"Supabase insert failed: {str(e)}")