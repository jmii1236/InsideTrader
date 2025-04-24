import os
from fastapi import APIRouter
import requests



router = APIRouter(prefix="/news")

@router.get("/economy_news")
def get_economy_news():
    print("Hello World")
    get_response = requests.get("https://newsdata.io/api/1/news?apikey=pub_823110b26ee590302ff18ed902c53a5de1651&q=economy%20news")
    
    return get_response.json()

@router.get("/{news}")
def get_ticker_news():
    get_response = requests.get()