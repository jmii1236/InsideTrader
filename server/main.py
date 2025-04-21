from fastapi import FastAPI, HTTPException, Depends, Request
from fastapi.middleware.cors import CORSMiddleware
from fastapi.security import OAuth2PasswordBearer
from .api.yf import Stock
import datetime as date
from pydantic import BaseModel
from supabase import create_client, Client
import os
from dotenv import load_dotenv
from .middlewares.login import router

load_dotenv()
# try/except in main.py fastapi route handlers -> handling broder errors like invalid routes, bad user input, network/server errors

app = FastAPI()
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],  # In production, replace with your frontend URL
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)
app.include_router(router)


SUPBASE_URL = os.getenv("SUPABASE_URL")
SUPABASE_KEY = os.getenv("SUPABASE_KEY")

supabase: Client = create_client(SUPBASE_URL, SUPABASE_KEY)

@app.get("/")
async def root():
    return {"message": "Hello World"}

@app.get("/test")
async def stuff():
    return {"message": "pop"}

@app.get("/x")
async def get_sentiment_data():
    try:
        print("Getting stuff")
        # Make sure any async operations use await
        return {"status": "success"}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.get("/get_opening_prices/{ticker}")
async def get_opening_prices(ticker:str):
    try:
        stock = Stock(ticker)
        stock_opening_prices = stock.get_opening_prices()
        
        times = [date.strftime('%Y-%m-%d') for date in stock_opening_prices.index]
        prices = [float(price) for price in stock_opening_prices.values]

        stock_data = {
            "times" : times,
            "opening_prices" : prices
        }
        return stock_data
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.get("/get_closing_prices/{ticker}")
async def get_closing_prices(ticker:str):  # Made this async
    try:
        stock = Stock(ticker)
        stock_closing_prices = stock.get_closing_prices()
        
        times = [date.strftime('%Y-%m-%d') for date in stock_closing_prices.index]
        prices = [float(price) for price in stock_closing_prices.values]
        
        stock_data = {
            "times" : times,
            "closing_prices" : prices
        }
        return stock_data
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.get("/get_price_to_earnings_ratio/{ticker}")
async def get_price_to_earnings_ratio(ticker:str):
    try:
        stock = Stock(ticker)
        stock_pe_ratio = stock.get_price_to_earnings_ratio()

        stock_data = {
            "price_to_earnings_ratio" : stock_pe_ratio
        }

        return stock_data
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.get("/get_year_to_date/{ticker}")
async def get_year_to_date(ticker:str):
    try:
        stock = Stock(ticker)
        stock_ytd = stock.get_year_to_date()

        stock_data = {
            "year_to_date" : stock_ytd
        }

        return stock_data
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.get("/get_revenue_growth/{ticker}")
async def get_revenue_growth(ticker:str):
    try:
        stock = Stock(ticker)
        stock_revenue = stock.get_revenue_growth()

        stock_data = {
            "revenue_growth" : stock_revenue
        }

        return stock_data
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
    
@app.get("/get_return_on_equity/{ticker}")
async def get_return_on_equity(ticker:str):
    try:
        stock = Stock(ticker)
        stock_return = stock.get_return_on_equity()

        stock_data = {
            "return_on_equity" : stock_return
        }

        return stock_data
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.get("/get_high_prices/{ticker}")
async def get_high_prices(ticker:str):
    try:
        stock = Stock(ticker)
        stock_high_prices = stock.get_high_prices()
        
        times = [date.strftime('%Y-%m-%d') for date in stock_high_prices.index]
        prices = [float(price) for price in stock_high_prices.values]
        
        stock_data = {
            "times" : times,
            "high_prices" : prices
        }
        return stock_data
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
    
@app.get("/get_low_prices/{ticker}")
async def get_low_prices(ticker:str):
    try:
        stock = Stock(ticker)
        stock_low_prices = stock.get_low_prices()
        
        times = [date.strftime('%Y-%m-%d') for date in stock_low_prices.index]
        prices = [float(price) for price in stock_low_prices.values]
        
        stock_data = {
            "times" : times,
            "low_prices" : prices
        }
        return stock_data
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
    
