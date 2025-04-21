import yfinance as yf
import json
import datetime as datetime
import pandas as pd

# try/except in yf.py function definitions -> handling errors specfic to functionality (e.g. issues related to stock data)

class Stock():
    
    def __init__(self, stock_ticker):
        self.stock = yf.Ticker(stock_ticker)
        self.info = self.stock.info
        self.financials = self.stock.financials
    
    def check_available(self) -> bool:
        try:
            if self.info is not None:
                return True
        except:
            return False
   
    def get_opening_prices(self):
        try:
            stock_opening = self.stock.history(period='max')['Open']
            return stock_opening
        except Exception as e:
            print(f"Error fetching opening prices: {e}")
            return None
    
    def get_closing_prices(self):
        try:
            stock_closing = self.stock.history(period='max')['Close']
            return stock_closing
        except Exception as e:
            print(f"Error fetching closing prices: {e}")
            return None
    
    def get_price_to_earnings_ratio(self):
        try:
            stock_pe = self.info.get("trailingPE")
            if(not stock_pe):
                print('No P/E ratio available')
                return None
            return stock_pe
        except Exception as e:
            print(f"Error fetching PE ratio: {e}")
            return None
    
    def get_year_to_date(self) -> float:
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
        return
    
    def get_revenue_growth(self) -> float:
        try:
            financials = self.stock.financials
            if 'Total Revenue' in financials.index:
                latest_rev = financials.loc['Total Revenue', financials.columns[0]]
                previous_rev = financials.loc['Total Revenue', financials.columns[1]]

                if pd.isna(latest_rev) or pd.isna(previous_rev):
                    print("Revenue data is NaN.")
                    return None
                
                if previous_rev == 0: # no growth from 0
                    print("Previous revenue is zero.")
                    return None
                
                revenue_growth = ((latest_rev - previous_rev) / previous_rev) * 100
                return round(revenue_growth, 2)
            else:
                print("Revenue data is unavailable.")
        except Exception as e:
            print(f"Error fetching revenue growth: {e}")
            return None
    
    def get_return_on_equity(self) -> float:
        try:
            financials = self.stock.financials
            balancesheet = self.stock.balancesheet
            if 'Net Income' in financials.index and 'Stockholders Equity' in balancesheet.index:
                net_income = financials.loc['Net Income', financials.columns[0]]
                equity = balancesheet.loc['Stockholders Equity', balancesheet.columns[0]]

                if pd.isna(net_income) or pd.isna(equity):
                    print("Net income or stockholders equity is NaN.")
                    return None

                if equity == 0:
                    print("Stockholders equity is zero.")
                    return None
                
                return_on_equity = (net_income / equity) * 100
                return round (return_on_equity, 2)
            else:
                print("ROE data is unavailable.")
                return None
        except Exception as e:
            print(f"Error fetching return on equity: {e}")
            return None

    def get_high_prices(self):
        try:
            stock_high = self.stock.history(period='max')['High']
            return stock_high
        except Exception as e:
            print(f"Error fetching high prices: {e}")
            return None

    def get_low_prices(self):
        try:
            stock_low = self.stock.history(period='max')['Low']
            return stock_low
        except Exception as e:
            print(f"Error fetching low prices: {e}")
            return None
        
    def get_adj_close_prices(self):
        try:
            stock_adj_close = yf.download("TSLA", auto_adjust=False)['Adj Close']
            return stock_adj_close
        except Exception as e:
            print(f"Error fetching adj close prices: {e}")
            return None
        
    def get_volume(self):
        try:
            stock_volume = self.stock.history(period='max')['Volume']
            return stock_volume
        except Exception as e:
            print(f"Error fetching volume data: {e}")
            return None
        
    def get_current_price(self) -> int:
        try:
            stock_current_price = self.stock.info["regularMarketPrice"]
        except Exception as e:
            print(f"Error fetching current stock price data: {e}")
            return None
        return stock_current_price

    def get_percentage_change(self,period : str):
        try:
            stock_current_price = self.get_current_price()
            stock_price_from_period = self.stock.history(period=period, interval="1d")
            price_from_period = stock_price_from_period["Close"][-2]
            return round((stock_current_price - price_from_period)/ price_from_period * 100,2)
        except Exception as e:
            print(f"Error fetching percentage stock price data: {e}")
            
    def get_previous_close(self, period :str ) -> float:
        try:
            stock_history = self.stock.history(period=period)
            previous_close = stock_history['Close'].iloc[-2]
            return round(float(previous_close),2)
        except Exception as e:
            print(f"Error fetching previous close price: {e}")
            return None
        
    
if __name__ == "__main__":
    stock = Stock("PLTR")
    print(stock.get_high_prices())
