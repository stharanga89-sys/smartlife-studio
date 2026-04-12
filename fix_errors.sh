#!/bin/bash
sed -i 's/const parsed = JSON.parse(textResponse);/const parsed = JSON.parse(textResponse || "{}");/' src/modules/Automations.tsx
