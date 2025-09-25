# Api con MongoDB.

Backend con Arquitectura Limpia y SOLID, autenticación JWT y contraseñas seguras con bcrypt; pensado como base reutilizable.

## 1 Correr el siguiente commando para inciar Docker:

```
docker compose up -d
```

## 2 Correr el siguiente commando para inciar la aplicacion:

```
npm run dev
```


## Endpoints
```
                                INGREDIENTES

POST = http://localhost:3000/inventory/create          -  Creacion de ingrediente.
GET  = http://localhost:3000/inventory/ingredients     -  Obtener todos los ingredientes.
GET  = http://localhost:3000/inventory/ingredient/:id  -  Obtener ingrediente por ID.
PUT  = http://localhost:3000/inventory/ingredient/:id  -  Actualizar ingrediente por ID.
DEL  = http://localhost:3000/inventory/ingredient/:id  -  Eliminar ingrediente por ID.


                                    AUTH

POST = http://localhost:3001/user/register  -  Creacion de usuario.
POST = http://localhost:3001/user/login     -  Autenticación de usuario.
```


## Bodys

```
user/register

    {
        "name": "Jhon", 
        "lastName": "Doe",
        "email": "google@gmail.com",
        "password": "1234"
    }
```

```
user/login

    {
        "email": "google@gmail.com",
        "password": "1234"
    }
```

```
inventory/create

    {
        "name":"Sal",
        "unit":"kg",
        "quantity": 1,
        "pricePerUnit": 3500
    }
```

