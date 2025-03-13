import yfinance as yf
import json
import datetime as datetime

 
class Stock():
    
    def __init__(self, stock_ticker):
        self.stock = yf.Ticker(stock_ticker)
        self.info = self.stock.info
        self.financials =  self.stock.financials
    
    def check_available(self) -> bool:
        
        return 
   
    def get_opening_prices(self,period):
        
        stock_opening = self.stock.history(period='1mo')
        
        return stock_opening
    
    def get_closing_prices(self,period):
        
        stock_closing = self.stock.history(period)['Close']

        return stock_closing
    
    def get_price_to_earnings_ratio(self):
        return
    
    def get_year_to_date(self) -> int:
       return 0
   
    def print_info(self):
        return
    
    def get_revenue_growth(self):
        return
    
    def get_return_on_equity(self):
        return

if __name__=="__main__":
    stock = Stock("PLTR")
    
    print(stock.get_closing_prices())
    
