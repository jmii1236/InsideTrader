from fastapi import FastAPI, HTTPException, Request
from fastapi.middleware.cors import CORSMiddleware
from .api.yf import Stock
import datetime as date
from pydantic import BaseModel
from supabase import create_client, Client
import os
from dotenv import load_dotenv
from .middlewares.login import router


from selenium import webdriver
from selenium.webdriver.chrome.service import Service
from selenium.webdriver.chrome.options import Options
from selenium.webdriver.common.by import By
from webdriver_manager.chrome import ChromeDriverManager
import asyncio
import time

from selenium.webdriver.support.ui import WebDriverWait
from selenium.webdriver.support import expected_conditions as EC
# options = Options()
# options.headless = True


from .api.macro.news import router
from .api.x import router

load_dotenv()
app = FastAPI()

app.include_router(router)
app.include_router(router, prefix="/news")
app.include_router(router, prefix="/sentiment")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # In production, replace with your frontend URL
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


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
    
@app.get("/company_research")
async def get_company_link(company_symbol: str):
    # Basic sanitation: uppercase the symbol
    symbol = company_symbol.upper()

    # Construct URL to Yahoo Finance page for company symbol
    url = f"https://finance.yahoo.com/quote/{symbol}"

    return {"investor_page_url": url}
# def scrape_company_data(company_name: str):
#     options = Options()
#     options.headless = True
#     options.add_argument("--no-sandbox")
#     options.add_argument("--disable-dev-shm-usage")
#     # optionally add user-agent headers or other chrome options here

#     driver = webdriver.Chrome(service=Service(ChromeDriverManager().install()), options=options)

#     try:
#         # Navigate to Google search for the company name
#         query = f"{company_name} stock"
#         url = f"https://www.google.com/search?q={query}"
#         driver.get(url)

#         wait = WebDriverWait(driver, 10)

#         # Wait for and find the element with relevant company data
#         element = wait.until(EC.presence_of_element_located((By.XPATH, "//div[@class='BNeawe iBp4i AP7Wnd']")))

#         # Extract the text or other info
#         text = element.text

#         # Return or parse as you need
#         return {"company_info": text}

#     except Exception as e:
#         print(f"Exception during scrape: {e}")
#         return {"error": str(e)}

#     finally:
#         driver.quit()

# @app.post("/company_research")
# async def get_company_data(request: CompanyRequest):
#     company_name = request.companyName
#     print(f"Scraping data for: {company_name}")

#     loop = asyncio.get_event_loop()
#     data = await loop.run_in_executor(None, scrape_company_data, company_name)
#     if not data or data.get("summary") == "":
#         raise HTTPException(status_code=404, detail="No company data found")
#     return data