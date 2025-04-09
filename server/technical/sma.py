from .technicalIndicator import technicalIndicator

''' notes:
- sma calculates average closing prices
'''

class sma(technicalIndicator):
  def __init__(self, prices, length):
    super().__init__(prices, length)
    self.sma_values = []

  def calculate(self):
    if len(self.prices) < self.length:
      print(f"Not enough closing price data (need > {self.length} data points)")
      return []
    
    for i in range(self.length, len(self.prices)):
      sma = sum(self.prices[i-self.length:i]) / self.length

      self.sma_values.append(sma)

    return self.sma_values

  def update(self, new_value):
    self.prices.append(new_value)

    sma = sum(self.prices[len(self.prices)-self.length:len(self.prices)]) / self.length

    self.sma_values.append(sma)

    return self.sma_values


