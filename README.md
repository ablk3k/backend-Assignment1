# Menu Management API

## Project Description

This is a simple Node.js Express server that provides an API for managing a menu. The menu items are stored in a JSON file (`data.json`). The API supports CRUD operations: Create, Read, Update, and Delete menu items.

## How to Install Dependencies

Run the following command to install the required dependencies:

```
npm install
```

## How to Run the Server

Start the server by running:

```
node server.js
```

The server will run on `http://localhost:3000`.

## List of API Routes

- `GET /` - Check if the server is running
- `GET /hello` - Get a hello message from the server
- `GET /time` - Get the current server time
- `GET /status` - Get server status (OK)
- `GET /menu` - Retrieve all menu items
- `POST /menu` - Add new menu item(s)
- `PUT /menu/:id` - Update a menu item by ID
- `DELETE /menu/:id` - Delete a menu item by ID

## Example Postman Requests

### GET /menu
- Method: GET
- URL: `http://localhost:3000/menu`
- Response: JSON array of menu items

!["GET" method](image-2.png)

### POST /menu
- Method: POST
- URL: `http://localhost:3000/menu`
- Headers: `Content-Type: application/json`
- Body (raw JSON):
```json
{
  "name": "Tashkent plov",
  "description": "A fragrant, slightly moist and deeply savory rice dish cooked with tender meat, carrots, and spices in the classic Uzbek style.",
  "price": "3 290"
}
```
- Response: JSON of the added item(s)

!["POST" method example](image.png)

### PUT /menu/:id
- Method: PUT
- URL: `http://localhost:3000/menu/1766064206102`
- Headers: `Content-Type: application/json`
- Body (raw JSON):
```json
{
  "name": "Chicken doner",
  "description": "Tender marinated chicken, grilled to a golden finish and served with fresh vegetables and sauce in a soft flatbread.",
  "price": "2 790"
}
```
- Response: `{ "message": "Menu item updated" }`

!["PUT" method](image-1.png)

### DELETE /menu/:id
- Method: DELETE
- URL: `http://localhost:3000/menu/1766064206102`
- Response: `{ "success": true }`

!["DELETE" method](image-3.png)

### Server demo routes

![GET/](image-5.png)

![GET/hello](image-6.png)

![GET/time](image-7.png)

![GET/status](image-8.png)

### Personal experience with first assignment

- There was a problem where description part was empty, I was confused as why it happened. As it happened, I was typing 'desciption' without letter 'r' XD
- Everything else was fine, postman app wasn't so hard as I expected. Looking forward for more assignments like this one!