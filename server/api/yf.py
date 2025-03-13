import yfinance as yf
import json
import datetime as datetime

# try/except in yf.py function definitions -> handling errors specfic to functionality (e.g. issues related to stock data)

class Stock():
    
    def __init__(self, stock_ticker):
        self.stock = yf.Ticker(stock_ticker)
        self.info = self.stock.info
        self.financials =  self.stock.financials
    
    def check_available(self) -> bool:
        try:
            if self.info is not None:
                return True
        except:
            return False
   
    def get_opening_prices(self,period):
        try:
            stock_opening = self.stock.history(period)['Open']
            return stock_opening
        except Exception as e:
            print(f"Error fetching opening prices: {e}")
            return None
    
    def get_closing_prices(self,period):
        try:
            stock_closing = self.stock.history(period)['Close']
            return stock_closing
        except Exception as e:
            print(f"Error fetching closing prices: {e}")
            return None
    
    def get_price_to_earnings_ratio(self):
        try:
            return self.info.get("trailingPE")
        except Exception as e:
            print(f"Error fetching PE ratio: {e}")
            return None
    
    def get_year_to_date(self) -> int:
       try:
            stock_ytd = self.stock.history(period="ytd")
            if stock_ytd.empty:
                print("No YTD data available")
                return None
            start_price = stock_ytd['Close'].iloc[0] # first closing price of the year
            latest_price = stock_ytd['Close'].iloc[-1] # latest closing price
            ytd = ((latest_price - start_price) / start_price) * 100
            return round(ytd, 2)
       except Exception as e:
           print(f"Error fetching YTD return: {e}")
           return None
   
    def print_info(self):
        print
    
    def get_revenue_growth(self):
        return
    
    def get_return_on_equity(self):
        return

if __name__=="__main__":
    stock = Stock("PLTR")
    
    print(stock.get_closing_prices())
    
