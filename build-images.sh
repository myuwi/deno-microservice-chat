#!/bin/bash
docker build -t deno_chatapp_chat ./apps/chat
docker build -t deno_chatapp_user ./apps/user
docker build -t deno_chatapp_web --build-arg GIT_REVISION=1.0.3 ./apps/web
