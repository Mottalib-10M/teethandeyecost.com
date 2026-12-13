# Test naïf, testeur 1 : Karen, 45 ans, Hamilton (Ontario)

Question de Karen : couronne + plombage à 1 950 $, est-ce un prix normal, et le régime public canadien peut-il m'aider ?

Base : les 40 captures du lot, dans l'ordre, et `parcours.txt`. Aucune capture de la référence facultative n'a été ouverte.

**En bref.** La première moitié de sa question reçoit une réponse nette et rapide : « $1,950 is in the usual range ». La seconde moitié reste à mi-chemin : elle sait à quel revenu le régime aide, mais pas s'il paie une couronne, ni combien il lui resterait sur ses 1 950 $. Et rien de visible sur la page de la couronne ni dans le menu ne l'emmène vers la page du régime.

## 1. Concept

**Après 5 secondes** (`06-…-1950-1.png`) : « C'est une page qui dit combien coûte une couronne au Canada. » Le titre « The real cost of a dental crown in Canada » et la phrase « A dental crown usually costs $1,344 to $1,646 in Canada » suffisent. C'est ce qu'elle a cherché sur Google.

**Après 2 minutes** : « Je mets mes soins, je tape mon devis, et le site me dit si c'est dans la normale. Les prix viennent de vraies cliniques. » C'est juste.

**Pour qui ?** Clair sur la page de la couronne. Moins clair à l'accueil, réglé sur « United Kingdom », en livres, avec un traitement de canal.

**Bénéfice concret** : savoir si son dentiste exagère, et quoi lui demander. Elle l'obtient.

**Ce qui n'est pas dit** : qui est derrière le site (dentiste, vendeur, gouvernement ?). Rien sur les écrans vus ne le précise, sauf un lien « About » tout en bas du menu. Aucune date de relevé des prix n'est visible non plus.

## 2. « Tout le monde peut-il comprendre ? »

**Oui pour le prix, pas tout à fait pour le régime public.**

Ça décroche à quatre endroits :

- **Le calculateur de la page du régime.** Le titre promet « what the Canadian Dental Care Plan leaves you to pay », mais le gros chiffre « $586 to $850 » est la facture entière, sans le régime. Aucun champ ne demande le revenu.
- **Le mot « plan ».** Il désigne le régime public (« The plan pays 100% ») et le plan de traitement (« Ask your dentist which word is on the plan », « what happens if the plan changes halfway »). Les deux sens cohabitent sur la même page.
- **« Lab fee ».** La première phrase l'alerte, sans dire ce que c'est. L'explication arrive quatre écrans plus bas, en longs paragraphes qu'elle ne lira pas.
- **« CDCP », « benefit grid », « adjusted family net income », « co-payment ».** Le premier est déplié dans le titre. Les autres ne sont pas vraiment expliqués (« after certain adjustments »).

## 3. Parcours écran par écran

### Page de la couronne

| Capture | Compris | Coince |
|---|---|---|
| `06-…-1950-1.png` | Titre, prix, encadré « $1,536 to $1,971. Your $1,950 is inside. » Réponse sur le premier écran une fois le devis tapé. Couronne et plombage déjà proposés : son cas exact. | Le champ du devis n'est pas sur cet écran. Deux fourchettes proches : $1,344 to $1,646 (couronne) et $1,536 to $1,971 (total). Une lectrice pressée peut croire que 1 950 $ dépasse. « lab fee: many do not » inquiète sans explication. |
| `06-…-suite1.png` | « YES », « $1,950 is in the usual range » en vert. « Your quote is $241 more, near the top » : honnête. « no name, no e-mail » rassure. | « YES » répond à une question qui n'est écrite nulle part. Vert et « 241 $ de plus » : normal ou cher ? Le signe dollar est après le montant (« 1,950 $ »), alors que tout le reste écrit « $1,950 ». |
| `06-…-suite2.png` | Détail par soin. « Next step » : une question précise à poser. | Le « Next step » parle des radios et des visites, **pas des frais de laboratoire**, pourtant l'alerte numéro un du haut de page. « From the lowest clinic to the highest $1,174 to $2,440 » : troisième fourchette. Aucun mot sur l'aide publique. |
| `06-…-suite3.png` | Des cliniques nommées, avec leur ville. Toronto et Brantford : proches de chez elle. Très rassurant. | Elle doit repérer elle-même que quatre cliniques sur six sont en Ontario. Le site ne le dit pas. |
| `06-…-suite4.png` | « do not treat the range as a local one » : honnête. | Cela parle du Québec, de la Colombie-Britannique et de l'Atlantique, rien pour l'Ontario. Atlas Dental « does not say if the lab is in it », mais compte quand même dans la fourchette. |
| `06-…-suite5.png` | L'exemple des deux cabinets est parlant, si elle le lit. | Trois paragraphes : elle survole. « provincial fee guide » n'est pas expliqué. « marks the same items with an L » : incompréhensible pour elle. |
| `06-…-suite6.png` | Le plombage seul : « $192 to $325 ». | Titre « What can come before the crown » : elle se demande s'il lui faut aussi un traitement de canal. « Usual price $735 to $795 / Middle price $795 » : un milieu égal au maximum semble faux. |
| `06-…-replis-1.png`, `-suite1.png` | Liste de soins courte, en mots simples. | Seul « White filling » est proposé. Si son plombage est gris, elle ne trouve pas. |
| `06-…-replis-suite2.png` | Assurance : deux champs, aides courtes. | « Look for "benefit" or "rebate" in your policy » : « rebate » n'est pas son mot. Rien n'indique où va l'aide du régime public. |
| `06-…-replis-suite3.png` | « How sure is this? » : bon titre, bonne transparence. | « White filling: 9 clinics, 1 of them showing a "from" price » contredit « Some write "from" » juste au-dessus. |

