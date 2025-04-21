import numpy
import pandas
from ..api.yf import Stock
import datetime
from ..technical import TechnicalIndicator


class Profits:
    
    def __init__(self, time_start : datetime, time_end : datetime, profit: float):
        self._time_start = time_start
        self._time_end = time_end
        self._profit = profit
        
    @property
    def time_start(self) -> datetime:
        return self._time_start
    
    @time_start.setter
    def time_start(self, value : datetime):
        self._time_start = value
    
    @property
    def time_end(self) -> datetime:
        return self._time_end

    @time_start.setter
    def time_end(self, value : datetime):
        time_end = self._time_end
    
    @property
    def profit(self):
        return self._profit
    
    @profit.setter
    def profit(self, value : float):
        self._profit = value
    
class Loss:
    
    def __init__(self,time_start : datetime, time_end : datetime, loss: float):
        self._time_start = time_start
        self._time_end = time_end
        self._loss = loss
    
    @property
    def time_start(self) -> datetime:
        return self._time_start
    
    @time_start.setter
    def time_start(self, value : datetime):
        self._time_start = value
        
    @property
    def time_end(self) -> datetime:
        return self._time_end
    
    @time_end.setter
    def time_end(self, value : datetime):
        self._time_end = value
    
    @property
    def loss(self) -> float:
        return self._loss
    
    @loss.setter
    def loss(self, value : float):
        self._loss = float

class Condition:
    
    def __init__(self, first_indication: str, symbol: str, second_indication: str):
        self._symbol = symbol
        self._first_indication = first_indication
        self._second_indication = second_indication    
    
    @property
    def symbol(self) -> str:
        return self._symbol
    
    @symbol.setter
    def symbol(self, value: str):
        if not isinstance(value, str):
            raise ValueError("Symbol must be a string")
        self._symbol = value
    
    @property
    def first_indication(self) -> str:
        return self._first_indication
    
    @first_indication.setter
    def first_indication(self, value: str):
        if not isinstance(value, str):
            raise ValueError("First indication must be a string")
        self._first_indication = value
    
    @property
    def second_indication(self) -> str:
        return self._second_indication
    
    @second_indication.setter
    def second_indication(self, value: str):
        if not isinstance(value, str):
            raise ValueError("Second indication must be a string")
        self._second_indication = value
    
    def check_condition():
        
    def __str__(self) -> str:
        return f"Condition: {self._first_indication} {self._symbol} {self._second_indication}"
        
class Strategy():
    
    def __init__(self, indicator: str, start_time: int, end_time: int, starting_capitial: int):
        self._ticker = indicator
        self._start_time = start_time
        self._end_time = end_time
        self._technical_indicators = []
        self._conditions = list[Condition]
        self._indicator_values = list[TechnicalIndicator]
        self._profit_and_loss = starting_capitial
        self._profits = list[Profits]
        self._losses = list[Loss]

    @property
    def ticker(self) -> str:
        return self._ticker
    
    @ticker.setter
    def ticker(self, value: str):
        if not isinstance(value, str):
            raise ValueError("Ticker must be a string")
        self._ticker = value
        
    @property
    def start_time(self) -> int:
        return self._start_time
    
    @start_time.setter
    def start_time(self, value: int):
        if not isinstance(value, int):
            raise ValueError("Start time must be an integer")
        if hasattr(self, '_end_time') and value > self._end_time:
            raise ValueError("Start time cannot be later than end time")
        self._start_time = value
        
    @property
    def end_time(self) -> int:
        return self._end_time

    def buy(self,index,stuff):
        
    @end_time.setter
    def end_time(self, value: int):
        if not isinstance(value, int):
            raise ValueError("End time must be an integer")
        if value < self._start_time:
            raise ValueError("End time cannot be earlier than start time")
        self._end_time = value
    
    def add_indicator(self, technical_indicator : TechnicalIndicator, *args, **kwargs):
        
        self._technical_indicators.append(technical_indicator)
    
    def get_technical_indicator_values(self):
        self._indicator_values.clear()
        for indicator in self.technical_indicators():
            self._indicator_values.append(indicator.calculate())
    
    def add_condition(self,first_indication : str, second_indication : str, symbol : str):
        match symbol:
            case ">":
                pass
            case "<":
                pass
            case "=":
                pass
            case _:
                return ValueError("Incorrect Symbol")
        
        match first_indication:
            case "price":
                pass
            case _:
                found_indicator = False
                for indicator in self._technical_indicators():
                    if(indicator.getIndicator == first_indication):
                        found_indicator = True
                if(found_indicator == False):
                    return ValueError("Cannot find first indicator")
                
        match second_indication:
            case "price":
                pass
            case _:
                found_indicator = False
                for indicator in self._technical_indicators():
                    if(indicator.getIndicator == second_indication):
                        found_indicator = True
                if(found_indicator == False):
                    return ValueError("Cannot find the second indicator")
        condition = Condition(first_indication,symbol,second_indication)
        self._conditions.append(condition) 
    
    def run(self):
        self.get_technical_indicator_values();
        
        stock = Stock(self._ticker)
        closing_prices = stock.get_closing_prices()
        index = 0
        
        while index < closing_prices.length:
            for indicator in self._technical_indicators:
    
    def get_indicator_values(self):
        
        for indicator in self._indicator_values:
                  
            
    def __str__(self):
        return f"Ticker: {self.ticker}\n Technical Indicators: {self.technical_indicators}"