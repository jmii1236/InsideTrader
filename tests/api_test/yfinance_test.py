import unittest
import os
import sys
from server.api.yfinance import Stock

class TestStock(unittest.TestCase):
    def setUp(self):
        """Initialize test stock instance"""
        self.stock = Stock("AAPL")  # Using Apple as test stock
    
    def test_stock_exists(self):
        """Test if stock object is created properly"""
        self.assertIsNotNone(self.stock)
        
    def test_stock_info(self):
        """Test if stock info is accessible"""
        self.assertIsNotNone(self.stock.info)
        
    def test_stock_financials(self):
        """Test if financials are accessible"""
        self.assertIsNotNone(self.stock.financials)

if __name__ == "__main__":
    unittest.main()
