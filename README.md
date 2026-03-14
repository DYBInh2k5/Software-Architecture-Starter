# Software Architecture Starter

Starter project theo Clean Architecture, tập trung tách rõ:
- Domain: business rules thuần
- Application: use cases
- Infrastructure: triển khai kỹ thuật
- Interface: HTTP/API layer

## Muc tieu

- De mo rong de dang theo module
- De test use case ma khong phu thuoc framework
- De thay doi database hoac transport ma it anh huong

## Cau truc

```
docs/
  adr/
src/
  domain/
  application/
  infrastructure/
  interface/
tests/
```

## Chay du an

1. Cai dependency:

```bash
npm install
```

2. Chay development:

```bash
npm run dev
```

3. Chay test:

```bash
npm test
```

## API mau

- `POST /users`
  - body:

```json
{
  "name": "Nguyen Van A",
  "email": "a@example.com"
}
```

## Buoc tiep theo goi y

- Them validation layer (zod/class-validator)
- Chuyen repository tu in-memory sang Postgres
- Them auth module va permission boundaries
