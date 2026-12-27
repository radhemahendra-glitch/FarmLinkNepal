# FarmLinkNepal 🌱
किसानदेखि बजारसम्म — static demo website.

## VS Code मा चलाउने
1. Folder खोल्नुहोस् (File > Open Folder)
2. ZIP पहिले Extract गर्नुहोस्। "Live Server" extension install गर्नुहोस्
3. index.html > Open with Live Server

## GitHub Pages मा launch
1. GitHub मा नयाँ public repository बनाउनुहोस्: FarmLinkNepal
2. Terminal मा:

       git init
       git add .
       git commit -m "Launch FarmLinkNepal"
       git branch -M main
       git remote add origin https://github.com/YOUR-USERNAME/FarmLinkNepal.git
       git push -u origin main

3. Repo > Settings > Pages > Deploy from a branch > main, / (root) > Save

## फोटो
folder का placeholder लाई आफ्नै फोटोले बदल्नुहोस् (उही नाम, 200 KB भन्दा सानो)।

## सीमा (Demo)
उत्पादन डाटा browser को localStorage मा मात्र रहन्छ; अर्को फोन/PC मा देखिँदैन।
वास्तविक बजारका लागि online database र login चाहिन्छ।
