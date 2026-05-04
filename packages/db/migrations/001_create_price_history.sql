CREATE TABLE price_history (
  product_id TEXT,
  price FLOAT,
  timestamp TIMESTAMP DEFAULT now()
);
