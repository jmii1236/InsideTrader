class technicalIndicator():
  def __init__(self, period):
    self.period = period

  def calculate(self):
    raise NotImplementedError("calculate() not implemented in sublass")
  
  def update(self):
    raise NotImplementedError("update() not implemented in subclass")