from fastapi import FastAPI


app = FastAPI()

@app.get("/")
async def root():
    return {"message" : "HelLo World"}

@app.get("/test")
async def stuff():
    return {"message" : "pop"}