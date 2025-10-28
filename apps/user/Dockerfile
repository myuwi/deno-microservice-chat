FROM denoland/deno:alpine-2.1.2

WORKDIR /app

COPY . .
RUN deno cache main.ts

EXPOSE 8020

CMD ["run", "-A", "main.ts"]
