# MAD 307 Final Exam - Version B (Riverside Motors)

Starter project for the final exam.

## Getting started

```bash
npm install
ng serve
```

Open `http://localhost:4200/`.


## What is in the starter

| File | What it is |
| --- | --- |
| `src/app/vehicle.ts` | `Vehicle` interface |
| `src/app/vehicle-store.ts` | `VehicleStore` service with three hard-coded vehicles |
| `src/app/vehicle-list/` | `VehicleList` page, path `''` |
| `src/app/vehicle-detail/` | `VehicleDetail` page, path `vehicles/:id` |
| `src/app/test-drive-form/` | `TestDriveForm` page, path `test-drive`, plain HTML form |
| `src/app/app.routes.ts` | the routes |

## API documentation

The API is read-only and only supports `GET` requests. No key or login is needed.

### Base URL

```
https://mad307.roadwork.ca/b
```

### Forming a request

Every request is the base URL, then the endpoint path. Every path ends in `.json`.

```
<base url> + <endpoint>
https://mad307.roadwork.ca/b + /vehicles.json
```

### Endpoints

| Method | Endpoint | Returns |
| --- | --- | --- |
| GET | `/vehicles.json` | all vehicles, wrapped in a list response |
| GET | `/vehicles/{id}.json` | one vehicle. Replace `{id}` with the vehicle's id |

#### GET /vehicles.json

Full URL: `https://mad307.roadwork.ca/b/vehicles.json`

The vehicles are **not** returned as a plain array. They are inside `results`:

```json
{
  "count": 12,
  "results": [
    { "id": 1, "make": "Toyota", ... },
    { "id": 2, "make": "Honda", ... }
  ]
}
```

| Field | Type | Notes |
| --- | --- | --- |
| `count` | number | how many vehicles are in `results` |
| `results` | array of vehicles | each item has the same shape as a single vehicle below |

#### GET /vehicles/{id}.json

Full URL for vehicle 3: `https://mad307.roadwork.ca/b/vehicles/3.json`

This returns one vehicle object on its own, with no wrapper:

```json
{
  "id": 1,
  "make": "Toyota",
  "model": "Corolla",
  "year": 2022,
  "price": 24995,
  "mileage": 38500,
  "fuelType": "Gasoline",
  "transmission": "Automatic",
  "colour": "Silver",
  "features": [
    "Backup camera",
    "Apple CarPlay",
    "Lane keep assist",
    "Heated seats"
  ],
  "description": "A reliable compact sedan with low running costs and a full set of safety features."
}
```

| Field | Type | Notes |
| --- | --- | --- |
| `id` | number | 1 to 12 |
| `make` | string |  |
| `model` | string |  |
| `year` | number |  |
| `price` | number | in dollars, for example `24995` |
| `mileage` | number | in kilometres, `0` for a new vehicle |
| `fuelType` | string | `Gasoline`, `Hybrid` or `Electric` |
| `transmission` | string | `Automatic` or `Manual` |
| `colour` | string |  |
| `features` | array of strings | can be empty |
| `description` | string |  |

### Errors

An id that does not exist, for example `/vehicles/99.json`, returns status **404**.

### Tip

Paste any of the URLs above into your browser to see the real data before you write code.