@app.get("/get_adj_closing_prices/{ticker}")
async def get_adj_closing_prices(ticker:str):
    try:
        stock = Stock(ticker)
        stock_adj_closing_prices = stock.get_adj_close_prices()
        
        times = [date.strftime('%Y-%m-%d') for date in stock_adj_closing_prices.index]
        prices = [float(price) for price in stock_adj_closing_prices.values]
        
        stock_data = {
            "times" : times,
            "adj_closing_prices" : prices
        }
        return stock_data
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
    
@app.get("/get_volume/{ticker}")
async def get_volume(ticker:str):
    try:
        stock = Stock(ticker)
        stock_volume = stock.get_volume()
        
        times = [date.strftime('%Y-%m-%d') for date in stock_volume.index]
        volumes = [float(price) for price in stock_volume.values]
        
        stock_data = {
            "times" : times,
            "volume" : volumes
        }
        return stock_data
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
    
class TickerRequest(BaseModel):
    ticker: str
    user_id: str

oauth2_scheme = OAuth2PasswordBearer(tokenUrl="token")

def verify_token(token: str = Depends(oauth2_scheme)):
    try:
        # Use Supabase's JWT decoding method
        user = supabase.auth.api.get_user(token)
        if user is None:
            raise HTTPException(status_code=401, detail="Invalid or expired token")
        return user
    except Exception as e:
        raise HTTPException(status_code=401, detail="Invalid or expired token")

@app.post("/add_ticker")
async def add_ticker(request: TickerRequest, user: dict = Depends(verify_token)):
    ticker = request.ticker
    user_id = request.user_id  # This should match user.id if passed from the frontend

    if not ticker or not user_id:
        raise HTTPException(status_code=400, detail="Missing ticker or user_id")

    try:
        response = supabase.from_('recent_tickers').insert([{'user_id': user_id, 'ticker': ticker}]).execute()
        if response.error:
            raise HTTPException(status_code=500, detail=f"Supabase insert failed: {response.error['message']}")

        # return {"message": "Ticker added successfully"}

    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Supabase insert failed: {str(e)}")

    if response.error:
        raise HTTPException(status_code=500, detail=response.error.message)

    # Fetch all tickers for this user
    tickers_response = supabase.from_('recent_tickers').select('id, created_at').eq('user_id', user_id).order('created_at', {'ascending': False}).execute()

    if tickers_response.error:
        raise HTTPException(status_code=500, detail=tickers_response.error.message)

    all_tickers = tickers_response.data

    # If more than 5, delete the oldest ones
    if len(all_tickers) > 5:
        tickers_to_delete = all_tickers[5:]
        ids_to_delete = [t['id'] for t in tickers_to_delete]
        delete_response = supabase.from_("recent_tickers").delete().in_("id", ids_to_delete).execute()

        if delete_response.error:
            raise HTTPException(status_code=500, detail=delete_response.error.message)

    return {"message": "Ticker added successfully"}


@app.get("/get_current_price/{ticker}")
async def get_current_price(ticker: str):
    try:
        stock = Stock(ticker)
        current_price = {
            "current_price" : stock.get_current_price()
        }
        return current_price
    except Exception as e:
        raise HTTPException(status_code= 500, detail=str(e))

@app.get("/get_percentage_from_period/{ticker}/{period}")
async def get_percentage_from_period(ticker:str, period: str):
    try:
        stock = Stock(ticker)
        
        percentage_change = {
            "percentage_change" : stock.get_percentage_change(period)
        }
        return percentage_change
    except Exception as e:
        
        raise HTTPException(status_code=500, detail=str(e))
    
@app.get("/get_previous_close/{ticker}/{period}")
async def get_previous_close(ticker: str, period: str):
    try:
        stock = Stock(ticker)
        previous_close = stock.get_previous_close(period)
        return previous_close
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))