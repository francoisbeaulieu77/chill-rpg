# Le Créancier au seuil 3D

Ouvre `JOUER.bat` ou `index.html` pour jouer au scénario 1, **Le Sac de sept heures**, dans un navigateur compatible WebGL 2. Le jeu fonctionne hors ligne.

Clique au sol pour marcher, sur un Envoyé pour le choisir ou sur un anneau pour examiner son point d’intérêt. Glisse pour tourner la caméra et utilise la molette pour zoomer. Le carnet permet de relire et de recouper les indices. Le temps avance lors des déplacements entre lieux, de certaines actions et des attentes.

Les trois autres Envoyés suivent le meneur. Choisis la formation en file, deux par deux ou en losange sous la liste des personnages. Au QG, clique sur Armand pour lui parler.

Les quatre Envoyés et Armand sont des modèles articulés en 3D dans les décors. Les portraits des dialogues reprennent les illustrations de la v3. Cette adaptation conserve les dialogues et leurs principaux embranchements. Les jets et les rencontres au tour par tour utilisent des règles simplifiées.

Pour reconstruire le jeu, exécute `npm install` puis `npm run build`. Pour réimporter les plans et dialogues, lance d’abord `python import_s1.py` avec le dossier de la v3 à côté du projet.

`npm test` reconstruit le jeu et vérifie l’accès aux points d’interaction, le cadrage des cartes et les clics devant et derrière un mur. Il rejoue ensuite le scénario du briefing jusqu’à l’épilogue dans Microsoft Edge, en vérifiant les dialogues, le portrait d’Armand et la pièce à conviction du QG. Pour utiliser Chrome, définis `GAME_TEST_BROWSER` à `chrome`.