### Page du Canadian Dental Care Plan

| Capture | Compris | Coince |
|---|---|---|
| `07-…-1.png` | Le titre vise sa question. 0 %, 40 % ou 60 % selon le revenu. | Phrase qui se répète : « a share of the plan's own fee: 0%, 40% or 60% of the plan's own fee ». Aucun seuil de revenu ici. Le formulaire affiche un nettoyage, un plombage et une extraction : ce n'est plus son cas, et son devis a disparu. |
| `07-…-suite1.png` | L'encadré jaune « not your result » évite la méprise. | Elle doit tout ressaisir. « Add what your insurance pays » sur la page d'un régime réservé aux gens **sans** assurance : contradictoire. |
| `07-…-suite2.png` | Le détail est lisible. | « $586 to $850 » : ce que je paie, ou la facture avant l'aide ? Rien ne le dit. Le régime n'apparaît pas dans ce résultat. |
| `07-…-suite3.png` | **L'écran clé** : « no dental insurance and an adjusted family net income under $90,000 », puis le tableau « You pay / The plan pays ». Très clair. | Il arrive au quatrième écran, sous un calculateur hors sujet. |
| `07-…-suite4.png` | Conditions : impôts déclarés, résidence, pas d'assurance. | « after certain adjustments » : lesquels, et sur quelle ligne de sa déclaration ? Rien de visible sur la façon de s'inscrire. |
| `07-…-suite5.png` | « Why zero per cent does not mean free » : excellent titre, exemple à 100 $ et 130 $ très simple, sommes justes. | Elle voudrait l'exemple avec une couronne. |
| `07-…-suite6.png` | Conseil utile : choisir un cabinet dont les tarifs sont proches de ceux du régime. | « We could not open that page with our tools » : elle perd confiance et doit chercher seule. La section « What the plan limits or leaves out » commence par le plombage, et la capture s'arrête avant la couronne. |
| `07-…-replis-1.png` à `-suite3.png` | La couronne existe bien dans la liste. | Les replis n'ajoutent rien sur le régime : ni revenu, ni part prise en charge. |

### Menu et accueil

| Capture | Compris | Coince |
|---|---|---|
| `02-menu-1.png` | Classement par pays, simple. | Le Canada est troisième, en bas d'écran. |
| `02-menu-suite1.png` | « All Canadian prices ». | **Sous Canada : ni « Dental crown », ni le régime public, ni les plombages.** Les quatre autres pays ont leur lien couronne. |
| `02-menu-suite2.png` | La Nouvelle-Zélande a « Help with dental costs ». | Elle se demande pourquoi le Canada n'a pas la même ligne. |
| `01-accueil-1.png`, `-suite1.png`, `-suite2.png` | « add up your whole bill » : concept clair. Pays modifiable en premier. | Réglé sur le Royaume-Uni, en livres. « 1,624 clinic prices » impressionne, mais sa couronne repose sur 6 cliniques. |
| `01-accueil-suite3.png`, `-suite4.png`, `-suite5.png` | Liens directs par pays. | Même oubli sous Canada. Longue liste de liens nus. |
| `01-accueil-suite6.png`, `-suite7.png` | Canada : couronne $1,434, plombage $275. Identiques à la page de la couronne. | Cinq pays, chacun dans sa monnaie : inutile pour elle. |
| `01-accueil-suite10.png`, `-suite11.png`, `-suite12.png` | Lisible. | Yeux, facettes, implants : elle est partie depuis longtemps. |
| `01-accueil-replis-1.png` à `-suite3.png` | Canada est dans la liste des pays. | Rien de plus. |

