from .technicalIndicator import technicalIndicator

''' notes:
- sma calculates average closing prices
'''

class sma(technicalIndicator):
  def __init__(self, period):
    super().__init__(period)
    self.sma_values = []

  def calculate(self):
    if len(self.period) < 14:
      print(f"Not enough closing price data (need > 14 data points)")
      return []
    
    for i in range(14, len(self.period)):
      sma = sum(self.period[i-14:i]) / 14

      self.sma_values.append(sma)

    return self.sma_values

  def update(self, new_value):
    self.period.append(new_value)

    sma = sum(self.period[len(self.period)-14:len(self.period)]) / 14

    self.sma_values.append(sma)

    return self.sma_values


