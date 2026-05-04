export async function trackPrice(product_id, price) {
  await db.query(
    `INSERT INTO price_history VALUES ($1,$2,NOW())`,
    [product_id, price]
  );
}
