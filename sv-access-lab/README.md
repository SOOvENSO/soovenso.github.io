# SV Access Lab

Laboratoire pédagogique d’autorisation sur des factures fictives. Ouvrez index.html dans un navigateur ou utilisez [la démo](https://soovenso.github.io/sv-access-lab/). Aucune installation pour la démo.

Le banc d’essai permet de comparer une demande aux décisions de deux modèles. La suite croise deux sociétés de compte, deux sociétés propriétaires, trois rôles, deux opérations, deux états du compte et deux relations à la facture. Chaque cas peut être rouvert et le rapport JSON contient les 96 cas, indépendamment du filtre affiché.

Exécutez `node test.cjs` dans ce dossier pour contrôler le contrat et les cas de refus. Le modèle est local et ne communique avec aucune cible. Les tests documentent uniquement cette politique fictive.

Références : [OWASP ASVS](https://asvs.owasp.org/) et [Authorization Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html).
