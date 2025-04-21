class TechnicalIndicator():
  def __init__(self, prices, length):
    self.prices = prices
    self.length = length

  def calculate(self):
    raise NotImplementedError("calculate() not implemented in sublass")
  
  def update(self):
    raise NotImplementedError("update() not implemented in subclass")