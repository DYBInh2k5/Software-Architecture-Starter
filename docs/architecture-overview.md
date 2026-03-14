# Architecture Overview

## Chosen Style

Project nay su dung Clean Architecture de giam coupling giua business logic va framework.

## Layers

1. Domain
- Chua entity va repository contracts.
- Khong phu thuoc vao layer khac.

2. Application
- Chua use cases.
- Dieu phoi Domain de tao business flow.

3. Infrastructure
- Chua cac implementation cu the (database, external services).
- Implement contracts tu Domain.

4. Interface
- Chua API, controllers, routes.
- Goi Application use cases.

## Dependency Rule

Huong phu thuoc di vao trong:
- Interface -> Application -> Domain
- Infrastructure -> Domain

Domain khong import bat ky thu gi tu Application/Infrastructure/Interface.

## Why this structure

- De test nhanh use case
- De thay doi cong nghe ma it sua business core
- De scale theo bounded context hoac module
