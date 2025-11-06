import uvicorn
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List

class Product(BaseModel):
    name: str
    price:float

class Products(BaseModel):
    products: List[Product]

app = FastAPI()

origins = [
    "http://localhost:5173"
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

memory_db = {"products": []}

@app.get("/products", response_model=Products)
def get_products():
    return Products(products=memory_db["products"])

@app.post("/products")
def add_product(product: Product):
    memory_db["products"].append(product)
    return product

if __name__ == "__main__":
    uvicorn.run(app,host="0.0.0.0",port=8000)