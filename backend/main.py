from fastapi import FastAPI

app = FastAPI()

@app.get("/")
def root():
    return {"message": "Api is flippin running"}


@app.get('/genScene')
def scene(prompt: str):
    result = generateScene(prompt)
    return {"result" : result}