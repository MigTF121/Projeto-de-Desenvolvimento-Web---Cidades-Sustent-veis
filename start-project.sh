#!/bin/bash

echo "🚀 Iniciando Ecomap..."
echo ""

# Verificar se o MongoDB está rodando
echo "🔍 Verificando MongoDB..."
if ! pgrep -x "mongod" > /dev/null; then
    echo "⚠️  MongoDB não está rodando!"
    echo "📝 Iniciando MongoDB..."
    
    # Tentar iniciar o MongoDB
    if command -v systemctl &> /dev/null; then
        sudo systemctl start mongod
    else
        # Se systemctl não estiver disponível, tentar iniciar manualmente
        mongod --fork --logpath /var/log/mongodb.log --dbpath /var/lib/mongodb
    fi
    
    sleep 2
    
    if pgrep -x "mongod" > /dev/null; then
        echo "✅ MongoDB iniciado com sucesso!"
    else
        echo "❌ Não foi possível iniciar o MongoDB automaticamente"
        echo "Por favor, inicie o MongoDB manualmente antes de continuar"
        exit 1
    fi
else
    echo "✅ MongoDB já está rodando"
fi

echo ""
echo "📦 Populando banco de dados com dados iniciais..."
node seed-database.js

echo ""
echo "🏃 Iniciando servidor NestJS..."
echo "📍 Acesse: http://localhost:3000"
echo ""

npm run start:dev