## 4. Les fonctions

| Fonction | Trouvée ? | Comprise ? | Utile ? | Évidence |
|---|---|---|---|---|
| Choisir ses soins et leur nombre | Oui, déjà remplis | Oui | Oui | 5/5 |
| Taper son devis | Oui, après un défilement | Oui | Très | 4/5 |
| Verdict « in the usual range » | Oui, en haut et en bas | Oui | Très | 5/5 |
| Ajouter son assurance | Oui | À moitié (« rebate ») | Peu, elle pense au régime public | 3/5 |
| « How sure is this? » | Oui | Oui | Oui, pour la confiance | 4/5 |
| « See each clinic's price and where we read it » | Oui | Oui | Moyen, la liste est juste dessous | 4/5 |
| « Copy this result as a link » | Oui | Oui | Peu | 4/5 |
| Tableau du régime par revenu | Tard, 4e écran | Oui | Très | 3/5 |
| Calculateur sur la page du régime | Oui | Non, il ignore le régime | Non | 1/5 |

## 5. Enchaînement et navigation

- **De la couronne au régime public : aucun passage visible.** Sur les sept écrans de la page de la couronne et les quatre avec replis, aucun lien ni aucune mention du Canadian Dental Care Plan. Un lien existe peut-être plus bas ou derrière « Read the rest of this answer », mais elle n'ira pas.
- **Par le menu : impasse.** Il faudrait deviner « All Canadian prices ». Le fil d'Ariane montre qu'une page « Dental care plan and tax » existe, mais seulement une fois qu'on y est.
- **Son cas ne la suit pas.** Sur la page du régime, la couronne et les 1 950 $ ont disparu.
- **Cohérence des chiffres entre pages : bonne.** Couronne $1,434, plombage $275 et $192 to $325 sont identiques partout.

### Calculs refaits

