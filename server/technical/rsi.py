from .technicalIndicator import technicalIndicator
''' notes:
- relative strength index: identifies overbought and oversold conditions and generates potential buy/sell signals
- measures speed and magnitude of recent price changes
- oscillates between 0-100
- rsi < 30 means oversold conditions (time to buy now when everyone is selling, cheap)
- rsi > 70 means overbought conditions (time to avoid buying the stock as prices may be ready to turn lower, expensive)
- rsi = 100 - (100/(1+RS)) = 100 - (100/(1+(average of upward price change/average of downward price change))), RS = average gain/loss over a specified period
'''

class rsi(technicalIndicator):
  def __init__(self, prices, length, oversold, overbought):
    super().__init__(prices, length)
    self.oversold = oversold
    self.overbought = overbought
    self.rsi_values = []
    self.gain = []
    self.loss = []

  def calculate(self):
    '''steps:
    1. loop through entire closing price list (starting from second day)
    2. do change = current_close - previous_close
    3. if gain (change > 0), put it in Gain array, add a 0 to Loss array. if loss (change < 0), put it in Loss array, add 0 to Gain array. if neither (change == 0), put a zero in Gain and Loss array
    4. make sure the lists are the same length afterwards
    5. for each day after the 14th day, update that day's rsi value with the rs of the 14 days before it (e.g. day 16 will use data from day 3 to day 16)
    6. calculat rsi = 100 - (100/(1+(average of upward price change/average of downward price change)))

    '''
    if len(self.prices) < self.length:
      print(f"Not enough closing price data (need > {self.length} data points)")
      return []
    
    for i in range(1, len(self.prices)):
      change = self.prices[i] - self.prices[i - 1]
      if change > 0:
        self.gain.append(change)
        self.loss.append(0)
      elif change < 0:
        self.loss.append(change)
        self.gain.append(0)
      elif change == 0:
        self.gain.append(0)
        self.loss.append(0)
    
    if len(self.loss) != len(self.gain) and len(self.loss) != len(self.prices):
      print(f"Error in calculation")
      return []
      
    for i in range(self.length, len(self.prices)):
      gain_average = sum(self.gain[i-self.length:i]) / self.length
      loss_average = sum(self.loss[i-self.length:i]) / self.length

      if(loss_average == 0):
        rsi = 100
      else:
        rs = gain_average / loss_average
        rsi = 100 - (100 / (1 + rs))

      self.rsi_values.append(rsi)

    return self.rsi_values
  
  # used to update rsi values if a new day[s] has passd?? 
  def update(self, new_price):
    self.prices.append(new_price)
    change = self.prices[len(self.prices)] - self.prices[len(self.prices) - 1]

    if change > 0:
      self.gain.append(change)
      self.loss.append(0)
    elif change < 0:
      self.loss.append(change)
      self.gain.append(0)
    elif change == 0:
      self.gain.append(0)
      self.loss.append(0)
    
    if len(self.loss) != len(self.gain) and len(self.loss) != len(self.prices):
      print(f"Error in calculation")
      return []
    
    gain_average = sum(self.gain[len(self.gain)-self.length:len(self.gain)]) / self.length
    loss_average = sum(self.loss[len(self.loss)-self.length:len(self.loss)]) / self.length

    if(loss_average == 0):
      rsi = 100
    else:
      rs = gain_average / loss_average
      rsi = 100 - (100 / (1 + rs))

    self.rsi_values.append(rsi)
    return self.rsi_values
