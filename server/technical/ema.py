from .technicalIndicator import technicalIndicator

''' notes:
- ema places a greater weight and significance on most recent data points
- formula: ema(today) = (valuetoday * (smoothing/(1+days)) + emayesterday * (1-(smoothing/(1+days))))
- smoothing factor is most common as 2 -> gives most recent observation more weight
- the multiplier for smoothing = [2 / (number of observations + 1)] (most likely using 14 or 12 days)
- then, ema = closing price * multiplier + emayesterday * (1 - multiplier)
- 12 and 26 day emas are the most often used -> can be used for macd and ppo
50 and 200 day emas are used for long-term trends
- ema vs sma: ema gives higher weights to recent prices, while the sma assigns equal weights to all values
- ema more sensitive to latest price changes
- interpretation: a rising ema = a support to price action, a falling ema = a resistance. investors look to buy when the price is near the rising ema and sell when the price is near the falling ema.
- initial ema value is sma of the first day
'''

class ema(technicalIndicator):
  def __init__(self, prices, length):
    super().__init__(prices, length)
    self.ema_values = []

  def calculate(self):
    if len(self.prices) < self.length:
      print(f"Not enough closing price data (need > {self.length} data points)")
      return []
    
    multiplier = 2 / (self.length + 1)

    first_ema = sum(self.prices[0:self.length]) / self.length
    self.ema_values.append(first_ema)

    for i in range(self.length, len(self.prices)):
      prev_ema = self.ema_values[-1]
      ema = self.prices[i] * multiplier + prev_ema * (1 - multiplier)
      self.ema_values.append(ema)

    return self.ema_values


  def update(self, new_value):
    multiplier = 2 / (self.length + 1)
    self.prices.append(new_value)
    prev_ema = self.ema_values[-1]

    ema = self.prices[len(self.prices)] * multiplier + prev_ema * (1 - multiplier)

    self.ema_values.append(ema)

    return self.ema_values