| Vérification | Résultat |
|---|---|
| Couronne + plombage, fourchette : 1 344 + 192 et 1 646 + 325 | 1 536 et 1 971 : juste |
| Prix du milieu : 1 434 + 275 | 1 709 : juste |
| Écart : 1 950 − 1 709 | 241 : juste |
| Plus bas et plus haut : 1 000 + 174 et 1 940 + 500 | 1 174 et 2 440 : juste |
| Milieu des six cliniques (en prenant le centre de chaque fourchette) | 1 434 : juste |
| Page du régime, bas de fourchette : 220 + 192 + 173 | **585, la page affiche $586** |
| Page du régime, haut : 262 + 325 + 263 | 850 : juste |
| Page du régime, milieu (chiffres de l'accueil) : 240 + 275 + 175 | 690 : juste |
| Exemple inventé 100 $ / 130 $ : 30, 70, 90 | juste |
| Accueil, Royaume-Uni : 523 + 600, 845 + 895, 600 + 750 | 1 123, 1 740, 1 350 : juste |

## 6. Difficultés classées

**1. Le régime public est introuvable depuis la page de la couronne** (`06-…-suite2.png`)
Vécu : « OK, c'est normal. Mais est-ce que je peux être aidée ? » Elle quitte le site et retourne sur Google.
Recommandation : sous le verdict, pour le Canada, une ligne avec lien :
> **No dental insurance? Family income under $90,000?** The Canadian Dental Care Plan may pay part of this bill. **See what you would pay**

**2. Le calculateur de la page du régime ne calcule pas le régime** (`07-…-suite1.png`, `-suite2.png`)
Vécu : le titre promet ce qu'il lui restera à payer, le gros chiffre donne la facture entière.
Recommandation : remonter le tableau par revenu au-dessus du calculateur. Ajouter un choix de revenu familial si un résultat honnête est possible ; sinon, changer le libellé :
> **Full bill before the plan pays: $586 to $850.** What you pay depends on your family income: see the table above.

**3. Rien de visible ne dit si le régime couvre une couronne** (`07-…-suite6.png`)
Vécu : c'est sa question exacte. La section des limites commence au septième écran, par le plombage.
Recommandation : mettre la couronne en premier dans cette section, et l'annoncer en haut de page par une phrase courte reprenant la règle du guide officiel que le site cite, avec un lien vers la section :
> **Need a crown?** Check the plan's rule for crowns before you book.

**4. Le menu et l'accueil oublient la couronne et le régime sous « Canada »** (`02-menu-suite1.png`, `01-accueil-suite4.png`)
Vécu : elle croit que le site n'a rien pour elle, alors que les deux pages existent.
Recommandation : ajouter deux lignes sous Canada :
> Dental crown
> Help from the Canadian Dental Care Plan

**5. Les frais de laboratoire : alerte en haut, oubli dans le conseil** (`06-…-1.png`, `-suite2.png`)
Vécu : elle ne sait pas si ses 1 950 $ les contiennent. Si non, le « YES » ne vaut plus rien.
Recommandation : remplacer le « Next step » dès qu'une couronne est dans la liste :
> **Next step:** Ask "Is the lab fee included in the $1,950?" The lab is where your crown is made. If it is extra, add it and check again.

**6. Son cas disparaît d'une page à l'autre** (`07-…-1.png`)
Vécu : nettoyage, plombage, extraction. « Ce n'est pas moi. » Elle ne refera pas la saisie.
Recommandation : reprendre ses soins et son devis quand elle arrive de la page de la couronne. À défaut, proposer la couronne et le plombage comme exemple.

**7. « Plan » a deux sens, et quelques mots ne sont pas canadiens** (`07-…-suite1.png`, `06-…-suite2.png`)
Vécu : « which word is on the plan » : le régime ou mon devis ? « Scale and clean » et « rebate » ne lui parlent pas.
Recommandation :
> « Ask your dentist which word is on **your quote**. »
> « what happens if **the treatment** changes halfway »
> « **Dental cleaning** » au lieu de « Hygienist or scale and clean » pour le Canada
> « **$1,950** » : le signe dollar avant le montant dans le champ

**8. Le verdict vert cache la petite taille de l'échantillon** (`06-…-suite1.png`, `-suite2.png`)
Vécu : elle retient « YES » et pas « 6 clinics ». À l'accueil, « 1,624 clinic prices » laisse croire à une base énorme.
Recommandation : le dire avec le verdict, en valorisant sa province :
> **Yes, but on the high side.** Based on 6 clinics for the crown, 4 of them in Ontario.

## 7. À garder

- Le verdict en une phrase, répété en haut de la carte : « Your $1,950 is inside. »
- Couronne et plombage déjà remplis : elle n'a que son montant à taper.
- « Your quote is $241 more, near the top of the usual range » : franc, chiffré, compréhensible.
- Les cliniques nommées avec leur ville, dont Toronto et Brantford.
- « no name, no e-mail ».
- Le tableau « You pay / The plan pays » par revenu : le meilleur écran de la page du régime.
- « Why zero per cent does not mean free » et son exemple à 100 $ et 130 $.
- L'encadré jaune « not your result ».
- La franchise sur les provinces sans clinique.

## 8. Notes

Clarté : 8/10

Facilité : 7/10

Utilité : 7/10

**Pourquoi.** Clarté : dès le premier écran, elle sait ce que fait la page et qu'elle parle du Canada ; seule la page du régime brouille le message. Facilité : le verdict sur le prix s'obtient en moins d'une minute (8 à lui seul), mais le chemin vers le régime public n'est pas visible (5 à 6). Utilité : réponse complète sur le prix (8 à 9), réponse générale sur le régime (6), car ni la couverture de la couronne ni son reste à payer n'apparaissent.

## Erreurs de fait ou de calcul relevées

1. Page du régime (`07-…-suite2.png`) : 220 + 192 + 173 = 585, la page affiche « $586 ». Un arrondi sans doute, mais l'addition visible ne tombe pas juste.
2. Page de la couronne (`06-…-suite2.png` et `06-…-replis-suite3.png`) : « Some write "from" » au pluriel, alors que le repli n'en compte qu'une, pour le plombage, et n'en signale aucune pour la couronne.
3. Page du régime (`07-…-1.png`, `-suite2.png`) : le titre annonce ce que le régime laisse à payer, le résultat affiché est la facture entière, sans aucune part du régime.

À noter, sans que ce soit une erreur prouvée : la fourchette de la couronne écarte les prix « plus lab », mais inclut Atlas Dental, dont la page « does not say if the lab is in it ».

## Limites du test

Les pages sont coupées après six défilements : la règle du régime sur la couronne, un lien entre les deux pages ou la marche à suivre pour s'inscrire existent peut-être plus bas. Les seuils de revenu n'ont pas été vérifiés auprès d'une source officielle, le test l'interdisait.
