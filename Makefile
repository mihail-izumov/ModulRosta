# Модуль Роста (gderost.ru) — локальный просмотр без выкладки.
# Порт 5174 — как в tools/ЗАПУСК.command (0err на 5173).

PORT ?= 5174
PREVIEW_PORT ?= 4173
HOST ?= 127.0.0.1

.PHONY: help install dev build preview open

help:
	@echo "Модуль Роста — локальный просмотр"
	@echo ""
	@echo "  make dev       vitepress dev  → http://$(HOST):$(PORT)/"
	@echo "  make preview   сборка + vitepress preview → http://$(HOST):$(PREVIEW_PORT)/"
	@echo "  make build     только npm run docs:build"
	@echo ""
	@echo "Или двойной клик: tools/ЗАПУСК.command"

install:
	npm install

dev: install
	./node_modules/.bin/vitepress dev --port $(PORT) --host $(HOST)

build:
	npm run docs:build

preview: build
	./node_modules/.bin/vitepress preview --port $(PREVIEW_PORT) --host $(HOST)

open:
	@open "http://$(HOST):$(PORT)/" 2>/dev/null || true