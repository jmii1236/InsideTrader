
''' notes:
- relative strength index: identifies overbought and oversold conditions and generates potential buy/sell signals
- measures speed and magnitude of recent price changes
- oscillates between 0-100
- rsi < 30 means oversold conditions (time to buy now when everyone is selling, cheap)
- rsi > 70 means overbought conditions (time to avoid buying the stock as prices may be ready to turn lower, expensive)
- rsi = 100 - (100/(1+RS)) = 100 - (100/(1+(average of upward price change/average of downward price change))), RS = average gain/loss over a specified period
'''

class rsi():
  def __init__(self, period):
    self.period = period
    self.oversold = 30
    self.overbought = 70
    self.rsi_values = []

  def calculate(self):
    '''steps:
    1. loop through entire closing price list (starting from second day)
    2. do change = current_close - previous_close
    3. if gain (change > 0), put it in Gain array, add a 0 to Loss array. if loss (change < 0), put it in Loss array, add 0 to Gain array. if neither (change == 0), put a zero in Gain and Loss array
    4. make sure the lists are the same length afterwards
    5. for each day after the 14th day, update that day's rsi value with the rs of the 14 days before it (e.g. day 16 will use data from day 3 to day 16)
    6. calculat rsi = 100 - (100/(1+(average of upward price change/average of downward price change)))

    '''
    if len(self.period) < 14:
      print(f"Not enough closing price data (need > 14 data points)")
      return []
    
    gain = []
    loss = []
    
    for i in range(1, len(self.period)):
      change = self.period[i] - self.period[i - 1]
      if change > 0:
        gain.append(change)
        loss.append(0)
      elif change < 0:
        loss.append(change)
        gain.append(0)
      elif change == 0:
        gain.append(0)
        loss.append(0)
    
    if len(loss) != len(gain) and len(loss) != len(self.period):
      print(f"Error in calculation")
      return []
      
    rsi_values = []

    for i in range(14, len(self.period)):
      gain_average = sum(gain[i-14:i]) / 14
      loss_average = sum(loss[i-14:i]) / 14

      if(loss_average == 0):
        rsi = 100
      else:
        rs = gain_average / loss_average
        rsi = 100 - (100 / (1 + rs))

      rsi_values.append(rsi)

    self.rsi_values = rsi_values
    return self.rsi_values
  
  def update(self):
    return
