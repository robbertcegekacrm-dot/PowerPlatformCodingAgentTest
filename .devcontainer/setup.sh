#!/bin/bash
set -e

echo "Installing GitHub Copilot CLI..."
npm install -g @github/copilot

echo "Installing Power Platform CLI (pac)..."
dotnet tool install --global Microsoft.PowerApps.CLI.Tool
echo 'export PATH="$PATH:$HOME/.dotnet/tools"' >> ~/.bashrc
export PATH="$PATH:$HOME/.dotnet/tools"

echo "Installing Azure CLI..."
curl -sL https://aka.ms/InstallAzureCLIDeb | sudo bash

echo "Installing Power Platform Skills plugin for Copilot..."
curl -fsSL https://raw.githubusercontent.com/microsoft/power-platform-skills/main/scripts/install.js | node

echo "Setup complete. Remember to run 'pac auth create' and 'az login' to authenticate."