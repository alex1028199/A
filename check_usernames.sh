#!/bin/bash
INPUT_FILE=$1
if [ -z "$INPUT_FILE" ]; then echo "No input file"; fi
while IFS= read -r name || [ -n "$name" ]; do
  name=$(echo "$name" | xargs)
  if [ -z "$name" ]; then continue; fi
  if [[ ! "$name" =~ ^[a-zA-Z0-9_]{3,16}$ ]]; then echo "$name: Invalid"; continue; fi
  STATUS=$(curl -s -o /dev/null -w "%{http_code}" "https://api.mojang.com/users/profiles/minecraft/$name")
  if [ "$STATUS" == "200" ]; then echo "$name: Taken";
  elif [ "$STATUS" == "404" ]; then echo "$name: Available";
  else echo "$name: Other ($STATUS)"; fi
  sleep 0.2
done < "$INPUT_FILE"
