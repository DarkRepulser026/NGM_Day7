# Script test Postman

## Environment goi y
- `baseUrl = http://localhost:3000`
- `productId = <ProductId>`
- `inventoryId = <InventoryId>`

## 1. Tao product
### Request
- Method: `POST`
- URL: `{{baseUrl}}/api/v1/products`
- Body: `raw` -> `JSON`

```json
{
  "title": "Ao thun nam",
  "price": 200000,
  "images": ["https://placehold.co/600x400"],
  "description": "Ao co ban"
}
```

### Ky vong
- Server tra ve product vua tao.
- He thong tu tao 1 inventory tuong ung voi product do.

## 2. Lay tat ca inventory
### Request
- Method: `GET`
- URL: `{{baseUrl}}/api/v1/inventories`

### Ky vong
- Tra ve danh sach inventory.
- Moi inventory co `product` da duoc populate.

## 3. Lay inventory theo ID
### Request
- Method: `GET`
- URL: `{{baseUrl}}/api/v1/inventories/{{inventoryId}}`

### Ky vong
- Tra ve 1 inventory.
- Field `product` da join voi product.

## 4. Add stock
### Request
- Method: `POST`
- URL: `{{baseUrl}}/api/v1/inventories/add-stock`
- Body: `raw` -> `JSON`

```json
{
  "product": "{{productId}}",
  "quantity": 10
}
```

### Ky vong
- `stock` tang them `10`.

## 5. Remove stock
### Request
- Method: `POST`
- URL: `{{baseUrl}}/api/v1/inventories/remove-stock`
- Body: `raw` -> `JSON`

```json
{
  "product": "{{productId}}",
  "quantity": 2
}
```

### Ky vong
- `stock` giam di `2`.
- Neu khong du stock, server tra loi loi.

## 6. Reservation
### Request
- Method: `POST`
- URL: `{{baseUrl}}/api/v1/inventories/reservation`
- Body: `raw` -> `JSON`

```json
{
  "product": "{{productId}}",
  "quantity": 3
}
```

### Ky vong
- `stock` giam `3`.
- `reserved` tang `3`.

## 7. Sold
### Request
- Method: `POST`
- URL: `{{baseUrl}}/api/v1/inventories/sold`
- Body: `raw` -> `JSON`

```json
{
  "product": "{{productId}}",
  "quantity": 1
}
```

### Ky vong
- `reserved` giam `1`.
- `soldCount` tang `1`.

## Luong test de xac nhan
1. Tao product.
2. Add stock.
3. Reservation.
4. Sold.
5. GET inventory theo ID de kiem tra du lieu cuoi cung.