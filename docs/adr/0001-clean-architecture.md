# ADR 0001 - Adopt Clean Architecture

## Status

Accepted

## Date

2026-03-14

## Context

Can mot cau truc de:
- Bao ve business core truoc thay doi framework
- Ho tro unit test va maintenance dai han
- Tranh ro ri coupling giua API, DB va business logic

## Decision

Ap dung Clean Architecture voi 4 layer:
- Domain
- Application
- Infrastructure
- Interface

## Consequences

### Positive

- Tinh testability cao
- Tinh thay the cong nghe tot
- Codebase de hieu theo trach nhiem tung layer

### Negative

- Nhieu abstraction hon cho du an nho
- Can ky luat giu dependency rule
