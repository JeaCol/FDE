window.FDE_DATA = {
  "courses": [
    {
      "id": "f1",
      "code": "Formation 1",
      "title": "Situer le FDE dans le paysage IT",
      "subtitle": "Éliminer les malentendus sur le rôle — et démêler la réalité terrain du buzzword — avant de recruter ou collaborer avec des FDE.",
      "duration": "1 journée (7 h)",
      "audience": "Dirigeants, PM, Engineering Managers, Avant-vente, RH Tech, Ingénieurs",
      "prerequisite": "Culture IT générale",
      "modules": [
        {
          "id": "f1_m1",
          "code": "F1.1",
          "title": "Pourquoi le rôle existe (et ce qui relève du buzzword)",
          "paragraphs": [
            "Avant d'idéaliser le titre, il faut le regarder froidement : « Forward Deployed Engineer » (FDE), popularisé par Palantir dans les années 2010 puis largement repris par les éditeurs IA depuis 2023, comporte une part indéniable de buzzword. Ce qu'il désigne — un ingénieur logiciel généraliste et expérimenté capable de livrer un système utile en production dans un environnement client complexe — existait bien avant sous d'autres intitulés : Staff Implementation Engineer, Principal Solutions Architect qui code, ou Tech Lead terrain. Les entreprises qui s'imaginent qu'il suffit d'ouvrir trois postes « FDE » pour débloquer leurs ventes grands comptes confondent l'étiquette marketing et le mécanisme opérationnel.",
            "S'il répond malgré tout à un vrai problème structurel dans le logiciel B2B complexe, c'est parce qu'un produit générique échoue rarement par manque de fonctionnalités sur sa brochure commerciale : il échoue à l'atterrissage. Entre la signature d'un contrat annuel à six ou sept chiffres et le matin où un opérateur métier abandonne réellement son fichier Excel pour travailler dans votre outil, il existe un fossé d'intégration, de données imparfaites, de contraintes de sécurité et d'habitudes de travail que ni le support client, ni l'avant-vente, ni l'équipe SWE Produit ne sont outillés pour franchir seuls."
          ],
          "sections": [
            {
              "heading": "Anatomie du fossé d'atterrissage en entreprise",
              "paragraphs": [
                "Dans un grand compte industriel, bancaire ou logistique, aucun système d'information ne ressemble aux schémas propres des présentations d'architecture. Les référentiels clients sont fragmentés entre un ERP historique, un CRM rempli de doublons et trois bases départementales maintenues par des équipes qui ne se parlent plus. Les identifiants de commande changent de format selon la filiale, les droits d'accès exigent une intégration SAML ou OIDC pilotée par une équipe IAM dont le backlog dépasse six semaines, et les opérateurs maintiennent en parallèle des classeurs Excel bourrés de macros pour gérer les 15 % d'exceptions que le progiciel officiel ne couvre pas.",
                "Face à cette réalité, les modèles classiques de livraison atteignent vite leurs limites. Si l'éditeur envoie uniquement un Customer Success Manager ou un chef de projet fonctionnel, celui-ci identifie bien les irritants mais ne peut ni inspecter un payload JSON cassé, ni écrire un connecteur idempotent avec quarantaine, ni rédiger une fiche de surface d'exposition (blast radius) crédible pour le RSSI. Chaque blocage technique repart en ticket vers le siège, où il attend trois sprints pendant que le sponsor client perd patience.",
                "À l'inverse, si l'éditeur branche directement ses équipes SWE Produit sur chaque nouveau client, la roadmap core explose en quelques mois. Les développeurs produit sont interrompus en permanence par des demandes incompatibles entre elles, accumulent des branches conditionnelles spécifiques par client dans le cœur du logiciel, et finissent par ne plus pouvoir faire évoluer la plateforme pour l'ensemble du marché."
              ],
              "example": {
                "title": "Scénario terrain — Pourquoi une démo brillante échoue au Jour 1",
                "body": "En avant-vente, un outil d'aide au rapprochement de factures fournisseurs traite 20 PDF propres en 40 secondes avec 99 % de précision. Le contrat est signé. Dès la première semaine d'intégration, le client fournit un export réel de 12 000 factures : 18 % sont des scans penchés de faible résolution, 4 % sont des doublons de relance envoyés sous un autre nom de fichier, les bons de commande SAP contiennent des lignes annulées sans indicateur explicite, et le RSSI interdit tout envoi de RIB vers un modèle externe sans masquage déterministe préalable. Sans ingénieur sur place capable de profiler ces données, redécouper un premier périmètre viable et sécuriser le flux, le projet s'enlise pendant six mois et se termine en non-renouvellement silencieux."
              }
            },
            {
              "heading": "Les deux mandats sans lesquels « FDE » n'est qu'un renommage",
              "paragraphs": [
                "Créer un titre « Forward Deployed Engineer » sans modifier l'organisation ni les incitations ne produit aucun résultat durable. Le rôle n'a de substance réelle que lorsque deux mandats sont accordés explicitement et simultanément à l'ingénieur déployé : l'ownership direct de la mise en production du premier cas d'usage chez le client, et une autorité reconnue pour rapatrier dans le produit core ce qui doit être généralisé.",
                "Le premier mandat — l'ownership production — distingue radicalement le FDE de l'avant-vente. Il ne s'agit pas de montrer que quelque chose pourrait fonctionner sur un échantillon nettoyé, mais de faire tourner un système fiable sur des données sales, derrière le SSO du client, avec des alertes actionnables, un mécanisme de retour arrière testé et une mesure réelle de l'adoption au bout de trente à soixante jours.",
                "Le second mandat — le retour vers la plateforme — distingue radicalement le FDE d'un consultant en société de services (ESN). Un consultant est facturé au temps passé ; son modèle économique l'incite à rester sur place et à résoudre localement chaque particularité. Un FDE est payé par un éditeur logiciel : sa mission n'est réussie que si le déploiement du cinquième client coûte trois fois moins cher que celui du premier, parce que les briques récurrentes (connecteurs, quarantaine, gestion des droits, modèles d'évaluation) ont été absorbées dans le produit core."
              ],
              "bullets": [
                "Problème d'abord : avant d'ouvrir un IDE ou de dessiner une architecture, identifier qui agit au quotidien, sur quelles données, quelle décision est prise, combien coûte une erreur et quel est l'incentive réel de l'opérateur.",
                "Le terrain prime sur l'élégance locale : une intégration sobre qui franchit SSO, RBAC, latence réseau et données imparfaites bat systématiquement une architecture théoriquement élégante mais bloquée trois mois en comité sécurité.",
                "Double loyauté assumée : résultat opérationnel mesurable chez le client et capitalisation disciplinée dans la plateforme produit.",
                "Honnêteté calibrée : distinguer en permanence ce qui est un fait observé, une inférence, une hypothèse et un inconnu, sans jamais vendre une certitude artificielle."
              ]
            },
            {
              "heading": "L'économie réelle du modèle et les cas où il faut le refuser",
              "paragraphs": [
                "Un ingénieur déployé sénior représente un coût complet élevé et mobilise une ressource rare. Le modèle FDE n'a de sens économique que lorsque trois conditions sont réunies : une valeur annuelle par contrat (ACV) suffisante pour amortir plusieurs semaines d'ingénierie terrain, une hétérogénéité réelle des systèmes d'information clients qui rend l'intégration clé en main illusoire, et un produit encore en phase de maturation où la confrontation directe au terrain accélère la découverte des bonnes abstractions produit.",
                "À l'inverse, déployer des FDE sur un produit SaaS self-serve vendu quelques centaines d'euros par mois à des PME est une erreur stratégique majeure. Dans ce segment, la présence d'ingénieurs dédiés par compte détruit la marge brute et, pire encore, masque les défauts d'ergonomie et d'onboarding du produit. Mieux vaut investir ces mêmes profils en SWE Produit pour rendre l'activation autonome en dix minutes que de compenser un produit immature par de la main-d'œuvre ingénieur.",
                "De même, lorsque le produit est mûr, standardisé et dispose d'un écosystème de partenaires intégrateurs, maintenir une grosse équipe FDE sur des déploiements répétitifs n'a plus de justification : le rôle se concentre alors uniquement sur les nouveaux verticaux, les produits émergents ou les comptes à forte complexité d'intégration."
              ]
            },
            {
              "heading": "Comment évaluer si votre organisation a vraiment besoin de FDE",
              "paragraphs": [
                "Avant d'ouvrir des recrutements, une direction technique ou produit peut appliquer un test pragmatique en quatre questions : vos deals signés mettent-ils plus de trois mois à produire un premier usage mesurable chez les opérateurs ? Vos équipes produit sont-elles constamment interrompues par des demandes spécifiques d'intégration qui déraillent la roadmap ? Vos avant-ventes livrent-elles des POC qui finissent par tourner en production sans sécurité ni supervision ? Vos clients renouvellent-ils difficilement faute de preuve d'impact métier ?",
                "Si vous répondez oui à au moins trois de ces questions sur des contrats à forte valeur, le besoin opérationnel existe — que vous choisissiez d'appeler ces ingénieurs FDE, Staff Implementation Engineers ou Field Engineers. Si vous répondez non, ne cédez pas à l'effet de mode : gardez votre organisation simple."
              ]
            }
          ],
          "callout": "Test de lucidité : remplacez le mot « FDE » par « ingénieur d'intégration sénior avec mandat produit ». Si la mission reste claire et économiquement rentable, le rôle est justifié. Sinon, vous achetez un buzzword.",
          "tools": ["t01", "t05", "t21", "t22"]
        },
        {
          "id": "f1_m2",
          "code": "F1.2",
          "title": "Cartographie des frontières IT",
          "paragraphs": [
            "La confusion entre FDE, Solutions Engineer, Consultant ESN, TAM (Technical Account Manager) et SWE Produit est la première cause d'échec des équipes déployées. Ce n'est pas une querelle de titres ou d'organigrammes : c'est un problème d'incitations. Chaque métier optimise une variable différente sur un horizon temporel différent. Dès qu'une entreprise demande au mauvais rôle de porter la mauvaise phase du cycle de vie client, les effets pervers apparaissent en quelques semaines sous forme de dette cachée, d'incidents de production ou d'épuisement des équipes.",
            "Quatre axes suffisent pour tracer une frontière nette et opérable au quotidien, indépendamment des intitulés RH de votre entreprise : qui porte l'ownership de la mise en production client, à quelle distance des opérateurs réels il travaille, sur quel horizon temporel son succès est mesuré, et quelle boucle de retour il alimente vers le produit core."
          ],
          "table": {
            "headers": [
              "Rôle",
              "Ownership Prod client",
              "Proximité terrain",
              "Horizon",
              "Retour Produit Core"
            ],
            "rows": [
              [
                "SWE Produit",
                "Indirect (plateforme N clients)",
                "Faible",
                "Trimestres / Années",
                "Direct (construit le core)"
              ],
              [
                "Solutions Engineer / Avant-vente",
                "Aucun (s'arrête au POC / démo)",
                "Forte en phase commerciale",
                "Jours / Semaines",
                "Signaux commerciaux"
              ],
              [
                "Consultant / ESN",
                "Contractuel (au temps passé)",
                "Forte",
                "Durée de la mission",
                "Nul (pas d'éditeur à alimenter)"
              ],
              [
                "TAM / Customer Success",
                "Pilotage relation & adoption",
                "Forte (sponsors & users)",
                "Continu",
                "Feedback qualitatif"
              ],
              [
                "FDE",
                "Direct sur le premier déploiement",
                "Maximale (opérateurs réels)",
                "Semaines (wedge) puis passation",
                "Fort (specs terrain & briques réutilisables)"
              ]
            ]
          },
          "sections": [
            {
              "heading": "FDE vs Solutions Engineer : le piège du POC promu en production",
              "paragraphs": [
                "C'est la frontière la plus fréquemment franchie par accident. Un excellent Solutions Engineer (SE) sait lire une documentation API, écrire un script Python et assembler en 72 heures une démonstration saisissante pour convaincre un comité de direction. Mais son incitation est liée au cycle de vente : prouver la faisabilité avant la fin du trimestre. Pour tenir ce rythme, il travaille sur un jeu de données nettoyé, utilise une clé API temporaire, ignore la pagination complète et ne met en place ni supervision ni reprise sur panne.",
                "Le piège se referme juste après la signature, lorsque le sponsor enthousiaste demande de « garder le POC allumé pour une équipe pilote dès lundi ». Promouvoir un prototype d'avant-vente en production sans repasser par les fondamentaux d'ingénierie (SSO, cloisonnement des droits, validation stricte de schéma, idempotence, kill switch) revient à installer une bombe à retardement. La règle de frontière est claire : le SE ferme le risque commercial en démontrant le possible ; le FDE ferme le risque opérationnel en construisant ce qui tient dans la durée."
              ]
            },
            {
              "heading": "FDE vs SWE Produit : cultiver une tension productive",
              "paragraphs": [
                "Le SWE Produit et le FDE n'ont pas le même horizon, et c'est précisément ce qui les rend complémentaires. Le SWE Produit protège la cohérence architecturale, la performance et la maintenabilité d'une plateforme partagée par des dizaines ou des centaines de clients sur plusieurs années. Il doit légitimement refuser d'introduire des cas particuliers fragiles dans le cœur du système.",
                "Le FDE, lui, est confronté à la friction immédiate d'un client réel qui bloque sur un ERP legacy, une exigence RSSI précise ou une donnée mal structurée. Il accepte une solution minimale mais sûre pour débloquer la première boucle de valeur en quelques semaines, quitte à encapsuler temporairement une logique spécifique à la périphérie du produit.",
                "Lorsque la collaboration fonctionne bien, le FDE joue le rôle d'éclaireur : il essuie les plâtres sur un premier terrain réel, mesure ce qui fonctionne ou échoue, puis apporte au SWE Produit non pas une idée vague, mais un contrat d'interface déjà validé sur des données réelles et une preuve de récurrence sur plusieurs comptes. Lorsque la collaboration dysfonctionne, les SWE Produit considèrent les FDE comme des bricoleurs et les FDE considèrent le produit comme hors-sol."
              ]
            },
            {
              "heading": "FDE vs Consultant ESN : la différence d'incitation économique",
              "paragraphs": [
                "En apparence, un FDE et un consultant d'ESN peuvent se ressembler : tous deux passent du temps chez le client, comprennent des systèmes legacy et écrivent du code d'intégration. Pourtant, leurs modèles économiques sont opposés. Une ESN vend des jours-hommes ; plus une intégration est longue, spécifique et complexe, plus son chiffre d'affaires augmente. Elle n'a aucun produit éditeur à enrichir.",
                "Un FDE travaille pour un éditeur dont la valorisation et la marge reposent sur la réutilisabilité du logiciel. Chaque heure passée sur du code jetable non généralisable est un coût, pas un revenu. Le FDE cherche donc systématiquement à réduire la surface custom au strict minimum, à pousser les besoins récurrents dans le produit core et à rendre le client autonome le plus vite possible."
              ]
            },
            {
              "heading": "FDE vs TAM et Support : réussir la passation",
              "paragraphs": [
                "Un FDE ne doit jamais devenir le support de niveau 1 ou le gestionnaire de compte permanent des clients qu'il a déployés. Si un sponsor continue d'appeler directement son ancien FDE six mois après le go-live pour un bug sur un export CSV standard ou une demande de formation utilisateur, la frontière a cédé : le FDE perd sa capacité à ouvrir de nouveaux comptes et le Support n'acquiert jamais la connaissance nécessaire pour opérer le produit.",
                "Pour éviter cette dérive, la sortie d'un compte se prépare dès le lancement du pilote. Le TAM pilote la relation continue, le suivi des licences et le plan d'adoption élargie ; le Support qualifie et route les incidents standards ; l'Engineering client reprend l'exploitation de ses propres connecteurs grâce aux runbooks."
              ],
              "example": {
                "title": "Checklist de passation — Quand une mission FDE est réellement terminée",
                "body": "Une passation propre repose sur quatre preuves concrètes : (1) la métrique métier cible est mesurée en production sur au moins 30 jours avec une adoption réelle, (2) le Support éditeur et l'Engineering client ont exécuté au moins une fois les procédures de diagnostic et de rollback décrites dans le runbook sans l'aide du FDE, (3) le TAM dispose des tableaux de bord métier pour animer les revues trimestrielles, et (4) un ADR acte par écrit ce qui remonte dans le produit core et ce qui reste custom avec son propriétaire."
              }
            }
          ],
          "callout": "Différence clé avec l'avant-vente : le Solutions Engineer prouve que c'est possible en démo ; le FDE prouve que ça tient en production sur des données sales.",
          "tools": ["t18", "t21", "t22"]
        },
        {
          "id": "f1_m3",
          "code": "F1.3",
          "title": "Anti-patterns : où le modèle FDE échoue",
          "paragraphs": [
            "Même en recrutant d'excellents ingénieurs logiciels, une organisation FDE se dégrade très vite si la direction commerciale, le produit et l'ingénierie ne protègent pas activement ses frontières. L'erreur la plus fréquente consiste à croire que le talent individuel compensera des incitations contradictoires. Sur le terrain, presque tous les échecs d'équipes déployées suivent quatre scénarios bien identifiés, tous évitables si l'on sait repérer leurs signaux faibles dès le premier trimestre."
          ],
          "sections": [
            {
              "heading": "1. L'effet buzzword : renommer sans changer le mandat",
              "paragraphs": [
                "Dans un marché où le titre « Forward Deployed Engineer » attire de bons profils et plaît aux investisseurs, la tentation est forte de renommer du jour au lendemain une équipe de support technique avancé, d'avant-vente ou d'intégrateurs en « équipe FDE ». Sur le papier, l'organigramme a l'air moderne. Dans la réalité, rien n'a changé : les ingénieurs n'ont aucun accès au dépôt core, aucune voix dans les arbitrages de roadmap, aucun droit de dire non à un périmètre non déployable et aucune autonomie pour redécouper un projet mal cadré.",
                "Les conséquences apparaissent en six à neuf mois : les ingénieurs séniors recrutés sur la promesse d'un rôle produit-terrain à fort impact découvrent qu'ils font du paramétrage ou des démos à la chaîne, et quittent l'entreprise. L'organisation perd à la fois son budget recrutement et sa crédibilité technique."
              ]
            },
            {
              "heading": "2. Le prestataire gratuit : la dette one-off cachée",
              "paragraphs": [
                "C'est la dérive la plus coûteuse financièrement. En fin de trimestre, un commercial négocie un gros contrat et promet au client un connecteur spécifique, un écran sur mesure ou une règle métier unique pour obtenir la signature. Le FDE, animé par l'envie d'aider et de livrer vite, code la demande dans un dépôt séparé sans documenter son coût de maintenance ni fixer de date de fin.",
                "Multipliez ce geste par huit clients en un an : l'équipe FDE se retrouve à maintenir huit branches divergentes, huit scripts de synchronisation fragiles et huit conventions de déploiement différentes. Chaque mise à jour du produit core casse deux déploiements clients. L'équipe passe alors 70 % de sa bande passante à éteindre des incendies sur le passé et n'a plus aucune capacité pour déployer les nouveaux contrats.",
                "Le remède n'est pas le dogmatisme (« zéro code spécifique »), qui ferait échouer des déploiements stratégiques. Le remède est la transparence comptable : tout code custom est explicitement qualifié comme tel avant d'être écrit, isolé à la périphérie du produit, borné dans le temps et rattaché à un propriétaire identifié."
              ]
            },
            {
              "heading": "3. Le mode démo permanente : briller sans jamais opérer",
              "paragraphs": [
                "Construire un prototype en quatre jours est grisant ; obtenir un certificat SAML auprès d'un RSSI prudent, nettoyer 4 % de doublons dans un export SAP et rédiger un runbook de reprise est beaucoup moins spectaculaire. Si l'organisation célèbre les présentations au comité de direction plutôt que l'usage réel 60 jours après la mise en production, elle sélectionne et récompense involontairement le théâtre technique.",
                "Les signes qui ne trompent pas : une équipe FDE qui accumule les vidéos de démonstration et les « pilotes réussis » sans jamais pouvoir montrer un graphique d'utilisateurs actifs hebdomadaires en production, ni un tableau de bord de métriques métier relié à la baseline initiale."
              ]
            },
            {
              "heading": "4. L'îlot coupé du produit core : réinventer la roue à chaque compte",
              "paragraphs": [
                "Lorsque l'équipe Produit considère les FDE comme une division services périphérique et n'intègre jamais leurs retours, le coût d'intégration par client stagne indéfiniment. Trois FDE différents recodent chacun dans leur coin un connecteur SFTP, un mécanisme de masquage de données personnelles ou un gestionnaire de quarantaine, avec trois niveaux de qualité différents.",
                "Mais la responsabilité est partagée. Si les FDE remontent leurs besoins sous forme de plaintes informelles (« ce client est furieux, il nous faut ça demain »), les Product Managers les écartent à juste titre. Pour fermer la boucle, deux disciplines doivent se rencontrer : côté Produit, réserver une capacité explicite chaque trimestre pour absorber les briques terrain éprouvées ; côté FDE, fournir des dossiers factuels chiffrant la récurrence multi-comptes, les jours d'ingénierie économisés et le contrat d'interface déjà validé en production."
              ]
            },
            {
              "heading": "5. Comment auditer la santé d'une équipe FDE en 15 minutes",
              "paragraphs": [
                "Une direction technique ou générale n'a pas besoin d'un audit complexe pour savoir si son modèle FDE fonctionne ou dérive. Quatre métriques simples suffisent lors d'une revue trimestrielle : le taux d'adoption réelle à J+60 des déploiements lancés, la durée moyenne de présence d'un FDE sur un même compte avant passation, le nombre de briques terrain effectivement absorbées dans le produit core, et la part de temps consacrée à la maintenance de code custom ancien par rapport aux nouveaux déploiements."
              ],
              "example": {
                "title": "Grille d'alerte trimestrielle",
                "body": "Zone saine : > 75 % des wedges encore actifs à J+60, passation réalisée sous 3 à 4 mois, < 20 % du temps en maintenance custom, 2 à 4 briques capitalisées par trimestre dans le core. Zone rouge : FDE immobilisés > 6 mois sur un seul compte, > 40 % du temps en maintenance de scripts one-off, zéro ticket produit issu du terrain depuis deux trimestres. En zone rouge, il faut stopper l'empilement et recadrer les frontières avant de recruter davantage."
              }
            },
            {
              "heading": "6. Plan de redressement en 30 jours quand le modèle a déjà dérivé",
              "paragraphs": [
                "Lorsque la dérive est déjà installée, annoncer une réorganisation théorique ne suffit pas. Un redressement crédible passe par trois décisions rapides : d'abord, dresser en une semaine l'inventaire complet de tout le code custom actif en production avec son coût mensuel de maintien et son propriétaire ; ensuite, geler toute nouvelle promesse commerciale sur mesure qui n'a pas reçu l'accord écrit du lead FDE et du PM ; enfin, instaurer un créneau mensuel obligatoire entre FDE et SWE Produit dédié uniquement à la reprise dans le core des deux briques terrain les plus coûteuses.",
                "Ce recadrage crée inévitablement des frictions à court terme avec quelques comptes historiques, mais c'est le seul moyen d'empêcher l'éditeur de basculer irréversiblement dans un modèle de régie à faible marge."
              ]
            }
          ],
          "callout": "Signal d'alerte : si un FDE passe plus de 6 mois sur le même compte sans plan de passation ni retour produit, il est devenu un développeur en régie déguisé.",
          "tools": ["t21", "t22"]
        }
      ],
      "quiz": [
        {
          "id": "f1_q1",
          "question": "Un éditeur B2B demande à son équipe Avant-vente de coder un POC connecté à un export réel du prospect, puis de le laisser tourner « quelques semaines en pilote » après signature. Pourquoi cette zone grise est-elle risquée ?",
          "options": [
            "Parce qu'un Solutions Engineer ne doit jamais lire un fichier de données réelles avant signature.",
            "Parce qu'un POC conçu pour convaincre en pré-vente bascule en production sans ownership, sans SSO/RBAC ni plan de reprise, créant une dette que personne ne possède.",
            "Parce que le prospect risque de refuser de signer s'il voit le produit tourner sur ses vraies données.",
            "Parce que la séparation entre avant-vente et prod est uniquement une règle comptable liée à la reconnaissance du revenu."
          ],
          "answer": 1,
          "explanation": "La frontière SE / FDE n'est pas « qui sait coder », mais « qui porte la sûreté d'exploitation ». Un POC de pré-vente optimise la vitesse de conviction et coupe sciemment sécurité, reprise et observabilité ; le promouvoir tel quel en prod crée un prototype opéré par accident."
        },
        {
          "id": "f1_q2",
          "question": "Un commercial promet à un grand compte un connecteur sur mesure pour un ERP maison afin de closer avant la fin du trimestre. Le PM refuse de le mettre en roadmap car un seul client utilise cet ERP. Quelle posture FDE est la plus juste ?",
          "options": [
            "Refuser le connecteur par principe : un FDE ne doit livrer que des briques 100 % généralisables.",
            "Coder le connecteur discrètement dans un dépôt isolé pour sauver le deal, puis demander son intégration au core au trimestre suivant.",
            "Accepter de le construire seulement si le wedge le justifie, mais en documentant explicitement ce qui reste custom, son coût de maintenance, son propriétaire et sa date de passation.",
            "Demander au commercial de revendre le connecteur comme une prestation de conseil facturée au temps passé sans limite de durée."
          ],
          "answer": 2,
          "explanation": "Un FDE ne refuse pas tout sur-mesure, et ne le cache jamais non plus. Il rend le compromis lisible : périmètre custom borné, coût de maintien assumé, propriétaire identifié et plan de sortie."
        },
        {
          "id": "f1_q3",
          "question": "Une startup IA de 15 personnes vend un outil SaaS self-serve simple à des PME, avec un onboarding en 10 minutes. Le CEO veut recruter 3 « FDE » parce que « tous les leaders IA en ont ». Que recommander ?",
          "options": [
            "Recruter les 3 FDE immédiatement pour préparer l'ouverture future au segment grands comptes.",
            "Déconseiller ce recrutement : le titre FDE devient ici un buzzword coûteux ; un produit self-serve a besoin de SWE Produit et d'analytics d'activation, pas d'ingénieurs déployés par compte.",
            "Recruter des FDE juniors plutôt que séniors pour réduire le coût salarial.",
            "Renommer l'équipe Support en FDE pour améliorer l'image auprès des investisseurs."
          ],
          "answer": 1,
          "explanation": "Le modèle FDE ne se justifie que lorsque la valeur se débloque dans des environnements clients complexes et hétérogènes à forte valeur unitaire. En self-serve, déployer des ingénieurs par compte détruit la marge et masque les défauts d'onboarding produit."
        },
        {
          "id": "f1_q4",
          "question": "Quatre clients grands comptes demandent chacun une variante légèrement différente de la gestion multi-région pour la résidence des données. Pourquoi laisser chaque FDE implémenter sa propre solution est-il une erreur stratégique ?",
          "options": [
            "Parce que les FDE n'ont pas les compétences techniques pour gérer de la résidence de données.",
            "Parce que cela multiplie la dette de sécurité/conformité par N comptes et empêche le SWE Produit d'absorber un besoin clairement transverse dans le core.",
            "Parce que cela ralentit le premier client de 48 heures.",
            "Parce que la résidence des données relève uniquement du TAM et du juridique."
          ],
          "answer": 1,
          "explanation": "Dès qu'un besoin touche plusieurs comptes et la conformité structurelle, le rôle du FDE est de consolider les contraintes terrain pour que le SWE Produit construise une capacité core, pas de forker N variantes impossibles à auditer."
        },
        {
          "id": "f1_q5",
          "question": "Parmi ces indicateurs, lequel est le plus trompeur pour évaluer trimestriellement la performance d'une équipe FDE ?",
          "options": [
            "Le taux d'adoption mesuré des wedges déployés 60 jours après la mise en production.",
            "Le nombre de briques terrain rapatriées dans le produit core et le temps d'intégration économisé sur les clients suivants.",
            "Le nombre de pull requests mergées et le score de satisfaction (CSAT) immédiatement après la démo de lancement.",
            "Le pourcentage de déploiements ayant fait l'objet d'une passation propre vers le Support ou l'Engineering client."
          ],
          "answer": 2,
          "explanation": "Le volume de PR récompense le code custom jetable, et le CSAT post-démo récompense l'effet « waouh » avant le contact avec la prod réelle. Les vrais signaux sont l'adoption durable, la passation propre et la capitalisation produit."
        },
        {
          "id": "f1_q6",
          "question": "Dans une organisation mature, pourquoi l'intitulé « Forward Deployed Engineer » peut-il parfois être remplacé sans perte par « Staff Implementation Engineer » ou « Solutions Architect » ?",
          "options": [
            "Parce que tous ces postes ont exactement la même fiche de poste dans toutes les entreprises.",
            "Parce que ce qui compte n'est pas le label à la mode, mais la combinaison réelle : ownership de mise en prod, proximité opérateur et boucle de retour vers le produit core.",
            "Parce que le terme FDE est une marque déposée interdite hors secteur défense.",
            "Parce qu'un FDE ne fait jamais d'architecture ni de mise en production."
          ],
          "answer": 1,
          "explanation": "C'est l'antidote au culte du buzzword : la réalité opérationnelle (mandat, incitations, boucle produit) prime toujours sur l'étiquette sur LinkedIn."
        },
        {
          "id": "f1_q7",
          "question": "Un FDE est affecté depuis 9 mois au même client bancaire. Il corrige des bugs quotidiens, participe aux stand-ups de la banque et gère leurs tickets d'exploitation. Le client est ravi et renouvelle son contrat. Quel est le problème caché ?",
          "options": [
            "Aucun : le renouvellement prouve que la mission FDE est un succès total.",
            "Le FDE a glissé vers de la régie ESN déguisée : le coût d'acquisition/service explose, la passation n'a jamais eu lieu et la capacité FDE est immobilisée sur un seul compte.",
            "Le FDE devrait être promu TAM pour ce compte.",
            "Le seul problème est que le client n'a pas payé de jours de conseil supplémentaires."
          ],
          "answer": 1,
          "explanation": "Un client satisfait ne garantit pas un modèle économique viable. Sans passation planifiée ni retour plateforme, l'éditeur se transforme en société de services à faible marge."
        },
        {
          "id": "f1_q8",
          "question": "Un client en production depuis 6 mois ouvre un ticket critique : un export CSV standard échoue en erreur 500 chaque lundi matin. Le sponsor appelle directement le FDE qui l'avait déployé. Que doit faire le FDE ?",
          "options": [
            "Prendre le ticket en charge de bout en bout pour préserver la relation personnelle avec le sponsor.",
            "Refuser de répondre et lui renvoyer le lien du portail de support sans autre explication.",
            "Aider à qualifier l'urgence si nécessaire, puis router immédiatement vers le Support / Engineering Produit selon le runbook de passation pour ne pas casser la frontière d'exploitation.",
            "Écrire un script cron spécifique pour ce client afin de contourner l'export standard."
          ],
          "answer": 2,
          "explanation": "Garder une relation fluide n'implique pas de devenir le support de niveau 1 à vie. Réorienter proprement vers le circuit d'exploitation protège la scalabilité et force le produit core à corriger le bug pour tous les clients."
        },
        {
          "id": "f1_q9",
          "question": "Quelle tension structurelle oppose naturellement un SWE Produit et un FDE — et pourquoi cette tension est-elle saine si elle est arbitrée ?",
          "options": [
            "Le SWE Produit veut de la qualité, le FDE veut livrer du code sale le plus vite possible.",
            "Le SWE Produit optimise la cohérence long terme pour N clients ; le FDE optimise la preuve de valeur rapide sur 1 terrain réel. L'arbitrage évite à la fois l'usine à gaz hors-sol et le spaghetti one-off.",
            "Le SWE Produit préfère le backend, le FDE préfère le frontend.",
            "Il n'y a aucune tension si les deux équipes partagent le même dépôt Git."
          ],
          "answer": 1,
          "explanation": "Deux horizons différents produisent des biais complémentaires. Sans SWE Produit, la plateforme implose sous les cas particuliers ; sans FDE (ou équivalent terrain), la roadmap s'éloigne de la réalité d'intégration des clients."
        },
        {
          "id": "f1_q10",
          "question": "Lors d'un recrutement FDE, deux candidats ont le même niveau en algorithmique. Lequel correspond le mieux au rôle réel ?",
          "options": [
            "Celui qui préfère des spécifications figées et mesure son impact à la pureté de son architecture interne.",
            "Celui qui sait décomposer un problème métier flou, diagnostiquer une API cliente instable, dire non à un sponsor avec des faits et livrer un périmètre réduit en production.",
            "Celui qui a réalisé le plus grand nombre de présentations commerciales devant des COMEX sans jamais toucher à la prod.",
            "Celui qui maîtrise le dernier framework IA à la mode mais n'a jamais géré d'incident en production."
          ],
          "answer": 1,
          "explanation": "Le métier demande un socle d'ingénierie prod solide combiné au goût du terrain, à la sobriété architecturale et à la capacité d'arbitrage face à l'ambiguïté."
        }
      ],
      "caseStudy": {
        "type": "role_matrix",
        "title": "Exercice final F1 : 6 scénarios d'attribution de rôle",
        "intro": "Pour chaque situation client réelle, décidez quel rôle doit prendre le lead (FDE, SWE Produit, Avant-vente, Support/TAM). Une mauvaise attribution détruit de la vélocité ou crée une dette cachée.",
        "roles": [
          "FDE",
          "SWE Produit",
          "Avant-vente",
          "Support / TAM"
        ],
        "scenarios": [
          {
            "id": "s1",
            "text": "Un prospect grand compte veut voir en 48 h si notre outil sait lire un PDF de facture lors d'une soutenance commerciale.",
            "expected": "Avant-vente",
            "rationale": "Besoin de démo pré-signature sur données fictives ou échantillon. Mobiliser un FDE ici gaspille de la capacité de déploiement prod."
          },
          {
            "id": "s2",
            "text": "Un nouveau client stratégique a signé mais son ERP maison expose des APIs sans pagination, avec des doublons et un SSO strict. Aucun opérateur n'utilise encore le produit.",
            "expected": "FDE",
            "rationale": "C'est le cœur de mission FDE : cadrer un wedge étroit, absorber l'intégration hostile, déployer en prod et prouver l'adoption."
          },
          {
            "id": "s3",
            "text": "Quatre clients différents ont demandé la gestion native du multi-tenant par région UE pour des raisons réglementaires.",
            "expected": "SWE Produit",
            "rationale": "Besoin transverse à N clients touchant l'architecture core. Le FDE remonte le signal et les contraintes, mais le SWE Produit l'industrialise."
          },
          {
            "id": "s4",
            "text": "Un client déjà en production depuis 8 mois signale une erreur 500 intermittente sur un export CSV standard.",
            "expected": "Support / TAM",
            "rationale": "Incident sur une fonctionnalité standard déjà opérée : qualification par le Support et escalade bug classique vers l'Engineering si nécessaire."
          },
          {
            "id": "s5",
            "text": "Un client industriel veut automatiser le contrôle qualité par IA sur une ligne critique, mais personne ne sait encore définir le seuil d'erreur acceptable ni le workflow opérateur.",
            "expected": "FDE",
            "rationale": "Problème opérationnel flou nécessitant observation terrain, jeu d'évaluation sur données réelles, garde-fous humains et déploiement progressif."
          },
          {
            "id": "s6",
            "text": "Un sponsor client demande un point mensuel de suivi de licence et de formation des nouveaux utilisateurs sur les écrans standards.",
            "expected": "Support / TAM",
            "rationale": "Pilotage relationnel et adoption standard : c'est le rôle du TAM / Customer Success, pas d'un ingénieur déployé."
          }
        ]
      }
    },
    {
      "id": "f2",
      "code": "Formation 2",
      "title": "Les tâches du FDE et leurs connexions",
      "subtitle": "Comprendre que le métier est une boucle couplée où chaque erreur en amont détruit l'aval.",
      "duration": "3 jours (21 h)",
      "audience": "Ingénieurs en prise de poste FDE, PM, Engineering Managers, Commerciaux",
      "prerequisite": "Expérience projet tech ou produit",
      "hasDiagram": true,
      "modules": [
        {
          "id": "f2_m1",
          "code": "F2.1",
          "title": "Du problème flou au Wedge (Jour 1)",
          "paragraphs": [
            "Une mission terrain commence presque toujours par un énoncé managérial séduisant mais inexploitable : « automatiser la gestion des litiges », « accélérer le rapprochement comptable », « réduire de moitié le temps de réponse support grâce à l'IA ». L'erreur classique d'un ingénieur qui débute sur le terrain consiste à prendre cet énoncé pour une spécification et à ouvrir immédiatement un outil de schéma d'architecture. Or un problème mal cadré ne se rattrape jamais par un meilleur code : il conduit mécaniquement à livrer le mauvais outil à grande vitesse.",
            "Le travail du Jour 1 consiste à descendre du discours de direction jusqu'au travail réel. Tant que vous n'avez pas observé un opérateur sur son écran pendant au moins deux heures et inspecté un échantillon brut des données de production, vous travaillez sur un fantasme. Cette étape n'est pas de la perte de temps : une journée d'observation rigoureuse économise régulièrement deux mois de développement inutile."
          ],
          "sections": [
            {
              "heading": "Observer l'opérateur plutôt que la documentation de processus",
              "paragraphs": [
                "Les procédures écrites décrivent comment le travail devrait se faire dans un monde idéal. Sur le poste de l'opérateur, la réalité est toute autre : trois onglets ERP ouverts simultanément, une messagerie où arrivent les demandes urgentes hors circuit, un classeur Excel personnel qui sert de table de correspondance parce que les codes articles ne sont jamais à jour, et des règles tacites (« pour ce fournisseur historique, on vérifie toujours le prix unitaire à la main car leurs avoirs arrivent en décalé »).",
                "Pendant l'observation, le FDE ne vend rien et ne propose encore aucune solution. Il chronomètre les tâches réelles, identifie le véritable système de record (celui qui fait foi légalement ou financièrement), repère les doubles saisies, compte la fréquence des cas d'exception et mesure l'asymétrie du coût d'erreur : que se passe-t-il si l'outil laisse passer une erreur (faux positif) par rapport au cas où il escalade un dossier normal vers un humain (faux négatif) ?"
              ]
            },
            {
              "heading": "Séparer faits observés, inférences, hypothèses et inconnus",
              "paragraphs": [
                "En réunion de lancement, les responsables métier avancent des chiffres de mémoire : « nos données articles sont propres à 95 % », « les équipes passent trois heures par jour à ressaisir les bons de livraison ». Un FDE senior ne contredit pas frontalement le sponsor, mais il ne traite jamais une déclaration comme un fait acquis. Il classe l'information en hypothèse à vérifier, puis demande un export brut non nettoyé de 500 à 2 000 lignes réelles.",
                "En moins d'une heure dans DuckDB ou PostgreSQL, le profilage révèle les faits : taux de valeurs nulles sur les clés de jointure, doublons, formats numériques incohérents, délais réels de mise à jour entre systèmes. Cette discipline — séparer explicitement fait, inférence, hypothèse et inconnu — crédibilise immédiatement l'ingénieur face aux équipes techniques et métier, et évite de découvrir un défaut bloquant la veille du lancement."
              ]
            },
            {
              "heading": "Poser trois chiffres avant la première ligne de code",
              "paragraphs": [
                "Tout cadrage sérieux fixe noir sur blanc trois repères mesurables. Premièrement, la **baseline** : combien de minutes par dossier aujourd'hui, quel taux d'erreur, quel volume quotidien, combien de reprises manuelles. Sans baseline mesurée avant déploiement, il sera impossible de prouver la valeur lors du bilan à 30 jours.",
                "Deuxièmement, le **seuil « assez bon pour déployer »** : viser 100 % d'automatisation parfaite dès la V1 est le moyen le plus sûr de ne jamais mettre en production. Il faut définir le niveau minimal de qualité à partir duquel l'opérateur gagne réellement du temps sans augmenter le risque métier (par exemple : pré-remplissage exact à ≥ 95 % sur les champs critiques, réduisant le temps médian de 6m30 à moins de 3 minutes).",
                "Troisièmement, la **condition d'échec** : quel signal mesuré au bout de deux semaines de pilote prouverait que l'approche retenue ne marche pas et doit être arrêtée ou recadrée ? Poser cette condition dès le Jour 1 protège l'équipe contre l'acharnement sur un wedge mal choisi."
              ]
            },
            {
              "heading": "Découper le Wedge : une seule boucle complète de valeur",
              "paragraphs": [
                "Un wedge n'est pas un prototype jetable sans sécurité : c'est le plus petit système complet qui traverse toute la chaîne en production réelle — entrée réelle, action ou décision utile, mesure d'impact et itération. Tout ce qui n'est pas indispensable pour prouver cette première boucle sort explicitement du périmètre initial dans une colonne DEHORS validée avec le sponsor.",
                "Le couplage avec les étapes suivantes est immédiat et implacable. Ajouter une deuxième source de données, trois filiales supplémentaires ou une écriture automatique irréversible dans le wedge ne rajoute pas seulement quelques jours de code : cela multiplie les revues RSSI, les demandes IAM, les cas limites de données et les blocages politiques. Un bon wedge se livre en 2 à 4 semaines. S'il faut six mois avant qu'un premier utilisateur réel ne touche le système, vous ne faites pas un wedge, vous construisez un projet tunnel."
              ],
              "bullets": [
                "Question terrain 1 : montrez-moi les cinq derniers dossiers traités aujourd'hui, y compris celui qui vous a posé le plus de problèmes.",
                "Question terrain 2 : si l'outil fait une erreur sur ce champ, qui la détecte, au bout de combien de temps et combien coûte la correction ?",
                "Question terrain 3 : quel est le seul système dont la donnée fait foi juridiquement ou financièrement en cas de contradiction ?"
              ],
              "example": {
                "title": "Exemple de recadrage — De 6 mois de tunnel à 3 semaines de pilote",
                "body": "Demande initiale du sponsor : « Automatiser le traitement et le paiement des factures fournisseurs des 5 filiales européennes connectées à SAP et Oracle. » Wedge retenu après 48 h d'observation et de profilage DuckDB : « 1 seule filiale (200 factures/jour, ERP SAP uniquement), extraction assistée et contrôle d'écart avec le bon de commande, validation humaine obligatoire au-dessus de 5 000 EUR, aucun paiement automatique en V1. » En sortant 4 filiales et l'écriture financière irréversible de la V1, le blast radius chute, la validation sécurité passe en 4 jours au lieu de 3 mois, et la valeur est prouvée sur de vrais opérateurs dès la semaine 3."
              }
            }
          ],
          "callout": "Un bon wedge se déploie en 2 à 4 semaines. S'il faut 6 mois pour voir un premier utilisateur réel, ce n'est pas un wedge, c'est un projet tunnel.",
          "tools": ["t05", "t21", "t22"]
        },
        {
          "id": "f2_m2",
          "code": "F2.2",
          "title": "Du Wedge à l'intégration déployable (Jour 2)",
          "paragraphs": [
            "Une fois le wedge cadré, le FDE quitte le confort des hypothèses pour affronter le système d'information réel du client. Sur le papier, le SI dispose d'une API REST documentée et d'un annuaire centralisé. Sur le terrain, la spécification OpenAPI n'a pas été mise à jour depuis deux ans, les quotas d'appel (rate limits) sont non documentés, les webhooks arrivent dans le désordre ou en double, les schémas changent sans préavis après une mise à jour ERP, et des données personnelles (PII) se cachent dans des champs texte libre.",
            "L'objectif du Jour 2 est de concevoir une intégration défensive et sobre : pas l'architecture la plus sophistiquée, mais celle qui traverse les contrôles de sécurité, survit aux pannes réseau, protège l'intégrité du système de record et reste assez simple pour être transmise à l'Engineering client."
          ],
          "sections": [
            {
              "heading": "Identité, droits et isolement : le chemin critique caché",
              "paragraphs": [
                "Dans presque tous les déploiements grands comptes, le goulot d'étranglement n'est pas l'écriture du code métier : c'est l'authentification unique (SSO via OIDC ou SAML 2.0 sur Okta / Entra ID) et le contrôle d'accès fin (RBAC / ABAC). Ces briques dépendent souvent d'une équipe IAM centrale qui traite des dizaines de demandes par semaine. Attendre la dernière semaine du projet pour ouvrir le ticket SSO garantit un dérapage d'un mois.",
                "L'autre piège critique concerne la granularité des permissions côté client. Il arrive régulièrement qu'un compte de service ERP donne accès en écriture à toutes les filiales sans distinction. Face à ce constat, la règle d'arbitrage ne souffre aucune exception : la sûreté gagne toujours sur les données, les droits et les actions irréversibles. On ne masque jamais un trou de droits par un simple filtre côté frontend. Si la permission d'écriture sûre n'existe pas encore, on remonte dans la boucle et on redécoupe le wedge — par exemple en passant en mode suggestion vérifiée et validée par un opérateur habilité."
              ]
            },
            {
              "heading": "Contrats de données, quarantaine et idempotence",
              "paragraphs": [
                "Une intégration robuste traite toute donnée entrante comme potentiellement corrompue. À chaque frontière avec un système client, un validateur de schéma strict (JSON Schema, Pydantic, Pandera, Great Expectations) contrôle les types, les bornes numériques, les devises et les clés obligatoires. Si un export ERP change brusquement son séparateur décimal ou renomme une colonne, le pipeline ne doit ni deviner silencieusement ni planter sans trace : il isole les enregistrements invalides en quarantaine avec un message d'erreur exploitable et le lignage complet de la source.",
                "Pour toutes les actions sortantes (création de commande, mise à jour de ticket, déclenchement d'un remboursement), l'idempotence est obligatoire. En milieu réel, un timeout réseau après 30 secondes ne signifie pas que la requête a échoué : le serveur client a peut-être déjà validé la transaction. Un mécanisme de retry sans clé d'idempotence déterministe (hash de la source + identifiant métier) ou sans vérification préalable d'état produit des doublons silencieux qui détruisent instantanément la confiance du métier."
              ]
            },
            {
              "heading": "Choisir la simplicité : batch borné vs streaming temps réel",
              "paragraphs": [
                "Les équipes techniques sont souvent tentées d'introduire des architectures streaming (Kafka, Debezium, event sourcing) « pour préparer l'avenir ». Un FDE arbitre toujours à partir de la contrainte métier réelle : à quelle fréquence l'opérateur a-t-il besoin d'une donnée fraîche ? Si les commandes sont traitées par lots chaque matin à 8 h 30, un batch planifié idempotent exécuté à 6 h avec reprise automatique et alerte en cas d'échec se livre trois fois plus vite, coûte une fraction du prix et se débogue en cinq minutes.",
                "Nommez toujours le trade-off explicitement : « Nous choisissons un batch horaire idempotent plutôt que du streaming temps réel ; cela divise par trois le délai de mise en prod et simplifie la passation à votre équipe, au prix d'une fraîcheur maximale de 60 minutes, suffisante pour le workflow actuel. »"
              ]
            },
            {
              "heading": "Concevoir l'interface pour l'opérateur réel",
              "paragraphs": [
                "Un backend irréprochable ne sert à rien si l'interface opérateur brise le rythme de travail quotidien. Un outil déployable gère explicitement quatre détails souvent oubliés dans les prototypes : les états vides (que voit l'opérateur quand il n'y a rien à traiter ?), les messages d'erreur lisibles en français métier (jamais un code HTTP brut ou une stacktrace), l'explicabilité immédiate (d'où vient ce chiffre ? quel document a été lu ?), et une sortie de secours claire permettant de corriger ou de traiter le dossier manuellement tout en gardant une piste d'audit horodatée."
              ],
              "example": {
                "title": "Exemple terrain — Quand la contrainte API redécoupe le Wedge",
                "body": "Lors de l'exploration API avec Bruno/curl au Jour 2, le FDE découvre que l'endpoint de mise à jour des bons de commande ne vérifie pas l'appartenance à la filiale du jeton appelant. Plutôt que de retarder le pilote de 4 mois en attendant une refonte ERP, le wedge est ajusté en 24 h : le système prépare la proposition de rapprochement et génère un fichier d'import contrôlé par le chef comptable de la filiale. La date pilote est tenue, la valeur est mesurée, et le blast radius reste nul."
              }
            },
            {
              "heading": "Checklist de pré-intégration avant de coder le connecteur",
              "paragraphs": [
                "Avant d'écrire la première boucle d'ingestion, validez ces six points directement sur l'environnement de pré-production du client afin d'éviter les réécritures tardives :"
              ],
              "bullets": [
                "Authentification & rotation : comment le jeton ou le certificat est-il renouvelé sans coupure de service ? Où est stocké le secret (Vault / Secrets Manager) ?",
                "Pagination et cohérence : l'API supporte-t-elle un curseur stable (`cursor` / `updated_at + id`) ou uniquement un offset fragile qui saute des lignes ?",
                "Limites de débit et timeouts : quel est le comportement réel au-delà du quota (HTTP 429 avec en-tête `Retry-After` ou erreur 500 silencieuse) ?",
                "Clé d'idempotence : quelle combinaison de champs garantit qu'un rejeu complet du lot d'hier ne créera aucun doublon ?",
                "Données sensibles : quels champs contiennent des PII (RIB, email, nom, téléphone) et doivent être masqués avant journalisation ou appel externe ?",
                "Stratégie de quarantaine : où atterrissent les lignes invalides, qui est alerté et comment sont-elles rejouées après correction ?"
              ]
            }
          ],
          "callout": "Tension vitesse / sûreté : la sûreté gagne sur les données, les droits et les actions irréversibles. La vitesse gagne sur le reste via un wedge plus petit.",
          "tools": ["t01", "t02", "t03", "t07", "t18", "t19", "t20"]
        },
        {
          "id": "f2_m3",
          "code": "F2.3",
          "title": "Mise en prod et gestion des parties prenantes (Jour 3 — Matin)",
          "paragraphs": [
            "Mettre en production ne se résume jamais à déployer un conteneur et envoyer un message d'annonce. C'est une opération maîtrisée qui combine trois volets simultanés : une ouverture progressive avec filet de sécurité (feature flags, cohorte pilote, rollback testé, kill switch), une instrumentation centrée sur la métrique métier plutôt que sur la seule technique, et une communication précise adaptée à chaque partie prenante.",
            "C'est souvent à cette étape que se joue la survie du projet : un excellent système mal lancé ou mal expliqué perd l'adhésion des opérateurs en 48 heures et se heurte à un blocage politique en comité de direction."
          ],
          "sections": [
            {
              "heading": "Déploiement progressif, kill switch et test réel du rollback",
              "paragraphs": [
                "Ouvrir une nouvelle automatisation à 100 % des utilisateurs dès le premier jour est une prise de risque inutile. Le standard FDE consiste à ouvrir d'abord sur une cohorte pilote de 3 à 5 opérateurs volontaires, contrôlée par feature flag. Pendant les 48 premières heures, l'ingénieur observe les traces en temps réel (OpenTelemetry, Sentry) et s'assoit régulièrement avec la cohorte pour repérer les frictions mineures avant qu'elles ne deviennent des motifs de rejet.",
                "Deux mécanismes de sûreté doivent être testés avant le go-live : le **kill switch** (un coupe-circuit actionnable en quelques secondes sans redéploiement pour stopper immédiatement une ingestion ou une écriture automatique tout en préservant les données en file) et le **rollback** (retour à la version précédente via pipeline CI/CD reproductible, chronométré en pré-production)."
              ]
            },
            {
              "heading": "Instrumentation métier : sortir de l'illusion du 99,9 % HTTP 200",
              "paragraphs": [
                "L'un des angles morts les plus répandus en ingénierie consiste à confondre disponibilité technique et succès opérationnel. Vos graphiques Datadog ou Grafana peuvent afficher un CPU à 15 %, une latence P95 de 160 ms et 99,9 % de réponses HTTP 200 alors que 85 % des opérateurs contournent discrètement l'outil pour revenir à Excel.",
                "Dès le Jour 1 de la mise en production, le tableau de bord doit suivre les indicateurs métier reliés à la baseline : nombre de dossiers traités par jour, temps médian de traitement, taux d'acceptation des suggestions sans modification, taux de bascule manuelle, volume en quarantaine et motifs récurrents de rejet. Ce sont ces chiffres qui guideront les itérations quotidiennes et prouveront la valeur au moment du renouvellement."
              ]
            },
            {
              "heading": "Traduire sans diluer : les quatre langages des parties prenantes",
              "paragraphs": [
                "Un FDE n'édulcore jamais un risque pour rassurer, mais il ne parle pas de la même façon à un opérateur, à un RSSI, à un Lead Engineering client et à un VP Opérations. Sur la base exacte des mêmes faits, il produit quatre formats directement actionnables :"
              ],
              "bullets": [
                "Opérateur : ce qui change concrètement dans sa journée dès lundi, quels cas sont couverts ou exclus, ce qui peut encore casser et comment reprendre la main en manuel en un clic sans rien perdre.",
                "Engineering client : les contrats d'interface versionnés, les SLO, la répartition claire de l'ownership, les runbooks de diagnostic/reprise et les actions précises attendues de leur équipe.",
                "Security / Legal : les catégories de données touchées (notamment PII), les flux réseau, la politique de rétention et de sous-traitance (ZDR), le journal d'audit et le blast radius maximal en cas de panne ou d'erreur.",
                "Exec : le résultat mesuré face à la baseline, l'état du calendrier, le risque résiduel et la décision précise demandée pour lever un blocage — jamais de schéma d'architecture ni de jargon d'infrastructure."
              ]
            },
            {
              "heading": "Rendre les blocages politiques visibles comme des risques de delivery",
              "paragraphs": [
                "Dans une grande entreprise, un projet échoue rarement à cause d'un algorithme : il échoue à cause d'une attente de 3 semaines sur un groupe Entra ID, d'un désaccord entre l'IT centrale et la filiale, ou d'un RSSI consulté trop tard. Le pire réflexe est de cacher ces blocages pour « ne pas faire de vagues » ou de promettre à la place d'une équipe cliente que vous ne contrôlez pas.",
                "La posture senior consiste à inscrire chaque blocage dans un tableau de risques partagé, factuel et neutre : description précise du blocage, impact exact en jours sur le jalon pilote, propriétaire unique nommé et date limite de décision. Le blocage cesse d'être un conflit interpersonnel pour devenir un arbitrage de gestion de projet."
              ],
              "example": {
                "title": "Exemple de synthèse Exec en 4 lignes (zéro jargon technique)",
                "body": "« Pilote Filiale Est (Semaine 2) : 5/5 opérateurs actifs, temps médian passé de 6m30 à 2m45 sur 320 factures (0 erreur critique, 14 dossiers basculés proprement en manuel). Risque actif : l'équipe IAM n'a pas encore provisionné le groupe Entra ID pour ouvrir aux 20 opérateurs suivants (impact : +10 jours sur le jalon S3). Décision demandée : confirmer la priorité avec le Directeur IT avant jeudi 16 h. »"
              }
            },
            {
              "heading": "Séquence opérationnelle de lancement : J-1, Jour J et J+7",
              "paragraphs": [
                "Un lancement serein repose sur une chorégraphie courte et répétée d'un client à l'autre plutôt que sur l'improvisation de dernière minute. À **J-1**, on vérifie la checklist de sûreté : suppression de tous les comptes de test, validation du SSO sur un compte opérateur réel, test chronométré du kill switch et du rollback en pré-production, et vérification que les alertes arrivent bien sur le bon canal avec lien vers le runbook.",
                "Le **Jour J**, l'ouverture se fait le matin (jamais un vendredi après-midi) sur la cohorte pilote de 3 à 5 opérateurs. Le FDE reste disponible en direct pendant les quatre premières heures pour observer les premiers dossiers réels, vérifier les traces OpenTelemetry et ajuster immédiatement un libellé confus ou un filtre manquant.",
                "À **J+7**, un point factuel de 20 minutes réunit opérateurs et sponsor autour du tableau de bord métier : adoption réelle face à la cible, top 3 des motifs de rejet ou de bascule manuelle, et décision explicite d'élargir la cohorte ou de corriger d'abord un irritant bloquant. Sans ce rituel hebdomadaire pendant les trois premières semaines, les micro-frictions s'accumulent en silence jusqu'au décrochage complet des utilisateurs et à l'abandon discret de l'outil au profit des anciens tableurs."
              ]
            }
          ],
          "callout": "Sans instrumentation métier en production, il est impossible de prouver la valeur à l'Exec lors du point de renouvellement.",
          "tools": ["t09", "t10", "t11", "t12", "t13", "t22"]
        },
        {
          "id": "f2_m4",
          "code": "F2.4",
          "title": "Retour plateforme vs dette assumée (Jour 3 — Après-midi)",
          "paragraphs": [
            "La boucle FDE ne se ferme jamais le jour de la mise en production : elle se ferme quand tout ce qui a été découvert, construit et contourné sur le terrain est trié, chiffré et capitalisé. Sans cette discipline de clôture, chaque nouveau client exige exactement le même effort d'ingénierie que le premier, la marge de l'éditeur se dégrade vers celle d'une ESN, et l'équipe terrain finit immobilisée dans la maintenance perpétuelle d'anciens comptes.",
            "Trente à quarante-cinq jours après l'ouverture pilote — une fois les métriques d'adoption stabilisées en production — le FDE mène un audit lucide de son déploiement pour arbitrer deux questions indissociables : qu'est-ce qui doit entrer dans le produit core, et qu'est-ce qui reste spécifique au client ?"
          ],
          "sections": [
            {
              "heading": "Bâtir un dossier de retour plateforme que le PM peut arbitrer",
              "paragraphs": [
                "Les Product Managers sont sollicités en permanence et doivent protéger leur roadmap contre les demandes isolées. Arriver en réunion avec un argument émotionnel (« le client X est furieux, il faut coder ça au prochain sprint ») échoue presque toujours — et c'est sain. Pour faire entrer une brique terrain dans le produit core, le FDE parle la langue de l'investissement produit : récurrence, coût évité et surface d'interface éprouvée.",
                "Un bon dossier de retour plateforme tient sur une page structurée autour de quatre faits vérifiables : (1) la récurrence mesurée (sur combien de comptes signés ou en pipe ce besoin exact réapparaît ?), (2) le coût chiffré de l'inaction (combien de jours FDE consommés sur ce déploiement et projetés sur les 12 prochains mois si la brique reste custom ?), (3) le contrat d'interface déjà validé sur des données réelles en production, et (4) les particularités locales explicitement laissées hors du core pour garder l'abstraction propre."
              ]
            },
            {
              "heading": "Assumer, isoler et chiffrer la dette custom",
              "paragraphs": [
                "Tout ce qui a été développé chez un client ne mérite pas d'entrer dans la plateforme. Un mapping de 12 codes analytiques hérités d'un ERP maison des années 1990 ou une règle de validation liée à un accord d'entreprise local polluerait le produit générique s'il y était intégré. L'erreur n'est pas de livrer ce code spécifique quand le wedge le justifie : l'erreur est de le dissimuler dans un dépôt privé sans propriétaire ni budget de maintenance.",
                "Chaque élément qui reste custom fait l'objet d'un ADR (Architecture Decision Record) court précisant : pourquoi il n'est pas généralisable, comment il est isolé à la périphérie du produit (fichier de configuration versionné, adaptateur externe, webhook) pour ne jamais bloquer les montées de version du core, son coût annuel estimé de maintien, et qui en assume la responsabilité après la passation."
              ]
            },
            {
              "heading": "Clôturer proprement la mission et organiser sa sortie",
              "paragraphs": [
                "Un héros ponctuel qui reste indispensable au client six mois après le lancement a échoué à rendre son système opérable. La sortie du FDE s'organise méthodiquement : transfert des runbooks à l'Engineering client et au Support éditeur avec un exercice réel de diagnostic et de rollback, partage des tableaux de bord d'adoption avec le TAM pour le suivi trimestriel, et validation écrite avec le sponsor Exec du passage en mode RUN.",
                "Ce rituel protège à la fois le client (qui ne dépend plus d'une personne unique) et l'éditeur (qui récupère sa capacité FDE pour ouvrir le prochain déploiement à moindre coût grâce aux briques capitalisées)."
              ],
              "example": {
                "title": "Tri de fin de mission — Exemple complet",
                "body": "Briques remontées dans le core : (1) connecteur SFTP idempotent avec quarantaine sur dérive de schéma et (2) module de masquage déterministe de RIB/PII avant appel LLM — récurrents sur 4 comptes industriels, 15 jours FDE économisés par nouveau client, contrats déjà validés en prod. Briques assumées en custom : mapping des 12 codes analytiques Filiale Est — isolé dans un fichier JSON versionné hors du code core, coût annuel estimé à 1 jour, transféré à l'IT client avec runbook validé."
              }
            },
            {
              "heading": "Structure d'un ADR de dette custom et revue produit trimestrielle",
              "paragraphs": [
                "Pour qu'aucun one-off ne devienne une bombe oubliée, chaque brique custom s'accompagne d'un ADR standardisé de vingt lignes comprenant : le contexte métier précis qui a imposé l'exception, les alternatives produit envisagées et pourquoi elles ne couvraient pas le besoin, le mécanisme d'isolation technique (aucune modification directe du code core, couplage uniquement par API publique ou fichier de configuration), le coût estimé de maintien annuel en jours-ingénieur, la date de réévaluation à 6 mois et le nom du propriétaire côté client ou support.",
                "Côté éditeur, la boucle de retour plateforme ne tient que si elle dispose d'un rituel dédié : une revue mensuelle ou trimestrielle réunissant Lead FDE, Product Management et Staff SWE Produit. On y examine trois sujets concrets : les frictions d'intégration qui ont coûté le plus de jours sur les derniers déploiements, les briques terrain déjà matures prêtes à être absorbées dans la roadmap du trimestre suivant, et les anciens scripts custom qui peuvent enfin être supprimés grâce aux nouvelles capacités natives du produit.",
                "Enfin, mesurez l'effet levier réel de cette discipline d'un trimestre à l'autre : le délai médian entre la signature d'un nouveau compte et sa première mise en production pilote doit baisser progressivement. Si le temps d'atterrissage du dixième client reste identique à celui du premier, le retour plateforme est resté théorique et la dette custom finira par absorber toute la marge de l'éditeur. C'est cette boucle de rétroaction disciplinée — et non le nombre de clients déployés dans l'urgence — qui transforme une équipe FDE en véritable accélérateur de valeur produit.",
                "Lors de la revue de clôture, l'ingénieur documente aussi les « faux bons généralisables » : des idées qui paraissaient universelles pendant le déploiement mais qui se sont révélées propres à l'organisation interne d'un seul client. Écarter explicitement ces fausses généralisations protège la simplicité du produit core autant que l'ajout des bonnes abstractions, et évite d'introduire des options de configuration inutilisées qui complexifient durablement l'interface, les tests automatisés et la maintenance de la plateforme."
              ]
            }
          ],
          "callout": "Pas de héros ponctuel : résoudre un problème client en silence sans capitaliser est une victoire locale et une défaite organisationnelle.",
          "tools": ["t10", "t21", "t22"]
        }
      ],
      "quiz": [
        {
          "id": "f2_q1",
          "question": "Un sponsor demande d'intégrer dès la V1 l'ERP, le CRM et le portail fournisseur pour avoir « une vue 360° ». L'équipe estime pouvoir tout coder en 5 semaines. Pourquoi est-ce probablement un mauvais wedge ?",
          "options": [
            "Parce qu'une vue 360° est techniquement impossible avec des APIs REST.",
            "Parce que chaque source supplémentaire multiplie les validations sécurité/IAM, les dérives de schéma et le blast radius, retardant la première boucle de valeur réelle bien au-delà du temps de code.",
            "Parce qu'un wedge ne doit jamais dépasser une seule API, quelle que soit la complexité métier.",
            "Parce que le CRM contient rarement des données utiles en entreprise."
          ],
          "answer": 1,
          "explanation": "En mission terrain, le goulot est rarement le temps de codage : ce sont les droits, les contrats de données, les exceptions métier et les approbations sécurité. Multiplier les sources en V1 détruit le délai jusqu'à la première mesure en prod."
        },
        {
          "id": "f2_q2",
          "question": "À J+10, vous découvrez que l'API ERP du client n'expose pas de RBAC par filiale : le compte technique permet de modifier les commandes de toutes les filiales. La date de lancement pilote est dans 6 jours. Quel arbitrage respecte la règle vitesse / sûreté ?",
          "options": [
            "Lancer quand même en écriture automatique en filtrant l'ID de filiale uniquement dans votre frontend, puis demander le RBAC à l'éditeur ERP pour la V2.",
            "Décaler le lancement de 4 mois jusqu'à ce que l'éditeur ERP développe un RBAC natif.",
            "Redécouper le wedge pour passer en mode lecture + proposition validée par un opérateur habilité (ou écriture isolée sur une file revue), tout en gardant la date pilote.",
            "Demander au client une décharge écrite par email pour dégager votre responsabilité en cas de modification croisée."
          ],
          "answer": 2,
          "explanation": "La sûreté gagne sur les droits et les actions irréversibles ; la vitesse gagne via un wedge plus petit. Un filtrage frontend n'est pas une barrière de sécurité, et une décharge email n'empêche pas un incident grave."
        },
        {
          "id": "f2_q3",
          "question": "Vous préparez un point de 15 minutes avec le VP Opérations (Exec) après un blocage d'une semaine avec l'équipe IAM cliente sur SAML. Quel format de message est le plus efficace ?",
          "options": [
            "Expliquer en détail la différence entre les assertions SAML 2.0 et les tokens OIDC pour démontrer que le retard vient de leur équipe.",
            "Présenter l'impact sur la date du pilote, l'option de contournement sûre déjà évaluée (cohorte restreinte), le risque résiduel et la décision précise demandée au VP pour débloquer le propriétaire IAM.",
            "Ne pas mentionner le blocage pour ne pas créer de tension politique entre l'IT et les Opérations, et absorber le retard en travaillant le week-end.",
            "Envoyer le lien du tableau Jira contenant les 14 tickets d'intégration en cours."
          ],
          "answer": 1,
          "explanation": "L'Exec n'a besoin ni d'architecture ni de blâme : résultat, délai, risque résiduel et décision attendue. Les blocages politiques sont traités comme des risques de delivery datés avec un propriétaire."
        },
        {
          "id": "f2_q4",
          "question": "Pendant le pilote, votre dashboard affiche 99,9 % de HTTP 200 et une latence P95 de 180 ms. Pourtant le responsable métier dit que « ça ne marche pas ». Quelle hypothèse vérifier en priorité ?",
          "options": [
            "Un problème de cache DNS sur le navigateur du responsable métier.",
            "Un écart entre métriques techniques et utilité opérationnelle : taux de rejet des suggestions, contournements manuels, ou cas limites métier non couverts qui rendent la sortie inutilisable.",
            "Une saturation CPU intermittente non visible sur la P95.",
            "Une mauvaise configuration du certificat TLS."
          ],
          "answer": 1,
          "explanation": "Un système peut être techniquement « vert » et opérationnellement inutile. Sans métriques métier (taux d'acceptation, reprises manuelles, exceptions), on pilote à l'aveugle."
        },
        {
          "id": "f2_q5",
          "question": "L'ERP client renvoie parfois un timeout après 30 secondes alors qu'il a bien créé la commande côté serveur. Votre worker relance automatiquement la requête POST. Quel risque majeur apparaît si l'intégration n'est pas idempotente ?",
          "options": [
            "Une légère hausse de la consommation mémoire du worker.",
            "La création de commandes ou factures en double dans le système de record, sans erreur visible dans les logs HTTP.",
            "Un blocage définitif du certificat SSO.",
            "Une baisse du taux de compression JSON."
          ],
          "answer": 1,
          "explanation": "Un retry sans clé d'idempotence (ou vérification d'état préalable) transforme un simple timeout réseau en corruption silencieuse du système de record."
        },
        {
          "id": "f2_q6",
          "question": "En entretien de découverte, un manager vous affirme : « Nos opérateurs passent 3 heures par jour à ressaisir des bons de livraison, et la base articles est fiable à 98 %. » Comment classer cette information avant de dimensionner le wedge ?",
          "options": [
            "Comme un fait acquis qui sert directement de baseline contractuelle.",
            "Comme une hypothèse déclarative à vérifier par observation directe de 2 ou 3 opérateurs et profilage SQL/DuckDB sur un échantillon réel de la base articles.",
            "Comme une donnée non pertinente puisqu'elle vient du management.",
            "Comme un prérequis légal à faire signer par le juridique."
          ],
          "answer": 1,
          "explanation": "Honnêteté calibrée : distinguer fait observé et hypothèse déclarative. Les chiffres managériaux surestiment presque toujours la propreté des données et simplifient les exceptions du workflow réel."
        },
        {
          "id": "f2_q7",
          "question": "Lors d'une intégration, le système source dépose un fichier quotidien à 6 h, utilisé par les équipes à 9 h. Un ingénieur client propose d'installer Debezium + Kafka pour « préparer l'avenir temps réel ». Quel arbitrage FDE recommander ?",
          "options": [
            "Accepter Kafka dès maintenant pour ne pas avoir à réécrire le pipeline plus tard.",
            "Choisir un batch quotidien idempotent avec contrôle de schéma et quarantaine, en nommant le trade-off : livraison 3 fois plus rapide, exploitation simple, et migration vers le stream uniquement si un besoin métier démontré apparaît.",
            "Construire le batch et Kafka en parallèle pour comparer les latences.",
            "Refuser le fichier quotidien et exiger une API GraphQL."
          ],
          "answer": 1,
          "explanation": "Choisir le plus simple qui tient les contraintes réelles. L'architecture « pour l'avenir » sans besoin métier prouvé augmente le délai, le risque opérationnel et le coût de passation."
        },
        {
          "id": "f2_q8",
          "question": "Un directeur informatique refuse de fournir un accès API tant que son équipe n'a pas audité votre architecture, mais ne donne aucune date de revue depuis 3 semaines. Comment traiter ce blocage ?",
          "options": [
            "Attendre patiemment : la sécurité et l'IT ont toujours le dernier mot et ne doivent pas être relancées.",
            "L'inscrire explicitement dans le tableau de risques partagé avec impact sur le jalon, propriétaire nommé côté client et proposition concrète (fiche blast radius + créneau de 45 min), puis remonter à l'Exec si non résolu à date.",
            "Utiliser des exports CSV manuels envoyés par email personnel pour contourner l'équipe IT.",
            "Demander à l'équipe commerciale de menacer le client de pénalités de retard."
          ],
          "answer": 1,
          "explanation": "Les blocages politiques ou organisationnels sont des risques de delivery. On ne les contourne jamais en violant la sécurité, et on ne les laisse pas pourrir en silence : on les rend visibles, datés et actionnables."
        },
        {
          "id": "f2_q9",
          "question": "Pourquoi le retour plateforme échoue-t-il le plus souvent après un déploiement client pourtant réussi ?",
          "options": [
            "Parce que les FDE n'ont pas le droit de lire le code du produit core.",
            "Parce que le FDE passe immédiatement au client suivant sans chiffrer la récurrence, le coût de maintenance custom évité ni proposer un contrat d'interface généralisable au PM.",
            "Parce que les PM refusent systématiquement toute idée qui vient du terrain.",
            "Parce qu'une fonctionnalité développée pour un premier client n'est jamais réutilisable."
          ],
          "answer": 1,
          "explanation": "Sans temps dédié à la synthèse chiffrée (récurrence sur N comptes, jours FDE consommés, interface propre), une demande terrain ressemble à un cas particulier isolé et reste en bas du backlog produit."
        },
        {
          "id": "f2_q10",
          "question": "Une automatisation est prête pour un premier déploiement pilote. Quel critère définit le mieux un vrai « kill switch » opérationnel ?",
          "options": [
            "La possibilité de faire un `git revert` et de relancer un pipeline CI/CD en 25 minutes.",
            "Un mécanisme immédiatement actionnable (feature flag / coupe-circuit) qui stoppe l'action automatique en quelques secondes sans perte de données et bascule proprement vers le mode manuel.",
            "Un bouton permettant d'éteindre complètement le serveur de base de données.",
            "Une alerte Slack envoyée lorsque le taux d'erreur dépasse 5 %."
          ],
          "answer": 1,
          "explanation": "Un `git revert` prend trop de temps sous incident et une alerte n'arrête pas l'hémorragie. Un vrai kill switch coupe l'effet de bord instantanément, préserve les données en quarantaine et laisse l'opérateur continuer en mode dégradé."
        }
      ],
      "caseStudy": {
        "type": "causal_audit",
        "title": "Exercice final F2 : Audit d'un déploiement raté & communication parties prenantes",
        "intro": "Contexte : Un outil de tri automatique de tickets logistiques a été déployé après 4 mois de travail. Après 10 jours en production, 85 % des opérateurs contournent l'outil et reviennent à leur tableur Excel. L'API ERP renvoie pourtant 99,8 % de HTTP 200. Remontez la chaîne de causalité, arbitrez la reprise et choisissez le bon message selon l'interlocuteur.",
        "steps": [
          {
            "id": "c1",
            "prompt": "1. Cause racine la plus probable de l'écart entre le 99,8 % de HTTP 200 et le rejet à 85 % par les opérateurs :",
            "options": [
              "Une latence réseau intermittente entre l'interface web et l'ERP.",
              "Le cadrage s'est appuyé sur le discours managérial sans observer le workflow réel : l'interface ne gère pas les exceptions terrain (commandes partielles) et les métriques ne mesuraient que la technique.",
              "Un manque de formation initiale de 2 jours des opérateurs à la prise en main de l'outil."
            ],
            "expected": 1,
            "explanation": "Un taux de HTTP 200 ne mesure jamais l'utilité métier. L'absence d'observation terrain lors de la découverte produit un outil inadapté aux cas réels ; former davantage sur un mauvais workflow ne corrige pas le problème."
          },
          {
            "id": "c2",
            "prompt": "2. Première action à mener dès le Jour 1 de la reprise :",
            "options": [
              "Lancer une refonte complète de l'architecture backend pendant 6 semaines pour supporter tous les cas limites de l'ERP.",
              "S'asseoir 3 heures avec 3 opérateurs réels, lister les 3 motifs de contournement majoritaires et activer un mécanisme d'abstention/reprise manuelle propre.",
              "Demander au directeur des opérations de rendre l'outil obligatoire et de fermer l'accès au fichier Excel partagé."
            ],
            "expected": 1,
            "explanation": "Retour immédiat au terrain. Comprendre les 3 irritants qui cassent la journée de l'opérateur permet de redécouper un wedge viable ; forcer l'usage d'un outil cassé détruit définitivement la confiance."
          },
          {
            "id": "c3",
            "prompt": "3. Quel objectif réaliste poser à l'Exec pour le jalon à 2 semaines ?",
            "options": [
              "Promettre 100 % d'automatisation sur tous les types de tickets grâce à un modèle IA plus puissant.",
              "Réduire le périmètre aux 2 typologies de tickets propres (60 % du volume), ajouter une piste d'audit et un fallback manuel, et viser >= 75 % d'adoption mesurée sur une cohorte pilote de 5 opérateurs.",
              "Suspendre toute métrique d'adoption pendant 1 mois le temps de stabiliser le produit."
            ],
            "expected": 1,
            "explanation": "Wedge étroit, métrique opérationnelle claire, cohorte pilote et garde-fous : c'est la seule manière crédible de restaurer la confiance."
          },
          {
            "id": "c4",
            "prompt": "4. « Traduire sans diluer » : quel message envoyer aux OPÉRATEURS avant la réouverture du pilote (par opposition à l'Exec ou à l'IT) ?",
            "options": [
              "Un résumé de la nouvelle architecture de files de messages et de la cible ROI trimestrielle validée avec la direction.",
              "Ce qui change concrètement dans leur journée dès lundi : quels 2 types de tickets sont pris en charge, comment basculer un cas complexe en manuel en 1 clic sans rien perdre, et qui contacter en cas d'anomalie.",
              "Un email rassurant indiquant que tous les bugs ont été corrigés et que l'outil est désormais fiable à 100 %."
            ],
            "expected": 1,
            "explanation": "Un opérateur n'a besoin ni de ROI Exec ni de promesses absolues : il a besoin de savoir ce qui change dans son workflow, ce qui peut encore casser et comment reprendre la main sans blocage."
          }
        ]
      }
    },
    {
      "id": "f3",
      "code": "Formation 3",
      "title": "Parcours complet — De zéro à FDE sénior",
      "subtitle": "12 semaines de maîtrise simulée en milieu dégradé, puis 4 preuves terrain pour valider la séniorité.",
      "duration": "12 semaines intensives + 6 à 18 mois terrain",
      "audience": "Ingénieurs logiciels confirmés (3+ ans en prod) en bascule vers le rôle FDE",
      "prerequisite": "Solide socle génie logiciel (APIs, données, mise en prod)",
      "modules": [
        {
          "id": "f3_m1",
          "code": "M1 (S1-S2)",
          "title": "Cadrage opérationnel et Wedge sous contrainte",
          "paragraphs": [
            "Un cahier des charges (RFP) de vingt pages est presque toujours un piège. Il a rarement été rédigé par les personnes qui exécutent le travail au quotidien : il empile des compromis politiques entre plusieurs directions, des solutions techniques prématurées (« déployer un agent autonome branché sur Kafka ») et des hypothèses jamais vérifiées sur la propreté des données. Un ingénieur qui répond docilement aux 120 exigences d'un RFP s'enferme presque toujours dans un projet tunnel de neuf mois qui finit rejeté par les opérateurs le jour de l'ouverture.",
            "Le premier réflexe d'un ingénieur déployé confirmé est de déconstruire le cahier des charges pour retrouver la décision métier élémentaire. Avant d'esquisser la moindre architecture ou de choisir un outil, six questions doivent recevoir une réponse observée sur le terrain : qui agit réellement au quotidien, sur quelles données, quelle décision est prise, quel est le coût asymétrique d'une erreur (faux positif vs faux négatif), dans quel délai la décision doit tomber, et quel est l'incentive réel de l'opérateur qui va utiliser le système."
          ],
          "sections": [
            {
              "heading": "Déconstruire un RFP en 48 heures : observation silencieuse et profilage brut",
              "paragraphs": [
                "Plutôt que d'enchaîner des ateliers de spécification théoriques pendant trois semaines, le FDE négocie deux accès concrets dès le Jour 1 : deux heures d'observation silencieuse derrière deux opérateurs en poste, et un export brut (non nettoyé, non filtré par l'IT) de 500 à 2 000 enregistrements réels. L'observation met en lumière les contournements invisibles dans les schémas officiels : les classeurs Excel locaux qui servent de table de correspondance, les validations informelles sur Teams ou Slack, et les cas d'exception que le management croit marginaux mais qui absorbent en réalité 30 % du temps de travail.",
                "L'export brut, inspecté en une heure avec DuckDB ou PostgreSQL, fournit la vérité statistique : taux de valeurs nulles sur les clés de jointure, taux de doublons, formats numériques et dates incohérents, champs texte libre utilisés comme fourre-tout et décalage réel de fraîcheur entre les systèmes. En quarante-huit heures, vous disposez d'une vision factuelle du terrain souvent plus précise que celle des auteurs du RFP."
              ]
            },
            {
              "heading": "Poser les trois chiffres non négociables avant la première ligne de code",
              "paragraphs": [
                "Un cadrage exploitable tient en une à deux pages de prose directe — jamais une présentation commerciale de quarante slides. Trois repères chiffrés doivent exister noir sur blanc avant tout développement : premièrement la **baseline** mesurée aujourd'hui (temps médian par dossier, taux d'erreur, volume quotidien, coût de reprise) ; deuxièmement le **seuil « assez bon pour déployer »** (le niveau minimal à partir duquel le pilote apporte un gain net sans dégrader le risque métier) ; troisièmement la **condition d'échec** (le signal qui prouverait au bout de deux semaines de pilote que notre hypothèse est fausse et qu'il faut recadrer ou arrêter).",
                "Chaque affirmation du cadrage porte un statut explicite : fait observé, inférence, hypothèse ou inconnu. Cette hygiène intellectuelle évite les malentendus coûteux. Si un inconnu bloque la conception (par exemple l'existence d'un contrôle d'accès par filiale sur l'API ERP), on pose une question unique et précise au propriétaire identifié ; sinon on avance avec une hypothèse écrite et le test concret qui l'invaliderait."
              ]
            },
            {
              "heading": "Tracer la ligne DEDANS / DEHORS et vérifier les incentives opérateurs",
              "paragraphs": [
                "Un wedge réussi isole une seule boucle complète de valeur livrable en deux à quatre semaines : entrée réelle, action ou suggestion vérifiable, mesure en production, itération. La colonne DEHORS est votre meilleure protection technique et politique : en nommant explicitement ce qui est exclu de la V1 (les quatre autres filiales, les écritures financières irréversibles, les intégrations secondaires), vous neutralisez le glissement de périmètre lorsqu'un sponsor enthousiaste réclame tout avant le comité de vendredi.",
                "Analysez systématiquement l'incentive de l'opérateur. Si votre outil réduit son temps de saisie de 30 % mais l'expose personnellement à des erreurs opaques qu'il ne peut ni vérifier ni corriger en un clic, il le contournera dès la première semaine. Un bon cadrage aligne simultanément le gain de temps quotidien de l'opérateur, la maîtrise du risque pour le RSSI et la preuve d'impact pour le sponsor Exec."
              ],
              "bullets": [
                "Système de record identifié explicitement : quelle base fait foi légalement et financièrement en cas de divergence ?",
                "Asymétrie d'erreur chiffrée : combien coûte un faux positif (erreur silencieuse) par rapport à un faux négatif (escalade manuelle) ?",
                "Propriétaire unique et date limite associés à chaque dépendance client (accès IAM, export ERP, constitution de la cohorte pilote)."
              ]
            },
            {
              "heading": "Conduire la revue de cadrage et obtenir le Go explicite",
              "paragraphs": [
                "Le cadrage ne reste jamais dans un dossier privé : il fait l'objet d'une revue de 30 minutes réunissant le sponsor métier, le responsable Engineering client et un représentant sécurité si des données sensibles sont touchées. L'objectif n'est pas d'obtenir un accord mou sur des intentions, mais une validation explicite sur quatre points : le périmètre DEDANS/DEHORS, la baseline et la métrique cible, les dépendances attendues côté client, et la date de revue pilote à S+3.",
                "Un bon test de maturité de votre cadrage consiste à vérifier si un autre ingénieur pourrait reprendre le dossier demain matin sans vous appeler : les sources de données sont nommées, le système de record est sans ambiguïté, les hypothèses non vérifiées portent une date de levée de doute et chaque blocage potentiel a un propriétaire unique. Si l'un de ces quatre éléments manque, le cadrage n'est pas terminé."
              ],
              "example": {
                "title": "Lab S2 — Recadrage d'un RFP de 20 pages en wedge de 3 semaines",
                "body": "Contexte : un groupe industriel publie un RFP demandant une plateforme groupe connectée à 4 ERP pour automatiser 100 % des rapprochements et paiements fournisseurs. Livrable attendu en 48 h : une note d'une page ramenant la V1 à un wedge de 3 semaines (1 filiale, 200 factures/jour, validation humaine > 5 000 EUR, zéro paiement automatique), une colonne DEHORS assumée, le profilage DuckDB sur 500 factures brutes (doublons, scans, nulls) et un tableau de 3 risques datés avec un propriétaire unique par risque."
              }
            }
          ],
          "callout": "Si un inconnu bloque le design, poser une question précise. Sinon avancer avec une hypothèse explicite et ce qui l'invaliderait.",
          "tools": ["t05", "t21", "t22"]
        },
        {
          "id": "f3_m2",
          "code": "M2 (S3-S5)",
          "title": "Intégration en milieu hostile",
          "paragraphs": [
            "En mission terrain, les systèmes d'information clients ne respectent presque jamais les contrats propres des manuels d'ingénierie. Les APIs sont mal documentées ou paginées par offset instable qui saute des lignes lors des insertions concurrentes, les rate limits non documentés renvoient du HTTP 500 au lieu de 429, les fuseaux horaires se mélangent entre UTC et heure locale, des données personnelles (PII) se glissent dans des champs « commentaires », et une mise à jour nocturne de l'ERP renomme silencieusement une colonne sans prévenir personne.",
            "L'ingénieur déployé conçoit donc des connecteurs défensifs. Son postulat opérationnel est invariable : toute source externe finira par mentir, ralentir, dupliquer ses événements ou changer de format. L'intégration doit absorber ces chocs sans jamais corrompre le système de record ni perdre silencieusement une donnée métier."
          ],
          "sections": [
            {
              "heading": "Explorer le réel avant de coder : Postman, Bruno, curl et payloads bruts",
              "paragraphs": [
                "La règle numéro un de l'intégration terrain est de ne jamais faire confiance à une documentation Swagger ou OpenAPI sans l'avoir confrontée à l'environnement réel du client. Dès le Jour 1 technique, on rejoue les appels critiques (authentification, pagination complète, filtres de date, cas d'erreur, reprise après timeout) avec curl, Bruno ou Postman sur les vraies données de pré-production.",
                "On mesure les temps de réponse réels, on repère les champs optionnels qui deviennent `null` ou changent de type (chaîne vs nombre), et on consigne les bizarreries dans un contrat d'interface versionné partagé avec l'Engineering client."
              ]
            },
            {
              "heading": "Contrats d'entrée, quarantaine et choix atomique vs partiel",
              "paragraphs": [
                "Avant la moindre transformation métier, toute donnée entrante passe par un contrat de schéma strict (OpenAPI, JSON Schema, Pydantic, Pandera ou Great Expectations) qui contrôle les types, la non-nullité des clés, les devises, les plages de montants et la cohérence des dates.",
                "Lorsqu'un lot de 10 000 lignes contient 15 lignes corrompues (date impossible, séparateur décimal inversé, montant multiplié par 100), deux comportements sont strictement interdits : inventer silencieusement une valeur de remplacement, ou avaler l'exception dans un bloc `try/except` muet. Le choix entre **quarantaine partielle** (les 9 985 lignes valides passent, les 15 invalides sont isolées avec lignage complet et alerte actionnable) et **rejet atomique** (tout le lot est bloqué avant écriture) dépend de la sémantique métier : dossiers indépendants -> quarantaine ; balance comptable ou écriture globale -> rejet atomique."
              ]
            },
            {
              "heading": "Idempotence, orchestrateurs durables et arbitrage batch vs stream",
              "paragraphs": [
                "Sur un réseau d'entreprise instable, un timeout HTTP au bout de 30 secondes ne prouve jamais que la requête a échoué : le serveur client a peut-être déjà créé la commande ou enregistré la facture. Toute écriture externe doit donc être idempotente, via une clé d'idempotence déterministe (ex. hash SHA-256 de la source + identifiant métier) ou une lecture préalable d'état. Les chaînes d'appels externes dépassant quelques secondes passent par une file ou un orchestrateur durable (SQS, Celery, Temporal) combinant backoff exponentiel avec jitter, timeouts bornés et dead-letter queue.",
                "Sur la cadence d'ingestion, le batch borné reste le choix par défaut tant que le temps réel n'apporte pas un gain métier démontré. Un batch horaire ou quotidien avec transformations SQL versionnées et testées (dbt) est plus simple à rejouer, à auditer et à transmettre à l'Engineering client qu'un bus streaming distribué. De même, on utilise un connecteur géré (Airbyte, Fivetran) pour les SaaS standards et un script Python court et idempotent pour les APIs legacy spécifiques."
              ]
            },
            {
              "heading": "Sécurité réelle dès le Jour 1 : rien qui « reste de la démo »",
              "paragraphs": [
                "La majorité des failles d'intégration naissent de raccourcis de prototype jamais nettoyés : secret laissé dans un fichier `.env`, compte de service doté de droits administrateur global, absence d'isolation entre filiales ou logs applicatifs qui impriment des payloads contenant des RIB ou des emails.",
                "Un connecteur déployable applique le moindre privilège dès le premier commit : stockage et rotation des secrets dans Vault ou AWS/GCP Secrets Manager, intégration précoce du SSO (OIDC / SAML 2.0 via Okta ou Entra ID), politiques d'autorisation centralisées et testées (OPA ou modèle RBAC/ABAC explicite), et journal d'audit horodaté expurgé de toute PII. Si un tunnel réseau (Tailscale, SSH, ngrok) est nécessaire en pré-production, il l'est uniquement avec accord sécurité écrit et démonté dès la fin du diagnostic."
              ],
              "example": {
                "title": "Lab S5 — Survie sur deux sources volontairement cassées",
                "body": "Le service doit synchroniser deux APIs clients simulant un milieu hostile réel : latence erratique (200 ms à 35 s), webhooks livrés en double, disparition soudaine d'une colonne, pic de 429 non documenté et montants mal formatés. Critères de réussite : zéro doublon créé dans la cible, zéro perte de donnée, isolement propre des lignes invalides en quarantaine et alerte claire identifiant la dérive de schéma sans fuite de PII dans les logs."
              }
            },
            {
              "heading": "Catalogue des pannes silencieuses à tester avant l'ouverture",
              "paragraphs": [
                "Les incidents les plus destructeurs en intégration ne lèvent aucune exception visible : ils laissent le pipeline tourner au vert tout en corrompant progressivement la donnée métier. Avant la mise en production, quatre modes de défaillance doivent être couverts par des tests automatisés :"
              ],
              "bullets": [
                "Dérive de pagination : lorsqu'une API paginée par `offset` reçoit de nouvelles lignes pendant l'extraction, des enregistrements sont sautés ou dupliqués. Solution : pagination par curseur ou fenêtre glissante avec déduplication idempotente sur la clé métier.",
                "Changement silencieux de fuseau horaire ou de locale : passage heure d'été/hiver ou bascule du séparateur décimal `,` vs `.` dans un export ERP. Solution : normalisation explicite en UTC et contrôle de bornes métier (ex. variation anormale de montant > 10x).",
                "Doublons de webhooks et désordre d'événements : un événement `updated` qui arrive avant `created`, ou deux fois de suite. Solution : table d'événements traités (idempotency store) et comparaison sur le numéro de version ou l'horodatage source.",
                "Fuite de PII dans les champs texte libre : numéro de carte, RIB ou email saisis par un opérateur dans un champ « commentaire ». Solution : filtrage déterministe (Presidio / regex) avant stockage de logs, analytics ou appel vers un service tiers, complété par des tests automatisés de non-régression sur des échantillons réels anonymisés."
              ]
            }
          ],
          "callout": "Un connecteur qui échoue silencieusement est pire qu'un connecteur qui s'arrête bruyamment : il corrompt la confiance métier.",
          "tools": ["t01", "t02", "t03", "t04", "t06", "t07", "t08", "t18", "t19", "t20"]
        },
        {
          "id": "f3_m3",
          "code": "M3 (S6-S7)",
          "title": "Design déployable et sûreté opérationnelle",
          "paragraphs": [
            "La frontière entre un prototype brillant et un système réellement opéré ne se voit jamais lors d'une démonstration : elle apparaît un vendredi à 17 h lorsqu'une dépendance externe ralentit, qu'un format de fichier dérive ou qu'un opérateur signale une anomalie sur un dossier prioritaire. Un design déployable reste volontairement minimal — aucun microservice superflu, aucune abstraction spéculative — mais doté de tous les garde-fous nécessaires pour encaisser une panne sans perdre de données ni rompre la confiance du client.",
            "L'architecture la plus simple qui tient les contraintes métier, sécurité et latence gagne toujours sur un montage sophistiqué que personne chez le client ne saura exploiter trois mois après votre départ."
          ],
          "sections": [
            {
              "heading": "SLO pragmatiques, traces de bout en bout et alertes sans bruit",
              "paragraphs": [
                "L'observabilité en mission FDE vise la vitesse de diagnostic, pas l'accumulation de tableaux de bord inutilisés. Avec OpenTelemetry, on propage un identifiant de corrélation unique de l'interface opérateur jusqu'au backend, aux appels LLM éventuels et aux APIs client, tout en filtrant strictement les PII et les secrets. Sentry capture les exceptions frontend et backend avec contexte reproductible pour voir immédiatement ce qui casse réellement dans la journée d'un opérateur.",
                "Dans Datadog ou Grafana/Prometheus, on définit trois à cinq SLO directement ancrés dans la promesse métier : fraîcheur maximale des données, taux d'ingestion propre, latence P95 des actions opérateurs et taux de rejet métier. Chaque alerte qui notifie un humain doit être actionnable et pointer vers une procédure précise dans un runbook : une alerte bruyante qui sonne cinq fois par jour sans action associée finit systématiquement en sourdine."
              ]
            },
            {
              "heading": "Déploiement progressif, kill switch et hygiène des feature flags",
              "paragraphs": [
                "Une automatisation ne s'ouvre jamais en « big bang » sur l'ensemble d'une entreprise. Le lancement suit une montée en charge contrôlée par feature flags (LaunchDarkly, Unleash ou table de configuration dynamique) : d'abord une cohorte pilote de 3 à 5 opérateurs sur 10 % du volume, puis élargissement conditionné par les métriques observées en production.",
                "Un vrai **kill switch** coupe l'automatisation ou l'écriture externe en quelques secondes sans nécessiter de redéploiement CI/CD, tout en routant proprement les dossiers entrants vers une file de reprise manuelle sans perte. À l'inverse des kill switches permanents voulus, chaque feature flag de déploiement doit porter une date d'expiration : laisser traîner des flags obsolètes pendant six mois double les chemins d'exécution à tester et crée des comportements imprévisibles lors des incidents."
              ]
            },
            {
              "heading": "Interfaces opérateurs résilientes : états vides, erreurs et piste d'audit",
              "paragraphs": [
                "La sûreté opérationnelle se joue autant dans l'interface utilisateur que dans le backend. Un opérateur qui rencontre un écran blanc, un spinner infini ou un message « Erreur 500 interne » perd confiance et revient définitivement à son tableur. L'interface doit gérer proprement les états vides, traduire les erreurs en français métier clair, afficher la source exacte de chaque valeur proposée et offrir une bascule manuelle propre.",
                "Toute action métier (validation, correction, rejet, bascule manuelle) est enregistrée dans un journal d'audit horodaté indiquant qui a agi, sur quel dossier, avec quelle valeur avant/après et quel motif. Cette piste d'audit rassure simultanément l'opérateur, le commissaire aux comptes et le RSSI."
              ]
            },
            {
              "heading": "Déploiement reproductible et rollback réellement testé",
              "paragraphs": [
                "Aucune modification manuelle en SSH sur un serveur de production (configuration drift) n'est tolérée : tout passe par des artefacts reproductibles et versionnés (Docker, Terraform, GitHub Actions), y compris dans un VPC ou un environnement on-premise client.",
                "Enfin, un rollback qui n'existe que dans un document Confluence n'existe pas. Avant l'ouverture pilote, l'équipe exécute réellement la procédure de retour arrière en pré-production et chronomètre le temps de reprise complet — schéma de base de données compris (migrations rétrocompatibles expand-and-contract)."
              ],
              "example": {
                "title": "Lab S7 — Mise en prod progressive sous injection de pannes",
                "body": "Scénario : ouverture d'une nouvelle règle de routage sur 10 % du trafic pilote. À T+15 min, injection en direct d'une corruption de payload amont menaçant de fausser les montants. Exercice chronométré : détection via alerte SLO, activation du kill switch en moins de 60 secondes, mise en quarantaine des dossiers impactés, message clair aux opérateurs sur la procédure manuelle, puis déploiement d'un correctif couvert par test de non-régression avant réouverture."
              }
            },
            {
              "heading": "Anatomie d'un runbook utile un vendredi à 17 h",
              "paragraphs": [
                "Un runbook de 40 pages n'est jamais lu en situation d'incident. Un runbook opérationnel tient en une à deux pages par composant critique et répond immédiatement à cinq questions dans l'ordre exact où l'ingénieur d'astreinte les rencontre : quel est le symptôme visible (alerte précise ou comportement opérateur) ? Quel est l'impact métier immédiat et faut-il activer le kill switch ? Quelles trois commandes ou requêtes permettent d'identifier la cause racine en moins de cinq minutes ? Quelle est la procédure exacte de contournement ou de rollback ? Qui prévenir (canal opérateur, Engineering client, RSSI si fuite suspectée) ?",
                "Pour valider la qualité d'un runbook, faites-le exécuter avant la passation par un ingénieur qui n'a pas écrit le code : chaque étape où il hésite ou doit vous poser une question orale révèle un angle mort à corriger immédiatement. C'est cette discipline qui garantit qu'un système survit au départ du FDE qui l'a construit.",
                "En complément du runbook, formalisez un budget d'erreur simple avec l'Engineering client : combien d'incidents mineurs ou de minutes d'indisponibilité tolère-t-on par mois avant de geler les nouvelles évolutions pour investir uniquement dans la fiabilité ? Sans ce contrat explicite, la pression pour livrer de nouvelles fonctionnalités finit toujours par passer devant la stabilisation, jusqu'au jour où une panne majeure bloque toute l'équipe métier pendant une journée entière et ruine des mois de confiance patiemment construite.",
                "Enfin, prévoyez dès le départ un exercice de simulation de panne trimestriel (game day léger de 30 minutes en pré-production) avec l'équipe qui héritera de l'exploitation : couper volontairement l'API source, vérifier le déclenchement de l'alerte, activer le kill switch, contrôler la reprise propre des dossiers mis en quarantaine et consigner les écarts de procédure directement dans le runbook partagé avant la fin de la séance de travail."
              ]
            }
          ],
          "callout": "Un rollback non testé avant la mise en production n'existe pas.",
          "tools": ["t09", "t10", "t11", "t12", "t13"]
        },
        {
          "id": "f3_m4",
          "code": "M4 (S8-S9)",
          "title": "IA, RAG et Agents sous contrôle",
          "paragraphs": [
            "Sur les projets d'intelligence artificielle, la discipline FDE consiste d'abord à résister au culte de la nouveauté : l'IA n'est déployée que lorsqu'elle bat de façon mesurable une approche déterministe sur une tâche bornée, évaluable et rentable en coût comme en latence. Si une expression régulière, un parseur structuré, une table de règles ou une requête SQL résout 95 % du problème de manière prévisible, introduire un LLM n'ajoute que de la variabilité, de la latence et une facture récurrente.",
            "Lorsque le langage naturel, les documents hétérogènes ou les cas flous justifient réellement un modèle, l'ingénierie commence par la mesure et les garde-fous — jamais par l'ajustement de prompts au jugé sur trois exemples favorables."
          ],
          "sections": [
            {
              "heading": "Eval avant prompt : construire un golden dataset et rejeter les benchmarks publics",
              "paragraphs": [
                "Un score public sur MMLU, GPQA ou un classement généraliste ne prouve strictement rien sur les factures scannées, les contrats fournisseurs ou les tickets support pleins d'acronymes internes d'un client réel. Avant de choisir un modèle ou d'optimiser le moindre prompt, le FDE constitue un **golden dataset** versionné de 50 à 150 cas issus de la vraie production client : cas nominaux, cas limites, documents dégradés et cas où le système doit explicitement s'abstenir.",
                "Chaque modification de prompt, de modèle ou de prétraitement est rejouée automatiquement en CI (Promptfoo, Pytest, Langfuse, Arize Phoenix ou Braintrust) avec suivi conjoint de la qualité, de la latence P95 et du coût par dossier. On mesure toujours une **baseline déterministe** simple en regard, pour vérifier que la complexité IA gagne réellement.",
                "Enfin, on rejette le fine-tuning tant qu'on n'a pas épuisé la qualité des données en entrée, le découpage (chunking), les outils déterministes et l'évaluation. Fine-tuner un modèle pour compenser un parseur PDF qui coupe les tableaux en deux crée du lock-in et un coût de maintenance élevé sans jamais réparer la cause racine."
              ]
            },
            {
              "heading": "RAG industriel : récupération mesurée, recherche hybride et ACL dures",
              "paragraphs": [
                "La phrase « on va mettre les documents dans un vector store » est un signal d'alerte immédiat. En entreprise, un système RAG fiable découple rigoureusement deux mesures : la qualité de la récupération (rappel et précision des passages ramenés) et la qualité de la génération (fidélité aux passages, citations exactes, taux d'hallucination).",
                "Sur des corpus métier riches en codes pièces, numéros de contrat, références réglementaires ou noms propres, la recherche purement vectorielle échoue régulièrement sur les correspondances exactes. La norme industrielle est la **recherche hybride** combinant BM25 lexical et vecteurs sémantiques, suivie d'un reranking léger lorsque le jeu d'eval prouve son gain.",
                "Sur le plan sécurité, les droits d'accès (ACL / RBAC) s'appliquent comme filtre dur au niveau de la requête de récupération dans l'index, jamais dans le prompt système (« ne révèle pas les documents RH »). Un RAG d'entreprise doit aussi afficher des citations vérifiables pointant vers le document source et savoir s'abstenir proprement lorsque la réponse n'existe pas dans les documents autorisés."
              ]
            },
            {
              "heading": "Agents bornés, résistance à l'injection et humain dans la boucle",
              "paragraphs": [
                "On ne déploie pas un agent autonome capable de choisir librement parmi dix outils là où un workflow déterministe contenant un ou deux appels LLM bornés suffit. Le workflow déterministe est plus rapide, moins cher, testable unitairement et auditable de bout en bout.",
                "Lorsqu'un agent est réellement justifié par l'incertitude du chemin d'exécution, il est strictement encadré : jeu d'outils minimal, permissions étroites en lecture seule par défaut, plafond dur d'itérations et de coût, traces complètes de chaque appel d'outil (Langfuse/OpenTelemetry), critère d'arrêt clair, et validation humaine obligatoire dès qu'une action est irréversible ou financièrement critique.",
                "Toute donnée externe entrant dans le contexte (email client, PDF fournisseur, page web) est traitée comme non fiable. La résistance à l'injection de prompt indirecte repose sur des contrôles déterministes hors du modèle (listes blanches d'actions, plafonds financiers, masquage PII via Presidio ou regex déterministes avant appel, et validation humaine), jamais sur la bonne volonté du prompt système."
              ],
              "example": {
                "title": "Lab S9 — Remplacer un prototype multi-agents fragile par un workflow évalué",
                "body": "Point de départ : un prototype multi-agents met 18 secondes à répondre, coûte 0,14 EUR par dossier, hallucine des remises sur 12 % des factures et ignore les droits par filiale. Refonte FDE en workflow hybride : masquage déterministe des RIB/PII + extraction structurée schématisée + recherche hybride BM25/vecteurs filtrée par ACL filiale + fallback manuel si confiance basse. Résultat mesuré sur un golden dataset de 100 dossiers réels : latence divisée par 4, coût divisé par 6, zéro fuite inter-filiales et zéro régression en CI."
              }
            },
            {
              "heading": "Grille de métriques d'évaluation IA avant passage en production",
              "paragraphs": [
                "Un système IA ne passe en production que lorsque cinq indicateurs mesurés sur les vraies données du client dépassent les seuils convenus au cadrage :"
              ],
              "bullets": [
                "Qualité de récupération (RAG) : rappel@k (le bon passage est-il dans les k résultats remontés ?) et zéro violation d'ACL sur un jeu de tests multi-utilisateurs.",
                "Fidélité et abstention : taux de réponses strictement étayées par une citation vérifiable et taux d'abstention propre lorsque l'information est absente du corpus autorisé.",
                "Précision métier sur champs critiques : taux d'erreur sur les montants, dates ou classifications comparé à la baseline déterministe et au seuil Go.",
                "Résistance adversariale : suite de tests d'injection de prompt (instructions cachées dans un PDF ou un email) vérifiant qu'aucun outil sensible n'est déclenché hors règles.",
                "Économie unitaire et latence : coût moyen par dossier traité et latence P95 compatibles avec le rythme de travail de l'opérateur et la marge cible du contrat.",
                "Dérive en production (drift) : échantillonnage hebdomadaire de 20 à 30 dossiers réels annotés avec un opérateur métier pour détecter si de nouveaux formats de documents, de nouveaux fournisseurs ou une mise à jour silencieuse du modèle fournisseur dégradent la qualité au fil des semaines. Une évaluation qui ne tourne qu'une fois avant le go-live devient obsolète en deux mois et laisse les erreurs s'installer sans alerte ni visibilité côté produit, exploitation ou direction métier jusqu'à la revue trimestrielle suivante, au risque de perdre la confiance des utilisateurs."
              ]
            }
          ],
          "callout": "Pas d'agent autonome là où un workflow déterministe avec un appel LLM borné suffit.",
          "tools": ["t14", "t15", "t16", "t17", "t20"]
        },
        {
          "id": "f3_m5",
          "code": "M5 (S10-S11)",
          "title": "Parties prenantes, arbitrages et retour plateforme",
          "paragraphs": [
            "À partir d'un certain niveau de maîtrise technique, la majorité des déploiements clients ne bloquent plus sur un bug ou un algorithme : ils bloquent sur des arbitrages non formulés, des inquiétudes légitimes du RSSI, un sponsor qui veut quadrupler le périmètre à trois jours du lancement, ou une friction chronique entre les urgences terrain et la roadmap produit. Un FDE sénior débloque ces situations par la rigueur factuelle et la clarté de sa communication.",
            "Savoir dire non sans casser la confiance suit toujours la même structure : recommandation d'abord, faits mesurés qui la justifient, trade-off nommé explicitement (délai, risque, coût, dette, lock-in), et alternative datée conditionnée à une métrique."
          ],
          "sections": [
            {
              "heading": "Nommer les trade-offs et bannir le « ça dépend » mou",
              "paragraphs": [
                "Répondre « ça dépend » en réunion devant un client ou un VP Engineering laisse l'interlocuteur dans le flou et donne l'impression d'un manque de conviction. Un ingénieur terrain nomme systématiquement l'axe de décision et son choix par défaut : « Si la priorité est d'ouvrir le pilote en trois semaines avec zéro risque d'exploitation, nous déployons un batch quotidien idempotent ; nous ne basculons sur du streaming temps réel que si le métier démontre un gain chiffré à descendre sous 15 minutes de fraîcheur. »",
                "La même discipline s'applique aux engagements : un FDE ne promet jamais à la place du client (délai de l'équipe IAM ou disponibilité des opérateurs pilotes) ni à la place de l'équipe Produit (date d'intégration dans la roadmap core). Chaque dépendance externe est inscrite noir sur blanc dans un tableau de risques partagé (Linear/Jira) avec un propriétaire unique et une date limite."
              ]
            },
            {
              "heading": "Traduire un même fait technique en quatre langages sans jamais le diluer",
              "paragraphs": [
                "Lors d'une mise en production ou d'un incident, la pire erreur est d'envoyer un compte rendu unique à tout le monde — ou pire, de cacher un incident au sponsor sous prétexte qu'il a été corrigé en deux heures. Un FDE adapte le format à la décision que chaque public doit prendre, tout en restant 100 % cohérent sur les faits :",
                "À l'**Opérateur**, il dit ce qui change dans sa journée, quels dossiers ont été touchés et comment reprendre la main en manuel. À l'**Engineering client**, il transmet les contrats d'interface, les logs de corrélation, les runbooks mis à jour et les prérequis attendus de leur côté. À **Security / Legal**, il fournit la fiche de blast radius, les preuves de masquage PII, les engagements ZDR et la piste d'audit. À l'**Exec**, il résume en quatre lignes l'impact métier, l'état du calendrier, le risque résiduel et la décision précise attendue."
              ]
            },
            {
              "heading": "Structurer la passation et le dossier de retour plateforme",
              "paragraphs": [
                "La sortie d'un compte se prépare dès la mi-parcours du pilote. Elle s'appuie sur des artefacts durables : ADR documentant les choix d'architecture et la dette custom assumée, runbooks exécutés au moins une fois par l'Engineering client et le Support éditeur, et tableaux de bord métier partagés avec le TAM.",
                "En parallèle, pour que l'apprentissage terrain enrichisse durablement le produit core, le FDE présente au Product Manager un dossier d'une page fondé sur des chiffres : récurrence observée sur plusieurs comptes signés ou en pipe, coût annuel en jours FDE évité si la brique entre dans le core, contrat d'interface déjà éprouvé en production et périmètre custom laissé dehors."
              ],
              "example": {
                "title": "Lab S11 — Trois arbitrages sous pression en direct",
                "body": "Mises en situation chronométrées : (1) un RSSI bloque le pilote à J-2 pour risque de fuite de RIB vers le LLM -> répondre sous 2 h par une fiche blast radius + masquage déterministe + ZDR + test sur échantillon anonymisé ; (2) un sponsor veut ajouter 4 filiales avant le comité de vendredi -> tenir le wedge de 1 filiale et proposer un jalon S+3 conditionné à < 1 % d'erreur ; (3) un PM refuse d'absorber un connecteur SFTP -> chiffrer la récurrence sur 4 comptes et les 15 jours FDE économisés par déploiement."
              }
            },
            {
              "heading": "Formulations concrètes pour les trois conversations les plus difficiles",
              "paragraphs": [
                "Sur le terrain, la différence entre un blocage qui s'envenime et un arbitrage accepté tient souvent à la précision de la formulation. Voici trois structures éprouvées qui appliquent la règle « recommandation d'abord, puis faits, puis trade-off » :"
              ],
              "bullets": [
                "Dire non à un sponsor Exec qui élargit le périmètre : « Je recommande de maintenir vendredi le pilote sur la Filiale Est seule avec validation humaine > 5 000 EUR. Ouvrir les 4 autres filiales cette semaine expose à des droits IAM non audités et repousserait la preuve de valeur de 3 semaines. Si la précision reste > 99 % pendant 10 jours, nous ouvrons les 4 filiales à S+3 sur un calendrier sécurisé. »",
                "Débloquer un RSSI prudent sans passer en force : « Vous avez raison de bloquer tant que des RIB peuvent transiter vers le modèle. Voici notre proposition vérifiable cet après-midi : masquage déterministe avant appel LLM, engagement contractuel ZDR, filtrage RBAC par filiale et jeu de 20 PDF anonymisés à auditer ensemble demain à 10 h. »",
                "Arbitrer avec un PM sceptique sur un retour plateforme : « Je ne demande pas d'absorber le mapping spécifique de ce client — il reste custom et isolé. En revanche, le mécanisme de quarantaine SFTP revient sur 4 comptes signés et nous coûte 15 jours FDE par déploiement. Voici l'interface qui tourne en prod depuis 45 jours : si le core l'intègre au trimestre prochain, on récupère 60 jours d'ingénierie terrain. »",
                "Gérer un retard dépendant d'une équipe cliente sans créer de conflit : « Le connecteur est prêt et validé en pré-production de notre côté. L'ouverture pilote reste conditionnée à la création du groupe Entra ID par l'équipe IAM. Si le provisionnement intervient après jeudi 16 h, le jalon pilote glissera mécaniquement d'une semaine ; souhaitez-vous que nous escaladions ensemble ce point auprès de la direction IT pour protéger la date de lancement convenue ? »"
              ]
            }
          ],
          "callout": "Ne jamais dire « ça dépend » sans nommer l'axe de décision et votre choix par défaut.",
          "tools": ["t10", "t21", "t22"]
        },
        {
          "id": "f3_m6",
          "code": "Phase B (M4-M18)",
          "title": "Passage au niveau Sénior : les 4 preuves terrain",
          "paragraphs": [
            "Aucune formation théorique, aucun QCM à 100 % ni aucune simulation en laboratoire ne fabrique un ingénieur déployé sénior. Les douze semaines de Phase A vous amènent à l'autonomie technique et méthodologique sur un déploiement complexe en milieu dégradé. La séniorité réelle se construit et se vérifie ensuite sur le terrain, entre le 4e et le 18e mois, face à de vrais utilisateurs pressés, de vraies pannes de production et de vrais arbitrages politiques.",
            "Ces quatre preuves observables dépassent largement le buzzword « FDE » : elles caractérisent tout ingénieur sénior capable de livrer un système durable dans un environnement client complexe, quel que soit son intitulé sur le contrat de travail (FDE, Staff Implementation Engineer ou Principal Solutions Architect)."
          ],
          "sections": [
            {
              "heading": "Les quatre preuves observables qui valident la séniorité",
              "paragraphs": [
                "Pour éviter les promotions à l'ancienneté ou à l'aisance orale, la Phase B repose sur quatre preuves concrètes adossées à des artefacts vérifiables (métriques de production, ADR, post-mortem, PR mergée dans le core) :"
              ],
              "bullets": [
                "Preuve 1 — Wedge adopté durablement : avoir cadré, intégré et livré seul un wedge de bout en bout jusqu'à une adoption mesurée sur de vrais opérateurs au-delà de 30 à 60 jours, avec baseline documentée avant/après.",
                "Preuve 2 — Recadrage assumé face à un Exec : avoir arrêté, réduit ou redécoupé un projet mal engagé en convainquant un sponsor Exec à partir de faits mesurés, de risques datés et d'une alternative viable — sans casser la relation commerciale.",
                "Preuve 3 — Incident prod maîtrisé de bout en bout : avoir géré un incident réel en production (activation du kill switch ou rollback, zéro perte de données, communication adaptée aux 4 publics), puis mené un post-mortem honnête suivi d'un durcissement durable.",
                "Preuve 4 — Capitalisation produit core : avoir fait entrer au moins une brique terrain dans le produit core avec l'équipe SWE Produit, en chiffrant la récurrence multi-comptes et le coût de maintenance custom évité."
              ]
            },
            {
              "heading": "Tenir un journal d'arbitrages pour accélérer la progression",
              "paragraphs": [
                "Deux ingénieurs qui passent douze mois sur le terrain ne progressent pas à la même vitesse. Celui qui enchaîne les urgences sans recul répète les mêmes erreurs sur trois comptes successifs. Celui qui tient un journal court à la fin de chaque mission — baseline au Jour 1, hypothèses invalidées, compromis techniques assumés, blocages politiques rencontrés, et ce qui tournait encore six mois après la passation — accumule en un an des réflexes qui prennent autrement cinq ans.",
                "Ce journal sert aussi de base objective lors des revues de progression : on ne juge plus un ingénieur à son volume de code ni à son charisme en réunion, mais à l'impact mesuré de ses déploiements et à l'effet levier qu'il a créé pour le reste de la plateforme."
              ]
            },
            {
              "heading": "Préparer la suite : Staff FDE, Produit ou Engineering",
              "paragraphs": [
                "Un ingénieur ayant validé ces quatre preuves dispose d'une rare polyvalence terrain-produit. Il peut évoluer vers un rôle Staff/Principal FDE pour structurer les déploiements les plus critiques et encadrer les nouveaux arrivants, basculer vers le cœur Engineering Produit avec une connaissance aiguë des vrais problèmes clients, ou prendre des responsabilités Product / Engineering Management ancrées dans la réalité d'exploitation."
              ],
              "example": {
                "title": "Revue de passage Sénior — Ce qu'un comité vérifie concrètement",
                "body": "Le candidat présente un dossier factuel de 3 pages : (1) un graphique d'adoption à J+60 face à la baseline initiale, (2) un email ou ADR montrant un redécoupage de périmètre accepté par un Exec ou un RSSI, (3) un post-mortem d'incident prod avec mesures préventives vérifiées, et (4) le lien vers la PR ou spécification core issue du terrain avec le nombre de comptes bénéficiaires."
              }
            },
            {
              "heading": "Les quatre pièges qui empêchent un FDE autonome de devenir Sénior",
              "paragraphs": [
                "Entre le 4e et le 18e mois sur le terrain, beaucoup d'ingénieurs très compétents techniquement plafonnent au niveau « Autonome » sans franchir le cap Sénior. Les quatre freins les plus fréquents ne sont pas des lacunes de code, mais des réflexes de posture :"
              ],
              "bullets": [
                "Le syndrome du pompier héroïque : sauver chaque semaine la production d'un client par des interventions nocturnes au lieu d'éliminer la cause racine, d'automatiser la quarantaine et de former l'équipe cliente à opérer sans lui.",
                "L'évitement du conflit constructif : dire oui à une demande hors périmètre pour préserver une ambiance cordiale en réunion, puis découvrir trois semaines plus tard que la sécurité ou la qualité de données bloque tout le lancement.",
                "L'oubli de la mesure métier : livrer techniquement dans les temps mais négliger d'instrumenter la baseline et l'adoption, ce qui laisse le sponsor sans argument chiffré lors du comité de renouvellement.",
                "La déconnexion avec le produit core : considérer son déploiement comme une île indépendante et ne jamais prendre la demi-journée nécessaire pour formaliser un retour plateforme chiffré. Un FDE sénior se reconnaît à ce qu'il rend chaque déploiement suivant plus simple et plus sûr que le précédent."
              ]
            },
            {
              "heading": "Grille d'auto-évaluation trimestrielle en Phase B",
              "paragraphs": [
                "Tous les trois mois, évaluez objectivement votre avancée sur vos missions en cours à l'aide de quatre questions sans complaisance : combien de systèmes que j'ai mis en production il y a plus de 60 jours tournent aujourd'hui sans que personne ne m'appelle ? Quelle est la dernière décision difficile où j'ai réduit un périmètre ou refusé un raccourci sécurité face à une forte pression calendrier ? Si je quitte ce compte vendredi prochain, l'Engineering client et le Support disposent-ils de tous les runbooks et accès pour opérer sereinement ? Quelle brique concrète de mon travail terrain a fait gagner du temps à un autre FDE ce trimestre ?",
                "Ces quatre réponses donnent une mesure honnête de votre maturité réelle — bien plus fiable que n'importe quel titre sur un organigramme. Si une de ces quatre cases reste vide pendant deux trimestres consécutifs, choisissez délibérément votre prochaine mission pour combler ce manque précis plutôt que d'accumuler des déploiements confortables qui ne vous font plus progresser."
              ]
            }
          ],
          "callout": "La séniorité n'est ni un titre à la mode ni une ancienneté : c'est la capacité prouvée à protéger la valeur client et la plateforme sous pression réelle.",
          "tools": ["t10", "t21", "t22"]
        }
      ],
      "quiz": [
        {
          "id": "f3_q1",
          "question": "Un prototype d'extraction de clauses contractuelles par LLM semble « très bon » sur 8 contrats tests, mais échoue de façon imprévisible dès qu'on modifie le prompt pour corriger un cas limite. Quelle est la première action structurelle à mener ?",
          "options": [
            "Passer immédiatement à un modèle frontier plus grand pour réduire la sensibilité au prompt.",
            "Constituer un jeu d'évaluation versionné (golden dataset) tiré de cas réels incluant les cas limites et une baseline déterministe, puis mesurer chaque changement automatiquement.",
            "Fine-tuner un modèle open-source sur 500 clauses générées synthétiquement par un autre LLM.",
            "Ajouter une seconde passe LLM chargée de relire la première avant d'afficher la sortie."
          ],
          "answer": 1,
          "explanation": "Sans eval reproductible sur données réelles, chaque ajustement de prompt crée des régressions invisibles. Changer de modèle ou fine-tuner avant d'avoir un jeu d'eval revient à optimiser à l'aveugle."
        },
        {
          "id": "f3_q2",
          "question": "Un client veut déployer un assistant RAG sur son SharePoint interne (RH, Finance, Support). Le prototype indexe tous les documents dans une base vectorielle unique avec un bon rappel. Quel défaut bloque impérativement la mise en production ?",
          "options": [
            "L'absence de fine-tuning du modèle d'embeddings sur le vocabulaire interne.",
            "L'absence de filtrage strict des droits d'accès (ACL) au moment de la récupération : un agent Support pourrait recevoir des extraits de dossiers RH ou Finance.",
            "Le fait que SharePoint utilise des fichiers Word plutôt que du Markdown pur.",
            "La latence de l'indexation initiale qui dépasse 10 minutes."
          ],
          "answer": 1,
          "explanation": "Dans un RAG d'entreprise, la sécurité ne se règle pas dans le prompt (« ne révèle pas les docs RH ») : les ACL doivent être appliquées comme filtre dur au niveau de la requête de récupération."
        },
        {
          "id": "f3_q3",
          "question": "Sur un RAG technique cherchant des procédures maintenance, les utilisateurs tapent souvent des codes pièces exacts (ex. « AX-4092-B »). La recherche purement vectorielle renvoie des documents voisins mais rate la bonne fiche. Quelle correction privilégier en premier ?",
          "options": [
            "Doubler la dimension des vecteurs d'embeddings.",
            "Mettre en place une recherche hybride (BM25 lexical + vecteurs) avec reranking et mesurer séparément le rappel de récupération avant de toucher au prompt.",
            "Augmenter la température du LLM pour qu'il explore plus d'hypothèses.",
            "Remplacer le RAG par un fine-tuning sur l'ensemble des fiches techniques."
          ],
          "answer": 1,
          "explanation": "Les embeddings sémantiques sont notoirement faibles sur les identifiants exacts, références produit et codes d'erreur. La recherche hybride (lexicale + vectorielle) et la mesure séparée du retrieval résolvent ce cas simplement."
        },
        {
          "id": "f3_q4",
          "question": "Votre équipe hésite entre un agent autonome capable d'enchaîner librement 8 outils et un workflow déterministe en 4 étapes dont une seule appelle un LLM pour classifier une intention. Le processus métier est connu et audité. Que choisir ?",
          "options": [
            "L'agent autonome, car il s'adaptera mieux si le client change son processus dans 6 mois.",
            "Le workflow déterministe avec appel LLM borné : plus testable, moins coûteux, latence prévisible et surface d'erreur maîtrisée.",
            "Un système multi-agents (un agent planificateur + un agent exécuteur) pour séparer les responsabilités.",
            "Aucun LLM du tout, même si des règles déterministes échouent sur 40 % des textes libres."
          ],
          "answer": 1,
          "explanation": "Pas d'agent là où un workflow suffit. Réserver le LLM à la sous-tâche floue (classification/extraction) et garder le contrôle du flux en code déterministe maximise la fiabilité et l'auditabilité."
        },
        {
          "id": "f3_q5",
          "question": "Un agent IA traite des emails clients entrants (contenu non fiable) et dispose d'un outil pour déclencher un remboursement jusqu'à 500 EUR. Quel risque spécifique doit dicter le design des permissions ?",
          "options": [
            "La consommation excessive de tokens si l'email est long.",
            "L'injection de prompt indirecte : un email malveillant peut pousser l'agent à déclencher un remboursement non légitime si l'outil est appelable sans garde-fou déterministe ni validation humaine.",
            "Le fait que l'email soit rédigé dans une autre langue.",
            "La mise en veille du conteneur Docker la nuit."
          ],
          "answer": 1,
          "explanation": "Toute entrée externe (email, PDF, page web) est non fiable. Sur une action financière irréversible, la résistance à l'injection repose sur des permissions minimales, des règles déterministes hors LLM et un humain dans la boucle."
        },
        {
          "id": "f3_q6",
          "question": "Un fournisseur de modèles publie un benchmark public montrant +12 % sur MMLU par rapport à votre modèle actuel. L'équipe client veut basculer en production dès demain. Quelle réponse FDE est attendue ?",
          "options": [
            "Basculer immédiatement : +12 % sur un benchmark reconnu garantit un gain équivalent en prod.",
            "Rejeter les benchmarks publics comme preuve : faire tourner le nouveau modèle sur votre golden dataset client, comparer qualité, latence, coût et régressions avant toute bascule progressive.",
            "Rester sur l'ancien modèle pendant 1 an par principe de précaution.",
            "Basculer uniquement sur 100 % du trafic de nuit pour tester en conditions réelles."
          ],
          "answer": 1,
          "explanation": "Les benchmarks publics ne prédisent pas le comportement sur les données sales et les formats spécifiques d'un client. L'eval interne décide, puis le déploiement progressif confirme."
        },
        {
          "id": "f3_q7",
          "question": "Un connecteur quotidien ingère 10 000 lignes depuis un ERP client. Un matin, 15 lignes contiennent un format de date invalide. Quel comportement d'ingestion est le plus sain en production ?",
          "options": [
            "Convertir les dates invalides à la date du jour pour ne pas bloquer le batch.",
            "Laisser les 9 985 lignes valides passer si elles sont indépendantes, isoler les 15 lignes en quarantaine avec alerte actionnable et lignage, ou stopper le lot entier si l'intégrité globale (ex. balance comptable) l'exige.",
            "Ignorer silencieusement les 15 lignes dans un `try/except` pour éviter d'inquiéter les opérateurs.",
            "Tout relancer en boucle toutes les 5 minutes jusqu'à ce que l'ERP renvoie un fichier propre."
          ],
          "answer": 1,
          "explanation": "Ne jamais inventer de données ni avaler silencieusement une erreur. La stratégie (quarantaine partielle vs rejet atomique) dépend de la cohérence métier, toujours accompagnée d'une alerte actionnable."
        },
        {
          "id": "f3_q8",
          "question": "Un client demande de fine-tuner un LLM pour améliorer la pertinence des réponses sur ses contrats. L'analyse montre que 70 % des erreurs actuelles viennent de chunks mal découpés qui coupent les tableaux de prix en deux. Que faire ?",
          "options": [
            "Lancer le fine-tuning en parallèle de la correction du chunking pour gagner du temps.",
            "Refuser le fine-tuning à ce stade : corriger d'abord l'extraction/chunking et les outils de récupération, puis remesurer sur l'eval ; le fine-tuning ne vient qu'après avoir épuisé contexte, outils et evals.",
            "Passer à un modèle avec une fenêtre de contexte de 1 million de tokens et tout envoyer sans retrieval.",
            "Accepter le fine-tuning car il améliore toujours la lecture de tableaux."
          ],
          "answer": 1,
          "explanation": "Le fine-tuning ne répare jamais un mauvais pipeline de données ou de récupération. Il ajoute un coût de maintenance et de lock-in élevé alors que la cause racine est dans le prétraitement."
        },
        {
          "id": "f3_q9",
          "question": "Votre équipe a déployé un feature flag pour une nouvelle règle métier il y a 4 mois. Le déploiement est stable à 100 % depuis 3 mois. Pourquoi ce flag restant pose-t-il un problème opérationnel ?",
          "options": [
            "Aucun problème : il vaut mieux garder tous les feature flags indéfiniment au cas où.",
            "Il crée du code mort, double les chemins d'exécution à tester et finit par rendre le comportement du système imprévisible lors des futurs incidents.",
            "Il augmente fortement la facture réseau de l'application.",
            "Il empêche le chiffrement TLS."
          ],
          "answer": 1,
          "explanation": "Un feature flag de déploiement doit avoir une date d'expiration (contrairement à un kill switch permanent voulu). Les flags oubliés sont une source classique d'incidents en prod."
        },
        {
          "id": "f3_q10",
          "question": "Un incident prod provoque 35 minutes d'indisponibilité de la synchronisation CRM sans perte de données. Qui doit recevoir le détail du post-mortem technique, les contrats de retry et le runbook mis à jour ?",
          "options": [
            "Le CEO client, pour prouver la transparence technique totale.",
            "L'Engineering client (qui opère les interfaces et la reprise), tandis que l'Exec reçoit l'impact métier, la confirmation zéro perte de données et l'action préventive datée.",
            "Les opérateurs métier, afin qu'ils comprennent les codes d'erreur HTTP.",
            "Personne en externe : le post-mortem doit rester strictement interne."
          ],
          "answer": 1,
          "explanation": "Traduire sans diluer : chaque partie prenante reçoit le niveau de détail qui lui permet d'agir (contrats/runbooks pour l'Engineering client ; impact et plan de prévention pour l'Exec ; procédure de reprise pour les Opérateurs)."
        },
        {
          "id": "f3_q11",
          "question": "Un PM refuse d'intégrer votre connecteur ERP terrain dans le produit core, invoquant une roadmap saturée. Quel dossier a le plus de chances de faire basculer la décision au trimestre suivant ?",
          "options": [
            "Une escalade hiérarchique immédiate auprès du VP Engineering pour imposer le merge.",
            "Un dossier factuel : 3 comptes signés ou en pipe touchés, coût chiffré en jours FDE de maintien custom sur 12 mois, contrat d'interface déjà éprouvé en prod et plan de migration clair.",
            "Un prototype complet mergé dans une branche du core pour montrer que « c'est déjà presque fini ».",
            "Une compilation d'emails montrant l'insatisfaction du sponsor du premier client."
          ],
          "answer": 1,
          "explanation": "Un PM arbitre des coûts d'opportunité. Chiffrer la récurrence multi-comptes et le coût de maintenance évité transforme une douleur locale en investissement plateforme rationnel."
        },
        {
          "id": "f3_q12",
          "question": "Un ingénieur termine les 12 semaines de formation intensive avec 95 % aux QCM et un capstone parfait. Peut-on le considérer « FDE Sénior » ?",
          "options": [
            "Oui, les simulations en milieu dégradé couvrent l'ensemble des compétences attendues.",
            "Non : il est prêt pour une autonomie encadrée, mais la séniorité ne se valide qu'en Phase B par des preuves terrain observables (wedge adopté, redécoupage face à un Exec, incident prod maîtrisé, brique remontée dans le core).",
            "Oui, à condition qu'il ait au moins 5 ans d'ancienneté en développement backend.",
            "Non, tant qu'il n'a pas obtenu une certification cloud constructeur."
          ],
          "answer": 1,
          "explanation": "La maîtrise en laboratoire ne remplace jamais l'épreuve de la production réelle, des arbitrages sous pression politique et de la capitalisation vers la plateforme."
        }
      ],
      "caseStudy": {
        "type": "capstone",
        "title": "Capstone S12 : Simulation de déploiement en 5 actes",
        "intro": "Vous déployez un système d'aide à la validation de factures fournisseurs chez un groupe industriel (wedge initial : 1 filiale, 200 factures/jour, validation humaine obligatoire au-dessus de 5 000 EUR). Cinq crises terrain surviennent coup sur coup : périmètre, sécurité, incident de données, dérive IA et communication multi-parties prenantes. Arbitrez chaque acte.",
        "acts": [
          {
            "id": "act1",
            "day": "Acte 1 — Jour 3 : Changement de périmètre",
            "situation": "Le sponsor Exec, enthousiasmé par les premiers tests, demande par email d'inclure 4 autres filiales et le paiement automatique immédiat avant le comité de vendredi.",
            "options": [
              "Accepter pour montrer de la réactivité et travailler de nuit afin de livrer les 4 filiales.",
              "Répondre avec un arbitrage clair : tenir le wedge de vendredi sur 1 filiale avec validation humaine pour prouver la fiabilité, et proposer un jalon chiffré (S+3) pour les 4 filiales une fois le taux d'erreur validé sous 1 %.",
              "Accepter uniquement les 4 filiales sans paiement automatique, même si leurs ERP et droits IAM n'ont pas encore été audités."
            ],
            "expected": 1,
            "explanation": "Dire non sans bloquer la relation : protéger la sûreté sur les actions irréversibles (paiement) et les sources non auditées, tenir la preuve de valeur vendredi, et conditionner la phase 2 à une métrique."
          },
          {
            "id": "act2",
            "day": "Acte 2 — Jour 4 : Blocage RSSI",
            "situation": "Le RSSI bloque la mise en production : il découvre que les PDF contiennent des RIB et craint une rétention non maîtrisée par le fournisseur LLM.",
            "options": [
              "Ajouter dans le prompt système l'instruction stricte d'ignorer les RIB et de ne jamais les mémoriser.",
              "Produire sous 2 h une fiche de blast radius : masquage déterministe PII/RIB avant appel LLM (extraction déterministe des champs sensibles), zéro rétention contractuelle (ZDR), journal d'audit et validation conjointe sur un échantillon anonymisé.",
              "Remonter au sponsor Exec que le RSSI bloque le planning afin qu'il impose une dérogation temporaire."
            ],
            "expected": 1,
            "explanation": "Une instruction dans un prompt n'est pas une barrière de sécurité, et contourner le RSSI crée une bombe à retardement. On réduit concrètement la surface d'exposition et on valide sur preuves."
          },
          {
            "id": "act3",
            "day": "Acte 3 — Jour 5 : Incident de données en production",
            "situation": "Deux heures après l'ouverture pilote, l'ERP client pousse un export où le séparateur décimal passe de « . » à « , ». 18 factures sont rejetées et 2 risquent un montant multiplié par 100.",
            "options": [
              "Déployer un hotfix rapide sur le parseur pendant que l'ingestion continue de tourner pour ne pas accumuler de retard.",
              "Activer immédiatement le kill switch sur l'ingestion automatique, isoler les 20 factures en quarantaine, prévenir les opérateurs avec procédure de reprise manuelle, puis ajouter un test de validation de schéma + contrôle de cohérence montant avant réouverture.",
              "Supprimer les 20 factures de la file et demander à l'ERP de renvoyer l'export du lendemain."
            ],
            "expected": 1,
            "explanation": "Zéro perte de données, arrêt propre via kill switch, communication immédiate aux opérateurs, puis durcissement par test de non-régression avant réactivation."
          },
          {
            "id": "act4",
            "day": "Acte 4 — Semaine 3 : Dérive IA & RAG sans ACL",
            "situation": "L'équipe data cliente propose d'ajouter un assistant RAG sur tous les contrats fournisseurs du groupe pour aider à vérifier les remises, et veut fine-tuner un modèle maison car le taux d'extraction sur les barèmes est à 78 %.",
            "options": [
              "Valider le fine-tuning et indexer tous les contrats du groupe dans un vector store commun pour livrer vite.",
              "Bloquer le fine-tuning et le vector store global : diagnostiquer d'abord les 22 % d'erreurs sur un golden dataset réel (extraction de tableaux/chunking + recherche hybride), et imposer le filtrage ACL par filiale avant toute indexation contractuelle.",
              "Refuser toute brique RAG par principe et demander aux opérateurs de vérifier les barèmes à la main pour toujours."
            ],
            "expected": 1,
            "explanation": "Épuiser données, chunking, recherche hybride et eval avant tout fine-tuning, et ne jamais indexer des contrats sensibles sans filtrage ACL strict au retrieval."
          },
          {
            "id": "act5",
            "day": "Acte 5 — Semaine 4 : Traduire l'incident aux 4 parties prenantes",
            "situation": "Après la résolution de l'incident séparateur décimal (Acte 3), vous devez informer le sponsor Exec, le RSSI, l'Engineering client et les Opérateurs. Quelle stratégie de communication respecte « traduire sans diluer » ?",
            "options": [
              "Envoyer le même post-mortem technique complet (logs, regex, stacktraces) aux 4 publics pour garantir une transparence identique.",
              "Adapter 4 synthèses cohérentes sur les mêmes faits : impact/délai/mesure préventive à l'Exec (sans architecture), confirmation zéro fuite/audit au RSSI, contrat de schéma/runbook à l'Engineering client, et procédure de reprise/statut des 20 factures aux Opérateurs.",
              "Informer uniquement l'Engineering client et les Opérateurs : l'incident ayant été contenu en 2 heures, inutile d'inquiéter l'Exec et le RSSI."
            ],
            "expected": 1,
            "explanation": "Un même fait, zéro dissimulation, mais quatre langages actionnables adaptés à la décision que chaque interlocuteur doit prendre."
          }
        ]
      }
    }
  ],
  "tools": [
    {
      "id": "t01",
      "name": "Postman / Bruno / curl",
      "category": "Intégration & API",
      "role": "Explorer, rejouer et documenter des APIs client mal documentées avant d'écrire la moindre ligne de connecteur.",
      "when": "Dès le Jour 1 de découverte technique pour tester authentification, pagination, rate limits, encodage et codes d'erreur réels.",
      "pitfall": "Se fier à une documentation Swagger ou un PDF d'architecture périmé au lieu de vérifier les payloads réels sur l'environnement client.",
      "guide": [
        {
          "heading": "Mise en œuvre terrain",
          "paragraphs": [
            "Sur une intégration réelle, la documentation fournie par l'éditeur tiers ou l'IT cliente reflète rarement le comportement exact de la production. Dès la réception des premiers identifiants de pré-production, le FDE lance une campagne systématique avec curl ou Bruno sur les cinq endpoints critiques du wedge : renouvellement de jeton OAuth/API key, lecture paginée sur plusieurs pages, filtrage incrémental par date de modification, écriture d'un objet test et provocation volontaire d'erreurs (champ manquant, ressource inexistante, rafale d'appels).",
            "Chaque réponse brute est sauvegardée (après anonymisation de toute PII) comme référence contractuelle. Cette demi-journée d'exploration révèle immédiatement les pièges cachés : un champ `amount` renvoyé tantôt comme nombre tantôt comme chaîne avec virgule, une pagination par offset qui saute des enregistrements lors d'écritures concurrentes, ou un pare-feu client qui coupe silencieusement les connexions au-delà de 30 secondes."
          ]
        },
        {
          "heading": "Arbitrages & choix de l'outil",
          "paragraphs": [
            "Choisissez `curl` pour les diagnostics rapides sur serveur distant, les preuves reproductibles à coller dans un ticket avec l'Engineering client et les scripts de santé dans les runbooks. Préférez **Bruno** (open-source, collections stockées en fichiers texte dans Git, zéro synchronisation cloud forcée) dès que le client impose des règles strictes de confidentialité interdisant d'envoyer des schémas ou en-têtes vers le cloud Postman.",
            "Postman reste pertinent uniquement si l'équipe cliente partage déjà une collection existante et que la gouvernance sécurité autorise l'outil en mode local ou entreprise."
          ]
        },
        {
          "heading": "Garde-fous & critères de passation",
          "paragraphs": [
            "Ne commitez jamais de jetons, mots de passe ou payloads contenant des données clients réelles dans une collection partagée : utilisez des variables d'environnement locales ignorées par Git et un jeu de requêtes anonymisées. Avant la passation, la collection Bruno ou le recueil de commandes `curl` est rattaché au runbook afin que le Support ou l'Engineering client puisse diagnostiquer en deux minutes si une panne vient du connecteur ou de l'API source."
          ],
          "bullets": [
            "Mesurer systématiquement la latence P50 et P95 réelle ainsi que le comportement au-delà du quota (HTTP 429 vs 500).",
            "Capturer au moins trois exemples de payloads réels par endpoint pour alimenter directement les tests de schéma (Pydantic / JSON Schema).",
            "Vérifier explicitement les fuseaux horaires (UTC vs heure locale serveur) sur tous les filtres `updated_since`."
          ]
        }
      ]
    },
    {
      "id": "t02",
      "name": "OpenAPI / JSON Schema / Pydantic",
      "category": "Intégration & API",
      "role": "Verrouiller les contrats d'interface aux frontières du système et valider strictement les données entrantes et sortantes.",
      "when": "À chaque frontière avec un système client (API, webhook, export fichier, sortie structurée LLM) pour isoler immédiatement les dérives de schéma.",
      "pitfall": "Laisser passer des champs optionnels non typés ou des coercitions implicites qui corrompent silencieusement un calcul financier en aval.",
      "guide": [
        {
          "heading": "Mise en œuvre terrain",
          "paragraphs": [
            "Dans un déploiement FDE, le contrat d'interface est la première ligne de défense contre la dérive silencieuse. Plutôt que de parcourir un dictionnaire JSON avec des `.get()` permissifs qui masquent la disparition d'une colonne, on modélise explicitement chaque payload entrant avec Pydantic (Python), Zod (TypeScript) ou un JSON Schema versionné. Toute donnée qui ne satisfait pas les types, les bornes métier (montant positif, devise ISO-4217, date valide) ou les clés obligatoires est rejetée avant d'atteindre la base de données ou le système de record.",
            "En sortie, publier une spécification OpenAPI générée depuis le code constitue le contrat opérationnel partagé avec l'Engineering client : cela élimine les malentendus sur les codes d'erreur, les clés d'idempotence attendues dans les en-têtes HTTP et les champs dépréciés."
          ]
        },
        {
          "heading": "Arbitrages & choix de l'outil",
          "paragraphs": [
            "Utilisez **Pydantic v2** (en mode strict sur les champs critiques pour éviter qu'une chaîne `'12,50'` ou un booléen ne soit converti à tort) pour la validation applicative et les sorties structurées d'appels LLM. Utilisez **JSON Schema** lorsque le contrat doit être consommé dans plusieurs langages ou validé dans un pipeline CI partagé avec le client. Utilisez **OpenAPI 3.1** dès que vous exposez ou documentez des endpoints HTTP destinés à être repris par l'équipe cliente.",
            "L'arbitrage clé concerne les champs inconnus envoyés par la source : en réception d'un ERP externe qui ajoute souvent de nouveaux champs sans prévenir, configurez `extra='ignore'` (avec journalisation d'alerte sur l'apparition de nouvelles clés) pour ne pas casser l'ingestion sur un ajout bénin, tout en restant strict sur les champs requis par votre logique métier."
          ]
        },
        {
          "heading": "Garde-fous & critères de passation",
          "paragraphs": [
            "Une erreur de validation ne doit jamais se traduire par un crash opaque ni par un silence : elle doit produire un rapport structuré précisant l'identifiant du dossier, le champ fautif, la valeur reçue (expurgée de PII) et la règle violée, puis router l'enregistrement vers la file de quarantaine.",
            "Lors de la passation, les modèles de schéma versionnés et leurs tests unitaires sur payloads réels anonymisés deviennent la spécification vivante du connecteur."
          ],
          "bullets": [
            "Désactiver les conversions implicites dangereuses sur les montants, dates et identifiants.",
            "Versionner chaque rupture de contrat (`/v1/`, champ `schema_version`) pour permettre des migrations sans coupure.",
            "Ajouter systématiquement un test de non-régression dès qu'une anomalie de schéma est observée en production."
          ]
        }
      ]
    },
    {
      "id": "t03",
      "name": "Temporal / Celery / SQS",
      "category": "Intégration & API",
      "role": "Orchestrer des traitements asynchrones et des workflows durables avec retries contrôlés, dead-letter queues et reprise sur panne.",
      "when": "Dès qu'une chaîne d'appels externes dépasse quelques secondes, touche plusieurs systèmes instables ou nécessite des reprises sur plusieurs heures.",
      "pitfall": "Enchaîner des appels HTTP synchrones dans une requête web sans timeout borné, sans file de reprise ni clé d'idempotence.",
      "guide": [
        {
          "heading": "Mise en œuvre terrain",
          "paragraphs": [
            "Une intégration client combine presque toujours des étapes aux latences imprévisibles : téléchargement d'un PDF lourd, masquage PII, appel LLM, rapprochement ERP et notification opérateur. Exécuter cette chaîne dans un contrôleur HTTP synchrone provoque des timeouts navigateur, des états partiellement écrits et des doublons quand l'utilisateur clique deux fois.",
            "Passer par une file ou un orchestrateur durable découple l'accusé de réception de l'exécution réelle. Chaque étape est bornée par un timeout explicite, protégée par une politique de retry avec backoff exponentiel et jitter, et isolée sur une clé d'idempotence. Lorsqu'un message échoue après N tentatives (par exemple une erreur 400 de données invalides), il bascule automatiquement dans une Dead-Letter Queue (DLQ) inspectable et rejouable sans bloquer le reste du flux."
          ]
        },
        {
          "heading": "Arbitrages & choix de l'outil",
          "paragraphs": [
            "Choisissez **AWS SQS** (ou Cloud Tasks / RabbitMQ) pour le cas le plus courant : tâches unitaires indépendantes, infrastructure minimale, coût quasi nul et zéro serveur d'orchestration à maintenir chez le client. Choisissez **Celery** uniquement si le socle Python existant dispose déjà d'un broker Redis/RabbitMQ opéré et que les workflows restent simples.",
            "Réservez **Temporal** aux workflows longs et multi-étapes (validations humaines asynchrones sur plusieurs jours, compensations saga entre trois systèmes, besoin d'historique d'exécution complet auditable). Ne déployez jamais un cluster Temporal auto-hébergé pour un wedge simple qui tient sur une file SQS et une table PostgreSQL : la complexité d'exploitation retomberait sur l'Engineering client."
          ]
        },
        {
          "heading": "Garde-fous & critères de passation",
          "paragraphs": [
            "Une file sans surveillance de la DLQ est un trou noir de données : configurez une alerte dès que la DLQ dépasse zéro message sur un flux critique ou que l'âge du plus vieux message dépasse le SLO de fraîcheur. Distinguez toujours les erreurs transitoires (timeout réseau, HTTP 429/503 -> retry) des erreurs permanentes (HTTP 400/422, violation de schéma -> quarantaine immédiate sans épuiser 10 retries inutiles).",
            "Pour la passation, documentez dans le runbook la commande exacte pour inspecter un message en DLQ, corriger la cause et relancer un rejeu ciblé."
          ],
          "bullets": [
            "Garantir l'idempotence de chaque worker : un message livré deux fois (at-least-once) doit produire le même état final.",
            "Borner la concurrence (prefetch / rate limit) pour ne pas saturer l'ERP client avec un pic de reprise.",
            "Journaliser un identifiant de corrélation unique sur chaque étape afin de suivre un dossier de bout en bout."
          ]
        }
      ]
    },
    {
      "id": "t04",
      "name": "ngrok / Tailscale / SSH Tunneling",
      "category": "Intégration & API",
      "role": "Tester des webhooks entrants et diagnostiquer des flux réseau en environnement cloisonné sous contrôle sécurité.",
      "when": "En phase de cadrage ou de débogage d'intégration sur environnement de pré-production dûment autorisé par l'IT cliente.",
      "pitfall": "Oublier un tunnel ouvert sur un poste développeur ou l'utiliser pour contourner la politique pare-feu du RSSI.",
      "guide": [
        {
          "heading": "Mise en œuvre terrain",
          "paragraphs": [
            "En phase de démarrage, de nombreux blocages techniques tiennent à des détails réseau : un ERP client situé dans un VPC privé ne peut pas pousser ses webhooks vers votre machine locale, ou une règle de pare-feu filtre silencieusement les paquets sortants. Les tunnels contrôlés permettent de diagnostiquer rapidement ces échanges en environnement de pré-production sans attendre trois semaines d'ouverture de flux définitifs.",
            "L'usage concret consiste à inspecter les en-têtes exacts des webhooks (notamment les signatures HMAC, les IP sources et le format du corps brut), à vérifier le comportement des retries en cas de réponse HTTP 500 simulée, puis à remplacer immédiatement le tunnel temporaire par l'architecture réseau validée pour la production (PrivateLink, VPN IPSec, bastion ou IP fixe en liste blanche)."
          ]
        },
        {
          "heading": "Arbitrages & choix de l'outil",
          "paragraphs": [
            "Privilégiez le **SSH Tunneling** via un bastion déjà approuvé par l'IT cliente : aucun binaire tiers à faire valider, traçabilité native dans les journaux bastion et fermeture automatique à la déconnexion. Utilisez **Tailscale** lorsque le client autorise un réseau maillé WireGuard chiffré de bout en bout avec ACL par identité SSO et journalisation des connexions (utile pour des déploiements on-premise ou edge en usine).",
            "Limitez **ngrok** strictement aux tests de webhooks avec données factices ou anonymisées sur un environnement sandbox autorisé : de nombreux RSSI bloquent par défaut les domaines de tunneling publics en raison du risque d'exfiltration."
          ]
        },
        {
          "heading": "Garde-fous & critères de passation",
          "paragraphs": [
            "La règle d'or d'un FDE est l'interdiction absolue du « shadow IT réseau ». Un tunnel ne sert jamais à contourner un refus du RSSI : il est demandé explicitement, borné dans le temps (par exemple 48 heures en pré-production), protégé par authentification et limité à des données non sensibles.",
            "Rien de ce qui a servi au diagnostic ne doit survivre en production : avant l'ouverture pilote, la checklist vérifie qu'aucun tunnel de développement n'est actif et que l'intégralité du trafic passe par la topologie réseau documentée et validée."
          ],
          "bullets": [
            "Obtenir un accord écrit (ticket ou email) de l'équipe sécurité/réseau avant d'ouvrir un tunnel vers un environnement client.",
            "Ne jamais faire transiter de données de production contenant des PII via un service de tunnel public.",
            "Démonter et révoquer immédiatement les clés ou sessions temporaires dès la fin de la phase de diagnostic."
          ]
        }
      ]
    },
    {
      "id": "t05",
      "name": "DuckDB / SQL (PostgreSQL)",
      "category": "Données & Qualité",
      "role": "Profiler en quelques minutes des exports bruts et sales (CSV, Parquet, JSON) pour établir une baseline chiffrée irréfutable.",
      "when": "Dès la réception du tout premier échantillon de données client (Jour 1–2) pour quantifier doublons, nulls, anomalies et volumes réels.",
      "pitfall": "Construire un pipeline d'ingestion ou un modèle IA avant d'avoir compté les valeurs nulles, les clés orphelines et les doublons dans la source.",
      "guide": [
        {
          "heading": "Mise en œuvre terrain",
          "paragraphs": [
            "Le profilage SQL est l'arme la plus rentable des 48 premières heures d'une mission FDE. Dès que le client dépose un export brut de 50 000 lignes (CSV mal encodé, JSON imbriqué ou fichiers Parquet), **DuckDB** permet de l'interroger directement sur disque sans monter de serveur ni écrire de script d'import complexe. En trente minutes de requêtes exploratoires, vous connaissez la vérité terrain : distribution des volumes par filiale, taux de valeurs nulles sur chaque clé de jointure, proportion de doublons exacts ou approchants, valeurs aberrantes (montants négatifs, dates en 1900 ou 2099) et encodages cassés.",
            "Ce diagnostic transforme immédiatement la posture du FDE en réunion de cadrage : au lieu de débattre d'opinions (« notre base est propre à 95 % »), vous présentez un tableau factuel de cinq lignes montrant que 4,2 % des factures sont des doublons de relance et que 11 % des bons de commande n'ont pas de code fournisseur normalisé."
          ]
        },
        {
          "heading": "Arbitrages & choix de l'outil",
          "paragraphs": [
            "Utilisez **DuckDB** en exploration locale, en prototypage analytique et pour les scripts de profilage reproductibles (fichiers SQL versionnés dans le dépôt) : zéro infrastructure, vitesse analytique remarquable sur plusieurs millions de lignes, lecture native de CSV/JSON/Parquet/Excel.",
            "Passez sur **PostgreSQL** dès qu'il s'agit d'un état opérationnel partagé en production : transactions ACID, verrouillage fin, tables d'idempotence, files de quarantaine, journaux d'audit et accès concurrents par l'application opérateur. Un duo PostgreSQL (prod) + DuckDB (profilage/audit ad hoc) couvre 90 % des besoins FDE sans ajouter de data warehouse lourd."
          ]
        },
        {
          "heading": "Garde-fous & critères de passation",
          "paragraphs": [
            "Travaillez toujours sur un répertoire chiffré dédié au client et appliquez la politique de rétention convenue : les échantillons bruts utilisés pour établir la baseline doivent être purgés dès que le cadrage est validé, ou anonymisés pour alimenter les tests automatisés.",
            "Conservez vos requêtes SQL de profilage dans le dépôt du projet : elles serviront de base aux premiers contrôles qualité automatisés en production et permettront de comparer facilement la qualité des données à J+30."
          ],
          "bullets": [
            "Toujours exécuter cinq requêtes systématiques sur un nouvel export : volumétrie, unicité des clés, taux de nulls par colonne, bornes min/max/percentiles et intégrité référentielle entre tables.",
            "Vérifier l'encodage (UTF-8 vs Latin-1/Windows-1252) et les séparateurs décimaux avant toute agrégation financière.",
            "Ne jamais modifier le fichier source à la main : toute règle de nettoyage doit être écrite en SQL reproductible."
          ]
        }
      ]
    },
    {
      "id": "t06",
      "name": "dbt (data build tool)",
      "category": "Données & Qualité",
      "role": "Structurer des transformations SQL versionnées, testées automatiquement (unicité, non-nullité, intégrité) et dotées d'un lignage auditable.",
      "when": "Dès que plusieurs tables sources doivent être nettoyées, normalisées et jointes pour alimenter une interface opérateur ou un tableau de bord métier.",
      "pitfall": "Empiler des requêtes SQL ad hoc non testées directement dans le code applicatif ou dans des vues manuelles sans versionning.",
      "guide": [
        {
          "heading": "Mise en œuvre terrain",
          "paragraphs": [
            "Lorsqu'un wedge croise deux ou trois sources (par exemple factures PDF extraites, bons de commande SAP et référentiel fournisseurs), la tentation est forte d'écrire des jointures complexes directement dans le backend applicatif. Au bout de trois semaines, plus personne ne sait où est calculée la règle métier, et une modification mineure casse le tableau de bord Exec.",
            "**dbt** impose une architecture en couches lisible : `staging` (renommage, typage, normalisation UTC et devises sans logique métier), `intermediate` (déduplication, rapprochements, règles de gestion explicites) et `marts` (tables finales propres consommées par l'application ou Grafana/Datadog). Chaque modèle est versionné dans Git, documenté et protégé par des tests déclaratifs (`unique`, `not_null`, `relationships`, `accepted_values`) qui tournent automatiquement après chaque rafraîchissement."
          ]
        },
        {
          "heading": "Arbitrages & choix de l'outil",
          "paragraphs": [
            "Adoptez **dbt Core** (open-source, exécuté dans GitHub Actions, un cron Docker ou un worker) dès que vous dépassez 5 à 8 transformations SQL interdépendantes ou qu'une équipe data cliente reprendra la main. Il fonctionne aussi bien sur PostgreSQL et DuckDB que sur Snowflake ou BigQuery.",
            "En revanche, n'introduisez pas dbt pour un connecteur simple qui ne fait qu'une seule requête SQL d'insertion : le coût d'un projet dbt supplémentaire ne se justifie que lorsque la complexité des transformations et le besoin de lignage/tests compensent la mise en place initiale."
          ]
        },
        {
          "heading": "Garde-fous & critères de passation",
          "paragraphs": [
            "Ne mélangez jamais la logique de nettoyage technique (typage, fuseaux) et les règles métier spécifiques à un client dans le même modèle SQL : séparez-les clairement pour isoler la dette custom et faciliter le retour vers le produit core. Configurez les tests critiques en sévérité `error` (qui bloque la publication vers la table finale) et les contrôles informatifs en `warn`.",
            "Le graphe de lignage généré par dbt (`dbt docs`) est un excellent support de passation : l'Engineering client comprend en cinq minutes d'où vient chaque indicateur affiché dans le produit."
          ],
          "bullets": [
            "Tester systématiquement l'unicité de la clé primaire sur chaque modèle final pour détecter immédiatement les explosions de jointures (fan-out).",
            "Contrôler la fraîcheur des sources (`dbt source freshness`) afin d'alerter si l'export ERP du matin n'est jamais arrivé.",
            "Privilégier des modèles incrémentaux idempotents uniquement lorsque le recalcul complet dépasse le budget temps ou coût."
          ]
        }
      ]
    },
    {
      "id": "t07",
      "name": "Great Expectations / Soda / Pandera",
      "category": "Données & Qualité",
      "role": "Poser des contrats de qualité de données automatisés avec mise en quarantaine contrôlée en cas de dérive ou d'anomalie.",
      "when": "En entrée de tout pipeline alimenté par un ERP, un CRM, un partenaire externe ou des fichiers déposés manuellement par des humains.",
      "pitfall": "Multiplier 40 règles mineures générant des alertes quotidiennes non actionnables jusqu'à ce que l'équipe mette le canal en sourdine.",
      "guide": [
        {
          "heading": "Mise en œuvre terrain",
          "paragraphs": [
            "Même après un nettoyage initial réussi, les données clients dérivent inévitablement : un nouveau comptable change le format d'un fichier Excel, une filiale ajoute une devise non prévue ou un batch ERP arrive vide suite à un verrou base de données. Les outils de contrats qualité permettent d'automatiser la garde à l'entrée du pipeline.",
            "Concrètement, on pose un petit jeu de règles critiques qui reflètent les vrais risques métier : présence des colonnes obligatoires, volumétrie minimale attendue (détecter un fichier vide ou tronqué à 10 % du volume habituel), taux de valeurs nulles sous un plafond strict, bornes plausibles sur les montants et respect des énumérations métier. Chaque lot est évalué avant d'écraser les données de production, et les lignes fautives sont routées en quarantaine avec le motif exact de rejet."
          ]
        },
        {
          "heading": "Arbitrages & choix de l'outil",
          "paragraphs": [
            "Choisissez **Pandera** lorsque votre pipeline d'ingestion est écrit en Python (Pandas / Polars) : ultra-léger, zéro infrastructure externe, syntaxe proche de Pydantic, idéal pour valider et séparer proprement lignes valides et lignes en quarantaine dans un script borné.",
            "Choisissez **Soda Core** lorsque vous souhaitez des vérifications déclaratives YAML directement sur SQL/PostgreSQL/Snowflake, faciles à lire par des analystes ou l'Engineering client. Réservez **Great Expectations** aux organisations qui l'opèrent déjà comme standard d'entreprise : sa configuration est plus lourde et souvent surdimensionnée pour un premier wedge de trois semaines."
          ]
        },
        {
          "heading": "Garde-fous & critères de passation",
          "paragraphs": [
            "La discipline essentielle est la sobriété des règles : mieux vaut 6 règles critiques dont chaque alerte déclenche une action immédiate que 45 règles cosmétiques que personne ne regarde. Séparez strictement les contrôles bloquants (intégrité financière, rupture de schéma) des contrôles d'observation (évolution statistique progressive).",
            "Pour la passation, chaque règle bloquante doit être reliée à une entrée du runbook indiquant qui contacter côté client pour corriger la source et comment rejouer la quarantaine."
          ],
          "bullets": [
            "Toujours inclure une règle de volumétrie (ex. alerte si le lot quotidien varie de plus de ±50 % par rapport à la médiane sur 14 jours).",
            "Décider explicitement par flux entre quarantaine ligne à ligne et rejet atomique du lot entier.",
            "Conserver l'historique des échecs de contrats qualité pour objectiver la dette de données auprès du sponsor client."
          ]
        }
      ]
    },
    {
      "id": "t08",
      "name": "Airbyte / Fivetran / Scripts Python bornés",
      "category": "Données & Qualité",
      "role": "Ingérer de façon fiable des sources standards (connecteurs gérés) ou des systèmes legacy spécifiques (scripts idempotents simples).",
      "when": "Choisir un connecteur géré pour un SaaS standard (Salesforce, HubSpot, Zendesk) et un script Python court pour une API maison ou un SFTP spécifique.",
      "pitfall": "Recoder à la main un connecteur Salesforce complet ou, à l'inverse, tordre un outil d'ingestion générique pour l'adapter à une API legacy atypique.",
      "guide": [
        {
          "heading": "Mise en œuvre terrain",
          "paragraphs": [
            "L'ingestion de données est un terrain où les FDE perdent facilement des semaines par mauvais choix d'outillage. Face à un SaaS standard très répandu (Salesforce, HubSpot, Stripe, Jira), la complexité cachée — pagination par curseur, gestion des suppressions logiques, limites de débit dynamiques, schémas d'objets personnalisés — a déjà été résolue par les connecteurs gérés. Les réécrire à la main consomme un temps précieux sans aucune différenciation métier.",
            "À l'inverse, face à un ERP maison exposé en SOAP, un dépôt SFTP de fichiers CSV à en-têtes variables ou une API interne sans pagination standard, tenter de forcer un connecteur générique crée une boîte noire impossible à déboguer. Un script Python borné de 150 à 300 lignes — typé, idempotent, couvert par des tests sur payloads réels et conteneurisé — est alors nettement plus rapide à livrer, plus fiable et plus facile à maintenir."
          ]
        },
        {
          "heading": "Arbitrages & choix de l'outil",
          "paragraphs": [
            "Choisissez **Fivetran** si le client dispose déjà d'une licence ou accepte un SaaS managé externe (coût récurrent plus élevé mais zéro maintenance d'infrastructure et SLA solide). Choisissez **Airbyte** (self-hosted ou cloud) si les données doivent impérativement rester dans le VPC client et que plusieurs connecteurs standards sont nécessaires.",
            "Choisissez un **script Python borné** dès que la source est unique, legacy, soumise à des règles de masquage PII strictes avant stockage, ou lorsqu'un seul connecteur suffit pour le wedge (inutile de déployer un cluster Kubernetes Airbyte pour télécharger un fichier SFTP par matin)."
          ]
        },
        {
          "heading": "Garde-fous & critères de passation",
          "paragraphs": [
            "Quel que soit l'outil retenu, ne stockez jamais de logique métier complexe dans la couche d'ingestion : son seul rôle est d'amener les données brutes de manière fiable, horodatée et idempotente dans une zone de réception (`raw`), en conservant la traçabilité du lot (`ingested_at`, `source_file`).",
            "Évaluez dès la fin du wedge si le connecteur écrit en Python réapparaît sur d'autres comptes : si oui, préparez sa généralisation vers le produit core ; sinon, documentez clairement son périmètre custom et sa procédure de reprise."
          ],
          "bullets": [
            "Implémenter une gestion propre des checkpoints (`last_synced_cursor`) avec fenêtre de recouvrement (lookback) pour ne rater aucune mise à jour tardive.",
            "Vérifier l'impact sur les quotas API du client afin de ne pas bloquer leurs autres applications internes.",
            "Instrumenter systématiquement le nombre de lignes lues, insérées, mises à jour et mises en quarantaine à chaque exécution."
          ]
        }
      ]
    },
    {
      "id": "t09",
      "name": "OpenTelemetry (Traces, Logs, Métriques)",
      "category": "Observabilité & Prod",
      "role": "Tracer une requête de bout en bout entre l'interface opérateur, le backend, les workers asynchrones, le LLM et l'API client.",
      "when": "Dès le premier déploiement pilote afin de diagnostiquer un incident en quelques minutes au lieu de fouiller des logs dispersés.",
      "pitfall": "Logger des payloads bruts contenant des données personnelles (PII), des jetons d'authentification ou des documents confidentiels.",
      "guide": [
        {
          "heading": "Mise en œuvre terrain",
          "paragraphs": [
            "Lorsqu'un opérateur signale qu'une facture a mis 25 secondes à s'afficher ou qu'un dossier a disparu, l'absence de corrélation entre composants transforme le diagnostic en enquête aveugle. **OpenTelemetry (OTel)** fournit un standard neutre qui propage un même `trace_id` depuis le clic frontend jusqu'au backend, aux files asynchrones, aux appels LLM et aux requêtes vers l'ERP client.",
            "Sur le terrain, on commence sobrement : instrumentation automatique HTTP et base de données, plus 4 à 6 spans métier explicites (ex. `ingest.validate`, `pii.redact`, `llm.extract`, `erp.sync`) enrichis uniquement d'attributs non sensibles (`tenant_id`, `doc_type`, `status`, `retry_count`, `duration_ms`). Chaque log structuré en JSON inclut le `trace_id` pour passer en un clic du log d'erreur à la trace complète."
          ]
        },
        {
          "heading": "Arbitrages & choix de l'outil",
          "paragraphs": [
            "L'avantage décisif d'OpenTelemetry en contexte FDE est l'absence de lock-in vendeur : que le client utilise Datadog, Grafana Tempo/Loki, New Relic, Dynatrace ou un collecteur interne dans son VPC, votre code émet simplement en OTLP vers un OpenTelemetry Collector configurable au déploiement.",
            "Évitez de déployer d'emblée un échantillonnage complexe ou 50 métriques personnalisées sur un pilote à faible volume : sur 200 à 5 000 dossiers par jour, conserver 100 % des traces d'erreur et des traces lentes (tail-based sampling ou 100 % simple au début) coûte très peu et garantit qu'aucun incident rare ne passe entre les mailles."
          ]
        },
        {
          "heading": "Garde-fous & critères de passation",
          "paragraphs": [
            "Le risque sécurité majeur d'une télémétrie trop bavarde est la fuite involontaire de PII ou de secrets (en-têtes `Authorization`, numéros de RIB, emails dans les requêtes SQL). Configurez explicitement un processeur de redaction dans le collecteur OTel et ne capturez jamais les corps de requêtes bruts par défaut.",
            "Avant la passation, assurez-vous que l'Engineering client sait filtrer une trace par `tenant_id` ou identifiant métier pour résoudre seul un ticket opérateur."
          ],
          "bullets": [
            "Propager l'en-tête W3C `traceparent` à travers les workers asynchrones (SQS, Celery, Temporal) pour ne pas casser la chaîne de traces.",
            "Filtrer strictement les en-têtes sensibles et les paramètres contenant des PII avant export hors du VPC.",
            "Corréler traces techniques et identifiant métier anonymisé (ex. hash du n° de dossier) pour remonter instantanément un cas signalé par un opérateur."
          ]
        }
      ]
    },
    {
      "id": "t10",
      "name": "Datadog / Grafana + Prometheus",
      "category": "Observabilité & Prod",
      "role": "Piloter les SLO, la latence, les taux d'erreur et surtout les métriques métier d'adoption en production.",
      "when": "Dès l'ouverture du pilote pour superviser l'exploitation quotidienne et prouver la valeur à l'Exec sur un tableau de bord partagé.",
      "pitfall": "Surveiller uniquement le CPU, la RAM et les HTTP 200 sans aucun indicateur d'adoption, de quarantaine ou de rejet métier.",
      "guide": [
        {
          "heading": "Mise en œuvre terrain",
          "paragraphs": [
            "Un tableau de bord utile en mission FDE se divise toujours en deux écrans distincts. Le premier écran est destiné à l'exploitation (FDE et Engineering client) : taux d'erreur par endpoint, latence P50/P95/P99, profondeur de la file d'attente, taille de la DLQ, volume mis en quarantaine et fraîcheur du dernier batch ERP.",
            "Le second écran est destiné au suivi produit et au sponsor Exec : nombre d'opérateurs actifs par jour, volume de dossiers traités, temps médian comparé à la baseline initiale, taux d'acceptation sans modification, taux de bascule manuelle et top 3 des motifs de rejet. Ce deuxième tableau est l'outil le plus puissant pour animer les revues hebdomadaires du pilote et sécuriser la Phase 2."
          ]
        },
        {
          "heading": "Arbitrages & choix de l'outil",
          "paragraphs": [
            "Choisissez **Datadog** si l'éditeur ou le client dispose déjà d'un compte entreprise : mise en place rapide, corrélation native logs/traces/métriques et alertes simples à configurer, au prix d'une facture qui peut grimper vite si l'on indexe des tags à haute cardinalité.",
            "Choisissez **Grafana + Prometheus (et Loki/Tempo)** lorsque le client impose un hébergement 100 % dans son VPC ou on-premise, ou souhaite maîtriser les coûts de licences. Quel que soit l'outil, exportez vos tableaux de bord et règles d'alerte en code (JSON / Terraform) afin de pouvoir les répliquer d'un client à l'autre en dix minutes."
          ]
        },
        {
          "heading": "Garde-fous & critères de passation",
          "paragraphs": [
            "La cardinalité des labels Prometheus/Datadog est un piège classique : ne mettez jamais un `user_id` ou un `invoice_id` en étiquette de métrique, sous peine d'exploser la mémoire ou la facture. Réservez les identifiants unitaires aux logs et traces, et gardez des dimensions bornées (`tenant`, `filiale`, `status`, `error_type`) dans les métriques.",
            "Enfin, appliquez la règle zéro alerte morte : chaque alerte déclenchée doit correspondre à un SLO clair et contenir le lien direct vers le runbook de résolution."
          ],
          "bullets": [
            "Associer systématiquement les métriques métier à la baseline mesurée lors du cadrage (ligne de référence visible sur le graphique).",
            "Configurer des alertes basées sur le taux de consommation du budget d'erreur (burn rate) plutôt que sur des pics isolés d'une seconde.",
            "Versionner les dashboards et alertes dans Git pour éviter les modifications manuelles perdues."
          ]
        }
      ]
    },
    {
      "id": "t11",
      "name": "Sentry",
      "category": "Observabilité & Prod",
      "role": "Capturer automatiquement les exceptions applicatives (frontend et backend) avec contexte reproductible et regroupement intelligent.",
      "when": "Indispensable dès les premiers tests pilotes sur les interfaces opérateurs et les backends pour voir immédiatement ce qui casse dans leur journée.",
      "pitfall": "Laisser remonter des centaines d'erreurs non critiques (extensions navigateur, timeouts mineurs) sans filtrage ni propriétaire d'astreinte.",
      "guide": [
        {
          "heading": "Mise en œuvre terrain",
          "paragraphs": [
            "Les opérateurs métier remontent rarement les bugs mineurs qu'ils rencontrent : après deux clics qui échouent silencieusement ou un écran qui fige, ils ferment simplement l'onglet et retournent sur Excel. **Sentry** ferme cet angle mort en capturant chaque exception JavaScript frontend (avec breadcrumbs des derniers clics et appels réseau) et chaque exception backend (avec stacktrace sourcemappée, version de release et contexte métier non sensible).",
            "Couplé aux commits Git et aux numéros de release déployés par la CI, Sentry identifie en quelques secondes quelle mise en production a introduit une régression et combien d'opérateurs distincts sont touchés — ce qui permet de prioriser les correctifs par impact réel plutôt qu'au ressenti."
          ]
        },
        {
          "heading": "Arbitrages & choix de l'outil",
          "paragraphs": [
            "Sentry (SaaS UE ou self-hosted si exigé par le RSSI) reste le standard le plus rapide à mettre en œuvre pour le suivi d'exceptions applicatives, avec une excellente lisibilité des stacktraces frontend/backend. Si le client utilise déjà Datadog Error Tracking ou Bugsnag sur son SI, alignez-vous sur son outil existant plutôt que de multiplier les consoles à surveiller lors de la passation.",
            "N'activez pas l'enregistrement vidéo de session (Session Replay) par défaut sur des outils manipulant des données financières, RH ou médicales : la surface de fuite PII dépasse presque toujours le bénéfice de diagnostic."
          ]
        },
        {
          "heading": "Garde-fous & critères de passation",
          "paragraphs": [
            "Configurez impérativement le `beforeSend` et le Data Scrubbing côté serveur pour supprimer tout corps de formulaire, jeton d'authentification, email ou montant sensible avant l'envoi des événements. Définissez des règles d'alerting ciblées : notifier Slack/PagerDuty uniquement sur une nouvelle erreur touchant plusieurs utilisateurs ou un taux d'erreur anormal, jamais sur chaque exception unitaire isolée.",
            "À la passation, reliez le projet Sentry au backlog Linear/Jira du Support et de l'Engineering client avec une règle claire de triage hebdomadaire et un propriétaire désigné pour chaque nouveau groupe d'erreurs bloquant les utilisateurs."
          ],
          "bullets": [
            "Uploader les source maps en CI sans les exposer publiquement en production.",
            "Taguer chaque événement avec `environment`, `release` et `tenant_id` (jamais de données nominatives brutes).",
            "Filtrer les erreurs tierces parasites (extensions navigateur, bloqueurs réseau) dès la première semaine pour garder un signal propre."
          ]
        }
      ]
    },
    {
      "id": "t12",
      "name": "LaunchDarkly / Unleash / Feature Flags",
      "category": "Observabilité & Prod",
      "role": "Déployer progressivement par cohorte utilisateur et disposer d'un kill switch instantané sans redéployer le code.",
      "when": "À chaque ouverture d'une nouvelle automatisation, d'une règle métier risquée, d'un changement de modèle IA ou d'un élargissement à une nouvelle filiale.",
      "pitfall": "Accumuler des dizaines de flags obsolètes jamais nettoyés qui doublent les chemins d'exécution et rendent le système imprévisible.",
      "guide": [
        {
          "heading": "Mise en œuvre terrain",
          "paragraphs": [
            "Les feature flags séparent deux événements que les équipes confondent souvent : le **déploiement** technique du code (poussé en production de manière continue et sûre) et l'**activation** métier pour les utilisateurs. En mission FDE, cela permet de livrer le code d'une nouvelle filiale ou d'un nouveau modèle LLM en production, de le tester en conditions réelles sur un seul compte interne, puis d'ouvrir progressivement à 5 opérateurs pilotes avant de généraliser.",
            "Surtout, les flags opérationnels servent de **kill switch** : si l'ERP client commence à envoyer des montants corrompus ou si un fournisseur IA dérive, basculer un flag coupe l'ingestion ou l'écriture automatique en quelques secondes, sans attendre un `git revert` et un pipeline CI/CD de vingt minutes, tout en basculant l'interface en mode manuel propre."
          ]
        },
        {
          "heading": "Arbitrages & choix de l'outil",
          "paragraphs": [
            "Choisissez **LaunchDarkly** si l'organisation l'utilise déjà et souhaite une gouvernance avancée (approbations, journal d'audit SSO, ciblage fin). Choisissez **Unleash** (open-source, auto-hébergeable) lorsque le client exige une exécution 100 % dans son VPC sans appel externe.",
            "Pour un premier wedge simple ne nécessitant que 3 à 5 drapeaux (activation pilote, kill switch ingestion, kill switch écriture ERP), une simple table PostgreSQL mise en cache 10 secondes avec interface d'administration protégée RBAC et journal d'audit suffit largement — inutile d'introduire un abonnement SaaS supplémentaire avant d'en avoir le besoin réel."
          ]
        },
        {
          "heading": "Garde-fous & critères de passation",
          "paragraphs": [
            "Distinguez explicitement deux catégories de flags dans leur nommage et leur cycle de vie : les **flags de déploiement** (`release_*`), temporaires et dotés d'une date de suppression obligatoire sous 30 jours après généralisation, et les **kill switches opérationnels** (`ops_killswitch_*`), permanents, documentés dans le runbook et testés régulièrement.",
            "Prévoyez toujours une valeur par défaut sûre (`fail-closed` sur les actions automatiques à risque) si le service de flags est momentanément injoignable."
          ],
          "bullets": [
            "Tester réellement le basculement du kill switch en pré-production avant le Jour J pour vérifier qu'aucune donnée n'est perdue.",
            "Journaliser toute modification d'état de flag (qui a activé/coupé quoi et quand) dans la piste d'audit.",
            "Créer le ticket de suppression d'un flag temporaire le jour même de sa création."
          ]
        }
      ]
    },
    {
      "id": "t13",
      "name": "Docker / Terraform / GitHub Actions",
      "category": "Observabilité & Prod",
      "role": "Garantir des environnements reproductibles, des déploiements versionnés et un rollback fiable en un clic, y compris en VPC client.",
      "when": "Dès le premier passage hors poste local, quel que soit le mode d'hébergement (cloud éditeur, VPC client ou serveur on-premise).",
      "pitfall": "Appliquer des correctifs rapides manuellement en SSH sur la machine de production (configuration drift), rendant tout redéploiement imprévisible.",
      "guide": [
        {
          "heading": "Mise en œuvre terrain",
          "paragraphs": [
            "L'un des pièges les plus fréquents en déploiement terrain consiste à « bricoler rapidement » sur le serveur du client pour tenir une date de pilote : installer un paquet système en SSH, éditer un fichier de configuration à la main ou copier un script local via `scp`. Deux mois plus tard, personne ne sait reconstruire l'environnement après une panne matérielle ni reproduire un bug en pré-production.",
            "La discipline minimale tient en trois briques : **Docker** fige l'application et ses dépendances dans des images immuables taguées par SHA Git (jamais `:latest` en prod) ; **Terraform** (ou OpenTofu) décrit l'infrastructure (bases, files, rôles IAM moindre privilège, réseau) de manière versionnée et revue en Pull Request ; **GitHub Actions** (ou GitLab CI) exécute automatiquement lint, tests unitaires, evals IA, scan de vulnérabilités et déploiement progressif."
          ]
        },
        {
          "heading": "Arbitrages & choix de l'outil",
          "paragraphs": [
            "Adaptez le niveau d'infrastructure à la taille du wedge : un service conteneurisé déployé sur ECS Fargate, Cloud Run, App Service ou un Docker Compose durci sur VM client suffit pour la grande majorité des wedges. Évitez de déployer un cluster Kubernetes complet si le client n'a pas déjà une équipe plateforme dédiée pour l'exploiter après la passation.",
            "Si le client opère sur GitLab CI ou Azure DevOps, portez le pipeline sur son outil natif plutôt que d'imposer GitHub Actions : les scripts de validation (par exemple `pytest`, `validate.js`) doivent rester indépendants du moteur CI."
          ]
        },
        {
          "heading": "Garde-fous & critères de passation",
          "paragraphs": [
            "Un rollback rapide exige deux disciplines : des images immuables conservées dans un registre privé, et des migrations de base de données rétrocompatibles (pattern *expand-and-contract* : on ajoute d'abord la nouvelle colonne sans casser l'ancienne version de l'application, et on ne supprime l'ancienne qu'après stabilisation).",
            "Avant la passation, exécutez un déploiement complet et un rollback de bout en bout avec l'Engineering client à partir du dépôt Git seul, sans aucune intervention manuelle sur les serveurs."
          ],
          "bullets": [
            "Épingler les versions exactes des images de base et exécuter les conteneurs en utilisateur non-root.",
            "Utiliser OIDC (fédération d'identité) entre la CI et le cloud plutôt que des clés statiques longue durée.",
            "Stocker l'état Terraform dans un backend distant chiffré avec verrouillage concurrent activé."
          ]
        }
      ]
    },
    {
      "id": "t14",
      "name": "Langfuse / Arize Phoenix / Braintrust",
      "category": "IA, Evals & Agents",
      "role": "Tracer chaque appel LLM (prompts, versions, latences, coûts, outils appelés) et piloter des campagnes d'évaluation chiffrées.",
      "when": "Obligatoire avant toute mise en production d'un workflow IA pour mesurer les gains réels et détecter les régressions silencieuses.",
      "pitfall": "Modifier un prompt ou changer de modèle en se fiant à trois tests manuels au feeling au lieu d'un dataset réel versionné.",
      "guide": [
        {
          "heading": "Mise en œuvre terrain",
          "paragraphs": [
            "Un pipeline IA sans observabilité dédiée est une boîte noire imprévisible. En production, une dérive de qualité peut venir d'un changement de format documentaire client, d'une mise à jour silencieuse du fournisseur de modèle, d'un passage mal récupéré par le RAG ou d'une boucle d'appels d'outils trop coûteuse. Les plateformes d'observabilité et d'eval LLM enregistrent l'arbre complet de chaque exécution : documents récupérés, prompt exact rendu, réponse structurée, tokens consommés, latence et coût unitaire.",
            "Surtout, elles permettent de convertir immédiatement un cas raté en production (signalé par un opérateur qui corrige une suggestion) en nouvel exemple dans le jeu d'évaluation versionné. La boucle d'amélioration cesse d'être artisanale pour devenir scientifique : chaque nouvelle version de prompt ou de modèle est comparée côte à côte à la version précédente sur le même jeu de 100 cas réels."
          ]
        },
        {
          "heading": "Arbitrages & choix de l'outil",
          "paragraphs": [
            "Choisissez **Langfuse** (open-source, déployable en conteneur Docker dans le VPC client) dès que la confidentialité interdit d'envoyer des traces vers un SaaS tiers : c'est souvent le choix le plus simple à faire valider par un RSSI européen. Choisissez **Arize Phoenix** si vous privilégiez une intégration native OpenTelemetry (OpenInference) orientée analyse d'embeddings et retrieval RAG.",
            "Choisissez **Braintrust** lorsque le client autorise un SaaS managé et que l'équipe veut une interface très fluide pour la notation humaine conjointe avec les experts métier (SME) et le suivi des expériences en CI."
          ]
        },
        {
          "heading": "Garde-fous & critères de passation",
          "paragraphs": [
            "Le principal piège sécurité est d'envoyer dans les traces d'observabilité LLM exactement les PII que vous veniez de masquer : assurez-vous que la redaction déterministe intervient en amont de la trace, ou hébergez l'instance dans le périmètre sécurisé du client avec politique de rétention courte (30 à 90 jours).",
            "Reliez les scores d'évaluation à des métriques métier concrètes (exactitude sur le montant TTC, respect de l'abstention) plutôt qu'à des notes abstraites de type « 4,2/5 en serviabilité »."
          ],
          "bullets": [
            "Versionner chaque prompt et chaque configuration de modèle avec le SHA applicatif pour corréler instantanément une dérive.",
            "Suivre le coût unitaire par dossier (P50 et P95) pour vérifier que la marge du cas d'usage reste positive.",
            "Capturer le feedback explicite des opérateurs (accepté / corrigé / rejeté) directement sur la trace correspondante."
          ]
        }
      ]
    },
    {
      "id": "t15",
      "name": "Promptfoo / Pytest + Golden Datasets",
      "category": "IA, Evals & Agents",
      "role": "Automatiser les tests de non-régression IA, les comparaisons de modèles et les tests d'injection de prompt directement dans la CI.",
      "when": "Avant chaque changement de prompt, de modèle, de chunking RAG ou d'outil agent, et à chaque nouvelle anomalie découverte en prod.",
      "pitfall": "S'appuyer sur des benchmarks publics généralistes (MMLU, GPQA) au lieu de cas pièges tirés de la production réelle du client.",
      "guide": [
        {
          "heading": "Mise en œuvre terrain",
          "paragraphs": [
            "L'évaluation automatisée est ce qui transforme un prototype LLM en composant d'ingénierie opérable. Dès la première semaine d'un projet IA, le FDE assemble un **golden dataset** de 50 à 150 cas réels (anonymisés si nécessaire), couvrant quatre catégories équilibrées : cas nominaux majoritaires, cas limites (scans dégradés, tableaux multi-pages, abréviations métier), cas d'abstention (l'information n'est pas présente -> le modèle doit refuser de deviner) et cas adversariaux (tentatives d'injection de prompt glissées dans le texte source).",
            "Sur chaque Pull Request touchant au pipeline IA, la suite d'évaluation exécute des assertions majoritairement déterministes : validation du schéma JSON/Pydantic, égalité exacte sur les montants/codes/dates, présence de citations vérifiables, absence de fuite PII et respect du budget de latence et de coût. Le « LLM-as-a-judge » n'est utilisé qu'en complément sur les critères purement rédactionnels, et toujours calibré contre des annotations humaines."
          ]
        },
        {
          "heading": "Arbitrages & choix de l'outil",
          "paragraphs": [
            "Choisissez **Pytest** intégré au dépôt applicatif lorsque votre pipeline est déjà en Python et combine prétraitement, recherche hybride, règles déterministes et appels LLM : un seul outil de test pour tout le système, exécution rapide avec mocks ou appels réels en CI nocturne, zéro nouvel écosystème à apprendre pour l'Engineering client.",
            "Choisissez **Promptfoo** lorsque vous voulez comparer rapidement en matrice 3 modèles × 4 variantes de prompts, partager un rapport HTML visuel avec des Product Managers ou exécuter des batteries de red-teaming prêtes à l'emploi contre les injections de prompt."
          ]
        },
        {
          "heading": "Garde-fous & critères de passation",
          "paragraphs": [
            "Un golden dataset figé perd sa valeur en quelques mois (phénomène de sur-ajustement sur les cas connus) : instaurez une routine simple où chaque bug IA remonté en production ajoute un nouveau cas au dataset avant le merge du correctif, tout en gardant un petit jeu de validation caché (holdout) jamais utilisé pendant le réglage des prompts.",
            "N'exécutez pas 500 appels coûteux à chaque commit mineur : lancez un sous-ensemble rapide de 25 cas critiques sur chaque PR, et la suite complète chaque nuit ou avant chaque release."
          ],
          "bullets": [
            "Toujours inclure une baseline déterministe simple dans la matrice d'eval pour prouver que le LLM apporte un gain net.",
            "Bloquer le merge CI si la précision sur les champs critiques ou le taux d'abstention régresse sous le seuil convenu.",
            "Anonymiser rigoureusement les cas réels avant de les commiter dans Git."
          ]
        }
      ]
    },
    {
      "id": "t16",
      "name": "Presidio / Regex déterministes (Masquage PII)",
      "category": "IA, Evals & Agents",
      "role": "Détecter, pseudonymiser ou masquer les données sensibles (RIB/IBAN, NSS, cartes, emails, téléphones) avant tout envoi vers un tiers ou stockage de logs.",
      "when": "Systématiquement lorsque des documents bruts ou champs texte libre contiennent des données personnelles et doivent transiter vers un LLM ou un outil d'observabilité.",
      "pitfall": "Croire qu'une consigne dans le prompt (« ignore les RIB et ne les mémorise pas ») constitue une barrière de sécurité acceptable pour un RSSI.",
      "guide": [
        {
          "heading": "Mise en œuvre terrain",
          "paragraphs": [
            "En grand compte, le blocage RSSI numéro un sur les projets IA porte sur la fuite de données personnelles ou bancaires vers un sous-traitant externe. La réponse crédible combine deux couches : un engagement contractuel zéro rétention (ZDR) côté fournisseur et, surtout, une réduction technique de la surface d'exposition en amont de l'appel réseau.",
            "Le pattern éprouvé consiste à exécuter un middleware déterministe qui remplace chaque donnée structurée sensible par un jeton réversible en mémoire pour la durée de la requête (`<IBAN_1>`, `<EMAIL_2>`, `<PHONE_1>`), conserve la table de correspondance uniquement dans le VPC client le temps du traitement, puis réinjecte si nécessaire la valeur vérifiée après retour du modèle. Sur les champs purement structurés comme un IBAN (clé de contrôle modulo 97) ou un SIRET (algorithme de Luhn), l'extraction reste 100 % déterministe sans jamais passer par le LLM."
          ]
        },
        {
          "heading": "Arbitrages & choix de l'outil",
          "paragraphs": [
            "Commencez toujours par des **expressions régulières déterministes + validations de clés de contrôle** (IBAN/RIB, NIR/NSS, SIREN/SIRET, cartes Luhn, emails, téléphones français/internationaux) : exécution en moins de 2 ms, zéro faux négatif sur les formats connus et explicabilité totale devant un auditeur sécurité.",
            "Ajoutez **Microsoft Presidio** (moteur NER spaCy + reconnaisseurs personnalisés, auto-hébergé dans le VPC) uniquement lorsque vous devez aussi masquer des entités non structurées dans du texte libre (noms de personnes, adresses postales, diagnostics médicaux), en mesurant le taux de rappel et de faux positifs sur un échantillon réel du client (Presidio par défaut est calibré pour l'anglais et nécessite impérativement des reconnaisseurs français adaptés)."
          ]
        },
        {
          "heading": "Garde-fous & critères de passation",
          "paragraphs": [
            "Ne sous-estimez jamais l'impact du masquage sur les performances métier : masquer abusivement des numéros de bons de commande ou des codes articles parce qu'une regex trop large les confond avec des téléphones casse la logique de rapprochement. Testez le pipeline complet (masquage + LLM + démasquage) dans votre golden dataset.",
            "Pour la revue RSSI, fournissez un rapport automatisé démontrant sur 50 documents réels anonymisés le taux de détection des champs sensibles et l'absence totale de PII dans les requêtes sortantes et les logs."
          ],
          "bullets": [
            "Ne jamais journaliser la table de correspondance token <-> valeur réelle.",
            "Vérifier aussi les métadonnées des fichiers (auteur PDF, commentaires Excel, noms de fichiers) qui contiennent souvent des noms ou identifiants clients.",
            "Combiner masquage technique, ZDR contractuel et chiffrement en transit/repos dans la fiche blast radius remise au RSSI."
          ]
        }
      ]
    },
    {
      "id": "t17",
      "name": "Hybrid Search (BM25 + Vecteurs + Filtres ACL)",
      "category": "IA, Evals & Agents",
      "role": "Combiner recherche lexicale exacte (codes, références, numéros de contrat) et recherche sémantique vectorielle tout en appliquant strictement les droits d'accès.",
      "when": "Sur tout projet RAG métier manipulant des contrats, procédures techniques, catalogues pièces ou bases documentaires cloisonnées par droits.",
      "pitfall": "Déployer un index purement vectoriel qui rate les références exactes et filtre les permissions après génération (ou dans le prompt) au lieu de la requête d'index.",
      "guide": [
        {
          "heading": "Mise en œuvre terrain",
          "paragraphs": [
            "La grande majorité des échecs de RAG en entreprise ne viennent pas du modèle de génération, mais d'une récupération (retrieval) médiocre ou non sécurisée. Lorsqu'un technicien cherche la procédure associée au code pièce `AX-4092-B` ou à la clause `Art. 14.3`, une recherche uniquement vectorielle ramène souvent des passages sémantiquement proches mais portant sur un autre modèle ou un autre article.",
            "Une architecture de récupération robuste exécute en parallèle une recherche lexicale **BM25** (exactitude sur codes, noms propres, acronymes métier) et une recherche **vectorielle** (synonymes, reformulations), fusionne les scores (ex. Reciprocal Rank Fusion — RRF), applique un reranker léger si l'eval prouve un gain net, et retourne des passages accompagnés de leurs métadonnées exactes (document, page, date de validité, section) pour générer des citations vérifiables."
          ]
        },
        {
          "heading": "Arbitrages & choix de l'outil",
          "paragraphs": [
            "Inutile de déployer une base vectorielle dédiée exotique dès le Jour 1 : **PostgreSQL + pgvector + pg_trgm / full-text (`tsvector`)** couvre proprement jusqu'à plusieurs centaines de milliers de chunks avec transactions ACID, filtres SQL ACL natifs et zéro nouvelle base à exploiter pour l'Engineering client.",
            "Passez à **Elasticsearch / OpenSearch**, **Qdrant** ou **Weaviate** uniquement lorsque la volumétrie (millions de documents), les exigences de latence multi-tenant ou l'infrastructure existante du client le justifient réellement."
          ]
        },
        {
          "heading": "Garde-fous & critères de passation",
          "paragraphs": [
            "Le pré-filtrage des droits d'accès (**ACL / RBAC**) au moment de la requête dans l'index est non négociable : chaque chunk indexé porte les groupes ou filiales autorisés, synchronisés depuis le système source (SharePoint, Drive, ERP), et la requête filtre impérativement avant le classement final. Ne comptez jamais sur le LLM pour « ne pas révéler » un passage déjà injecté dans son contexte.",
            "Soignez également le prétraitement (tableaux conservés en Markdown ou HTML structuré, gestion de la fraîcheur et suppression des documents archivés ou supprimés dans la source) et mesurez le rappel@k séparément de la génération."
          ],
          "bullets": [
            "Tester automatiquement l'étanchéité ACL dans la CI : un utilisateur Filiale A ne doit récupérer zéro chunk Filiale B.",
            "Inclure des questions sans réponse dans le golden dataset pour mesurer le taux d'abstention propre.",
            "Gérer explicitement la suppression et la mise à jour incrémentale des documents sources pour éviter les citations obsolètes."
          ]
        }
      ]
    },
    {
      "id": "t18",
      "name": "OIDC / SAML 2.0 / Okta / Entra ID",
      "category": "Sécurité & IAM",
      "role": "Intégrer l'authentification unique d'entreprise (SSO) et la synchronisation des groupes et rôles directement depuis l'annuaire client.",
      "when": "Dès la semaine 1 de tout déploiement grand compte : c'est un prérequis quasi systématique du RSSI et souvent le principal chemin critique calendaire.",
      "pitfall": "Laisser l'intégration SSO pour la fin du projet alors qu'elle dépend d'une équipe IAM externe dont les délais de traitement dépassent plusieurs semaines.",
      "guide": [
        {
          "heading": "Mise en œuvre terrain",
          "paragraphs": [
            "Dans une entreprise structurée, les mots de passe locaux gérés par un outil tiers sont interdits pour une raison simple : le jour où un collaborateur quitte l'entreprise ou change de filiale, son accès doit être révoqué instantanément depuis l'annuaire central (Okta, Microsoft Entra ID, Ping Identity). L'intégration SSO n'est donc pas un confort utilisateur, c'est une exigence de gouvernance d'accès.",
            "Dès le kick-off du wedge, le FDE envoie à l'équipe IAM cliente une fiche technique d'une page contenant les URL de callback, les claims attendus (`email`, `sub`, `groups` ou rôles applicatifs), le certificat/JWKS et la demande de création d'un groupe pilote restreint. En parallèle, il teste le flux complet en pré-production avec un vrai compte utilisateur pour vérifier le mapping des groupes, l'expiration de session et la gestion du déprovisionnement."
          ]
        },
        {
          "heading": "Arbitrages & choix de l'outil",
          "paragraphs": [
            "Privilégiez **OIDC (OpenID Connect)** dès que possible : protocole moderne basé sur JSON/JWT, plus simple à déboguer, rotation automatique des clés via l'endpoint `/.well-known/openid-configuration`, et prise en charge native par Entra ID et Okta. Acceptez **SAML 2.0** lorsqu'imposé par une politique IAM historique du client, en utilisant une bibliothèque éprouvée et maintenue (jamais de parsing XML maison).",
            "Pour le cycle de vie des utilisateurs (création/suppression automatique avant même la connexion), n'ajoutez **SCIM** qu'à partir du moment où le périmètre dépasse quelques dizaines d'utilisateurs ou que le RSSI l'exige pour le contrôle d'accès documentaire (RAG)."
          ]
        },
        {
          "heading": "Garde-fous & critères de passation",
          "paragraphs": [
            "Vérifiez impérativement la validation cryptographique complète des jetons (signature, `iss`, `aud`, `exp`, `nonce`) et ne vous fiez jamais à l'adresse email comme identifiant primaire immuable (une personne qui change de nom de famille change d'email) : utilisez le `sub` ou l'`oid` immuable fourni par l'IdP.",
            "Attention au piège classique d'Entra ID : lorsqu'un utilisateur appartient à plus de 150 ou 200 groupes, le jeton ne contient plus la liste des groupes mais un lien d'overage ; utilisez des App Roles dédiés à votre application plutôt que l'ensemble des groupes AD de l'entreprise."
          ],
          "bullets": [
            "Ouvrir la demande IAM dès le Jour 2 du projet et l'inscrire dans le tableau de risques avec propriétaire nommé.",
            "Désactiver tout compte de test local et tout contournement d'authentification avant le passage en production.",
            "Documenter dans le runbook la date d'expiration des certificats SAML ou secrets client OIDC afin d'éviter une panne totale au bout d'un an."
          ]
        }
      ]
    },
    {
      "id": "t19",
      "name": "Vault / AWS Secrets Manager / GCP Secret Manager",
      "category": "Sécurité & IAM",
      "role": "Stocker, injecter, faire tourner et auditer les clés API, certificats, identifiants base de données et secrets clients sans jamais les exposer en clair.",
      "when": "Dès la toute première connexion à un environnement client (pré-production comme production), sans aucune exception temporaire.",
      "pitfall": "Partager une clé API de production par email ou Slack, la commiter dans Git ou la laisser dans un fichier `.env` non chiffré sur un serveur.",
      "guide": [
        {
          "heading": "Mise en œuvre terrain",
          "paragraphs": [
            "Une fuite de secret lors d'un déploiement pilote suffit à faire annuler un contrat entier. Dès que le client fournit des identifiants (clé ERP, compte SFTP, secret client OIDC, clé fournisseur LLM), ils sont déposés immédiatement dans un gestionnaire de secrets chiffré et injectés à l'exécution via l'identité IAM du conteneur ou du service (IAM Role / Workload Identity), sans jamais transiter par Git ni par les variables en clair d'un fichier Docker.",
            "En multi-tenant ou multi-filiales, chaque compte client dispose d'un espace de noms dédié (ex. `prod/client-x/erp-api-key`) avec politique d'accès au moindre privilège et journal d'audit indiquant quel service a lu quel secret et à quelle heure."
          ]
        },
        {
          "heading": "Arbitrages & choix de l'outil",
          "paragraphs": [
            "Utilisez **AWS Secrets Manager**, **GCP Secret Manager** ou **Azure Key Vault** selon le fournisseur cloud du déploiement : intégration native avec les rôles IAM, zéro serveur supplémentaire à opérer, chiffrement KMS et rotation automatisable à coût marginal.",
            "Choisissez **HashiCorp Vault** (ou OpenBao) lorsque le client opère un environnement hybride, multi-cloud ou on-premise qui en dispose déjà, ou lorsque des secrets dynamiques à durée de vie courte (identifiants PostgreSQL générés à la volée pour 1 heure) sont exigés par le RSSI."
          ]
        },
        {
          "heading": "Garde-fous & critères de passation",
          "paragraphs": [
            "La mise en place d'un gestionnaire de secrets ne dispense pas de protéger le dépôt Git : activez un scanner de secrets en pré-commit et en CI (gitleaks / GitHub Secret Scanning) pour bloquer tout commit accidentel. En cas d'exposition même brève d'une clé dans un log ou un historique Git, considérez-la comme compromise et effectuez une rotation immédiate.",
            "Avant la passation, testez au moins une rotation de secret sans coupure de service (support simultané de deux clés actives pendant la fenêtre de bascule) et consignez la procédure dans le runbook."
          ],
          "bullets": [
            "Séparer strictement les secrets de développement, pré-production et production (jamais la même clé ERP entre staging et prod).",
            "Interdire l'affichage des variables d'environnement dans les messages d'erreur, traces Sentry ou logs de démarrage.",
            "Planifier des alertes 30 jours avant l'expiration de tout certificat TLS, clé SSH SFTP ou secret OAuth client."
          ]
        }
      ]
    },
    {
      "id": "t20",
      "name": "OPA (Open Policy Agent) / Modèles RBAC-ABAC",
      "category": "Sécurité & IAM",
      "role": "Centraliser, versionner et tester unitairement les règles d'autorisation fines et l'isolation multi-tenant entre filiales et rôles.",
      "when": "Dès que plusieurs entités, filiales, périmètres géographiques ou niveaux d'approbation financière cohabitent sur la même instance applicative.",
      "pitfall": "Disperser des conditions `if user.role == ...` ad hoc et incohérentes dans quinze endpoints backend différents ou filtrer uniquement dans le frontend.",
      "guide": [
        {
          "heading": "Mise en œuvre terrain",
          "paragraphs": [
            "Dans une application B2B complexe, l'authentification (« qui es-tu ? ») n'est que la moitié du problème ; l'autorisation (« qu'as-tu le droit de lire, modifier ou valider ? ») est l'endroit où naissent les failles métier les plus graves : un opérateur de la Filiale A qui accède par modification d'URL à une facture de la Filiale B, ou un utilisateur junior qui valide un remboursement au-delà de son plafond hiérarchique.",
            "La posture FDE consiste à centraliser toutes les décisions d'autorisation dans une couche unique, testable indépendamment des contrôleurs HTTP, avec une règle par défaut **deny-by-default** (tout ce qui n'est pas explicitement autorisé est refusé). En combinant **RBAC** (rôles : opérateur, valideur, admin) et **ABAC** (attributs : `filiale_id`, `montant <= 5000`, `statut == 'en_attente'`), chaque règle métier sensible devient explicite, auditable et prouvable devant le RSSI."
          ]
        },
        {
          "heading": "Arbitrages & choix de l'outil",
          "paragraphs": [
            "Pour un wedge simple comptant 3 à 5 rôles et une isolation par `tenant_id`, un module d'autorisation dédié dans votre backend (couplé si possible au **Row-Level Security — RLS** de PostgreSQL pour garantir l'isolation tenant au niveau base de données) est plus rapide à déployer et plus simple à maintenir qu'un service externe.",
            "Adoptez **OPA (Open Policy Agent)** et son langage déclaratif Rego dès que les règles d'accès deviennent riches, évoluent fréquemment selon les clients ou doivent être évaluées de façon uniforme à travers plusieurs services (API backend, passerelle RAG, contrôle d'outils d'un agent IA)."
          ]
        },
        {
          "heading": "Garde-fous & critères de passation",
          "paragraphs": [
            "Une politique d'autorisation non testée est une faille latente : écrivez une matrice de tests automatisés qui tente explicitement des accès interdits (accès inter-filiales, dépassement de seuil financier, utilisateur sans rôle, accès documentaire RAG non autorisé) et bloque la CI en cas d'échec.",
            "Côté audit, enregistrez chaque décision d'autorisation critique (notamment les refus répétés et les validations sensibles) avec l'identité de l'appelant, la ressource cible et la version de politique appliquée."
          ],
          "bullets": [
            "Appliquer systématiquement le principe `deny-by-default` : l'absence de correspondance ou une erreur de service doit refuser l'accès.",
            "Ne jamais faire confiance à un `tenant_id` ou `role` envoyé par le navigateur : toujours le dériver de la session vérifiée côté serveur.",
            "Propager les mêmes règles d'autorisation aux exports CSV, aux webhooks, aux recherches RAG et aux outils appelables par un agent."
          ]
        }
      ]
    },
    {
      "id": "t21",
      "name": "ADR (Architecture Decision Records) & Runbooks",
      "category": "Delivery & Parties prenantes",
      "role": "Documenter de façon concise les arbitrages techniques (options écartées, trade-offs, dette custom) et les procédures d'exploitation en cas de panne.",
      "when": "À chaque décision structurante (batch vs stream, choix RAG, dette custom) et impérativement avant toute passation à l'Engineering client ou au Support.",
      "pitfall": "Garder tout le contexte dans la tête du FDE ou rédiger des wikis fleuves de 50 pages que personne ne maintient ni ne lit sous incident.",
      "guide": [
        {
          "heading": "Mise en œuvre terrain",
          "paragraphs": [
            "Un FDE intervient pour quelques semaines ou quelques mois, mais le système déployé doit tourner pendant des années. Sans traces écrites sobres et versionnées dans le dépôt Git (`docs/adr/` et `docs/runbooks/`), le prochain ingénieur qui ouvrira le projet six mois plus tard ne comprendra pas pourquoi on a choisi un batch quotidien au lieu de Kafka, ni pourquoi tel mapping est isolé en JSON — et risquera de casser un compromis critique en voulant « nettoyer ».",
            "Un **ADR** efficace tient en une page structurée en cinq rubriques fixes : Contexte et contraintes, Décision retenue, Options écartées (et pourquoi), Trade-offs assumés (délai, risque, coût, dette custom, lock-in) et Condition de révision (ce qui justifierait de changer cette décision plus tard). Un **runbook** efficace tient en une à deux pages par symptôme d'alerte : impact métier, activation éventuelle du kill switch, trois commandes de diagnostic rapide, procédure exacte de reprise/rollback et contacts d'escalade."
          ]
        },
        {
          "heading": "Arbitrages & choix de l'outil",
          "paragraphs": [
            "Stockez vos ADR et runbooks en **Markdown versionné directement dans le dépôt Git** à côté du code (revus en Pull Request comme le reste du code) plutôt que perdus dans un espace Confluence ou Notion déconnecté des releases. S'il faut partager une vue lisible au client, publiez automatiquement ces fichiers ou exportez-en une copie datée lors de la passation.",
            "Ne rédigez pas un ADR pour chaque détail d'implémentation mineur : réservez-les aux décisions coûteuses à inverser, aux compromis vitesse/sûreté et à toute brique custom non généralisable."
          ]
        },
        {
          "heading": "Garde-fous & critères de passation",
          "paragraphs": [
            "Le seul test valable d'un runbook est le test en aveugle : avant de quitter un compte, demandez à un ingénieur du Support ou de l'Engineering client qui n'a pas codé le système d'exécuter réellement la procédure de diagnostic, de rejeu de quarantaine et de rollback en pré-production en suivant uniquement le runbook. Chaque moment d'hésitation indique une étape implicite à rendre explicite.",
            "Reliez systématiquement chaque alerte Datadog/Grafana par un lien direct vers la section exacte du runbook correspondant."
          ],
          "bullets": [
            "Nommer chaque ADR de manière chronologique et immuable (`0001-batch-vs-stream.md`) ; une nouvelle décision remplace la précédente sans effacer l'historique.",
            "Indiquer explicitement dans l'ADR custom le coût annuel estimé et le propriétaire après passation.",
            "Mettre à jour le runbook dans la même PR que tout changement d'infrastructure, de schéma ou de kill switch."
          ]
        }
      ]
    },
    {
      "id": "t22",
      "name": "Linear / Jira + Tableau de risques datés",
      "category": "Delivery & Parties prenantes",
      "role": "Piloter l'exécution par jalons courts et rendre visibles les dépendances client, les blocages politiques et le propriétaire unique de chaque risque.",
      "when": "Dès le kick-off du wedge pour aligner Opérateurs, Engineering client, Sécurité et Exec sur un rythme factuel hebdomadaire.",
      "pitfall": "Laisser une dépendance critique ou un blocage politique sans propriétaire nommé ni date limite jusqu'à 48 heures avant le go-live.",
      "guide": [
        {
          "heading": "Mise en œuvre terrain",
          "paragraphs": [
            "Les déploiements terrain dérapent rarement sur une seule grosse panne technique : ils dérapent par accumulation de petites attentes floues (« on attend encore le retour de la sécurité », « l'IT devait nous créer le compte SFTP la semaine dernière »). Un outil de suivi léger couplé à un **tableau de risques datés** transforme ces zones grises en faits pilotables.",
            "Plutôt que d'exposer au client un backlog technique illisible de 120 tickets, le FDE structure l'avancement autour de 3 à 5 jalons courts (S1 : accès & baseline, S2 : intégration & revue RSSI, S3 : pilote 5 opérateurs, S4 : bilan & décision Phase 2) et maintient en tête de chaque compte rendu hebdomadaire un tableau de risques de 3 à 6 lignes maximum : Risque factuel, Impact sur le jalon, Propriétaire unique (côté éditeur ou client), Action de mitigation et Date limite."
          ]
        },
        {
          "heading": "Arbitrages & choix de l'outil",
          "paragraphs": [
            "Choisissez **Linear** pour l'exécution interne FDE et la synchronisation rapide avec l'équipe Produit/Engineering éditeur (vitesse, vue par cycles/jalons, faible friction administrative). Utilisez le **Jira** du client uniquement en interface si leur IT impose un ticket formel pour les demandes IAM, pare-feu ou ERP, en liant les deux plutôt que de dupliquer toute votre gestion quotidienne.",
            "Pour le tableau de risques partagé avec l'Exec et le sponsor métier, une simple table Markdown, Notion ou Google Sheet d'une page relue en 5 minutes chaque semaine bat systématiquement un diagramme de Gantt complexe que personne ne met à jour."
          ]
        },
        {
          "heading": "Garde-fous & critères de passation",
          "paragraphs": [
            "Un risque attribué à « l'équipe IT » ou à « tout le monde » n'a aucun propriétaire : exigez toujours un nom précis (ou un rôle décisionnaire unique) et une échéance explicite. Ne promettez jamais une date de livraison qui dépend d'une action client non encore validée : formulez toujours le jalon en « J+10 après mise à disposition du groupe Entra ID ».",
            "En fin de mission, le tableau de risques et les tickets de retour plateforme alimentent directement le bilan Exec et le backlog du Product Manager."
          ],
          "bullets": [
            "Règle d'escalade claire : tout risque rouge non levé 48 h avant sa date limite remonte factuellement au sponsor Exec avec une option de contournement chiffrée.",
            "Séparer nettement les tickets « wedge V1 » des demandes « Phase 2 / DEHORS » pour empêcher la dérive de périmètre.",
            "Archiver en clôture la durée réelle de chaque blocage afin d'affiner les estimations des prochains déploiements."
          ]
        }
      ]
    }
  ]
};
