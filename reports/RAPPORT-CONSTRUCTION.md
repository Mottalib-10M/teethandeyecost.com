# teethandeyecost.com : construction (2026-12-12)

- **Contenu** : 68 pages indexables en anglais, 5 pays (UK, CA, IE, AU, NZ), un calculateur de devis sur chaque page de soin.
- **Données** : relevé du 2026-12-12, plus de 1 600 prix de cabinets nommés, 337 sources ; voir `data/releves/` et `scripts/data/build-params.py`.
- **Chiffres relus** : `reports/chiffres-2026-12-12.md`.
- **Testeurs naïfs, tour 1** : clarté 8,0, facilité 7,7, utilité 7,3 ; 13 défauts corrigés, 2 non retenus (`reports/test-naif-2026-12-12-tour01/synthese.md`). Version corrigée non retestée.
- **Concurrents** : AllDentists (UK, dents), TreatCompare (Angleterre), realdentalcosts.com (Canada), cliniccompare.co.nz (NZ, dents et laser). Différence visée : un devis entier, cinq pays, dents et yeux.

## À relire à la main avant la mise en ligne
- canada.ca, ontario.ca, gov.ie, irishstatutebook.ie, servicesaustralia.gov.au refusent les robots : montants CDCP, Treatment Benefit et plafond CDBS 2026.
- Grilles CDCP de Sun Life illisibles ; couverture des yeux au Canada hors Ontario, Alberta et Colombie-Britannique absente.

## À mettre à jour
- Début janvier 2027 : CDBS (valeurs valables jusqu'au 31 décembre 2026) ; avril 2027 : NHS ; 4 mars 2027 : rapport final de la CMA.
- Prix des cabinets : relevé manuel, à refaire avant le 30 juin 2027.
