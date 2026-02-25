npm i sharp -D
node -e "const sharp=require('sharp'); sharp('icon.svg').resize(192,192).png().toFile('icon-192.png'); sharp('icon.svg').resize(512,512).png().toFile('icon-512.png');"
npm install sharp