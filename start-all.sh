#!/bin/bash

echo "Installing dependencies..."
cd epic-app && npm install &
cd titan-app && npm install &
cd ovation-app && npm install &
wait

echo "Starting all apps..."
cd epic-app && npm run dev &
cd titan-app && npm run dev &
cd ovation-app && npm run dev &

echo ""
echo "✅ All apps running:"
echo "   Epic:    http://localhost:4243"
echo "   Titan:   http://localhost:4244"
echo "   Ovation: http://localhost:4245"
echo ""
echo "Open all three in the SAME browser window as separate tabs."
echo "Select a case in Epic — Titan and Ovation will auto-update."
echo ""
wait
