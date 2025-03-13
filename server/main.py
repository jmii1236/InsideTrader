from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from .api.yf import Stock
import datetime as date

# try/except in main.py fastapi route handlers -> handling broder errors like invalid routes, bad user input, network/server errors

app = FastAPI()
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # In production, replace with your frontend URL
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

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

@app.get("/get_closing_prices")
def get_closing_price():  # Made this async
    try:
        stock = Stock("PLTR")
    
        stock_closing_prices = stock.get_closing_prices("1mo")
        
        times = [date.strftime('%Y-%m-%d') for date in stock_closing_prices.index]
        prices = [float(price) for price in stock_closing_prices.values]
        
        
        stock_data = {
            "time" : times,
            "closing_price" : prices
        }
        
        return stock_data
    
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
    
@app.get("/get_opening_prices")
def get_opening_prices():
    try:
        stock = Stock("PLTR")
        


        
        return 
    except Exception as e:
        
        raise HTTPException(status_code=500, detail=str(e))