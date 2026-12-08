FROM golang:1.22-alpine AS builder

WORKDIR /app
COPY go.mod go.sum* ./
RUN go mod download

COPY *.go ./
RUN CGO_ENABLED=0 GOOS=linux go build -ldflags="-s -w" -o /ruta-server .

FROM alpine:latest
WORKDIR /app
COPY --from=builder /ruta-server /app/ruta-server
COPY static /app/static

EXPOSE 8090
ENTRYPOINT ["/app/ruta-server"]
