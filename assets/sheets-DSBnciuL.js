const e=[{id:"m01",s:"Maths",t:"Fractions et priorités des opérations",goal:"Calculer avec des fractions et respecter l'ordre des opérations, sans calculatrice.",quiz:[{q:"Simplifie 12/18.",a:"2/3 (on divise en haut et en bas par 6)."},{q:"Quel est le plus petit multiple commun de 4 et 6 ?",a:"12"},{q:"Dans 2 + 3 × 4, quelle opération fais-tu en premier ? Donne le résultat.",a:"La multiplication. 2 + 12 = 14."},{q:"Écris 3 sous la forme d'une fraction de dénominateur 4.",a:"12/4"}],ex:{q:"Calcule : 3/4 + 5/6 × 2/5 − (1 − 2/3)²",steps:["D'abord la parenthèse, car elle passe avant tout : 1 − 2/3 = 3/3 − 2/3 = 1/3.","Ensuite la puissance, qui passe avant × et ÷ : (1/3)² = 1/3 × 1/3 = 1/9.","Puis la multiplication, qui passe avant + et − : 5/6 × 2/5 = 10/30 = 1/3.","Il reste 3/4 + 1/3 − 1/9. Pour additionner, il faut des parts de même taille : le dénominateur commun de 4, 3 et 9 est 36.","On transforme : 27/36 + 12/36 − 4/36 = 35/36.","On contrôle : 35 et 36 n'ont pas de diviseur commun, donc c'est simplifié. Le résultat est un peu plus petit que 1, ce qui est plausible (0.75 + 0.33 − 0.11)."]},traps:[{e:"1/2 + 1/3 = 2/5 : il additionne les numérateurs entre eux et les dénominateurs entre eux.",ask:"2/5, est-ce plus grand ou plus petit que 1/2 ? Est-ce possible si tu as ajouté quelque chose à 1/2 ?"},{e:"2 + 3 × 4 = 20 : il calcule de gauche à droite.",ask:"Tu achètes un café à 2 francs et 3 sandwichs à 4 francs. Combien paies-tu ?"},{e:"3/4 ÷ 1/2 = 3/8 : il multiplie sans inverser la deuxième fraction.",ask:"Combien de fois une demi-heure entre-t-elle dans trois quarts d'heure : plus d'une fois ou moins d'une fois ?"},{e:"Il prend « 1/4 du reste » comme si c'était 1/4 du total.",ask:"Un quart de quoi ? Combien y avait-il à ce moment-là ?"}],set:[{q:"Calcule : 2/7 + 3/7",a:"5/7. Même dénominateur : on additionne seulement les numérateurs, 2 + 3 = 5.",l:1},{q:"Calcule : 3/4 − 1/2",a:"1/4. On écrit 1/2 = 2/4, puis 3/4 − 2/4 = 1/4.",l:1},{q:"Calcule et simplifie : 3/4 × 2/9",a:"1/6. 3 × 2 = 6 et 4 × 9 = 36, donc 6/36 = 1/6.",l:1},{q:"Calcule et simplifie : 5/6 ÷ 2/3",a:"5/4. On multiplie par l'inverse : 5/6 × 3/2 = 15/12 = 5/4.",l:2},{q:"Calcule : 1/2 + 3/4 × 2/3",a:"1. La multiplication d'abord : 3/4 × 2/3 = 1/2, puis 1/2 + 1/2 = 1.",l:2},{q:"Calcule : (1/2 + 3/4) × 2/3",a:"5/6. La parenthèse d'abord : 2/4 + 3/4 = 5/4, puis 5/4 × 2/3 = 10/12 = 5/6.",l:2},{q:"Ilyes gagne 900 CHF par mois comme apprenti. Il met 2/5 de son salaire de côté et donne 1/3 de son salaire à ses parents. Quelle fraction du salaire lui reste-t-il ? Combien de francs cela fait-il ?",a:"4/15 du salaire, soit 240 CHF. 1 − 2/5 − 1/3 = 15/15 − 6/15 − 5/15 = 4/15, puis 900 ÷ 15 × 4 = 240.",l:2},{q:"Calcule : (1 + 1/2) ÷ (2 − 1/4) × (2/3)²",a:"8/21. Parenthèses : 3/2 et 7/4. Puissance : 4/9. Puis de gauche à droite : 3/2 × 4/7 = 6/7, et 6/7 × 4/9 = 24/63 = 8/21.",l:3},{q:"Samira dépense 1/4 de son salaire pour les transports, puis 2/5 du reste pour la nourriture. À la fin, il lui reste 414 CHF. Quel était son salaire complet ?",a:"920 CHF. Après les transports, il reste 3/4. Elle garde 3/5 de ce reste : 3/4 × 3/5 = 9/20 du salaire. 414 ÷ 9 = 46, et 46 × 20 = 920.",l:3}],test:[{q:"Calcule et simplifie : 3/4 ÷ 9/8",a:"2/3. 3/4 × 8/9 = 24/36 = 2/3. (1 pt pour l'inverse, 1 pt pour le résultat simplifié)",pts:2},{q:"Calcule : 2/3 + 5/6 × 3/10",a:"11/12. 5/6 × 3/10 = 15/60 = 1/4, puis 8/12 + 3/12 = 11/12. (1 pt priorité, 1 pt produit, 1 pt somme)",pts:3},{q:"Calcule : (2 − 1/3) × 3/10",a:"1/2. 6/3 − 1/3 = 5/3, puis 5/3 × 3/10 = 15/30 = 1/2. (1 pt parenthèse, 1 pt produit)",pts:2},{q:"Le réservoir d'une moto est plein : il contient 12 litres. Lundi, Teo utilise 1/3 du plein, mardi 1/4 du plein. Quelle fraction du plein reste-t-il mardi soir ? Combien de litres cela fait-il ?",a:"5/12 du plein, soit 5 litres. 12/12 − 4/12 − 3/12 = 5/12, et 5/12 de 12 = 5. (2 pts fraction, 1 pt litres)",pts:3}]},{id:"m02",s:"Maths",t:"Puissances et notation scientifique",goal:"Calculer avec des puissances et écrire de très grands ou très petits nombres en notation scientifique.",quiz:[{q:"Calcule 2³.",a:"8 (2 × 2 × 2)."},{q:"Écris 10 × 10 × 10 × 10 comme une puissance de 10.",a:"10⁴"},{q:"Calcule 3.5 × 100.",a:"350"},{q:"Calcule 42 ÷ 1'000.",a:"0.042"}],ex:{q:"Calcule et donne le résultat en notation scientifique : (6 × 10⁵) × (4 × 10⁻²) ÷ (2 × 10⁻⁴)",steps:["On regroupe les nombres d'un côté et les puissances de 10 de l'autre : dans une suite de × et ÷, on peut le faire.","Les nombres : 6 × 4 ÷ 2 = 12.","Les puissances : pour multiplier, on additionne les exposants, 5 + (−2) = 3. On a 10³.","Pour diviser, on soustrait l'exposant : 3 − (−4) = 7. On a donc 12 × 10⁷.","Ce n'est pas encore la notation scientifique, car le nombre devant doit être au moins 1 et plus petit que 10. Ici, 12 est trop grand. On écrit 12 = 1.2 × 10¹.","Résultat : 1.2 × 10¹ × 10⁷ = 1.2 × 10⁸, c'est-à-dire 120'000'000."]},traps:[{e:"2³ = 6 : il multiplie la base par l'exposant.",ask:"Écris 2³ comme une longue multiplication. Quels nombres écris-tu ?"},{e:"10⁻² = −100 : il croit que l'exposant négatif rend le nombre négatif.",ask:"Continue la liste vers le bas : 10² = 100, 10¹ = 10, 10⁰ = … Que fais-tu à chaque pas ?"},{e:"2³ × 2⁴ = 2¹² : il multiplie les exposants.",ask:"Si tu écris tout en entier, combien de facteurs 2 comptes-tu ?"},{e:"Il laisse 20 × 10⁴ comme réponse en notation scientifique.",ask:"Quelle condition le nombre devant la puissance de 10 doit-il respecter ?"}],set:[{q:"Calcule : 5³ ; 2⁵ ; (−3)²",a:"125 ; 32 ; 9. (−3)² = (−3) × (−3) = 9, positif.",l:1},{q:"Écris avec une seule puissance : 3² × 3⁴ ; 7⁵ ÷ 7³",a:"3⁶ ; 7². On additionne les exposants pour ×, on les soustrait pour ÷.",l:1},{q:"Écris 10⁻³ comme un nombre décimal et 2⁻² comme une fraction.",a:"0.001 ; 1/4. 10⁻³ = 1/1'000 et 2⁻² = 1/2² = 1/4.",l:1},{q:"Écris en notation scientifique : 45'000 ; 0.0032",a:"4.5 × 10⁴ ; 3.2 × 10⁻³. La virgule se déplace de 4 rangs vers la gauche, puis de 3 rangs vers la droite.",l:2},{q:"Écris avec une seule puissance de 2, puis calcule : (2³)² × 2⁻⁴",a:"2² = 4. (2³)² = 2⁶ (on multiplie les exposants), puis 6 + (−4) = 2.",l:2},{q:"Calcule, en notation scientifique : (3 × 10⁴) × (2 × 10³)",a:"6 × 10⁷. 3 × 2 = 6 et 4 + 3 = 7.",l:2},{q:"Calcule, en notation scientifique : (5 × 10⁶) × (4 × 10⁻²)",a:"2 × 10⁵. On trouve 20 × 10⁴, et 20 = 2 × 10¹, donc 2 × 10⁵.",l:2},{q:"Une photo occupe 4 × 10⁶ octets. Il reste 6.4 × 10¹⁰ octets libres sur le téléphone de Nora. Combien de photos peut-elle encore prendre ? Donne la réponse en notation scientifique, puis sans puissance de 10.",a:"1.6 × 10⁴, soit 16'000 photos. 6.4 ÷ 4 = 1.6 et 10 − 6 = 4.",l:3},{q:`Une vidéo a été vue 3.2 × 10⁵ fois en janvier et 4 × 10⁴ fois en février.
a) Combien y a-t-il de vues en tout ? Réponds en notation scientifique.
b) Par combien faut-il multiplier le nombre de vues de février pour obtenir celui de janvier ?`,a:"a) 3.6 × 10⁵. Il faut la même puissance pour additionner : 3.2 × 10⁵ + 0.4 × 10⁵ = 3.6 × 10⁵. b) Par 8. (3.2 ÷ 4) × 10¹ = 0.8 × 10 = 8.",l:3}],test:[{q:"Écris en notation scientifique : 72'000 ; 0.00056",a:"7.2 × 10⁴ ; 5.6 × 10⁻⁴. (1 pt chacun)",pts:2},{q:"Écris avec une seule puissance de 3, puis calcule : (3²)³ × 3⁻⁴",a:"3² = 9. (3²)³ = 3⁶, puis 6 + (−4) = 2. (1 pt pour 3⁶, 1 pt pour 3², 1 pt pour 9)",pts:3},{q:"Calcule, en notation scientifique : (4 × 10⁵) × (2 × 10⁻²)",a:"8 × 10³. 4 × 2 = 8 et 5 + (−2) = 3. (1 pt nombre, 1 pt exposant)",pts:2},{q:"Calcule, en notation scientifique : (6 × 10³) × (5 × 10⁴)",a:"3 × 10⁸. On trouve 30 × 10⁷, et 30 = 3 × 10¹. (2 pts pour 30 × 10⁷, 1 pt pour l'écriture finale)",pts:3}]},{id:"m03",s:"Maths",t:"Calcul littéral et identités remarquables",goal:"Développer, réduire et factoriser des expressions, avec les trois identités remarquables.",quiz:[{q:"Réduis : 3x + 5x",a:"8x"},{q:"Développe : 2(x + 4)",a:"2x + 8"},{q:"Calcule : (−3) × (−4)",a:"12 (moins par moins donne plus)."},{q:"Combien vaut x² − 1 si x = 3 ?",a:"8 (9 − 1)."}],ex:{q:"Développe et réduis : (2x + 3)² − (x − 1)(x + 1)",steps:["On repère les formes connues : (a + b)² = a² + 2ab + b² et (a − b)(a + b) = a² − b². Les reconnaître évite des calculs.","Premier morceau, avec a = 2x et b = 3 : (2x)² + 2 × 2x × 3 + 3² = 4x² + 12x + 9. Attention, (2x)² = 4x², car le carré porte aussi sur le 2.","Deuxième morceau, avec a = x et b = 1 : x² − 1.","On met le deuxième morceau entre parenthèses, car le moins agit sur tout : 4x² + 12x + 9 − (x² − 1) = 4x² + 12x + 9 − x² + 1.","On réduit les termes semblables : 3x² + 12x + 10.","On teste avec x = 1, pour être sûr : au départ 5² − 0 × 2 = 25, à la fin 3 + 12 + 10 = 25. C'est bon."]},traps:[{e:"(x + 3)² = x² + 9 : il oublie le double produit.",ask:"Remplace x par 1 dans les deux écritures. Trouves-tu la même chose ?"},{e:"3x + 2 = 5x : il additionne des termes différents.",ask:"Si x = 10, combien vaut 3x + 2 ? Et 5x ?"},{e:"5 − (x − 2) = 5 − x − 2 : le signe moins ne change que le premier terme.",ask:"Le moins est devant toute la parenthèse. Sur combien de termes agit-il ?"},{e:"x² − 49 = (x − 7)² : il confond deux identités.",ask:"Développe (x − 7)². Combien de termes obtiens-tu ?"}],set:[{q:"Réduis : 4x + 7 − x + 2",a:"3x + 9. 4x − x = 3x et 7 + 2 = 9.",l:1},{q:"Développe : 3(2x − 5)",a:"6x − 15. Le 3 multiplie les deux termes.",l:1},{q:"Développe et réduis : 5x − 2(x − 3)",a:"3x + 6. −2 × x = −2x et −2 × (−3) = +6, puis 5x − 2x = 3x.",l:1},{q:"Développe et réduis : (x + 2)(x + 5)",a:"x² + 7x + 10. Quatre produits : x² + 5x + 2x + 10.",l:2},{q:"Développe avec une identité remarquable : (x + 6)² ; (x − 6)²",a:"x² + 12x + 36 ; x² − 12x + 36. Le double produit vaut 2 × x × 6 = 12x.",l:2},{q:"Développe avec une identité remarquable : (3x − 2)²",a:"9x² − 12x + 4. (3x)² = 9x², le double produit est 2 × 3x × 2 = 12x, et 2² = 4.",l:2},{q:"Factorise le plus possible : 6x² + 9x ; x² − 49",a:"3x(2x + 3) ; (x − 7)(x + 7). Facteur commun 3x, puis différence de deux carrés (49 = 7²).",l:2},{q:"Développe et réduis : (x + 4)² − (x − 3)(x + 3)",a:"8x + 25. x² + 8x + 16 − (x² − 9) = x² + 8x + 16 − x² + 9.",l:3},{q:`a) Factorise : 4x² − 20x + 25
b) Utilise a) pour calculer de tête la valeur de 4x² − 20x + 25 quand x = 52.5.`,a:"a) (2x − 5)², car 4x² = (2x)², 25 = 5² et 2 × 2x × 5 = 20x. b) 2 × 52.5 − 5 = 100, et 100² = 10'000.",l:3}],test:[{q:"Développe et réduis : (x + 3)(x − 7)",a:"x² − 4x − 21. x² − 7x + 3x − 21. (1 pt pour les quatre produits, 1 pt pour réduire)",pts:2},{q:"Développe : (x − 8)²",a:"x² − 16x + 64. (1 pt pour le double produit, 1 pt pour le reste)",pts:2},{q:"Développe : (2x + 5)²",a:"4x² + 20x + 25. (1 pt par terme)",pts:3},{q:"Factorise le plus possible : x² − 81 ; 8x² + 12x",a:"(x − 9)(x + 9) ; 4x(2x + 3). (1 pt pour la première, 2 pts pour la deuxième ; 1 pt si la factorisation est juste mais incomplète)",pts:3}]},{id:"m04",s:"Maths",t:"Équations du premier degré et mise en équation",goal:"Résoudre une équation du premier degré et traduire un petit problème en équation.",quiz:[{q:"Quel nombre faut-il ajouter à 7 pour obtenir 3 ?",a:"−4"},{q:"5 fois un nombre donne 20. Quel est ce nombre ?",a:"4"},{q:"Développe : 2(x − 3)",a:"2x − 6"},{q:"Écris avec x : le double d'un nombre, plus 5.",a:"2x + 5"}],ex:{q:"Salle de sport A : 40 CHF d'inscription, puis 12 CHF par séance. Salle B : 90 CHF d'inscription, puis 7 CHF par séance. Pour combien de séances paie-t-on le même prix dans les deux salles ?",steps:["On choisit l'inconnue et on l'écrit en français, sinon on ne sait plus ce qu'on cherche : x = le nombre de séances.","On traduit chaque prix : salle A = 40 + 12x, salle B = 90 + 7x. Ce qui est payé une seule fois n'a pas de x.","« Le même prix » veut dire égal : 40 + 12x = 90 + 7x.","On rassemble les x à gauche en enlevant 7x des deux côtés, pour garder l'égalité : 40 + 5x = 90.","On enlève 40 des deux côtés, puis on divise par 5 : 5x = 50, donc x = 10.","On vérifie dans l'énoncé : A coûte 40 + 120 = 160 et B coûte 90 + 70 = 160. Réponse : pour 10 séances, 160 CHF."]},traps:[{e:"3x + 5 = 11 devient 3x = 16 : il ajoute au lieu d'enlever.",ask:"Quelle opération fait disparaître le + 5 à gauche ? As-tu fait la même à droite ?"},{e:"4x = 2 donne x = 2 : il inverse la division.",ask:"Remplace x par ta réponse dans 4x. Trouves-tu bien 2 ?"},{e:"x/3 + 2 = 7 devient x + 2 = 21 : il ne multiplie pas tous les termes.",ask:"Quand tu multiplies le côté gauche par 3, quels termes sont touchés ?"},{e:"Il commence un problème sans dire ce que représente x.",ask:"Que représente x dans ton équation ? En quelle unité ?"}],set:[{q:"Résous : x + 9 = 4",a:"x = −5. On enlève 9 des deux côtés : 4 − 9 = −5.",l:1},{q:"Résous : 3x − 7 = 14",a:"x = 7. On ajoute 7 : 3x = 21, puis on divise par 3.",l:1},{q:"Résous : 5x + 2 = 2x + 17",a:"x = 5. On enlève 2x et 2 : 3x = 15.",l:1},{q:"Résous : 4(x − 3) = 2x + 6",a:"x = 9. On développe : 4x − 12 = 2x + 6, donc 2x = 18.",l:2},{q:"Résous : x/2 + x/3 = 10",a:"x = 12. On multiplie tout par 6 : 3x + 2x = 60, donc 5x = 60.",l:2},{q:"Lina a 15 francs de plus que Noé. Ensemble, ils ont 95 francs. Écris une équation, puis trouve combien de francs a chacun.",a:"Noé a 40 francs et Lina 55 francs. x = l'argent de Noé : x + (x + 15) = 95, 2x = 80, x = 40.",l:2},{q:"Forfait de téléphone A : 15 CHF par mois et 2 CHF par gigaoctet (Go). Forfait B : 27 CHF par mois et 0.50 CHF par Go. Pour combien de Go par mois les deux forfaits coûtent-ils le même prix ? Quel est ce prix ?",a:"8 Go, 31 CHF. 15 + 2x = 27 + 0.5x, donc 1.5x = 12 et x = 8. Prix : 15 + 16 = 31.",l:2},{q:"Résous : (2x − 1)/3 − (x − 3)/4 = 5",a:"x = 11. On multiplie tout par 12 : 4(2x − 1) − 3(x − 3) = 60, 8x − 4 − 3x + 9 = 60, 5x = 55. Contrôle : 7 − 2 = 5.",l:3},{q:"Amir, Béa et Chloé se partagent 620 CHF gagnés dans un tournoi. Amir reçoit le double de Béa. Chloé reçoit 20 CHF de moins qu'Amir. Quelle somme chacun reçoit-il ?",a:"Béa 128 CHF, Amir 256 CHF, Chloé 236 CHF. x = la part de Béa : x + 2x + (2x − 20) = 620, 5x = 640, x = 128.",l:3}],test:[{q:"Résous : 3(x − 2) = x + 8",a:"x = 7. 3x − 6 = x + 8, donc 2x = 14. (1 pt pour développer, 1 pt pour la solution)",pts:2},{q:"Résous : x/2 + x/4 = 9",a:"x = 12. On multiplie tout par 4 : 2x + x = 36. (1 pt pour enlever les fractions, 1 pt pour la solution)",pts:2},{q:"Un T-shirt coûte 12 CHF de moins qu'un pull. Les deux ensemble coûtent 68 CHF. Trouve les deux prix avec une équation.",a:"Pull 40 CHF, T-shirt 28 CHF. x = le prix du pull : x + (x − 12) = 68, 2x = 80. (1 pt équation, 1 pt solution, 1 pt pour les deux prix)",pts:3},{q:"Trottinette A : 3 CHF au départ, puis 0.40 CHF par minute. Trottinette B : 8 CHF au départ, puis 0.15 CHF par minute. Pour quelle durée les deux trajets coûtent-ils le même prix ? Quel est ce prix ?",a:"20 minutes, 11 CHF. 3 + 0.4x = 8 + 0.15x, donc 0.25x = 5 et x = 20. Prix : 3 + 8 = 11. (1 pt équation, 1 pt durée, 1 pt prix)",pts:3}]},{id:"m05",s:"Maths",t:"Systèmes de deux équations",goal:"Résoudre un système de deux équations à deux inconnues, par substitution ou par addition, et l'utiliser dans un problème.",quiz:[{q:"Résous : 2x + 3 = 11",a:"x = 4"},{q:"y = 2x − 1. Combien vaut y si x = 3 ?",a:"y = 5 (2 × 3 − 1)."},{q:"Est-ce que x = 2 et y = 1 vérifient x + 3y = 5 ?",a:"Oui : 2 + 3 = 5."},{q:"Multiplie toute l'équation x − 2y = 3 par −3.",a:"−3x + 6y = −9"}],ex:{q:"Au cinéma, 2 adultes et 3 enfants paient 69 CHF. 1 adulte et 2 enfants paient 40 CHF. Quel est le prix d'une place adulte ? Et celui d'une place enfant ?",steps:["On nomme les inconnues : a = le prix adulte, e = le prix enfant. Il y a deux inconnues, il faut donc deux équations.","On traduit chaque phrase : 2a + 3e = 69 et a + 2e = 40.","On veut faire disparaître a. On multiplie toute la deuxième équation par 2, y compris le côté droit : 2a + 4e = 80.","On a maintenant 2a dans les deux équations. On soustrait la première de la nouvelle : (2a + 4e) − (2a + 3e) = 80 − 69, donc e = 11.","On remplace e dans l'équation la plus simple, pour trouver a : a + 22 = 40, donc a = 18.","On vérifie dans l'autre équation, qui n'a pas servi à la fin : 2 × 18 + 3 × 11 = 36 + 33 = 69. Adulte 18 CHF, enfant 11 CHF."]},traps:[{e:"Il multiplie la gauche de l'équation, mais oublie le nombre à droite.",ask:"Tu as multiplié l'équation. Montre-moi chaque terme qui a changé. En manque-t-il un ?"},{e:"Il trouve x et s'arrête.",ask:"Combien d'inconnues y a-t-il dans le problème ? Combien de valeurs m'as-tu données ?"},{e:"3y − (−2y) = y : erreur de signe quand il soustrait deux équations.",ask:"Que veut dire « enlever −2y » ? Écris la ligne avec les parenthèses."},{e:"Il vérifie sa solution dans une seule équation.",ask:"Le couple trouvé doit marcher dans combien d'équations ?"}],set:[{q:`Résous le système :
y = x + 1
x + y = 9`,a:"x = 4, y = 5. On remplace y : x + x + 1 = 9, donc 2x = 8.",l:1},{q:`Résous le système :
x + y = 10
x − y = 4`,a:"x = 7, y = 3. On additionne les deux équations : 2x = 14.",l:1},{q:`Résous le système :
2x + y = 11
x + y = 7`,a:"x = 4, y = 3. On soustrait les deux équations : x = 4, puis 4 + y = 7.",l:1},{q:`Résous le système :
x − 2y = 1
3x + y = 17`,a:"x = 5, y = 2. On multiplie la deuxième par 2 : 6x + 2y = 34. On additionne : 7x = 35.",l:2},{q:`Résous le système :
2x + 3y = 12
3x − 2y = 5`,a:"x = 3, y = 2. Première × 2 : 4x + 6y = 24. Deuxième × 3 : 9x − 6y = 15. On additionne : 13x = 39.",l:2},{q:"À la cafétéria, 3 cafés et 2 croissants coûtent 16.20 CHF. 1 café et 2 croissants coûtent 7.80 CHF. Quel est le prix d'un café ? Et celui d'un croissant ?",a:"Café 4.20 CHF, croissant 1.80 CHF. c = le prix d'un café, r = le prix d'un croissant : 3c + 2r = 16.20 et c + 2r = 7.80. On soustrait : 2c = 8.40, puis 2r = 3.60.",l:2},{q:"Un club vend 30 billets pour un concert : des billets à 20 CHF et des billets à 35 CHF. Il encaisse 780 CHF. Combien de billets de chaque sorte a-t-il vendus ?",a:"18 billets à 20 CHF et 12 billets à 35 CHF. x = les billets à 20 CHF, y = les billets à 35 CHF : x + y = 30 et 20x + 35y = 780. Avec x = 30 − y : 600 + 15y = 780, donc y = 12.",l:2},{q:`Résous le système :
x/2 + y/3 = 5
x − y = 5`,a:"x = 8, y = 3. On multiplie la première par 6 : 3x + 2y = 30. Avec x = y + 5 : 3y + 15 + 2y = 30, donc y = 3.",l:3},{q:"Pour une fête, Malik mélange une boisson qui contient 60 % de jus et une autre qui en contient 35 %. Il veut 10 litres d'un mélange qui contient 45 % de jus. Combien de litres de chaque boisson doit-il prendre ?",a:"4 litres de la boisson à 60 % et 6 litres de la boisson à 35 %. x = les litres à 60 %, y = les litres à 35 % : x + y = 10 et 0.60x + 0.35y = 4.5 (car 45 % de 10 = 4.5). Avec y = 10 − x : 0.25x + 3.5 = 4.5, donc x = 4.",l:3}],test:[{q:`Résous le système :
x − y = 2
3x + 2y = 16`,a:"x = 4, y = 2. Première × 2 : 2x − 2y = 4. On additionne : 5x = 20. (1 pt méthode, 1 pt par valeur)",pts:3},{q:`Résous le système :
2x + 5y = 16
3x − 2y = 5`,a:"x = 3, y = 2. Première × 2 : 4x + 10y = 32. Deuxième × 5 : 15x − 10y = 25. On additionne : 19x = 57. (1 pt méthode, 1 pt par valeur)",pts:3},{q:"Dans sa tirelire, Yann a 25 pièces : des pièces de 2 CHF et des pièces de 5 CHF. En tout, il a 80 CHF. Combien de pièces de chaque sorte a-t-il ?",a:"15 pièces de 2 CHF et 10 pièces de 5 CHF. x = les pièces de 2 CHF, y = les pièces de 5 CHF : x + y = 25 et 2x + 5y = 80. Avec x = 25 − y : 50 + 3y = 80, donc y = 10. (2 pts pour les équations, 2 pts pour les valeurs)",pts:4}]},{id:"m06",s:"Maths",t:"Pourcentages, hausses, baisses et intérêts composés",goal:"Calculer une hausse, une baisse ou un prix de départ avec un coefficient, et suivre un capital sur plusieurs années.",quiz:[{q:"Combien font 10 % de 250 ?",a:"25"},{q:"Écris 0.15 en pourcentage.",a:"15 %"},{q:"Écris 3/4 en pourcentage.",a:"75 %"},{q:"Combien font 20 % de 45 CHF ?",a:"9 CHF"}],ex:{q:"Une veste coûte 160 CHF. Son prix baisse de 25 %, puis augmente de 25 %. Quel est le prix final ? De quel pourcentage le prix a-t-il changé en tout ?",steps:["Baisser de 25 %, c'est garder 100 % − 25 % = 75 %. On multiplie donc par 0.75 : c'est plus rapide que calculer la baisse et la soustraire.","Après la baisse : 160 × 0.75 = 120 CHF.","Augmenter de 25 %, c'est avoir 125 %, donc multiplier par 1.25. Les 25 % se calculent maintenant sur 120, et non sur 160.","Prix final : 120 × 1.25 = 150 CHF. On ne revient pas à 160.","Pour le changement total, on multiplie les coefficients : 0.75 × 1.25 = 0.9375. Il reste 93.75 % du prix.","100 − 93.75 = 6.25 : le prix a baissé de 6.25 % en tout. Contrôle : 10 CHF de moins sur 160, 10 ÷ 160 = 0.0625."]},traps:[{e:"+20 % puis −20 %, donc on revient au prix de départ.",ask:"La deuxième fois, tu calcules les 20 % de quel montant ? Essaie avec 100 CHF."},{e:"Après −20 %, le prix est 96 CHF, donc il ajoute 20 % de 96 pour retrouver le prix de départ.",ask:"Le vendeur a enlevé 20 % de quel prix ?"},{e:"Passer de 50 à 58, c'est « +8 % » : il confond les francs et les pourcentages.",ask:"8 francs de plus sur combien de francs au départ ?"},{e:"Intérêts sur 3 ans : il calcule une année et multiplie par 3.",ask:"La deuxième année, la banque calcule l'intérêt sur quel montant ?"}],set:[{q:"Calcule 15 % de 80 CHF.",a:"12 CHF. 80 × 0.15 = 12 (ou 10 % = 8 et 5 % = 4).",l:1},{q:"Dans une classe, 18 élèves sur 24 ont un abonnement de train. Quel pourcentage de la classe cela représente-t-il ?",a:"75 %. 18 ÷ 24 = 0.75.",l:1},{q:"Un repas coûte 60 CHF. Son prix augmente de 10 %. Quel est le nouveau prix ?",a:"66 CHF. 60 + 6 = 66, ou 60 × 1.10.",l:1},{q:"Des baskets coûtent 140 CHF. En solde, leur prix baisse de 30 %. Calcule le nouveau prix avec une seule multiplication.",a:"98 CHF. On garde 70 % : 140 × 0.70 = 98.",l:2},{q:"Un abonnement de fitness passe de 50 CHF à 58 CHF par mois. De quel pourcentage a-t-il augmenté ?",a:"16 %. La hausse est de 8 CHF, et 8 ÷ 50 = 0.16.",l:2},{q:"Un téléphone coûte 250 CHF. Son prix augmente de 20 %, puis baisse de 10 %. Quel est le prix final ? De quel pourcentage le prix a-t-il changé en tout ?",a:"270 CHF, soit +8 % en tout. 250 × 1.20 = 300, puis 300 × 0.90 = 270. Coefficient total : 1.20 × 0.90 = 1.08.",l:2},{q:"Après une baisse de 20 %, une veste coûte 96 CHF. Quel était son prix avant la baisse ?",a:"120 CHF. Prix × 0.80 = 96, donc prix = 96 ÷ 0.80 = 120. Contrôle : 120 − 24 = 96.",l:2},{q:"Zoé place 2'000 CHF à 1.5 % d'intérêt par an. Les intérêts restent sur le compte. Combien a-t-elle après 3 ans ? Arrondis au centime.",a:"2'091.36 CHF. 2'000 × 1.015³ : on multiplie par 1.015 chaque année (2'030, puis 2'060.45, puis 2'091.36).",l:3},{q:"Karim place 5'000 CHF à 3 % par an (intérêts composés). Il ne retire rien. Après combien d'années entières a-t-il plus de 6'000 CHF pour la première fois ?",a:"7 ans. On calcule 5'000 × 1.03ⁿ : après 6 ans, environ 5'970 CHF ; après 7 ans, environ 6'149 CHF.",l:3}],test:[{q:"Un vélo coûte 480 CHF. En solde, son prix baisse de 15 %. Quel est son nouveau prix ?",a:"408 CHF. 480 × 0.85 = 408. (1 pt coefficient ou montant de la baisse, 1 pt résultat)",pts:2},{q:"Un abonnement passe de 40 CHF à 46 CHF. De quel pourcentage a-t-il augmenté ?",a:"15 %. 6 ÷ 40 = 0.15. (1 pt pour 6 sur 40, 1 pt pour le pourcentage)",pts:2},{q:"Après une hausse de 25 %, un billet coûte 75 CHF. Quel était son prix avant la hausse ?",a:"60 CHF. 75 ÷ 1.25 = 60. (1 pt pour 1.25, 1 pt pour la division, 1 pt pour le résultat)",pts:3},{q:"Un casque coûte 200 CHF. Son prix augmente de 10 %, puis baisse de 15 %. Quel est le prix final ? De quel pourcentage le prix a-t-il changé en tout ?",a:"187 CHF, soit −6.5 %. 200 × 1.10 × 0.85 = 187, et 1.10 × 0.85 = 0.935. (2 pts prix, 1 pt pourcentage)",pts:3}]},{id:"m07",s:"Maths",t:"Fonctions affines",goal:"Lire et écrire y = ax + b à partir d'un graphique, d'un tableau ou d'une phrase.",quiz:[{q:"Calcule 3x − 2 pour x = 4.",a:"10"},{q:"Résous : 2x + 1 = 9",a:"x = 4"},{q:"Pour le point (3 ; −1), que vaut x ? Que vaut y ?",a:"x = 3 et y = −1. Le premier nombre se lit sur l'axe horizontal."},{q:"Calcule : 6 − (−2)",a:"8"}],ex:{q:"Une droite passe par A(1 ; 5) et B(4 ; 11). Trouve sa fonction y = ax + b, puis le point où elle coupe l'axe horizontal.",steps:["On cherche d'abord la pente a, car elle se calcule avec deux points : de combien monte y quand x avance ?","De A à B, x avance de 4 − 1 = 3 et y monte de 11 − 5 = 6. Donc a = 6 ÷ 3 = 2.","On connaît maintenant y = 2x + b. Le point A est sur la droite, donc ses coordonnées vérifient l'équation : 5 = 2 × 1 + b, donc b = 3.","La fonction est y = 2x + 3. On contrôle avec l'autre point, B : 2 × 4 + 3 = 11. C'est bon.","Sur l'axe horizontal, y vaut 0. On résout 2x + 3 = 0, donc x = −1.5.","Réponse : y = 2x + 3, et la droite coupe l'axe horizontal au point (−1.5 ; 0). Un point a deux coordonnées, donc on écrit aussi le 0."]},traps:[{e:"Il calcule la pente à l'envers : différence des x divisée par différence des y.",ask:"Quand x avance de 1, de combien change y ? Ta réponse dit-elle bien cela ?"},{e:"Il confond a et b dans une phrase de tarif.",ask:"Si tu ne roules pas du tout, combien paies-tu déjà ?"},{e:"Avec le point (2 ; 5), il remplace x par 5.",ask:"Dans (2 ; 5), quel nombre se lit sur l'axe horizontal ?"},{e:"Il oublie le signe moins quand la droite descend.",ask:"De gauche à droite, ta droite monte-t-elle ou descend-elle ? Que dit ton a ?"}],set:[{q:"f(x) = 3x − 4. Calcule f(2), f(0) et f(−1).",a:"f(2) = 2 ; f(0) = −4 ; f(−1) = −7. On remplace x : 3 × (−1) − 4 = −7.",l:1},{q:"Pour y = −2x + 5, donne la pente et l'ordonnée à l'origine. De gauche à droite, la droite monte-t-elle ou descend-elle ?",a:"Pente −2, ordonnée à l'origine 5. Elle descend, car la pente est négative.",l:1},{q:`Trouve la fonction y = ax + b qui correspond à ce tableau :
x | 0 | 1 | 2 | 3
y | 4 | 7 | 10 | 13`,a:"y = 3x + 4. y vaut 4 quand x = 0, et y monte de 3 à chaque pas.",l:1},{q:"Sur un graphique, une droite coupe l'axe vertical à 6 et passe par le point (2 ; 2). Écris sa fonction.",a:"y = −2x + 6. b = 6. De x = 0 à x = 2, y passe de 6 à 2 : a = −4 ÷ 2 = −2.",l:2},{q:"Une droite passe par A(2 ; 1) et B(6 ; 9). Écris sa fonction.",a:"y = 2x − 3. a = (9 − 1) ÷ (6 − 2) = 2, puis 1 = 2 × 2 + b, donc b = −3.",l:2},{q:`Soit y = −1.5x + 9.
a) Pour quelle valeur de x a-t-on y = 0 ?
b) Le point (4 ; 3) est-il sur la droite ?`,a:"a) x = 6, car 1.5x = 9. b) Oui : −1.5 × 4 + 9 = 3.",l:2},{q:`Un taxi coûte 6 CHF au départ, puis 3.50 CHF par kilomètre.
a) Écris le prix y pour x kilomètres.
b) Combien coûtent 8 km ?
c) Combien de kilomètres peut-on faire avec 48 CHF ?`,a:"a) y = 3.5x + 6. b) 34 CHF : 28 + 6. c) 12 km : 3.5x = 42.",l:2},{q:"Imprimerie A : 10 CHF de frais et 0.80 CHF par affiche. Imprimerie B : 2 CHF de frais et 1.20 CHF par affiche. Pour combien d'affiches les deux prix sont-ils égaux ? Quelle imprimerie est la moins chère pour 30 affiches ?",a:"20 affiches. 0.8x + 10 = 1.2x + 2, donc 0.4x = 8 (26 CHF partout). Pour 30 affiches, c'est A : elle coûte 34 CHF contre 38 CHF pour B.",l:3},{q:`Une bougie brûle toujours à la même vitesse. Après 2 heures, elle mesure 21 cm. Après 6 heures, elle mesure 15 cm.
a) Écris la fonction qui donne sa hauteur y (en cm) après x heures.
b) Quelle était sa hauteur au départ ?
c) Après combien d'heures est-elle entièrement brûlée ?`,a:"a) y = −1.5x + 24. Pente : (15 − 21) ÷ (6 − 2) = −1.5, puis 21 = −3 + b, donc b = 24. b) 24 cm : c'est y pour x = 0. c) 16 heures : 1.5x = 24.",l:3}],test:[{q:"Une droite passe par A(1 ; 4) et B(3 ; 10). Écris sa fonction.",a:"y = 3x + 1. a = 6 ÷ 2 = 3, puis 4 = 3 + b, donc b = 1. (1 pt pente, 1 pt pour b, 1 pt pour la fonction)",pts:3},{q:"Sur un graphique, une droite coupe l'axe vertical à −1 et passe par le point (4 ; 1). Écris sa fonction.",a:"y = 0.5x − 1. b = −1 et a = 2 ÷ 4 = 0.5. (1 pt pour b, 1 pt pour a)",pts:2},{q:"Soit y = −2x + 8. Pour quelle valeur de x a-t-on y = 0 ? Le point (3 ; 1) est-il sur la droite ?",a:"x = 4. Non : −2 × 3 + 8 = 2, et pas 1. (1 pt chacun)",pts:2},{q:"Pour louer un vélo, on paie 12 CHF au départ, puis 4.50 CHF par heure. Écris le prix y pour x heures. Combien coûtent 6 heures ? Combien d'heures peux-tu louer le vélo avec 57 CHF ?",a:"y = 4.5x + 12 ; 39 CHF ; 10 heures (4.5x = 45). (1 pt chacun)",pts:3}]},{id:"m08",s:"Maths",t:"Équations du second degré et paraboles",goal:"Résoudre ax² + bx + c = 0 et trouver les points importants d'une parabole.",quiz:[{q:"Calcule : (−3)²",a:"9"},{q:"Factorise : x² − 5x",a:"x(x − 5)"},{q:"Le produit de deux nombres vaut 0. Que peux-tu dire de ces deux nombres ?",a:"Au moins un des deux nombres vaut 0."},{q:"Combien vaut √49 ?",a:"7"}],ex:{q:"Résous 2x² − 5x − 3 = 0, puis étudie la parabole y = 2x² − 5x − 3 : est-elle ouverte vers le haut ou vers le bas, où coupe-t-elle les axes et où est son sommet ?",steps:["On note les trois nombres avec leur signe, pour éviter les erreurs : a = 2, b = −5, c = −3.","On calcule le discriminant, car il dit combien il y a de solutions : Δ = b² − 4ac = 25 − 4 × 2 × (−3) = 25 + 24 = 49.","Δ est positif : il y a deux solutions. √49 = 7.","Formule x = (−b ± √Δ) ÷ (2a) : x = (5 + 7) ÷ 4 = 3 et x = (5 − 7) ÷ 4 = −0.5.","Pour la parabole : a = 2 est positif, donc elle est ouverte vers le haut. Elle coupe l'axe horizontal en (−0.5 ; 0) et (3 ; 0), et l'axe vertical en (0 ; −3), car y = c quand x = 0.","Le sommet est au milieu des deux solutions, car la parabole est symétrique : x = (3 − 0.5) ÷ 2 = 1.25. On remplace : y = 2 × 1.5625 − 6.25 − 3 = −6.125. Le sommet est (1.25 ; −6.125)."]},traps:[{e:"x² = 36 donne seulement x = 6.",ask:"Quel autre nombre, multiplié par lui-même, donne aussi 36 ?"},{e:"Avec c négatif, il se trompe de signe dans b² − 4ac : il soustrait alors qu'il faut ajouter.",ask:"Combien y a-t-il de signes moins dans −4 × a × c, ici ? Quel est le signe du produit ?"},{e:"Il divise seulement √Δ par 2a, et pas −b.",ask:"Dans la formule, la barre de fraction commence où et finit où ?"},{e:"x² = 7x devient x = 7 : il divise par x et perd une solution.",ask:"Essaie x = 0 dans l'équation de départ. Que remarques-tu ?"}],set:[{q:"Résous : x² = 36",a:"x = 6 ou x = −6. Les deux nombres ont pour carré 36.",l:1},{q:"Résous : (x − 2)(x + 5) = 0",a:"x = 2 ou x = −5. Un produit est nul si un des facteurs est nul.",l:1},{q:"Résous : x² − 7x = 0",a:"x = 0 ou x = 7. On factorise d'abord : x(x − 7) = 0.",l:1},{q:"Résous avec la formule : x² − 5x + 6 = 0",a:"x = 2 ou x = 3. Δ = 25 − 24 = 1, donc x = (5 ± 1) ÷ 2.",l:2},{q:"Résous : 3x² + 2x − 1 = 0",a:"x = 1/3 ou x = −1. Δ = 4 + 12 = 16, donc x = (−2 ± 4) ÷ 6.",l:2},{q:`Combien de solutions a chaque équation ? Donne-les si elles existent.
a) x² − 6x + 9 = 0
b) x² + 2x + 5 = 0`,a:"a) Une seule, x = 3, car Δ = 36 − 36 = 0. b) Aucune, car Δ = 4 − 20 = −16 est négatif.",l:2},{q:"Pour la parabole y = x² − 4x + 3, trouve les points où elle coupe l'axe horizontal, le point où elle coupe l'axe vertical et le sommet.",a:"Axe horizontal : (1 ; 0) et (3 ; 0), car Δ = 4. Axe vertical : (0 ; 3). Sommet : (2 ; −1), au milieu de 1 et 3, avec y = 4 − 8 + 3.",l:2},{q:"Un jardin rectangulaire a une aire de 84 m². Sa longueur mesure 5 m de plus que sa largeur. Trouve sa largeur et sa longueur.",a:"Largeur 7 m, longueur 12 m. x = la largeur : x(x + 5) = 84, donc x² + 5x − 84 = 0. Δ = 25 + 336 = 361 = 19², x = 7 ou x = −12. Une largeur est positive, donc x = 7.",l:3},{q:`On lance un ballon vers le haut, depuis le sol. Sa hauteur en mètres après t secondes est h = −5t² + 20t.
a) Après combien de secondes retombe-t-il au sol ?
b) Quelle est sa hauteur maximale ?
c) À quels moments est-il à 15 m de haut ?`,a:"a) 4 s : −5t(t − 4) = 0 (t = 0 est le départ). b) 20 m : le sommet est au milieu, pour t = 2, et h = −20 + 40. c) Après 1 s et après 3 s : −5t² + 20t − 15 = 0, donc t² − 4t + 3 = 0.",l:3}],test:[{q:"Résous : x² + 2x − 8 = 0",a:"x = 2 ou x = −4. Δ = 4 + 32 = 36, donc x = (−2 ± 6) ÷ 2. (1 pt pour Δ, 1 pt par solution)",pts:3},{q:"Résous : 2x² − 7x + 3 = 0",a:"x = 3 ou x = 1/2. Δ = 49 − 24 = 25, donc x = (7 ± 5) ÷ 4. (1 pt pour Δ, 1 pt par solution)",pts:3},{q:"Pour la parabole y = x² − 6x + 5, trouve les points où elle coupe l'axe horizontal et le sommet.",a:"(1 ; 0) et (5 ; 0), car Δ = 16. Sommet : (3 ; −4), avec y = 9 − 18 + 5. (1 pt par point, 1 pt pour x du sommet, 1 pt pour y du sommet)",pts:4}]},{id:"m09",s:"Maths",t:"Pythagore et Thalès",goal:"Calculer une longueur avec Pythagore ou Thalès, et savoir lequel des deux utiliser.",quiz:[{q:"Calcule : 6² + 8²",a:"100"},{q:"Combien vaut √81 ?",a:"9"},{q:"Dans un triangle rectangle, où se trouve l'hypoténuse ?",a:"En face de l'angle droit. C'est le côté le plus long. (Les deux petits côtés s'appellent les cathètes.)"},{q:"Trouve x : x/4 = 15/10",a:"x = 6 (4 × 1.5)."}],ex:{q:`Une échelle de 2.5 m est posée contre un mur vertical. Son pied est à 0.7 m du mur, sur un sol plat.
a) À quelle hauteur touche-t-elle le mur ?
b) Teo a posé le pied sur un échelon situé à 1 m du bas de l'échelle, mesuré le long de l'échelle. À quelle hauteur est cet échelon ?`,steps:["On fait un dessin. Le mur et le sol forment un angle droit, donc on peut utiliser Pythagore. L'échelle est en face de l'angle droit : c'est l'hypoténuse.","On cherche un petit côté h, donc on soustrait : h² = 2.5² − 0.7² = 6.25 − 0.49 = 5.76.","On prend la racine, car on veut h et pas h² : h = √5.76 = 2.4 m. C'est plus petit que 2.5, c'est plausible.","Pour b), la hauteur de l'échelon est verticale, comme le mur : les deux droites sont parallèles. On a un petit triangle dans un grand, donc Thalès.","On compare le petit triangle au grand, dans le même ordre : 1/2.5 = hauteur/2.4.","Hauteur = 2.4 × 1 ÷ 2.5 = 0.96 m."]},traps:[{e:"Il additionne les carrés alors qu'il cherche un petit côté.",ask:"Le côté que tu cherches, est-ce le plus long du triangle ? Comment le sais-tu ?"},{e:"Avec 3 cm et 4 cm, il répond 25 cm : il oublie la racine.",ask:"Compare ta réponse aux deux autres côtés. Ce triangle peut-il exister ?"},{e:"Dans Thalès, il utilise le morceau MB au lieu du côté entier AB.",ask:"Montre-moi le petit triangle avec ton doigt, puis le grand. Quel côté du grand vas-tu écrire ?"},{e:"Il utilise Pythagore dans un triangle qui n'est pas rectangle.",ask:"Où est l'angle droit ? Qu'est-ce qui te le dit dans l'énoncé ?"}],set:[{q:"Dans un triangle rectangle, les deux petits côtés mesurent 6 cm et 8 cm. Calcule l'hypoténuse.",a:"10 cm. 36 + 64 = 100 et √100 = 10.",l:1},{q:"Dans un triangle rectangle, l'hypoténuse mesure 13 cm et un petit côté 5 cm. Calcule l'autre côté.",a:"12 cm. 169 − 25 = 144 et √144 = 12.",l:1},{q:"Un triangle a des côtés de 9 cm, 12 cm et 15 cm. Est-il rectangle ?",a:"Oui. 9² + 12² = 81 + 144 = 225, et 15² = 225. L'angle droit est en face du côté de 15 cm.",l:1},{q:"Un terrain rectangulaire mesure 8 m sur 5 m. Tu le traverses en diagonale. Quelle distance parcours-tu ? Arrondis à 0.1 m.",a:"9.4 m. 64 + 25 = 89 et √89 ≈ 9.43.",l:2},{q:"Dans un triangle ABC, M est sur le côté AB et N est sur le côté AC. MN est parallèle à BC. AM = 4 cm, AB = 10 cm, BC = 15 cm. Calcule MN.",a:"6 cm. AM/AB = MN/BC, donc MN = 15 × 4 ÷ 10 = 6.",l:2},{q:"Dans un triangle ABC, M est sur le côté AB et N est sur le côté AC. MN est parallèle à BC. AM = 3 cm, MB = 6 cm, AN = 4 cm. Calcule AC, puis NC.",a:"AC = 12 cm et NC = 8 cm. Le côté entier est AB = 3 + 6 = 9. AC = 4 × 9 ÷ 3 = 12, puis 12 − 4 = 8.",l:2},{q:"Un bâton vertical de 1.50 m a une ombre de 2 m. Au même moment, un arbre a une ombre de 12 m. Quelle est la hauteur de l'arbre ?",a:"9 m. Les rayons du soleil sont parallèles, donc 1.5/2 = h/12 et h = 1.5 × 12 ÷ 2 = 9.",l:2},{q:"Une boîte a un fond de 30 cm sur 40 cm et une hauteur de 120 cm. Une canne à pêche de 128 cm peut-elle entrer entièrement dans la boîte ? On considère que la canne est très fine. Montre ton calcul.",a:"Oui. Diagonale du fond : √(900 + 1'600) = 50 cm. Grande diagonale : √(2'500 + 14'400) = √16'900 = 130 cm, c'est plus que 128 cm.",l:3},{q:`Dans un triangle ABC, AB = 15 cm, AC = 20 cm et BC = 25 cm. M est sur AB avec AM = 6 cm. N est sur AC avec AN = 8 cm.
a) Le triangle ABC est-il rectangle ?
b) La droite MN est-elle parallèle à la droite BC ?
c) Calcule MN de deux façons.`,a:"a) Oui, en A : 225 + 400 = 625 = 25². b) Oui : 6/15 = 2/5 et 8/20 = 2/5, les rapports sont égaux. c) 10 cm. Thalès : 25 × 2/5 = 10. Pythagore dans AMN : √(36 + 64) = 10.",l:3}],test:[{q:"Dans un triangle rectangle, l'hypoténuse mesure 17 cm et un petit côté 8 cm. Calcule l'autre côté.",a:"15 cm. 289 − 64 = 225 et √225 = 15. (1 pt pour la soustraction, 1 pt pour le résultat)",pts:2},{q:"Une table rectangulaire mesure 7 dm sur 4 dm. Calcule sa diagonale, arrondie à 0.1 dm.",a:"8.1 dm. 49 + 16 = 65 et √65 ≈ 8.06. (1 pt calcul, 1 pt arrondi)",pts:2},{q:"Dans un triangle ABC, M est sur le côté AB et N est sur le côté AC. MN est parallèle à BC. AM = 4 cm, MB = 6 cm, BC = 20 cm. Calcule MN.",a:"8 cm. AB = 4 + 6 = 10, puis MN = 20 × 4 ÷ 10 = 8. (1 pt pour AB, 1 pt pour les rapports, 1 pt pour le résultat)",pts:3},{q:"Une personne de 1.80 m a une ombre de 1.20 m. Au même moment, un lampadaire a une ombre de 4 m. Quelle est la hauteur du lampadaire ?",a:"6 m. 1.8/1.2 = h/4, donc h = 1.8 × 4 ÷ 1.2 = 6. (2 pts pour les rapports, 1 pt pour le résultat)",pts:3}]},{id:"m10",s:"Maths",t:"Trigonométrie dans le triangle rectangle",goal:"Calculer une longueur ou un angle avec sinus, cosinus et tangente.",quiz:[{q:"Dans un triangle rectangle, un angle aigu mesure 35°. Combien mesure l'autre angle aigu ?",a:"55° (90 − 35)."},{q:"Comment s'appelle le côté en face de l'angle droit ?",a:"L'hypoténuse."},{q:"Trouve x : x/5 = 0.6",a:"x = 3 (5 × 0.6)."},{q:"Trouve x : 12/x = 4",a:"x = 3 (12 ÷ 4)."}],ex:{q:`Une rampe droite mesure 7.5 m de long et monte de 0.6 m.
a) Quel angle fait-elle avec le sol ?
b) Quelle distance horizontale couvre-t-elle ?
Arrondis l'angle à 0.1° et la distance au centimètre.`,steps:["On dessine le triangle : le sol est horizontal et la hauteur est verticale, donc il y a un angle droit. Sans angle droit, pas de sinus dans cette fiche.","On nomme les côtés depuis l'angle cherché : 0.6 m est en face (opposé), 7.5 m est l'hypoténuse.","Opposé et hypoténuse : c'est le sinus. sin(angle) = 0.6 ÷ 7.5 = 0.08.","0.08 est un rapport, pas un angle. On utilise la touche sin⁻¹, calculatrice en degrés : angle ≈ 4.6°.","La distance horizontale touche l'angle : c'est le côté adjacent. Adjacent et hypoténuse : c'est le cosinus. Distance = 7.5 × cos(4.6°) ≈ 7.48 m.","On contrôle avec Pythagore : √(7.5² − 0.6²) = √55.89 ≈ 7.48. C'est bon."]},traps:[{e:"La calculatrice est en radians et donne des résultats bizarres.",ask:"Quel mode est affiché sur ta calculatrice ? Teste-la avec sin 30°, tu connais la valeur."},{e:"Il confond le côté opposé et le côté adjacent.",ask:"Pose ton doigt sur l'angle. Quel côté est en face, sans le toucher ?"},{e:"Il cherche l'hypoténuse et multiplie au lieu de diviser : elle devient trop courte.",ask:"Compare ta réponse aux autres côtés. Quel côté doit être le plus long ?"},{e:"Il donne 0.42 comme angle : il oublie la touche inverse.",ask:"0.42, est-ce un angle en degrés ou un rapport de deux longueurs ?"}],set:[{q:"Un triangle ABC est rectangle en B, avec AB = 4 cm, BC = 3 cm et AC = 5 cm. Donne le sinus, le cosinus et la tangente de l'angle en A.",a:"sin = 0.6 ; cos = 0.8 ; tan = 0.75. Depuis A, BC est opposé, AB est adjacent, AC est l'hypoténuse : 3/5, 4/5, 3/4.",l:1},{q:"Dans un triangle rectangle, l'hypoténuse mesure 10 cm et un angle mesure 30°. Calcule le côté opposé à cet angle.",a:"5 cm. 10 × sin 30° = 10 × 0.5 = 5.",l:1},{q:"Dans un triangle rectangle, l'hypoténuse mesure 12 cm et un angle mesure 40°. Calcule le côté adjacent à cet angle, arrondi à 0.1 cm.",a:"9.2 cm. 12 × cos 40° ≈ 9.19.",l:1},{q:"Dans un triangle rectangle, un angle mesure 35° et son côté adjacent mesure 8 m. Calcule le côté opposé, arrondi à 0.1 m.",a:"5.6 m. Opposé et adjacent : 8 × tan 35° ≈ 5.60.",l:2},{q:"Dans un triangle rectangle, un angle mesure 25° et son côté opposé mesure 6 m. Calcule l'hypoténuse, arrondie à 0.1 m.",a:"14.2 m. sin 25° = 6/x, donc x = 6 ÷ sin 25° ≈ 14.20.",l:2},{q:"Dans un triangle rectangle, les deux petits côtés mesurent 5 cm et 12 cm. Calcule l'angle opposé au côté de 5 cm, arrondi à 0.1°.",a:"22.6°. tan(angle) = 5/12, puis touche tan⁻¹.",l:2},{q:"Sur un sol plat, Ravi se tient à 20 m d'un arbre. Pour voir le sommet, il lève le regard de 32° par rapport à l'horizontale. Ses yeux sont à 1.60 m du sol. Quelle est la hauteur de l'arbre, arrondie à 0.1 m ?",a:"14.1 m. 20 × tan 32° ≈ 12.50, puis on ajoute la hauteur des yeux : 12.50 + 1.60 = 14.10.",l:2},{q:"L'entrée d'une tente a la forme d'un triangle isocèle : deux côtés de 10 dm et une base de 12 dm. Calcule la hauteur de l'entrée et l'angle entre la base et un des côtés de 10 dm. Arrondis l'angle à 0.1°.",a:"8 dm et 53.1°. La hauteur coupe la base en deux parties de 6 dm et crée un triangle rectangle : √(100 − 36) = 8, et cos(angle) = 6/10.",l:3},{q:"Mila est en haut d'une falaise. Ses yeux sont à 50 m au-dessus du lac. Elle voit deux bateaux dans la même direction. Pour regarder le premier, elle baisse le regard de 40° sous l'horizontale. Pour regarder le second, elle le baisse de 25°. Quelle est la distance entre les deux bateaux, au mètre près ?",a:"48 m. Au bateau, l'angle entre l'eau et la ligne du regard est aussi de 40° (ou 25°). Premier bateau : 50 ÷ tan 40° ≈ 59.6 m. Second : 50 ÷ tan 25° ≈ 107.2 m. Différence ≈ 47.6 m.",l:3}],test:[{q:"Dans un triangle rectangle, un angle mesure 50° et son côté adjacent mesure 6 cm. Calcule le côté opposé, arrondi à 0.1 cm.",a:"7.2 cm. 6 × tan 50° ≈ 7.15. (1 pt pour la tangente, 1 pt pour le résultat)",pts:2},{q:"Dans un triangle rectangle, un angle mesure 35° et son côté opposé mesure 9 cm. Calcule l'hypoténuse, arrondie à 0.1 cm.",a:"15.7 cm. 9 ÷ sin 35° ≈ 15.69. (1 pt sinus, 1 pt division, 1 pt résultat)",pts:3},{q:"Dans un triangle rectangle, les deux petits côtés mesurent 4 cm et 9 cm. Calcule l'angle opposé au côté de 4 cm, arrondi à 0.1°.",a:"24.0°. tan(angle) = 4/9, puis tan⁻¹. (1 pt rapport, 1 pt angle)",pts:2},{q:"Sur un terrain plat, un drone est exactement au-dessus d'un point situé à 30 m d'Elif. Elif lève le regard de 48° pour le voir. Ses yeux sont à 1.50 m du sol. À quelle hauteur vole le drone, à 0.1 m près ?",a:"34.8 m. 30 × tan 48° ≈ 33.32, puis 33.32 + 1.50 = 34.82. (2 pts pour la tangente, 1 pt pour les yeux)",pts:3}]},{id:"m11",s:"Maths",t:"Statistiques",goal:"Calculer et interpréter une moyenne, une médiane, une étendue et un écart type, à partir d'une liste, d'un tableau ou d'un graphique.",quiz:[{q:"Calcule la moyenne de 12, 15 et 18.",a:"15 (45 ÷ 3)."},{q:"Range du plus petit au plus grand : 9 ; 3 ; 12 ; 5",a:"3 ; 5 ; 9 ; 12"},{q:"Quel nombre est exactement au milieu entre 14 et 18 ?",a:"16"},{q:"Dans un groupe de 40 élèves, 10 viennent à vélo. Quel pourcentage est-ce ?",a:"25 %"}],ex:{q:`Voici les notes d'une classe :
Note | 3 | 4 | 5 | 6
Nombre d'élèves | 2 | 5 | 8 | 5
Calcule la moyenne, la médiane et l'étendue. Quel pourcentage des élèves a obtenu au moins 4 ?`,steps:["On compte d'abord les élèves, car on divise par ce nombre : 2 + 5 + 8 + 5 = 20 élèves (pas 4, qui est le nombre de colonnes).","Moyenne : chaque note compte autant de fois qu'il y a d'élèves. 3 × 2 + 4 × 5 + 5 × 8 + 6 × 5 = 96, puis 96 ÷ 20 = 4.8.","Médiane : c'est la valeur du milieu quand tout est rangé. Avec 20 élèves, le milieu est entre le 10e et le 11e.","On cumule : 2 élèves jusqu'à la note 3, 7 jusqu'à la note 4, 15 jusqu'à la note 5. Le 10e et le 11e ont donc 5. La médiane est 5.","Étendue : la plus grande valeur moins la plus petite, 6 − 3 = 3. Elle dit si les notes sont dispersées.","Au moins 4 veut dire 4, 5 ou 6 : 5 + 8 + 5 = 18 élèves, et 18 ÷ 20 = 90 %."]},traps:[{e:"Il prend la valeur du milieu sans ranger la liste.",ask:"Qu'as-tu fait avec la liste avant de chercher le milieu ?"},{e:"Dans un tableau, il fait la moyenne des valeurs sans regarder combien de fois chacune apparaît.",ask:"Combien d'élèves ont eu 5 ? Dans ton calcul, combien de fois comptent-ils ?"},{e:"Il croit que la moyenne et la médiane disent toujours la même chose.",ask:"Si le plus gros salaire double, laquelle des deux change ?"},{e:"Il compare la hauteur des barres sans lire l'axe.",ask:"À quelle valeur commence l'axe vertical ? Que vaut un carreau ?"}],set:[{q:"Mina note ses temps de trajet en minutes : 12, 15, 11, 14, 13. Calcule la moyenne.",a:"13 minutes. 65 ÷ 5 = 13.",l:1},{q:"Voici des nombres de buts : 7, 3, 9, 5, 12. Trouve la médiane et l'étendue.",a:"Médiane 7, étendue 9. Rangés : 3, 5, 7, 9, 12, et 12 − 3 = 9.",l:1},{q:"Trouve la médiane de : 4, 8, 6, 11, 15, 10.",a:"9. Rangés : 4, 6, 8, 10, 11, 15. Il y a deux valeurs au milieu : (8 + 10) ÷ 2 = 9.",l:1},{q:`On demande à 25 jeunes combien de fois ils font du sport par semaine :
Nombre de fois | 0 | 1 | 2 | 3 | 4
Nombre de jeunes | 4 | 6 | 8 | 5 | 2
Calcule la moyenne et la médiane.`,a:"Moyenne 1.8, médiane 2. (0 + 6 + 16 + 15 + 8) ÷ 25 = 45 ÷ 25 = 1.8. Le 13e jeune est dans la colonne 2, car 4 + 6 = 10 et 10 + 8 = 18.",l:2},{q:`Voici les valeurs lues sur un diagramme en barres : les glaces vendues par un kiosque.
Jour | lundi | mardi | mercredi | jeudi | vendredi
Glaces | 20 | 35 | 25 | 30 | 40
a) Combien de glaces le kiosque a-t-il vendues en tout ?
b) Quel pourcentage de ces glaces a été vendu jeudi ?
c) De quel pourcentage les ventes ont-elles augmenté de lundi à mardi ?`,a:"a) 150. b) 20 %, car 30 ÷ 150 = 0.2. c) 75 %, car 15 glaces de plus sur 20 : 15 ÷ 20 = 0.75.",l:2},{q:"Dans une petite entreprise, les salaires mensuels sont : 4'200, 4'400, 4'500, 4'600 et 12'300 CHF. Calcule la moyenne et la médiane. Laquelle décrit le mieux un salaire habituel ici ? Pourquoi ?",a:"Moyenne 6'000 CHF, médiane 4'500 CHF. La médiane : un seul très gros salaire tire la moyenne vers le haut, et quatre personnes sur cinq gagnent moins que la moyenne.",l:2},{q:"Luan a eu 4, 5 et 3.5 à ses trois premiers travaux. Quelle note doit-il obtenir au quatrième pour avoir exactement 4.5 de moyenne ?",a:"5.5. Il faut 4 × 4.5 = 18 points en tout. Il en a 12.5, et 18 − 12.5 = 5.5.",l:2},{q:`On mesure la durée des trajets de 20 apprentis :
Durée en minutes | de 0 à moins de 20 | de 20 à moins de 40 | de 40 à moins de 60
Nombre d'apprentis | 6 | 10 | 4
Estime la durée moyenne avec le milieu de chaque classe. Dans quelle classe se trouve la médiane ?`,a:"28 minutes environ ; classe de 20 à moins de 40. Milieux 10, 30 et 50 : (60 + 300 + 200) ÷ 20 = 560 ÷ 20 = 28. Le 10e et le 11e apprenti sont dans la deuxième classe (de la 7e à la 16e place).",l:3},{q:`Retards de deux bus, en minutes, sur quatre jours :
Bus A : 3, 5, 5, 7
Bus B : 1, 3, 7, 9
Calcule la moyenne et l'écart type de chaque bus (à 0.01 près). Quel bus est le plus régulier ?
Rappel, pour l'écart type : calcule l'écart de chaque valeur à la moyenne, mets-le au carré, fais la moyenne de ces carrés, puis prends la racine carrée.`,a:"Les deux moyennes valent 5 minutes. Bus A : carrés 4, 0, 0, 4, moyenne 2, écart type √2 ≈ 1.41. Bus B : carrés 16, 4, 4, 16, moyenne 10, écart type √10 ≈ 3.16. Le bus A est le plus régulier : son écart type est plus petit.",l:3}],test:[{q:`On demande à 20 élèves combien de frères et sœurs ils ont :
Nombre | 0 | 1 | 2 | 3
Élèves | 3 | 5 | 8 | 4
Calcule la moyenne et la médiane.`,a:"Moyenne 1.65, médiane 2. (0 + 5 + 16 + 12) ÷ 20 = 33 ÷ 20. Le 10e et le 11e élève ont 2, car 3 + 5 = 8 et 8 + 8 = 16. (2 pts chacun)",pts:4},{q:`Voici les valeurs lues sur un diagramme en barres : les sandwichs vendus par une cafétéria.
Jour | lundi | mardi | mercredi | jeudi | vendredi
Sandwichs | 12 | 18 | 10 | 16 | 24
Combien de sandwichs a-t-elle vendus en tout ? Quel pourcentage de ces sandwichs a été vendu jeudi ? De quel pourcentage les ventes ont-elles augmenté de lundi à mardi ?`,a:"80 sandwichs ; 20 % (16 ÷ 80) ; +50 % (6 ÷ 12). (1 pt chacun)",pts:3},{q:"Jana a eu 4.5, 5 et 3.5 à ses trois premiers travaux. Quelle note doit-elle obtenir au quatrième pour avoir exactement 4.5 de moyenne ?",a:"5. Il faut 4 × 4.5 = 18 points. Elle en a 13, et 18 − 13 = 5. (1 pt pour 18, 1 pt pour 13, 1 pt pour la note)",pts:3}]},{id:"m12",s:"Maths",t:"Probabilités",goal:"Calculer une probabilité avec une liste, un arbre ou un tableau à double entrée.",quiz:[{q:"Calcule : 1/2 × 1/3",a:"1/6"},{q:"Calcule : 1/4 + 1/4",a:"1/2"},{q:"Écris 30 % en nombre décimal.",a:"0.3"},{q:"On lance un dé équilibré à 6 faces. Quelle est la probabilité d'avoir un nombre pair ?",a:"1/2 (3 cas sur 6)."}],ex:{q:"Un sac contient 3 boules rouges et 2 boules bleues. On tire une boule, on ne la remet pas, puis on en tire une deuxième. Quelle est la probabilité d'avoir deux boules de la même couleur ?",steps:["Il y a deux tirages, l'un après l'autre : un arbre aide à ne rien oublier. Premières branches : rouge 3/5, bleue 2/5.","On ne remet pas la boule, donc il en reste 4. Après une rouge : rouge 2/4, bleue 2/4. Après une bleue : rouge 3/4, bleue 1/4.","Le long d'un chemin, on multiplie, car les deux choses doivent arriver. Rouge puis rouge : 3/5 × 2/4 = 6/20.","Bleue puis bleue : 2/5 × 1/4 = 2/20.","« Même couleur » veut dire l'un ou l'autre de ces deux chemins. On additionne : 6/20 + 2/20 = 8/20 = 2/5.","On contrôle avec les chemins qui restent : 6/20 + 6/20 = 12/20, et 8/20 + 12/20 = 1. C'est bon."]},traps:[{e:"Il additionne les probabilités le long d'un chemin de l'arbre.",ask:"Il faut que les deux choses arrivent. Est-ce plus facile ou plus difficile qu'une seule ? Ta réponse le montre-t-elle ?"},{e:"Sans remise, il garde le même nombre de boules au deuxième tirage.",ask:"Imagine le sac après le premier tirage. Combien de boules vois-tu, et de quelles couleurs ?"},{e:"Pour « au moins un », il compte seulement « exactement un ».",ask:"Dans quels cas dirais-tu « oui, il y en a au moins un » ? Fais-en la liste."},{e:"Dans un tableau, il divise par le grand total alors qu'on parle d'un seul groupe.",ask:"De quelles personnes parle la question : de tout le monde ou d'une partie ? Combien sont-elles ?"}],set:[{q:"On lance un dé équilibré à 6 faces. Quelle est la probabilité d'avoir un nombre plus grand que 4 ?",a:"1/3. Deux cas favorables (5 et 6) sur 6 : 2/6 = 1/3.",l:1},{q:"Un sac contient 4 bonbons rouges, 5 verts et 1 jaune. Tu en prends un au hasard. Quelle est la probabilité qu'il soit vert ? Et la probabilité qu'il ne soit pas rouge ?",a:"1/2 ; 3/5. Vert : 5 sur 10. Pas rouge : 1 − 4/10 = 6/10 = 3/5.",l:1},{q:"On lance deux pièces de monnaie. Écris tous les cas possibles. Quelle est la probabilité d'avoir exactement une fois pile ?",a:"1/2. P = pile, F = face. Les cas : PP, PF, FP, FF. Dans deux cas sur quatre, il y a une seule fois pile.",l:1},{q:`On demande à 100 jeunes s'ils ont un abonnement de train. Complète le tableau :
Groupe | abonnement | pas d'abonnement | total
Apprentis | 18 | … | 60
Étudiants | … | … | 40
Total | 40 | … | 100
On choisit un jeune au hasard. Quelle est la probabilité qu'il ait un abonnement ? Quelle est la probabilité que ce soit un apprenti avec un abonnement ?`,a:"2/5 ; 9/50. Tableau complété : apprentis 18, 42, 60 ; étudiants 22, 18, 40 ; total 40, 60, 100. Probabilités : 40/100 = 2/5 et 18/100 = 9/50.",l:2},{q:`Voici les véhicules d'un parking :
Véhicule | noir | autre couleur | total
Motos | 20 | 10 | 30
Scooters | 5 | 15 | 20
Total | 25 | 25 | 50
a) On choisit une moto au hasard. Quelle est la probabilité qu'elle soit noire ?
b) On choisit un véhicule noir au hasard. Quelle est la probabilité que ce soit une moto ?`,a:"a) 20/30 = 2/3 : on regarde seulement les 30 motos. b) 20/25 = 4/5 : on regarde seulement les 25 véhicules noirs.",l:2},{q:"Un sac contient 3 boules rouges et 2 bleues. On tire une boule, on la remet, puis on en tire une autre. Fais un arbre. Quelle est la probabilité d'avoir deux boules rouges ? Et d'avoir une boule de chaque couleur ?",a:"9/25 ; 12/25. Deux rouges : 3/5 × 3/5. Une de chaque : rouge-bleue ou bleue-rouge, 6/25 + 6/25.",l:2},{q:"Dans un frigo, il y a 4 colas et 6 thés froids. Tu prends deux boissons au hasard, l'une après l'autre, sans remettre la première. Quelle est la probabilité de prendre deux thés ? Et de prendre deux colas ?",a:"1/3 ; 2/15. Deux thés : 6/10 × 5/9 = 30/90 = 1/3. Deux colas : 4/10 × 3/9 = 12/90 = 2/15.",l:2},{q:"Dina réussit un lancer franc avec une probabilité de 0.7. Elle lance 3 fois, et chaque lancer est indépendant des autres. Quelle est la probabilité qu'elle réussisse au moins un lancer ?",a:"0.973. Le contraire est « trois échecs » : 0.3 × 0.3 × 0.3 = 0.027, et 1 − 0.027 = 0.973.",l:3},{q:`Dans une école, 60 % des élèves viennent en bus et 40 % à vélo. Parmi les élèves qui viennent en bus, 10 % sont en retard. Parmi ceux qui viennent à vélo, 5 % sont en retard.
a) Quelle est la probabilité qu'un élève choisi au hasard soit en retard ?
b) On choisit au hasard un élève en retard. Quelle est la probabilité qu'il soit venu en bus ?`,a:"a) 0.08, soit 8 % : 0.6 × 0.1 + 0.4 × 0.05 = 0.06 + 0.02. b) 0.75, soit 75 % : parmi les retards, la part du bus est 0.06 ÷ 0.08.",l:3}],test:[{q:`Voici combien d'élèves, sur 80, ont un petit travail à côté de l'école :
Degré | petit travail | pas de travail | total
1re année | 12 | 28 | 40
2e année | 18 | 22 | 40
Total | 30 | 50 | 80
a) On choisit un élève au hasard. Quelle est la probabilité qu'il ait un petit travail ?
b) On choisit au hasard un élève de 2e année. Quelle est la probabilité qu'il ait un petit travail ?`,a:"a) 30/80 = 3/8. b) 18/40 = 9/20. (2 pts chacun)",pts:4},{q:"Un sac contient 4 boules rouges et 1 bleue. On tire une boule, on la remet, puis on en tire une autre. Quelle est la probabilité d'avoir une boule de chaque couleur ?",a:"8/25. Rouge-bleue : 4/5 × 1/5 = 4/25. Bleue-rouge : 1/5 × 4/5 = 4/25. On additionne. (1 pt par chemin, 1 pt pour la somme)",pts:3},{q:"Dans un frigo, il y a 5 yogourts au chocolat et 3 à la vanille. Tu en prends deux au hasard, l'un après l'autre, sans remettre le premier. Quelle est la probabilité d'avoir deux yogourts au chocolat ?",a:"5/14. 5/8 × 4/7 = 20/56 = 5/14. (1 pt pour 5/8, 1 pt pour 4/7, 1 pt pour le résultat)",pts:3}]},{id:"i01",s:"Informatique",t:"Binaire et hexadécimal",goal:"Convertir un nombre entre le décimal, le binaire et l'hexadécimal, et savoir combien de valeurs tiennent sur un nombre de bits donné.",quiz:[{q:"Calcule 2⁰, 2³, 2⁵ et 2⁷.",a:"1, 8, 32 et 128"},{q:"On divise 13 par 2. Quel est le quotient entier ? Quel est le reste ?",a:"Quotient 6, reste 1"},{q:"Un octet, c'est combien de bits ?",a:"8 bits"},{q:"En hexadécimal, après 9 on écrit A, puis B, etc. Quel chiffre vaut 12 ? Quel chiffre vaut 15 ?",a:"12 s'écrit C et 15 s'écrit F"}],ex:{q:"Convertis 45 en binaire, puis en hexadécimal.",steps:["J'écris les puissances de 2 : 32, 16, 8, 4, 2, 1. Pourquoi ? Parce qu'en binaire, chaque position vaut le double de celle qui est à sa droite. Je commence à 32, car 64 est déjà plus grand que 45.","32 entre dans 45 : j'écris 1, et il reste 45 − 32 = 13. Je soustrais pour savoir ce que je dois encore représenter.","Je continue avec 13 : 16 n'entre pas (0), 8 entre (1, reste 5), 4 entre (1, reste 1), 2 n'entre pas (0), 1 entre (1, reste 0). Il faut écrire les 0, car ils gardent la place des autres chiffres.","Je lis de gauche à droite : 45 s'écrit 101101 en binaire.","Pour l'hexadécimal, je coupe en groupes de 4 bits depuis la droite, car 4 bits donnent 16 valeurs, exactement un chiffre hexadécimal : 0010 1101. J'ajoute des 0 à gauche pour compléter.","0010 vaut 2 ; 1101 vaut 8 + 4 + 1 = 13, donc D. Résultat : 2D. Je vérifie, car c'est rapide : 2 × 16 + 13 = 45."]},traps:[{e:"Avec les divisions par 2, l'élève lit les restes dans le mauvais sens.",ask:"Reconvertis ton résultat en décimal : est-ce que tu retombes sur le nombre de départ ?"},{e:"L'élève coupe les groupes de 4 bits en partant de la gauche.",ask:"Dans 101101, de quel côté se trouve le chiffre des unités ? Où dois-tu ajouter des 0 sans changer la valeur du nombre ?"},{e:"L'élève écrit 12 au lieu de C dans un nombre hexadécimal.",ask:"Combien de chiffres as-tu le droit d'écrire pour un seul groupe de 4 bits ?"},{e:"L'élève dit que la plus grande valeur sur 8 bits est 256.",ask:"Combien de valeurs différentes y a-t-il ? Et par quel nombre commence-t-on à compter ?"}],set:[{q:"Convertis le nombre binaire 1011 en décimal.",a:"11. Solution : 8 + 0 + 2 + 1 = 11.",l:1},{q:"Convertis 26 en binaire.",a:"11010. Solution : 26 = 16 + 8 + 2, donc 1 sous 16, 8 et 2, et 0 sous 4 et 1.",l:1},{q:"Convertis le nombre hexadécimal 2A en décimal.",a:"42. Solution : A vaut 10, donc 2 × 16 + 10 = 42.",l:1},{q:"Convertis le nombre binaire 11010110 en hexadécimal, sans passer par le décimal.",a:"D6. Solution : 1101 vaut 13, donc D ; 0110 vaut 6.",l:2},{q:"Convertis le nombre hexadécimal B7 en binaire.",a:"10110111. Solution : B vaut 11, donc 1011 ; 7 s'écrit 0111 (avec le 0 devant).",l:2},{q:"Convertis 200 en hexadécimal. Utilise la division par 16.",a:"C8. Solution : 200 ÷ 16 donne 12, reste 8 ; 12 s'écrit C. Vérification : 12 × 16 + 8 = 200.",l:2},{q:`Un fitness donne à chaque membre un numéro différent, écrit en binaire. Il a 100 membres.
a) Combien de numéros différents a-t-on avec 5 bits ?
b) Combien de bits faut-il au minimum pour 100 membres ?
c) Quel est le plus grand nombre que l'on peut écrire avec le nombre de bits trouvé en b) ?`,a:"a) 2⁵ = 32. b) 7 bits, car 2⁶ = 64 est trop petit et 2⁷ = 128 suffit. c) 127, car on commence à 0.",l:2},{q:`Sur une page web, une couleur s'écrit avec 6 chiffres hexadécimaux : 2 pour le rouge, 2 pour le vert, 2 pour le bleu. Une certaine couleur orange s'écrit FF8C1A.
a) Donne les valeurs décimales du rouge, du vert et du bleu.
b) Combien de couleurs différentes peut-on écrire de cette façon ?`,a:"a) Rouge 255, vert 140, bleu 26. Solution : 15 × 16 + 15 = 255 ; 8 × 16 + 12 = 140 ; 1 × 16 + 10 = 26. b) 256 × 256 × 256 = 16'777'216.",l:3},{q:`a) Additionne 10110 et 1101 directement en binaire, puis vérifie en décimal.
b) Un compteur utilise exactement 8 bits. Il affiche 11111111. On ajoute 1. Qu'affiche-t-il ? Explique.`,a:"a) 100011. Vérification : 22 + 13 = 35. On utilise 1 + 1 = 10 en binaire : j'écris 0 et je retiens 1. b) 00000000. 255 + 1 = 256 s'écrit 100000000, donc avec 9 bits. Le compteur n'a que 8 bits : il perd le 1 de gauche.",l:3}],test:[{q:"Convertis le nombre binaire 110101 en décimal.",a:"53. Solution : 32 + 16 + 4 + 1 = 53.",pts:2},{q:"Convertis 77 en binaire.",a:"1001101. Solution : 77 = 64 + 8 + 4 + 1.",pts:2},{q:"Convertis le nombre binaire 10011110 en hexadécimal.",a:"9E. Solution : 1001 vaut 9 ; 1110 vaut 14, donc E.",pts:2},{q:`Convertis le nombre hexadécimal 3C :
a) en décimal (1 point)
b) en binaire (1 point)`,a:"a) 60, car 3 × 16 + 12 = 60. b) 111100, car 3 s'écrit 0011 et C s'écrit 1100 (00111100 est aussi juste).",pts:2},{q:`Une piscine a 60 casiers. Chaque casier a un numéro différent, écrit en binaire.
a) Combien de bits faut-il au minimum ? (1 point)
b) Quel est le plus grand nombre que l'on peut écrire avec le nombre de bits trouvé en a) ? (1 point)`,a:"a) 6 bits, car 2⁵ = 32 est trop petit et 2⁶ = 64 suffit. b) 63.",pts:2}]},{id:"i02",s:"Informatique",t:"Taille des données : texte, image, son",goal:"Calculer la taille d'un texte, d'une image ou d'un son, la convertir en ko, Mo ou Go, et trouver un temps de téléchargement.",quiz:[{q:"24 bits, c'est combien d'octets ?",a:"3 octets, car 1 octet = 8 bits"},{q:"1 ko, c'est combien d'octets ? 1 Mo, c'est combien d'octets ?",a:"1 ko = 1'000 octets ; 1 Mo = 1'000'000 octets"},{q:"Calcule 2⁴ et 2⁸.",a:"16 et 256"},{q:"3 minutes et 20 secondes, c'est combien de secondes ?",a:"3 × 60 + 20 = 200 secondes"}],ex:{q:`Une photo mesure 4'000 pixels sur 3'000 pixels. Chaque pixel est codé sur 24 bits, sans compression.
a) Quelle est sa taille en Mo ?
b) Combien de temps faut-il pour l'envoyer à 48 Mbit/s (mégabits par seconde) ?`,steps:["Je compte les pixels, car chaque pixel prend de la place : 4'000 × 3'000 = 12'000'000 pixels.","Je convertis 24 bits en octets, car la taille d'un fichier se donne en octets : 24 ÷ 8 = 3 octets par pixel.","Je multiplie : 12'000'000 × 3 = 36'000'000 octets. Je divise par 1'000'000, car 1 Mo = 1'000'000 octets : la photo fait 36 Mo.","La vitesse est en mégabits, pas en mégaoctets. Je mets donc la taille dans la même unité : 36 × 8 = 288 mégabits.","Je divise la taille par la vitesse, car la vitesse dit combien de mégabits passent chaque seconde : 288 ÷ 48 = 6 secondes."]},traps:[{e:"L'élève confond Mo (mégaoctets) et Mbit (mégabits).",ask:"Dans ton énoncé, quelle est l'unité de la taille ? Et celle de la vitesse ? Est-ce la même ?"},{e:"Pour une image, l'élève additionne la largeur et la hauteur.",ask:"Imagine une image de 3 pixels sur 2. Dessine-la : combien de petits carrés vois-tu ?"},{e:"Pour 16 couleurs, l'élève compte 16 bits par pixel.",ask:"Avec 1 bit, combien de couleurs différentes as-tu ? Et avec 2 bits ?"},{e:"L'élève oublie le deuxième canal d'un son stéréo ou laisse la durée en minutes.",ask:"Relis l'énoncé : combien de sons enregistre-t-on en même temps ? Et « par seconde », cela concerne quelle durée ?"}],set:[{q:`Tu envoies le message « Salut Lina ! » (sans les guillemets). Chaque caractère prend 1 octet. Les espaces et le point d'exclamation comptent aussi.
Quelle est la taille du message en octets, puis en bits ?`,a:"12 octets, soit 96 bits. Solution : 12 caractères, puis 12 × 8 = 96.",l:1},{q:`En UTF-8, une lettre sans accent, un espace ou un signe comme « ! » prend 1 octet, mais une lettre accentuée française prend 2 octets.
Combien d'octets prend le message « À bientôt » (sans les guillemets) ?`,a:"11 octets. Solution : 9 caractères, dont 2 avec un accent (À et ô) : 7 × 1 + 2 × 2 = 11.",l:1},{q:`Une petite image en noir et blanc mesure 80 pixels sur 40. Chaque pixel prend 1 bit.
Quelle est sa taille en octets ?`,a:"400 octets. Solution : 80 × 40 = 3'200 bits, puis 3'200 ÷ 8 = 400.",l:1},{q:`Une image en couleur mesure 800 pixels sur 600. Chaque pixel est codé sur 24 bits, sans compression.
Quelle est sa taille en Mo ?`,a:"1.44 Mo. Solution : 800 × 600 × 3 = 1'440'000 octets.",l:2},{q:`Un logo mesure 200 pixels sur 100. Il utilise 16 couleurs différentes.
a) Combien de bits faut-il au minimum par pixel ?
b) Quelle est la taille du logo en ko, avec ce nombre de bits et sans compression ?`,a:"a) 4 bits, car 2⁴ = 16. b) 10 ko. Solution : 200 × 100 × 4 = 80'000 bits ; 80'000 ÷ 8 = 10'000 octets.",l:2},{q:`Tu enregistres un message vocal de 10 secondes en mono (un seul canal). Le téléphone prend 44'100 mesures (échantillons) par seconde. Chaque mesure est codée sur 16 bits.
Quelle est la taille en ko, sans compression ?`,a:"882 ko. Solution : 16 bits = 2 octets ; 44'100 × 2 × 10 = 882'000 octets.",l:2},{q:`Une chanson dure 3 minutes. Elle est en stéréo (deux canaux), avec 44'100 mesures par seconde et par canal, et 16 bits par mesure.
Quelle est sa taille en Mo, sans compression ? Arrondis au dixième.`,a:"Environ 31.8 Mo. Solution : 3 min = 180 s ; 44'100 × 2 × 2 × 180 = 31'752'000 octets.",l:2},{q:`La même chanson de 3 minutes est maintenant en MP3 à 128 kbit/s : chaque seconde de musique prend 128'000 bits.
a) Quelle est la taille du fichier MP3 en Mo ?
b) Sans compression, la chanson fait 31'752'000 octets. Le MP3 est combien de fois plus petit ? Arrondis à l'unité.`,a:"a) 2.88 Mo. Solution : 128'000 × 180 = 23'040'000 bits ; 23'040'000 ÷ 8 = 2'880'000 octets. b) Environ 11 fois plus petit, car 31'752'000 ÷ 2'880'000 = 11.025.",l:3},{q:`Tu filmes un but pendant 10 secondes. La vidéo a 25 images par seconde. Chaque image mesure 1'920 pixels sur 1'080, avec 24 bits par pixel.
a) Quelle est la taille de la vidéo en Go, sans compression et sans le son ? (1 Go = 1'000'000'000 octets) Arrondis au centième.
b) Ton téléphone compresse la vidéo : elle devient 100 fois plus petite. Combien de secondes faut-il pour l'envoyer à 20 Mbit/s ? Arrondis au dixième.`,a:"a) Environ 1.56 Go. Solution : 1'920 × 1'080 × 3 = 6'220'800 octets par image ; 6'220'800 × 250 = 1'555'200'000 octets. b) Environ 6.2 secondes. Solution : 1'555'200'000 ÷ 100 = 15'552'000 octets ; 15'552'000 × 8 = 124'416'000 bits ; 124'416'000 ÷ 20'000'000 = 6.2208.",l:3}],test:[{q:`En UTF-8, une lettre accentuée française prend 2 octets. Les autres caractères de ce message prennent 1 octet, espaces et tiret compris.
Combien d'octets prend le message « Rendez-vous à 8h » (sans les guillemets) ?`,a:"17 octets. Solution : 16 caractères, dont 1 avec un accent (à) : 15 × 1 + 1 × 2 = 17.",pts:2},{q:`Une image mesure 500 pixels sur 400, avec 24 bits par pixel, sans compression.
Quelle est sa taille en ko ?`,a:"600 ko. Solution : 500 × 400 × 3 = 600'000 octets.",pts:2},{q:`Une icône mesure 100 pixels sur 80. Elle utilise 64 couleurs différentes.
a) Combien de bits faut-il au minimum par pixel ? (1 point)
b) Quelle est sa taille en ko, avec ce nombre de bits et sans compression ? (2 points)`,a:"a) 6 bits, car 2⁶ = 64. b) 6 ko. Solution : 100 × 80 × 6 = 48'000 bits ; 48'000 ÷ 8 = 6'000 octets.",pts:3},{q:`Un message vocal dure 30 secondes, en mono. Il y a 8'000 mesures par seconde et 16 bits par mesure.
Quelle est sa taille en ko, sans compression ?`,a:"480 ko. Solution : 16 bits = 2 octets ; 8'000 × 2 × 30 = 480'000 octets.",pts:3}]},{id:"i03",s:"Informatique",t:"Python : variables, entrées et conditions",goal:"Lire et écrire un petit programme qui demande une valeur, calcule et choisit avec if, elif et else.",quiz:[{q:`Que vaut x à la fin ?
x = 5
x = x + 2`,a:"7"},{q:"En Python, quelle est la différence entre = et == ?",a:"= donne une valeur à une variable ; == compare deux valeurs et répond vrai ou faux (True ou False)"},{q:"La fonction input() donne-t-elle un nombre ou un texte ?",a:"Toujours un texte (type str), même si on tape des chiffres"},{q:"Que valent 17 // 5 et 17 % 5 en Python ?",a:"3 (quotient entier) et 2 (reste)"}],ex:{q:`Un cinéma a trois prix : 12 CHF avant 16 ans, 15 CHF de 16 à 20 ans, 19 CHF dès 21 ans.
Écris un programme qui demande l'âge et affiche le prix.`,steps:["Je cherche ce qui entre et ce qui sort : l'âge entre, le prix sort. Cela me donne mes deux variables, age et prix.","Je lis l'âge avec int(input(...)). Pourquoi int ? Parce que input() donne un texte, et que je veux comparer l'âge à un nombre.","Je teste d'abord age < 16. Si c'est vrai, Python prend ce prix et saute les autres cas.","Ensuite j'écris elif age <= 20. Je n'ai pas besoin de répéter « 16 ou plus » : si on arrive ici, le premier test était faux.",`J'écris else pour tous les autres, donc dès 21 ans. Le programme complet :
age = int(input("Ton âge : "))
if age < 16:
    prix = 12
elif age <= 20:
    prix = 15
else:
    prix = 19
print("Prix :", prix, "CHF")`,"Je teste les valeurs limites, car c'est là que se cachent les erreurs : 15 donne 12, 16 donne 15, 20 donne 15, 21 donne 19."]},traps:[{e:"L'élève oublie int() ou float() autour de input().",ask:'Quel est le type de ta variable à cette ligne ? Que donne "5" + "5" ?'},{e:"L'élève écrit = au lieu de == dans une condition.",ask:"À cette ligne, tu veux donner une valeur ou poser une question ?"},{e:"L'élève met les tests elif dans un ordre qui bloque un cas.",ask:"Prends la valeur 30 et suis le programme ligne par ligne avec ton doigt. Où s'arrête-t-il ?"},{e:"L'élève oublie les deux-points ou décale mal les lignes.",ask:"Quelles lignes doivent être exécutées seulement si la condition est vraie ? Comment Python le voit-il ?"}],set:[{q:`Qu'affiche ce programme ?
a = 4
b = 3
a = a + b
print(a, b)`,a:"7 3. Solution : a devient 4 + 3 = 7 ; b ne change pas, donc b vaut toujours 3.",l:1},{q:`L'utilisateur tape 5. Qu'affiche ce programme après la question ?
n = input("Nombre : ")
print(n + n)
print(int(n) + int(n))`,a:'55 ; 10 (une valeur par ligne). Solution : n est le texte "5", donc n + n colle les deux textes. Avec int, on additionne des nombres.',l:1},{q:"Écris un programme qui demande le prix d'un article et la quantité, puis affiche le total à payer.",a:`prix = float(input("Prix : "))
quantite = int(input("Quantité : "))
total = prix * quantite
print("Total :", total, "CHF")
Test : 4.50 et 3 donnent « Total : 13.5 CHF ». Il faut float pour le prix (centimes) et int pour la quantité.`,l:1},{q:`Qu'affiche ce programme si on tape 18 ? Et 20 ? Et 31 ?
t = int(input("Température : "))
if t >= 28:
    print("Piscine")
elif t >= 20:
    print("Foot")
else:
    print("Cinéma")
print("Bonne journée")`,a:"18 : Cinéma ; Bonne journée. 20 : Foot ; Bonne journée. 31 : Piscine ; Bonne journée. La dernière ligne n'est pas décalée, donc elle s'exécute toujours.",l:2},{q:`Le programme suivant doit dire si une personne a exactement 18 ans. Il contient trois erreurs. Trouve-les et corrige-les.
age = input("Âge : ")
if age = 18
    print("Tu as 18 ans")
else:
    print("Tu n'as pas 18 ans")`,a:`1) Il manque int() autour de input : on compare un texte à un nombre. 2) Il faut == et non =. 3) Il manque les deux-points à la fin de la ligne if.
age = int(input("Âge : "))
if age == 18:
    print("Tu as 18 ans")
else:
    print("Tu n'as pas 18 ans")`,l:2},{q:`Yanis est payé à l'heure. Au-delà de 42 heures par semaine, les heures en plus sont payées 25 % de plus.
Écris un programme qui demande les heures et le tarif horaire, puis affiche le salaire de la semaine.`,a:`heures = float(input("Heures : "))
tarif = float(input("Tarif : "))
if heures > 42:
    supp = heures - 42
    salaire = 42 * tarif + supp * tarif * 1.25
else:
    salaire = heures * tarif
print("Salaire :", salaire, "CHF")
Test : 45 h à 24 CHF donnent « Salaire : 1098.0 CHF », car 42 × 24 + 3 × 24 × 1.25 = 1'098. 40 h donnent « Salaire : 960.0 CHF ».`,l:2},{q:`Un fitness donne le tarif réduit (35 CHF) à deux groupes : les personnes de moins de 18 ans, et les apprentis jusqu'à 25 ans compris. Les autres paient 50 CHF.
Écris un programme qui demande l'âge et « oui » ou « non » pour apprenti, puis affiche le tarif.`,a:`age = int(input("Âge : "))
apprenti = input("Apprenti (oui/non) : ")
if age < 18 or (apprenti == "oui" and age <= 25):
    print("Tarif réduit : 35 CHF")
else:
    print("Tarif normal : 50 CHF")
Tests : 17 et non → réduit ; 22 et oui → réduit ; 22 et non → normal ; 30 et oui → normal.`,l:2},{q:"Écris un programme qui demande un montant entier en francs et affiche combien de billets de 50, 20 et 10 et combien de pièces de 5, 2 et 1 il faut, en utilisant le moins de billets et de pièces possible. Utilise // et %.",a:`reste = int(input("Montant : "))
print("Billets de 50 :", reste // 50)
reste = reste % 50
print("Billets de 20 :", reste // 20)
reste = reste % 20
print("Billets de 10 :", reste // 10)
reste = reste % 10
print("Pièces de 5 :", reste // 5)
reste = reste % 5
print("Pièces de 2 :", reste // 2)
reste = reste % 2
print("Pièces de 1 :", reste)
Test : 87 donne : Billets de 50 : 1 ; Billets de 20 : 1 ; Billets de 10 : 1 ; Pièces de 5 : 1 ; Pièces de 2 : 1 ; Pièces de 1 : 0. Idée : // dit combien de fois, % dit ce qu'il reste.`,l:3},{q:`Une année est bissextile si elle est divisible par 4 mais pas par 100. Exception : si elle est divisible par 400, elle est aussi bissextile.
Écris un programme qui demande une année et affiche « bissextile » ou « non bissextile ». Teste-le avec 2024, 2026, 1900 et 2000.`,a:`annee = int(input("Année : "))
if (annee % 4 == 0 and annee % 100 != 0) or annee % 400 == 0:
    print("bissextile")
else:
    print("non bissextile")
Tests : 2024 → bissextile ; 2026 → non bissextile ; 1900 → non bissextile ; 2000 → bissextile.`,l:3}],test:[{q:`Qu'affiche ce programme ?
x = 10
y = x - 4
x = x * 2
y = y + x
print(x, y)`,a:"20 26. Solution : y vaut 6, x devient 20, puis y devient 6 + 20 = 26. (1 point par valeur)",pts:2},{q:`L'utilisateur tape 7, puis 2. Qu'affiche ce programme après les questions ?
a = input("a : ")
b = input("b : ")
print(a + b)
print(int(a) + int(b))`,a:"72 ; 9 (une valeur par ligne). Solution : + colle deux textes, mais additionne deux nombres. (1 point par ligne)",pts:2},{q:`Qu'affiche ce programme si on tape 30 ? Et 72 ? Et 29 ?
points = int(input("Points : "))
if points >= 50:
    niveau = "or"
elif points >= 30:
    niveau = "argent"
else:
    niveau = "bronze"
print("Niveau", niveau)`,a:"30 : Niveau argent. 72 : Niveau or. 29 : Niveau bronze. (1 point par réponse)",pts:3},{q:`Une course en vélo-taxi coûte 6 CHF jusqu'à 5 km. Au-delà, chaque kilomètre en plus coûte 0.80 CHF.
Écris un programme qui demande la distance et affiche le prix.`,a:`km = float(input("Kilomètres : "))
if km <= 5:
    prix = 6
else:
    prix = 6 + (km - 5) * 0.80
print("Prix :", prix, "CHF")
Test : 4 km → Prix : 6 CHF ; 10 km → Prix : 10.0 CHF, car 6 + 5 × 0.80 = 10. (1 point pour la lecture avec float, 1 pour la condition, 1 pour le calcul)`,pts:3}]},{id:"i04",s:"Informatique",t:"Python : boucles for et while",goal:"Suivre une boucle pas à pas, et écrire une boucle for ou while pour répéter, additionner ou compter.",quiz:[{q:"Quels nombres donne range(5) ?",a:"0, 1, 2, 3, 4 (5 nombres, le 5 n'est pas compris)"},{q:"Quels nombres donne range(2, 6) ?",a:"2, 3, 4, 5 (le 6 n'est pas compris)"},{q:"total vaut 4. On exécute total = total + 3. Que vaut total ?",a:"7"},{q:"Tu ne sais pas d'avance combien de fois répéter. Tu choisis for ou while ?",a:"while : la boucle continue tant que la condition est vraie"}],ex:{q:`Nora a 200 CHF. Chaque mois, elle met 45 CHF de côté. Elle veut acheter une guitare à 500 CHF.
Écris un programme qui trouve après combien de mois elle peut l'acheter.`,steps:["Je choisis while, car je ne connais pas le nombre de mois : c'est justement ce que je cherche.","Avant la boucle, je prépare deux variables : argent = 200 et mois = 0. Pourquoi avant ? Parce que dans la boucle, elles reprendraient leur valeur de départ à chaque tour.","J'écris la condition pour continuer : argent < 500. Attention, c'est la condition pour rester dans la boucle, pas pour s'arrêter.",`Dans la boucle, j'ajoute 45 à argent et 1 à mois. Si argent ne changeait pas, la boucle ne s'arrêterait jamais.
argent = 200
mois = 0
while argent < 500:
    argent = argent + 45
    mois = mois + 1
print(mois, argent)`,"J'exécute à la main dans un tableau, pour être sûr de moi : 245, 290, 335, 380, 425, 470, 515. Cela fait 7 tours.","Le programme affiche deux nombres, 7 et 515, séparés par un espace. Réponse : après 7 mois, avec 515 CHF. Je vérifie : après 6 mois, 200 + 6 × 45 = 470, ce n'est pas assez."]},traps:[{e:"L'élève pense que range(1, 10) va jusqu'à 10.",ask:"Écris sur ta feuille les trois premiers et le dernier nombre de cette boucle. Comment peux-tu le vérifier avec print ?"},{e:"L'élève met total = 0 dans la boucle.",ask:"Que vaut total au début du deuxième tour ? Remplis le tableau avec moi."},{e:"La boucle while ne s'arrête jamais.",ask:"Quelle ligne change la variable de ta condition ?"},{e:"L'élève décale print dans la boucle alors qu'il veut un seul affichage.",ask:"Combien de fois veux-tu voir cette ligne à l'écran ? Et combien de fois sera-t-elle exécutée ici ?"}],set:[{q:`Qu'affiche ce programme ?
for i in range(4):
    print(i * 3)`,a:"0 ; 3 ; 6 ; 9 (un nombre par ligne). Solution : i vaut 0, 1, 2, puis 3.",l:1},{q:"Écris un programme qui affiche la table de 7, de 7 x 1 jusqu'à 7 x 10, avec une boucle for.",a:`for i in range(1, 11):
    print("7 x", i, "=", 7 * i)
Première ligne : 7 x 1 = 7 ; dernière ligne : 7 x 10 = 70. Il faut range(1, 11), car 11 n'est pas compris.`,l:1},{q:`Qu'affiche ce programme ? Remplis un tableau avec i et total.
total = 0
for i in range(1, 6):
    total = total + i
print(total)`,a:"15. Solution : total vaut 1, 3, 6, 10, puis 15. Le print est hors de la boucle : un seul affichage.",l:1},{q:`Qu'affiche ce programme ?
n = 40
while n > 5:
    n = n // 2
    print(n)
print("Fin")`,a:"20 ; 10 ; 5 ; Fin (une valeur par ligne). Solution : // donne le quotient entier ; quand n vaut 5, n > 5 est faux et la boucle s'arrête.",l:2},{q:"Écris un programme qui demande 4 notes, une par une, puis affiche la moyenne. Utilise une boucle.",a:`total = 0
for i in range(4):
    note = float(input("Note : "))
    total = total + note
print("Moyenne :", total / 4)
Test : 4.5, 5, 3.5 et 5 donnent « Moyenne : 4.5 », car 18 ÷ 4 = 4.5.`,l:2},{q:"Écris un programme qui calcule la somme des nombres pairs de 1 à 20. Utilise une boucle et un if.",a:`total = 0
for i in range(1, 21):
    if i % 2 == 0:
        total = total + i
print(total)
Il affiche 110. Solution : 2 + 4 + 6 + ... + 20. Avec range(2, 21, 2), on n'a plus besoin du if.`,l:2},{q:"Écris un programme qui demande un mot de passe jusqu'à ce que l'utilisateur tape « soleil ». À chaque erreur, il affiche « Faux ». À la fin, il affiche le nombre d'essais.",a:`essais = 1
mot = input("Mot de passe : ")
while mot != "soleil":
    print("Faux")
    mot = input("Mot de passe : ")
    essais = essais + 1
print("Bravo, essais :", essais)
Test : lune, pluie, soleil donnent : Faux ; Faux ; Bravo, essais : 3. Il faut redemander le mot dans la boucle.`,l:2},{q:`Écris un programme qui affiche ce triangle, avec deux boucles l'une dans l'autre :
*
**
***
****`,a:`for ligne in range(1, 5):
    texte = ""
    for colonne in range(ligne):
        texte = texte + "*"
    print(texte)
Idée : la première boucle choisit la ligne ; la deuxième ajoute autant d'étoiles que le numéro de la ligne.`,l:3},{q:`Karim doit 3'000 CHF pour son scooter. Chaque mois, la dette augmente d'abord de 1 % (intérêts), puis il paie 300 CHF. Le dernier mois, il paie seulement ce qui reste.
Écris un programme qui affiche le nombre de mois et le dernier paiement, arrondi à 2 décimales.`,a:`dette = 3000
mois = 0
while dette > 0:
    dette = dette * 1.01
    if dette > 300:
        paiement = 300
    else:
        paiement = dette
    dette = dette - paiement
    mois = mois + 1
print("Mois :", mois)
print("Dernier paiement :", round(paiement, 2))
Il affiche : Mois : 11 ; Dernier paiement : 176.95. Au total, il paie 10 × 300 + 176.95 = 3'176.95 CHF, donc environ 176.95 CHF d'intérêts.`,l:3}],test:[{q:`Qu'affiche ce programme ?
for i in range(2, 6):
    print(i * 10)`,a:"20 ; 30 ; 40 ; 50 (un nombre par ligne). Solution : i va de 2 à 5.",pts:2},{q:`Qu'affiche ce programme ?
n = 3
while n < 30:
    n = n * 2
    print(n)
print("Stop")`,a:"6 ; 12 ; 24 ; 48 ; Stop (une valeur par ligne). Solution : quand n vaut 24, 24 < 30 est vrai, donc il y a encore un tour. (2 points pour les nombres, 1 pour l'arrêt correct)",pts:3},{q:"Écris un programme qui calcule la somme des multiples de 5 de 1 à 50, avec une boucle.",a:`total = 0
for i in range(1, 51):
    if i % 5 == 0:
        total = total + i
print(total)
Il affiche 275. range(5, 51, 5) sans if est aussi juste.`,pts:2},{q:`Sofia a 150 CHF. Chaque semaine, elle met 35 CHF de côté. Elle veut acheter un vélo d'occasion à 400 CHF.
Écris un programme avec while qui affiche le nombre de semaines et la somme qu'elle a à ce moment.`,a:`argent = 150
semaines = 0
while argent < 400:
    argent = argent + 35
    semaines = semaines + 1
print(semaines, argent)
Il affiche deux nombres : 8, puis 430. Solution : 150 + 7 × 35 = 395 ne suffit pas ; 150 + 8 × 35 = 430. (1 point pour les variables de départ, 1 pour la condition, 1 pour la boucle)`,pts:3}]},{id:"i05",s:"Informatique",t:"Python : listes et fonctions",goal:"Lire et modifier une liste, la parcourir avec une boucle, et écrire une fonction qui reçoit des paramètres et renvoie un résultat.",quiz:[{q:"Dans une liste Python, quel est l'indice du premier élément ?",a:"0"},{q:"notes = [4, 5, 3]. Que vaut len(notes) ?",a:"3 (le nombre d'éléments)"},{q:`Qu'affiche ce programme ?
for x in [2, 4]:
    print(x + 1)`,a:"3 ; 5 (un nombre par ligne)"},{q:"À quoi sert return dans une fonction ?",a:"Il renvoie le résultat au programme qui a appelé la fonction, et la fonction s'arrête"}],ex:{q:"Écris une fonction moyenne(notes) qui reçoit une liste de notes et renvoie la moyenne. Utilise-la avec les notes 4, 5.5, 3.5 et 5.",steps:["J'écris def moyenne(notes): car la fonction a besoin d'une seule information, la liste. Ce nom entre parenthèses s'appelle un paramètre.","Je prépare total = 0 dans la fonction, avant la boucle, car je vais ajouter les notes une par une.","J'écris for note in notes: pour prendre chaque note de la liste. Je n'ai pas besoin des indices, car je veux seulement les valeurs.","Après la boucle, j'écris return total / len(notes). J'utilise len et pas 4, car la fonction doit marcher avec n'importe quel nombre de notes.",`J'appelle la fonction, sinon rien ne se passe : def explique seulement quoi faire.
def moyenne(notes):
    total = 0
    for note in notes:
        total = total + note
    return total / len(notes)

mes_notes = [4, 5.5, 3.5, 5]
print(moyenne(mes_notes))`,"Je vérifie à la main : 4 + 5.5 + 3.5 + 5 = 18, et 18 ÷ 4 = 4.5. Le programme affiche bien 4.5."]},traps:[{e:"L'élève prend liste[1] pour le premier élément.",ask:"Écris les indices sous chaque élément de la liste. Par quel nombre Python commence-t-il ?"},{e:"L'élève utilise print au lieu de return.",ask:"Si tu écris a = ta_fonction(3), que contient a ensuite ? Teste avec print(a)."},{e:"L'élève met return dans la boucle, et la fonction s'arrête au premier tour.",ask:"Que fait Python juste après un return ? Combien d'éléments ont été lus à ce moment ?"},{e:"L'élève définit la fonction mais ne l'appelle pas.",ask:"Quelle ligne de ton programme demande à la fonction de travailler ?"}],set:[{q:`Qu'affiche ce programme ? (En Python, l'indice -1 donne le dernier élément.)
jours = ["lundi", "mardi", "mercredi", "jeudi"]
print(jours[0])
print(jours[2])
print(jours[-1])
print(len(jours))`,a:"lundi ; mercredi ; jeudi ; 4 (une valeur par ligne). Solution : les indices commencent à 0 ; l'indice −1 donne le dernier élément.",l:1},{q:`Qu'affiche ce programme ?
courses = ["pain", "lait", "riz"]
courses.append("pommes")
courses[1] = "yogourt"
print(courses)
print(len(courses))`,a:"['pain', 'yogourt', 'riz', 'pommes'] ; 4. Solution : append ajoute à la fin ; l'indice 1 est le deuxième élément, donc « lait » est remplacé.",l:1},{q:`Un magasin enlève 20 CHF à chaque prix. Qu'affiche ce programme ?
def prix_final(prix):
    return prix - 20

a = prix_final(100)
b = prix_final(a)
print(a, b)`,a:"80 60. Solution : 100 − 20 = 80, puis la fonction reçoit 80 et renvoie 60.",l:1},{q:`Voici des temps de course en secondes. Qu'affiche ce programme ? Que compte-t-il ?
temps = [31, 28, 35, 27, 30]
compteur = 0
for t in temps:
    if t < 30:
        compteur = compteur + 1
print(compteur)`,a:"2. Solution : il compte les temps plus petits que 30, donc 28 et 27. Le temps 30 ne compte pas, car < est strict.",l:2},{q:`Un service de livraison ne fait rien payer dès 50 CHF d'achat. Sinon, il demande 4 CHF, plus 0.50 CHF par kilomètre.
Écris une fonction livraison(montant, distance) qui renvoie le prix de la livraison.`,a:`def livraison(montant, distance):
    if montant >= 50:
        return 0
    else:
        return 4 + 0.5 * distance

print(livraison(60, 8))
print(livraison(32, 8))
Tests : 60 CHF et 8 km → 0 ; 32 CHF et 8 km → 8.0, car 4 + 0.5 × 8 = 8.`,l:2},{q:"Écris une fonction maximum(liste) qui renvoie le plus grand nombre d'une liste. N'utilise pas la fonction max de Python.",a:`def maximum(liste):
    plus_grand = liste[0]
    for x in liste:
        if x > plus_grand:
            plus_grand = x
    return plus_grand

print(maximum([12, 7, 25, 18]))
Il affiche 25. On commence avec liste[0] et pas avec 0 : sinon, le résultat serait faux pour une liste de nombres négatifs.`,l:2},{q:"Écris une fonction suffisantes(notes) qui renvoie une nouvelle liste avec seulement les notes de 4 ou plus, dans le même ordre.",a:`def suffisantes(notes):
    resultat = []
    for note in notes:
        if note >= 4:
            resultat.append(note)
    return resultat

print(suffisantes([3.5, 4, 5.5, 2, 4.5]))
Il affiche [4, 5.5, 4.5]. Le return est après la boucle.`,l:2},{q:`Tu as deux listes : les prix des articles, et les quantités dans le même ordre.
Écris une fonction total(prix, quantites) qui renvoie le montant du panier. Teste-la avec les prix 3.5, 12 et 1.5 et les quantités 2, 1 et 4.`,a:`def total(prix, quantites):
    somme = 0
    for i in range(len(prix)):
        somme = somme + prix[i] * quantites[i]
    return somme

prix = [3.5, 12, 1.5]
quantites = [2, 1, 4]
print(total(prix, quantites))
Il affiche 25.0. Solution : 3.5 × 2 + 12 × 1 + 1.5 × 4 = 25. Ici, il faut l'indice i pour lire les deux listes en même temps.`,l:3},{q:`Une classe vote pour le repas de fin d'année. Les votes sont dans une liste.
a) Écris une fonction compte(liste, x) qui renvoie combien de fois x est dans la liste (sans utiliser count).
b) Écris une fonction plus_frequent(liste) qui utilise compte et renvoie l'élément le plus fréquent. En cas d'égalité, elle renvoie l'un des plus fréquents, au choix.`,a:`def compte(liste, x):
    n = 0
    for element in liste:
        if element == x:
            n = n + 1
    return n

def plus_frequent(liste):
    meilleur = liste[0]
    for element in liste:
        if compte(liste, element) > compte(liste, meilleur):
            meilleur = element
    return meilleur

votes = ["pizza", "sushi", "tacos", "sushi", "pizza", "sushi"]
print(compte(votes, "pizza"))
print(plus_frequent(votes))
Il affiche : 2 ; sushi. En cas d'égalité, cette solution renvoie le premier des plus fréquents dans la liste.`,l:3}],test:[{q:`Qu'affiche ce programme ?
sports = ["foot", "judo", "ski"]
sports.append("tennis")
sports[0] = "basket"
print(sports[1])
print(sports[-1])
print(len(sports))
print(sports)`,a:"judo ; tennis ; 4 ; ['basket', 'judo', 'ski', 'tennis']. (0.5 point par ligne)",pts:2},{q:`Qu'affiche ce programme ?
def points(buts, passes):
    return buts * 3 + passes

a = points(2, 1)
b = points(0, 4)
print(a, b, a + b)`,a:"7 4 11. Solution : 2 × 3 + 1 = 7 ; 0 × 3 + 4 = 4 ; 7 + 4 = 11.",pts:2},{q:"Écris une fonction minimum(liste) qui renvoie le plus petit nombre d'une liste, sans utiliser min. Teste-la avec 48, 39, 52 et 41.",a:`def minimum(liste):
    plus_petit = liste[0]
    for x in liste:
        if x < plus_petit:
            plus_petit = x
    return plus_petit

print(minimum([48, 39, 52, 41]))
Il affiche 39. (1 point pour la définition, 1 pour la boucle et le test, 1 pour le return bien placé)`,pts:3},{q:"Écris une fonction trop_chers(prix, budget) qui reçoit une liste de prix et un budget. Elle renvoie une nouvelle liste avec les prix plus grands que le budget. Teste-la avec 25, 80, 49, 50 et 120 et un budget de 50.",a:`def trop_chers(prix, budget):
    resultat = []
    for p in prix:
        if p > budget:
            resultat.append(p)
    return resultat

print(trop_chers([25, 80, 49, 50, 120], 50))
Il affiche [80, 120]. 50 n'est pas dans la liste, car il n'est pas plus grand que 50. (1 point pour les deux paramètres, 1 pour la boucle et le test, 1 pour la nouvelle liste renvoyée)`,pts:3}]},{id:"i06",s:"Informatique",t:"Réseaux : adresse IP, masque, routeur, DNS",goal:"Lire une adresse IP et son masque, dire si deux appareils sont dans le même réseau, et expliquer le rôle du routeur et du DNS.",quiz:[{q:"Une adresse IPv4, comme 192.168.1.10, contient combien de nombres ? Quelles sont la plus petite et la plus grande valeur possibles pour chacun ?",a:"4 nombres, de 0 à 255"},{q:"Écris 255 en binaire. Combien de bits cela fait-il ?",a:"11111111, donc 8 bits"},{q:"Une adresse IPv4 fait combien de bits en tout ?",a:"4 × 8 = 32 bits"},{q:"Calcule 2⁸ − 2.",a:"254"}],ex:{q:`Un ordinateur a l'adresse 192.168.1.57 et le masque 255.255.255.0. Une imprimante a l'adresse 192.168.2.10 et le même masque.
Quel est le réseau de l'ordinateur ? Peut-il parler directement à l'imprimante ?`,steps:["Je regarde le masque d'abord, car c'est lui qui coupe l'adresse en deux : là où il y a 255, c'est la partie réseau ; là où il y a 0, c'est la partie machine.","Ici, les trois premiers nombres sont le réseau. Je mets la partie machine à 0 pour avoir l'adresse du réseau : 192.168.1.0.","Je mets la partie machine à 255 pour avoir l'adresse de diffusion : 192.168.1.255. Elle sert à parler à tout le monde dans le réseau, donc aucune machine ne peut la prendre.","Je compte les adresses pour des machines : la dernière partie donne 256 valeurs, et j'enlève le réseau et la diffusion : 256 − 2 = 254.","Je fais la même chose pour l'imprimante : son réseau est 192.168.2.0. Je compare les réseaux, pas les adresses entières.","Les deux réseaux sont différents. L'ordinateur ne peut pas parler directement à l'imprimante : il doit passer par un routeur, car le routeur relie des réseaux différents."]},traps:[{e:"L'élève croit que deux adresses qui se ressemblent sont toujours dans le même réseau.",ask:"Que dit le masque ? Quelle partie de l'adresse dois-tu comparer ?"},{e:"L'élève donne à une machine l'adresse du réseau ou l'adresse de diffusion.",ask:"Cette adresse a-t-elle déjà un rôle spécial dans ce réseau ?"},{e:"L'élève confond le routeur et le DNS.",ask:"Quand tu tapes le nom d'un site, qui trouve son adresse IP ? Et ensuite, qui fait passer les messages vers Internet ?"},{e:"L'élève oublie d'enlever 2 quand il compte les machines.",ask:"Peux-tu donner toutes ces adresses à des ordinateurs ? À quoi servent la première et la dernière ?"}],set:[{q:`Quelles adresses IPv4 sont écrites correctement ? Explique pour les autres.
a) 192.168.1.12
b) 10.0.0.256
c) 172.16.5
d) 10.20.30.40`,a:"a) et d) sont correctes. b) est fausse, car 256 est plus grand que 255. c) est fausse, car il n'y a que 3 nombres au lieu de 4.",l:1},{q:`Qui fait quoi ? Associe chaque nom à son rôle.
Noms : routeur ; serveur DNS ; switch (commutateur)
Rôle 1 : il relie les appareils d'un même réseau.
Rôle 2 : il relie des réseaux différents, par exemple la maison et Internet.
Rôle 3 : il donne l'adresse IP qui correspond au nom d'un site.`,a:"Rôle 1 : switch. Rôle 2 : routeur. Rôle 3 : serveur DNS. (À la maison, la box fait souvent routeur et switch en même temps.)",l:1},{q:`Un téléphone a l'adresse 192.168.1.34 et le masque 255.255.255.0.
a) Quelle est la partie réseau ? Quelle est la partie machine ?
b) Quelle est l'adresse du réseau ?`,a:"a) Réseau : 192.168.1 ; machine : 34. b) 192.168.1.0. On met 0 là où le masque a 0.",l:1},{q:`Trois ordinateurs ont le masque 255.255.255.0.
A : 192.168.10.5
B : 192.168.10.200
C : 192.168.11.5
Lesquels peuvent se parler sans routeur ? Lequel a besoin d'un routeur pour parler aux autres ?`,a:"A et B : ils sont tous les deux dans le réseau 192.168.10.0. C est dans le réseau 192.168.11.0, donc il a besoin d'un routeur.",l:2},{q:`On écrit souvent le masque avec une barre : /24 veut dire que les 24 premiers bits sont à 1, donc 255.255.255.0.
Un serveur a l'adresse 172.16.40.9 /16.
a) Écris le masque.
b) Donne l'adresse du réseau et l'adresse de diffusion.`,a:"a) 255.255.0.0, car 16 bits = 2 × 8 bits. b) Réseau : 172.16.0.0 ; diffusion : 172.16.255.255. La partie machine a deux nombres.",l:2},{q:`Le Wi-Fi de Malik est connecté. Quand il tape le nom d'un site, la page ne s'ouvre pas. Quand il tape directement l'adresse IP du site, la page s'ouvre.
a) Quel service ne marche pas ?
b) Est-ce que le routeur transmet les messages vers Internet ? Comment le sais-tu ?`,a:"a) Le DNS : les noms ne sont pas traduits en adresses IP. b) Oui, car avec l'adresse IP, la page s'ouvre. Le chemin vers Internet marche donc.",l:2},{q:`Un ordinateur est configuré ainsi :
Adresse IP : 192.168.1.20
Masque : 255.255.255.0
Passerelle (adresse du routeur) : 192.168.0.1
Il peut imprimer sur l'imprimante 192.168.1.50, mais il n'a pas Internet.
a) Où est l'erreur ?
b) Propose une correction possible.`,a:"a) La passerelle n'est pas dans le même réseau que l'ordinateur : elle est dans 192.168.0.0, et l'ordinateur est dans 192.168.1.0. L'ordinateur ne peut donc pas atteindre son routeur. b) Remplacer la passerelle par l'adresse du routeur dans le réseau 192.168.1.0, par exemple 192.168.1.1 si c'est bien l'adresse du routeur. L'imprimante marche, car elle est dans le même réseau.",l:2},{q:`Un appareil a l'adresse 192.168.1.100 /26.
a) Écris le masque en décimal.
b) Donne l'adresse du réseau et l'adresse de diffusion.
c) Combien de machines peut-on mettre dans ce réseau ?`,a:"a) 255.255.255.192, car 11000000 = 192. b) Les réseaux vont de 64 en 64 (0, 64, 128, 192) et 100 est entre 64 et 127. Réseau : 192.168.1.64 ; diffusion : 192.168.1.127. c) 32 − 26 = 6 bits pour les machines : 64 − 2 = 62 machines.",l:3},{q:`Une école a le réseau 192.168.5.0 /24. Elle veut le couper en sous-réseaux de même taille, un par salle. Chaque salle a besoin de 25 adresses pour des machines. On veut le plus de sous-réseaux possible.
a) Combien de bits faut-il garder pour la partie machine ?
b) Quel est le nouveau masque (avec la barre et en décimal) ? Combien de sous-réseaux obtient-on ?
c) Donne l'adresse du réseau et l'adresse de diffusion du 3e sous-réseau.`,a:"a) 5 bits, car 2⁵ − 2 = 30 suffit et 2⁴ − 2 = 14 est trop petit. b) 32 − 5 = 27, donc /27, soit 255.255.255.224. Il reste 3 bits pour les salles : 2³ = 8 sous-réseaux. c) Les réseaux vont de 32 en 32 (0, 32, 64...). Réseau : 192.168.5.64 ; diffusion : 192.168.5.95.",l:3}],test:[{q:`Ces adresses IPv4 sont-elles écrites correctement ? Réponds oui ou non, et explique quand c'est non.
a) 192.168.300.4
b) 10.1.2.3
c) 192.168.1.0.7
d) 172.20.0.15`,a:"a) Non, 300 est plus grand que 255. b) Oui. c) Non, il y a 5 nombres. d) Oui. (0.5 point par réponse)",pts:2},{q:`Un ordinateur a l'adresse 172.18.6.77 /16.
a) Écris le masque en décimal. (1 point)
b) Donne l'adresse du réseau. (1 point)
c) Donne l'adresse de diffusion. (1 point)`,a:"a) 255.255.0.0. b) 172.18.0.0. c) 172.18.255.255.",pts:3},{q:`Trois appareils ont le masque 255.255.255.0.
Tablette : 10.0.4.18
Ordinateur : 10.0.5.18
Imprimante : 10.0.4.250
a) Quels appareils sont dans le même réseau ? (1 point)
b) L'ordinateur veut imprimer. De quel appareil a-t-il besoin en plus ? Pourquoi ? (2 points)`,a:"a) La tablette et l'imprimante, dans le réseau 10.0.4.0. b) D'un routeur, car l'ordinateur est dans un autre réseau (10.0.5.0) et le routeur relie des réseaux différents. (1 point pour le routeur, 1 pour l'explication)",pts:3},{q:"Explique en une ou deux phrases ce que fait le DNS quand tu tapes le nom d'un site dans ton navigateur.",a:"Le navigateur demande au serveur DNS l'adresse IP qui correspond au nom du site. Ensuite, il contacte le serveur du site avec cette adresse IP. (1 point : nom traduit en adresse IP ; 1 point : cette adresse sert ensuite à contacter le site)",pts:2}]},{id:"i07",s:"Informatique",t:"Bases de données : tables, clés et SELECT",goal:"Comprendre des tables reliées par des clés, et écrire des requêtes SQL avec SELECT, WHERE, ORDER BY, COUNT et JOIN.",quiz:[{q:"Dans une table, comment appelle-t-on une ligne ? Et une colonne ?",a:"Une ligne est un enregistrement ; une colonne est un champ (ou attribut)"},{q:"À quoi sert une clé primaire ?",a:"Elle identifie chaque ligne : deux lignes n'ont jamais la même valeur, et elle n'est jamais vide"},{q:"On veut les personnes de 18 ans ou plus. Quel signe : > ou >= ?",a:">= (avec >, on perd les personnes de 18 ans)"},{q:"En SQL, comment écrit-on un texte dans une condition, par exemple Nyon ?",a:"Entre apostrophes : 'Nyon'"}],ex:{q:`Voici les membres d'un club de sport.
Table membres
id | prenom | age | ville
1 | Lina | 17 | Nyon
2 | Marco | 24 | Morges
3 | Awa | 19 | Nyon
4 | Théo | 31 | Vevey
5 | Inès | 16 | Morges
6 | Samir | 45 | Nyon

Écris une requête qui affiche le prénom et l'âge des membres de Nyon, du plus âgé au plus jeune.`,steps:["Je cherche d'abord ce que je veux voir : le prénom et l'âge. Ce sont des colonnes, donc j'écris SELECT prenom, age.","Je dis où se trouvent ces colonnes : FROM membres. Sans FROM, la base ne sait pas dans quelle table chercher.","Je garde seulement certaines lignes : WHERE ville = 'Nyon'. SELECT choisit les colonnes, WHERE choisit les lignes. Nyon est un texte, donc je mets des apostrophes.",`Je veux un ordre précis : ORDER BY age DESC. DESC veut dire du plus grand au plus petit. Sans ce mot, l'ordre est croissant.
SELECT prenom, age
FROM membres
WHERE ville = 'Nyon'
ORDER BY age DESC;`,"Je vérifie sur la table avec mon doigt : à Nyon, il y a Lina, Awa et Samir. Résultat dans l'ordre : Samir, 45 ; Awa, 19 ; Lina, 17."]},traps:[{e:"L'élève confond SELECT et WHERE.",ask:"Est-ce que tu choisis des colonnes ou des lignes à cet endroit ?"},{e:"L'élève oublie les apostrophes autour d'un texte.",ask:"Nyon, ici, est-ce le nom d'une colonne ou une valeur dans une colonne ?"},{e:"L'élève prend le prénom comme clé primaire.",ask:"Que se passe-t-il si une deuxième Lina s'inscrit au club ?"},{e:"L'élève oublie la condition ON dans un JOIN.",ask:"Comment la base sait-elle quelle ligne de la première table va avec quelle ligne de la deuxième ?"}],set:[{q:`Voici trois tables d'un club de sport. Elles servent pour tous les exercices.

Table membres
id | prenom | age | ville
1 | Lina | 17 | Nyon
2 | Marco | 24 | Morges
3 | Awa | 19 | Nyon
4 | Théo | 31 | Vevey
5 | Inès | 16 | Morges
6 | Samir | 45 | Nyon

Table cours
id | nom | prix
1 | Boxe | 60
2 | Yoga | 45
3 | Natation | 50

Table inscriptions
id | id_membre | id_cours
1 | 1 | 1
2 | 1 | 3
3 | 3 | 2
4 | 4 | 1
5 | 5 | 3
6 | 6 | 2
7 | 3 | 1

Quel est le résultat de cette requête ?
SELECT prenom
FROM membres
WHERE ville = 'Morges';`,a:"Marco ; Inès. Solution : on garde les lignes avec la ville Morges, et on affiche seulement le prénom.",l:1},{q:"Écris une requête qui affiche le prénom et la ville des membres de 18 ans ou plus.",a:`SELECT prenom, ville
FROM membres
WHERE age >= 18;
Résultat : Marco, Morges ; Awa, Nyon ; Théo, Vevey ; Samir, Nyon.`,l:1},{q:`Regarde la table inscriptions.
a) Quelle est sa clé primaire ?
b) Quelles colonnes sont des clés étrangères ? Vers quelles tables ?
c) Que veut dire la ligne 4 | 4 | 1 ?`,a:"a) id. b) id_membre va vers membres(id) ; id_cours va vers cours(id). c) L'inscription numéro 4 : le membre 4 (Théo) suit le cours 1 (Boxe).",l:1},{q:"Écris une requête qui affiche le prénom des membres de Nyon qui ont moins de 20 ans.",a:`SELECT prenom
FROM membres
WHERE ville = 'Nyon' AND age < 20;
Résultat : Lina ; Awa. Les deux conditions doivent être vraies, donc AND.`,l:2},{q:"Écris une requête qui affiche le nom et le prix des cours à 50 CHF ou plus, du moins cher au plus cher.",a:`SELECT nom, prix
FROM cours
WHERE prix >= 50
ORDER BY prix;
Résultat : Natation, 50 ; Boxe, 60.`,l:2},{q:`a) Écris une requête qui compte les membres de Nyon.
b) Écris une requête qui calcule l'âge moyen des membres de Nyon.`,a:`a) SELECT COUNT(*)
FROM membres
WHERE ville = 'Nyon';
Résultat : 3.
b) SELECT AVG(age)
FROM membres
WHERE ville = 'Nyon';
Résultat : 27, car 17 + 19 + 45 = 81 et 81 ÷ 3 = 27.`,l:2},{q:"Écris une requête qui affiche, pour chaque inscription, le numéro du membre (id_membre) et le nom du cours. Il faut relier deux tables avec JOIN.",a:`SELECT inscriptions.id_membre, cours.nom
FROM inscriptions
JOIN cours ON inscriptions.id_cours = cours.id
ORDER BY inscriptions.id;
Résultat : 1, Boxe ; 1, Natation ; 3, Yoga ; 4, Boxe ; 5, Natation ; 6, Yoga ; 3, Boxe. Le ORDER BY n'est pas obligatoire ici.`,l:2},{q:"Écris une requête qui affiche le prénom des membres inscrits au cours de boxe, dans l'ordre alphabétique. Il faut relier les trois tables.",a:`SELECT membres.prenom
FROM membres
JOIN inscriptions ON membres.id = inscriptions.id_membre
JOIN cours ON inscriptions.id_cours = cours.id
WHERE cours.nom = 'Boxe'
ORDER BY membres.prenom;
Résultat : Awa ; Lina ; Théo. La table inscriptions fait le lien entre membres et cours.`,l:3},{q:`Chaque membre paie le prix de tous ses cours.
a) Écris une requête qui affiche le prénom et le total à payer pour chaque membre inscrit, du plus grand total au plus petit. Utilise SUM et GROUP BY.
b) Pourquoi Marco n'est-il pas dans le résultat ?`,a:`a) SELECT membres.prenom, SUM(cours.prix)
FROM membres
JOIN inscriptions ON membres.id = inscriptions.id_membre
JOIN cours ON inscriptions.id_cours = cours.id
GROUP BY membres.id, membres.prenom
ORDER BY SUM(cours.prix) DESC, membres.prenom;
Résultat : Lina, 110 ; Awa, 105 ; Théo, 60 ; Inès, 50 ; Samir, 45.
b) Marco (membre 2) n'a aucune ligne dans inscriptions. JOIN garde seulement les lignes qui ont une correspondance dans les deux tables.`,l:3}],test:[{q:`Voici deux tables d'un magasin de vélos. Elles servent pour tout le test.

Table produits
id | nom | prix | stock
1 | Casque | 60 | 8
2 | Pompe | 25 | 0
3 | Antivol | 45 | 12
4 | Lampe | 30 | 5
5 | Sacoche | 80 | 3

Table ventes
id | id_produit | quantite
1 | 1 | 2
2 | 4 | 1
3 | 3 | 3
4 | 1 | 1

Quel est le résultat de cette requête ?
SELECT nom
FROM produits
WHERE prix > 40;`,a:"Casque ; Antivol ; Sacoche. (Ne pas compter faux si l'ordre est différent.)",pts:2},{q:"Écris une requête qui affiche le nom et le prix des produits encore en stock (stock plus grand que 0) qui coûtent 60 CHF ou moins, du plus cher au moins cher.",a:`SELECT nom, prix
FROM produits
WHERE stock > 0 AND prix <= 60
ORDER BY prix DESC;
Résultat : Casque, 60 ; Antivol, 45 ; Lampe, 30. (1 point pour SELECT et FROM, 1 pour WHERE avec AND, 1 pour ORDER BY avec DESC)`,pts:3},{q:"Écris une requête qui compte les produits avec moins de 6 pièces en stock. Donne aussi le résultat.",a:`SELECT COUNT(*)
FROM produits
WHERE stock < 6;
Résultat : 3 (Pompe, Lampe et Sacoche). (1 point pour la requête, 1 pour le résultat)`,pts:2},{q:`a) Dans la table ventes, quelle colonne est une clé étrangère ? Vers quelle table ? (1 point)
b) Écris une requête qui affiche, pour chaque vente, le nom du produit et la quantité. (2 points)`,a:`a) id_produit, vers la table produits (colonne id).
b) SELECT produits.nom, ventes.quantite
FROM ventes
JOIN produits ON ventes.id_produit = produits.id;
Résultat : Casque, 2 ; Lampe, 1 ; Antivol, 3 ; Casque, 1.`,pts:3}]},{id:"p01",s:"Physique",t:"Vitesse, distance et temps",goal:"Calculer une vitesse, une distance ou un temps, et convertir entre km/h et m/s et entre heures et minutes.",quiz:[{q:"Une heure, c'est combien de minutes ? Et combien de secondes ?",a:"60 minutes ; 60 × 60 = 3'600 secondes"},{q:"Écris 2.5 heures en heures et minutes.",a:"2 h 30 (0.5 heure = 30 minutes, pas 50)"},{q:"Écris 1.5 km en mètres.",a:"1'500 m"},{q:"Quelle est la formule de la vitesse ?",a:"v = d ÷ t : la distance divisée par le temps"}],ex:{q:"Un train parcourt 66 km en 40 minutes. Quelle est sa vitesse moyenne en km/h, puis en m/s ?",steps:["Je note ce que je connais : d = 66 km et t = 40 min. Je cherche v, donc j'utilise v = d ÷ t.","Je regarde les unités avant de calculer. Je veux des km par heure, mais mon temps est en minutes. Je dois donc convertir le temps.","40 minutes, c'est 40 ÷ 60 = ⅔ d'heure. Je garde la fraction, car 0.67 serait arrondi.","v = 66 ÷ ⅔ = 66 × 3 ÷ 2 = 99 km/h. Autre chemin : en 20 minutes, le train fait 33 km ; en 60 minutes, il fait 3 × 33 = 99 km.","Pour passer en m/s, je divise par 3.6, car 1 km = 1'000 m et 1 h = 3'600 s : 99 ÷ 3.6 = 27.5 m/s.","Je vérifie si c'est logique : en 40 minutes, il fait 66 km, donc en une heure il doit faire plus de 66 km. 99 est possible pour un train."]},traps:[{e:"L'élève écrit 1 h 30 = 1.30 h.",ask:"La moitié d'une heure, c'est combien de minutes ? Et la moitié de 1, comment l'écris-tu en nombre décimal ?"},{e:"L'élève multiplie par 3.6 au lieu de diviser (ou l'inverse).",ask:"Tu cours à 10 km/h. En une seule seconde, fais-tu 36 mètres ? Pour une même vitesse, où le nombre est-il le plus petit : en km/h ou en m/s ?"},{e:"L'élève divise des kilomètres par des minutes et écrit km/h.",ask:"Quelles sont les unités des deux nombres que tu viens de diviser ?"},{e:"Pour un aller-retour, l'élève fait la moyenne des deux vitesses.",ask:"As-tu roulé aussi longtemps à chaque vitesse ? Quelle est la distance totale ? Et le temps total ?"}],set:[{q:`Emma roule à vélo. Elle parcourt 45 km en 3 heures.
Quelle est sa vitesse moyenne en km/h ?`,a:"15 km/h. Solution : v = 45 ÷ 3 = 15.",l:1},{q:`Une voiture roule à 80 km/h pendant 2.5 heures.
Quelle distance parcourt-elle ?`,a:"200 km. Solution : d = v × t = 80 × 2.5 = 200.",l:1},{q:`Tu marches à 4 km/h. La randonnée fait 14 km.
Combien de temps marches-tu, sans les pauses ? Réponds en heures et minutes.`,a:"3 h 30. Solution : t = d ÷ v = 14 ÷ 4 = 3.5 heures, et 0.5 h = 30 min.",l:1},{q:`Convertis.
a) 72 km/h en m/s
b) 15 m/s en km/h`,a:"a) 20 m/s, car 72 ÷ 3.6 = 20. b) 54 km/h, car 15 × 3.6 = 54.",l:2},{q:`Un bus parcourt 18 km en 24 minutes.
Quelle est sa vitesse moyenne en km/h ?`,a:"45 km/h. Solution : 24 ÷ 60 = 0.4 h, puis 18 ÷ 0.4 = 45.",l:2},{q:`Un train part à 7 h 48. Il roule à 90 km/h de moyenne et parcourt 105 km.
À quelle heure arrive-t-il ?`,a:"À 8 h 58. Solution : t = d ÷ v ; en minutes, 105 × 60 ÷ 90 = 70 minutes, soit 1 h 10.",l:2},{q:`Dario court 10 km en 50 minutes.
a) Quelle est sa vitesse moyenne en km/h ?
b) Quelle est son allure, c'est-à-dire le nombre de minutes pour 1 km ?`,a:"a) 12 km/h, car 10 × 60 ÷ 50 = 12. b) 5 minutes par kilomètre, car 50 ÷ 10 = 5.",l:2},{q:`Mia va au travail à vélo électrique. À l'aller, elle fait 30 km à 20 km/h. Au retour, elle fait le même chemin à 30 km/h.
Quelle est sa vitesse moyenne sur tout le trajet ?`,a:"24 km/h, et pas 25. Solution : aller 30 ÷ 20 = 1.5 h, retour 30 ÷ 30 = 1 h. Distance totale 60 km, temps total 2.5 h : 60 ÷ 2.5 = 24. Elle roule plus longtemps à la petite vitesse.",l:3},{q:`Ivo part de la maison à 8 h 00 à vélo, à 15 km/h. Sa sœur voit qu'il a oublié son sac. Elle part à 8 h 20 en scooter, sur la même route, à 45 km/h.
À quelle heure rattrape-t-elle Ivo ? À quelle distance de la maison ?`,a:"À 8 h 30, à 7.5 km de la maison. Solution : à 8 h 20, Ivo a 15 × 20 ÷ 60 = 5 km d'avance. Sa sœur gagne 45 − 15 = 30 km par heure sur lui : il faut 5 × 60 ÷ 30 = 10 minutes. Vérification pour Ivo : 15 × 0.5 = 7.5 km.",l:3}],test:[{q:`Un tram parcourt 12 km en 40 minutes.
Quelle est sa vitesse moyenne en km/h ?`,a:"18 km/h. Solution : 12 × 60 ÷ 40 = 18.",pts:2},{q:`Convertis.
a) 90 km/h en m/s (1 point)
b) 30 m/s en km/h (1 point)`,a:"a) 25 m/s, car 90 ÷ 3.6 = 25. b) 108 km/h, car 30 × 3.6 = 108.",pts:2},{q:`Un car part à 13 h 35. Il roule à 70 km/h de moyenne et parcourt 84 km.
À quelle heure arrive-t-il ?`,a:"À 14 h 47. Solution : 84 ÷ 70 = 1.2 h ; 0.2 × 60 = 12 min, donc 1 h 12. (1 point pour 1.2 h, 1 pour 1 h 12, 1 pour l'heure d'arrivée)",pts:3},{q:`Lucie court 15 km en 1 h 30.
a) Quelle est sa vitesse moyenne en km/h ? (2 points)
b) Combien de minutes met-elle en moyenne pour 1 km ? (1 point)`,a:"a) 10 km/h, car 1 h 30 = 1.5 h et 15 ÷ 1.5 = 10. b) 6 minutes, car 90 ÷ 15 = 6.",pts:3}]},{id:"p02",s:"Physique",t:"Électricité : loi d'Ohm, puissance et coût en kWh",goal:"Utiliser U = R × I et P = U × I, calculer une énergie en kWh et son coût en francs.",quiz:[{q:"Quelles sont les unités de la tension U, du courant I et de la résistance R ?",a:"U en volts (V), I en ampères (A), R en ohms (Ω)"},{q:"Écris 1'500 W en kW.",a:"1.5 kW"},{q:"Écris 45 minutes en heures (nombre décimal).",a:"0.75 h"},{q:"12 = 4 × I. Que vaut I ?",a:"12 ÷ 4 = 3"}],ex:{q:`Un sèche-cheveux de 2'000 W est branché sur 230 V. Tu l'utilises 15 minutes par jour pendant 30 jours. Le prix de l'électricité est de 0.30 CHF par kWh.
a) Quel courant passe dans le câble ?
b) Combien coûte son utilisation pendant ces 30 jours ?`,steps:["Pour le courant, je connais P et U, donc je prends P = U × I. Je cherche I, donc je divise : I = P ÷ U = 2'000 ÷ 230 ≈ 8.7 A.","Pour le coût, il faut l'énergie en kWh, car c'est l'énergie que l'on paie, pas la puissance. La formule est E = P × t.","Je convertis avant de calculer, car kWh veut dire kilowatts fois heures : 2'000 W = 2 kW et 15 min = 0.25 h.","Énergie par jour : 2 × 0.25 = 0.5 kWh. Pendant 30 jours : 0.5 × 30 = 15 kWh.","Chaque kWh coûte 0.30 CHF, donc je multiplie : 15 × 0.30 = 4.50 CHF.","Je vérifie si c'est logique : quelques francs par mois pour un petit appareil utilisé un quart d'heure par jour, c'est possible. 4'500 CHF voudrait dire que j'ai oublié de passer en kW."]},traps:[{e:"L'élève laisse la puissance en watts pour calculer des kWh.",ask:"Que veut dire le k dans kWh ? Ta puissance est dans quelle unité ?"},{e:"L'élève laisse le temps en minutes.",ask:"Que veut dire le h dans kWh ? Ton temps est dans quelle unité ?"},{e:"L'élève écrit I = R ÷ U.",ask:"Écris la formule que tu connais avec U tout seul. Si la résistance devient plus grande, est-ce que le courant passe plus facilement ?"},{e:"L'élève confond kW et kWh.",ask:"Est-ce que ce nombre dit à quelle vitesse l'appareil consomme, ou combien il a consommé en tout ?"}],set:[{q:`Une lampe a une résistance de 6 Ω. Elle est branchée sur une batterie de 12 V.
Quel courant passe dans la lampe ?`,a:"2 A. Solution : I = U ÷ R = 12 ÷ 6 = 2.",l:1},{q:`Un courant de 0.2 A passe dans une résistance de 50 Ω.
Quelle est la tension entre ses bornes ?`,a:"10 V. Solution : U = R × I = 50 × 0.2 = 10.",l:1},{q:`Un chargeur de téléphone donne 5 V et 2 A.
Quelle est sa puissance ?`,a:"10 W. Solution : P = U × I = 5 × 2 = 10.",l:1},{q:`Un petit circuit a une pile de 9 V et une résistance de 450 Ω.
Quel est le courant en ampères, puis en milliampères (mA) ?`,a:"0.02 A, soit 20 mA. Solution : 9 ÷ 450 = 0.02, puis 0.02 × 1'000 = 20.",l:2},{q:`Une bouilloire de 2'300 W est branchée sur 230 V.
a) Quel courant la traverse ?
b) Quelle est sa résistance ?`,a:"a) 10 A, car I = P ÷ U = 2'300 ÷ 230 = 10. b) 23 Ω, car R = U ÷ I = 230 ÷ 10 = 23.",l:2},{q:`Un four de 2 kW marche pendant 1 h 30. Le kWh coûte 0.30 CHF.
Quelle énergie consomme-t-il, en kWh ? Combien cela coûte-t-il ?`,a:"3 kWh et 0.90 CHF. Solution : 1 h 30 = 1.5 h ; 2 × 1.5 = 3 ; 3 × 0.30 = 0.90.",l:2},{q:`Une box Internet a une puissance de 10 W. Elle reste allumée 24 heures sur 24, toute l'année (365 jours). Le kWh coûte 0.30 CHF.
Combien coûte-t-elle par an ?`,a:"26.28 CHF. Solution : 24 × 365 = 8'760 h ; 0.01 × 8'760 = 87.6 kWh ; 87.6 × 0.30 = 26.28.",l:2},{q:`Une multiprise supporte 10 A au maximum, sur 230 V. Tu as une bouilloire de 2'000 W, un grille-pain de 900 W et un micro-ondes de 1'200 W.
a) Quelle puissance maximale peut passer par la multiprise ?
b) Peux-tu allumer la bouilloire et le grille-pain en même temps ? Quel serait le courant ?
c) Une seule paire d'appareils peut marcher en même temps. Laquelle ?`,a:"a) 230 × 10 = 2'300 W. b) Non : 2'000 + 900 = 2'900 W, et 2'900 ÷ 230 ≈ 12.6 A, plus que 10 A. c) Seulement le grille-pain et le micro-ondes : 900 + 1'200 = 2'100 W. La bouilloire et le micro-ondes font 3'200 W.",l:3},{q:`Dans un appartement, 8 vieilles ampoules de 60 W sont allumées 4 heures par jour. On les remplace par des LED de 9 W qui éclairent autant. Une LED coûte 6.50 CHF et le kWh coûte 0.30 CHF.
Après combien de jours entiers les LED sont-elles remboursées par l'économie d'électricité ?`,a:"Après 107 jours. Solution : économie par ampoule 60 − 9 = 51 W ; pour 8 ampoules, 8 × 51 = 408 W = 0.408 kW. Par jour : 0.408 × 4 = 1.632 kWh, et 1.632 × 0.30 = 0.4896 CHF. Prix des LED : 8 × 6.50 = 52 CHF. 52 ÷ 0.4896 ≈ 106.2, donc on arrondit au jour suivant.",l:3}],test:[{q:`Une résistance de 40 Ω est branchée sur 12 V.
Quel est le courant en ampères, puis en milliampères ?`,a:"0.3 A, soit 300 mA. Solution : 12 ÷ 40 = 0.3.",pts:2},{q:`Un fer à repasser de 1'840 W est branché sur 230 V.
a) Quel courant le traverse ? (2 points)
b) Quelle est sa résistance ? (1 point)`,a:"a) 8 A, car 1'840 ÷ 230 = 8. b) 28.75 Ω, car 230 ÷ 8 = 28.75.",pts:3},{q:`Un radiateur de 1.5 kW marche pendant 40 minutes. Le kWh coûte 0.30 CHF.
Quelle énergie consomme-t-il, en kWh ? Combien cela coûte-t-il ?`,a:"1 kWh et 0.30 CHF. Solution : 40 min = ⅔ h ; 1.5 × 40 ÷ 60 = 1.",pts:2},{q:`Un ordinateur de jeu a une puissance de 400 W. Il marche 3 heures par jour pendant 30 jours. Le kWh coûte 0.30 CHF.
Combien cela coûte-t-il pour les 30 jours ?`,a:"10.80 CHF. Solution : 400 W = 0.4 kW ; 3 × 30 = 90 h ; 0.4 × 90 = 36 kWh ; 36 × 0.30 = 10.80. (1 point pour les kW, 1 pour les kWh, 1 pour le prix)",pts:3}]},{id:"p03",s:"Physique",t:"Forces et énergie",goal:"Calculer un poids, un travail, une énergie potentielle et une énergie cinétique, et utiliser la conservation de l'énergie.",quiz:[{q:"Quelle est l'unité de la masse ? Et celle du poids, qui est une force ?",a:"La masse est en kilogrammes (kg), le poids en newtons (N)"},{q:"Écris 750 g en kg.",a:"0.75 kg"},{q:"Écris 36 km/h en m/s.",a:"36 ÷ 3.6 = 10 m/s"},{q:"Calcule ½ × 4 × 3². Attention à l'ordre des calculs.",a:"3² = 9, puis ½ × 4 × 9 = 18"}],ex:{q:`Zoé (60 kg avec son skate) part sans vitesse du haut d'une rampe de 1.8 m. On néglige les frottements et on prend g = 10 N/kg.
Quelle est sa vitesse en bas ?`,steps:["Je me demande quelle énergie il y a en haut. Zoé est en hauteur mais ne bouge pas : elle a seulement de l'énergie potentielle, Epot = m × g × h.","Je calcule : Epot = 60 × 10 × 1.8 = 1'080 J. L'unité est le joule, car j'ai utilisé des kg, des N/kg et des mètres.","En bas, la hauteur est 0, donc Epot = 0. Sans frottements, l'énergie ne se perd pas : elle devient de l'énergie cinétique, Ecin = ½ × m × v².","J'écris donc ½ × 60 × v² = 1'080, c'est-à-dire 30 × v² = 1'080. Je divise par 30 pour isoler v² : v² = 36.","Je prends la racine carrée, car je cherche v et pas v² : v = √36 = 6 m/s.","Je convertis pour voir si c'est logique : 6 × 3.6 = 21.6 km/h. C'est une vitesse possible en skate."]},traps:[{e:"L'élève confond la masse et le poids.",ask:"Ta réponse est en kg ou en N ? Sur la Lune, lequel des deux change ?"},{e:"L'élève oublie le carré de la vitesse ou le ½.",ask:"Relis la formule à voix haute. Quel calcul fais-tu en premier ?"},{e:"L'élève met la vitesse en km/h dans la formule de l'énergie cinétique.",ask:"Pour trouver des joules, la vitesse doit être dans quelle unité ?"},{e:"L'élève laisse la masse en grammes.",ask:"Que veut dire le k dans N/kg ? Ta masse est-elle dans la même unité ?"}],set:[{q:`Dans toute la fiche, on prend g = 10 N/kg (valeur arrondie de 9.81) et on néglige les frottements, sauf si l'énoncé dit autre chose.
Ton sac a une masse de 5 kg. Quel est son poids ?`,a:"50 N. Solution : P = m × g = 5 × 10 = 50.",l:1},{q:`Tu pousses un carton sur 3 m avec une force de 40 N, dans le sens du mouvement.
Quel est le travail de ta force ?`,a:"120 J. Solution : W = F × d = 40 × 3 = 120.",l:1},{q:`Un livre de 2 kg est posé sur une étagère à 1.5 m du sol.
Quelle est son énergie potentielle par rapport au sol ?`,a:"30 J. Solution : Epot = m × g × h = 2 × 10 × 1.5 = 30.",l:1},{q:`Un coureur de 70 kg court à 6 m/s.
Quelle est son énergie cinétique ?`,a:"1'260 J. Solution : Ecin = ½ × m × v² = 0.5 × 70 × 36 = 1'260.",l:2},{q:`Une moto et son pilote ont une masse totale de 200 kg.
a) Quelle est leur énergie cinétique à 36 km/h ?
b) Et à 72 km/h ? Par combien l'énergie est-elle multipliée ?`,a:"a) 10'000 J, car 36 ÷ 3.6 = 10 m/s et 0.5 × 200 × 100 = 10'000. b) 40'000 J, car 72 ÷ 3.6 = 20 m/s et 0.5 × 200 × 400 = 40'000. L'énergie est multipliée par 4 quand la vitesse double.",l:2},{q:`Une grue soulève une palette de 80 kg. L'énergie potentielle de la palette augmente de 12'000 J.
De quelle hauteur la palette est-elle montée ?`,a:"15 m. Solution : 80 × 10 × h = 12'000, donc h = 12'000 ÷ 800 = 15.",l:2},{q:`Samuel (60 kg) monte un escalier de 12 m de haut en 40 secondes.
a) Quel travail fait-il contre son poids ?
b) Quelle est sa puissance moyenne ? (puissance = travail ÷ temps, en watts)`,a:"a) 7'200 J, car 60 × 10 × 12 = 7'200. b) 180 W, car 7'200 ÷ 40 = 180.",l:2},{q:`Un pot de fleurs de 0.5 kg tombe d'un balcon à 3.2 m du sol. Il part sans vitesse.
a) Quelle est son énergie cinétique juste avant de toucher le sol ?
b) Quelle est alors sa vitesse ?
c) Un pot de 1 kg arriverait-il plus vite ? Explique.`,a:"a) 16 J, car toute l'énergie potentielle devient cinétique : 0.5 × 10 × 3.2 = 16. b) 8 m/s : 0.5 × 0.5 × v² = 16, donc v² = 16 ÷ 0.25 = 64. c) Non, la même vitesse : la masse est des deux côtés de l'égalité (m × g × h = ½ × m × v²), donc elle se simplifie.",l:3},{q:`Nina et sa luge (50 kg en tout) partent sans vitesse d'un point 10 m plus haut que l'arrivée. La piste mesure 70 m. En bas, la vitesse est de 12 m/s. Cette fois, il y a des frottements.
a) Combien d'énergie est perdue à cause des frottements ?
b) Quelle est la force de frottement moyenne ?`,a:"a) 1'400 J. Solution : Epot = 50 × 10 × 10 = 5'000 J ; Ecin = 0.5 × 50 × 144 = 3'600 J ; 5'000 − 3'600 = 1'400. b) 20 N, car W = F × d, donc F = 1'400 ÷ 70 = 20. On utilise la longueur de la piste, pas la hauteur.",l:3}],test:[{q:`Dans tout le test, on prend g = 10 N/kg et on néglige les frottements.
Un vélo a une masse de 8.5 kg. Quel est son poids ?`,a:"85 N. Solution : 8.5 × 10 = 85. (1 point pour le calcul, 1 pour l'unité)",pts:2},{q:`Un haltère de 20 kg est soulevé à 1.8 m du sol.
Quelle est son énergie potentielle par rapport au sol ?`,a:"360 J. Solution : 20 × 10 × 1.8 = 360.",pts:2},{q:`Un cycliste et son vélo ont une masse totale de 80 kg. Ils roulent à 18 km/h.
Quelle est leur énergie cinétique ?`,a:"1'000 J. Solution : 18 ÷ 3.6 = 5 m/s ; 0.5 × 80 × 25 = 1'000. (1 point pour la conversion, 1 pour la formule, 1 pour le résultat)",pts:3},{q:`Un monte-charge soulève 90 kg de 8 m en 20 secondes.
a) Quel est le travail contre le poids ? (2 points)
b) Quelle est la puissance moyenne ? (1 point)`,a:"a) 7'200 J, car 90 × 10 × 8 = 7'200. b) 360 W, car 7'200 ÷ 20 = 360.",pts:3}]}];export{e as default};
