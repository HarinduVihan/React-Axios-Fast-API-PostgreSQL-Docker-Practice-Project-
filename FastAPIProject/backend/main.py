from itertools import product
from fastapi import HTTPException

import uvicorn
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List

class Product(BaseModel):
    id: int
    name: str
    price:float

class ProductInput(BaseModel):
    name: str
    price: float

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

@app.get("/products/{id}", response_model=Product)
def get_product(id: int):
    for product in memory_db["products"]:
        if product.id == id:
            return product
    raise HTTPException(status_code=404, detail="Product not found")


@app.post("/products")
def add_product(product_input: ProductInput):
    new_id = len(memory_db["products"]) + 1
    product = Product(id = new_id, **product_input.dict())
    memory_db["products"].append(product)
    return product

@app.delete("/products/{product_id}")
def delete_product(product_id: int):
    for index, product in enumerate(memory_db["products"]):
        if product.id == product_id:
            removed_product = memory_db["products"].pop(index)
            return removed_product
    raise HTTPException(status_code=404, detail="Product not found")

@app.put("/products/{product_id}", response_model=Product)
def update_product(product_id: int, product_input: ProductInput):
    for index, product in enumerate(memory_db["products"]):
        if product.id == product_id:
            updated_product = Product(id=product_id, **product_input.dict())
            memory_db["products"][index] = updated_product
            return updated_product
    raise HTTPException(status_code=404, detail="Product not found")


if __name__ == "__main__":
    uvicorn.run(app,host="0.0.0.0",port=8000)