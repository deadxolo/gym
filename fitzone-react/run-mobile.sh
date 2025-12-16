#!/bin/bash

# ===========================================
# FitZone React - Mobile Development Script
# For Samsung Galaxy S24 / Android Devices
# ===========================================

echo ""
echo "=========================================="
echo "   FitZone React - Mobile Dev Server"
echo "=========================================="
echo ""

# Get local IP address (macOS)
LOCAL_IP=$(ipconfig getifaddr en0 2>/dev/null || ipconfig getifaddr en1 2>/dev/null)

if [ -z "$LOCAL_IP" ]; then
    # Try alternative method
    LOCAL_IP=$(ifconfig | grep "inet " | grep -v 127.0.0.1 | awk '{print $2}' | head -1)
fi

if [ -z "$LOCAL_IP" ]; then
    echo "Could not determine local IP address."
    echo "Make sure you're connected to WiFi."
    exit 1
fi

echo "Your Computer's IP: $LOCAL_IP"
echo ""
echo "=========================================="
echo "   INSTRUCTIONS FOR GALAXY S24"
echo "=========================================="
echo ""
echo "1. Make sure your phone is connected to the"
echo "   SAME WiFi network as this computer"
echo ""
echo "2. Open Chrome/Samsung Internet on your phone"
echo ""
echo "3. Navigate to:"
echo ""
echo "   http://$LOCAL_IP:5173"
echo ""
echo "=========================================="
echo ""
echo "Starting development server..."
echo "Press Ctrl+C to stop the server"
echo ""

# Navigate to project directory and run dev server with host flag
cd "$(dirname "$0")"
npm run dev -- --host
