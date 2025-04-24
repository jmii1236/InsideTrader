import asyncio
import json
import os
from pathlib import Path
from fastapi import APIRouter, HTTPException
from twikit import Client
from twikit.errors import TwitterException

router = APIRouter(prefix="/sentiment")
USERNAME = 'burningmoney007'
EMAIL = 'burningmoney007@gmail.com'
PASSWORD = 'Oddblaster300'

# Define data directory in user's home
COOKIE_PATH = 'server/api/.cookies/cookies.json'

async def get_twitter_client():
    client = Client('en-US')
    with open(COOKIE_PATH, 'w', encoding='utf-8') as f:
        json.dump(COOKIE_PATH, f, indent=4)
    print(f"Successfully wrote cookies to {COOKIE_PATH}")
    try:
        await client.login(
            auth_info_1=USERNAME,
            auth_info_2=EMAIL,
            password=PASSWORD,
        )
        
        client.save_cookies(str(COOKIE_PATH))
        os.chmod(COOKIE_PATH, 0o600)  # Read/write for owner only
        return client
    except TwitterException as e:
        raise HTTPException(status_code=429, detail=str(e))

@router.get("/tweets")
async def get_tweets(cursor: str = None):
    try:
        client = await get_twitter_client()
        tweets = await client.search_tweet('spy', 'Latest', cursor=cursor)
        
        return {
            "tweets": [{
                "user_name": tweet.user.name,
                "text": tweet.text,
                "created_at": tweet.created_at
            } for tweet in tweets],
            "next_cursor": tweets.next_cursor if hasattr(tweets, 'next_cursor') else None
        }
    except TwitterException as e:
        raise HTTPException(status_code=500, detail=str(e))








