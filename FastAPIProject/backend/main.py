import uvicorn
from fastapi import FastAPI, HTTPException, Depends , status ,Response
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List, Annotated
import models
from database import engin,SessionLocal
from sqlalchemy.orm import Session

app = FastAPI()
models.Base.metadata.create_all(bind=engin)

class ProductBase(BaseModel):
    name: str
    price:float

class Product(ProductBase):
    id: int

class Products(BaseModel):
    products: List[Product]

def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()

db_dependency = Annotated[Session, Depends(get_db)]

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


@app.get("/products", response_model=Products)
def get_products(db: Session = Depends(get_db)):
    products = db.query(models.Product).all()
    return {"products": products}

# @app.get("/products/{id}", response_model=ProductBase)
# def get_product(id: int):
#     for product in memory_db["products"]:
#         if product.id == id:
#             return product
#     raise HTTPException(status_code=404, detail="Product not found")


@app.post("/products", response_model=ProductBase)
def add_product(product: ProductBase, db: Session = Depends(get_db)):
    new_product = models.Product(**product.dict())
    db.add(new_product)
    db.commit()
    db.refresh(new_product)
    return new_product

# @app.delete("/products/{product_id}")
# def delete_product(product_id: int):
#     for index, product in enumerate(memory_db["products"]):
#         if product.id == product_id:
#             removed_product = memory_db["products"].pop(index)
#             return removed_product
#     raise HTTPException(status_code=404, detail="Product not found")

@app.delete("/products/{product_id}")
def delete_product(product_id: int , db:Session = Depends(get_db)):
    product_query = db.query(models.Product).filter(models.Product.id == product_id)
    product = product_query.first()
    if product == None:
        raise HTTPException(status_code=404, detail="Product not found")

    product_query.delete(synchronize_session=False)
    db.commit()

    return Response(status_code=status.HTTP_204_NO_CONTENT)

# @app.put("/products/{product_id}", response_model=Product)
# def update_product(product_id: int, product_input: ProductInput):
#     for index, product in enumerate(memory_db["products"]):
#         if product.id == product_id:
#             updated_product = Product(id=product_id, **product_input.dict())
#             memory_db["products"][index] = updated_product
#             return updated_product
#     raise HTTPException(status_code=404, detail="Product not found")


# @app.put("/products/{product_id}", response_model=Product)
# def update_product(product_id: int, Product: Product):
#     for index, product in enumerate(memory_db["products"]):
#         if product.id == product_id:
#             updated_product = Product(id=product_id, **Product.dict())
#             memory_db["products"][index] = updated_product
#             return updated_product
#     raise HTTPException(status_code=404, detail="Product not found")

if __name__ == "__main__":
    uvicorn.run(app,host="0.0.0.0",port=8000)