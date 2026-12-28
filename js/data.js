window.FDE_DATA = {
  "courses": [
    {
      "id": "f1",
      "code": "Formation 1",
      "title": "Situer le FDE dans le paysage IT",
      "subtitle": "Éliminer les malentendus sur le rôle avant de recruter, intégrer ou collaborer avec des FDE.",
      "duration": "1 journée (7 h)",
      "audience": "Dirigeants, PM, Engineering Managers, Avant-vente, RH Tech, Ingénieurs",
      "prerequisite": "Culture IT générale",
      "modules": [
        {
          "id": "f1_m1",
          "code": "F1.1",
          "title": "Pourquoi le rôle de FDE existe",
          "paragraphs": [
            "Le Forward Deployed Engineer (FDE) naît d'un écart structurel : un produit logiciel générique échoue rarement par manque de fonctionnalités, il échoue à l'atterrissage chez le client. Données incomplètes, droits d'accès fragmentés, processus métier non documentés et systèmes legacy créent un fossé que ni le support ni la roadmap core ne peuvent combler seuls.",
            "Le FDE est un ingénieur logiciel déployé au contact direct du terrain opérationnel. Sa mission n'est pas de vendre une promesse ni de livrer du conseil facturé au temps passé : il déploie le premier système utile en production chez le client, prouve une valeur mesurable, puis rapatrie dans le produit core ce qui doit se généraliser."
          ],
          "bullets": [
            "Problème d'abord : avant toute architecture, identifier qui agit, sur quelles données, avec quel coût d'erreur et quel délai.",
            "Le terrain prime : une intégration qui franchit SSO, RBAC, latence et données sales bat un design propre non déployable.",
            "Double loyauté assumée : résultat opérationnel chez le client et capitalisation dans la plateforme produit."
          ],
          "callout": "Règle d'or : un FDE ne mesure pas son succès au volume de code écrit, mais à l'adoption réelle d'une boucle métier en production."
        },
        {
          "id": "f1_m2",
          "code": "F1.2",
          "title": "Cartographie des frontières IT",
          "paragraphs": [
            "La confusion entre FDE, Solutions Engineer, Consultant ESN et SWE Produit est la première cause d'échec des équipes FDE. Quatre axes permettent de tracer une frontière nette : l'ownership de la production client, la proximité terrain, l'horizon temporel et le retour vers le produit core."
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
          "callout": "Différence clé avec l'avant-vente : le Solutions Engineer prouve que c'est possible en démo ; le FDE prouve que ça tient en production sur des données sales."
        },
        {
          "id": "f1_m3",
          "code": "F1.3",
          "title": "Anti-patterns : où le FDE échoue",
          "paragraphs": [
            "Même avec d'excellents ingénieurs, un modèle FDE se dégrade vite si l'organisation ne protège pas ses frontières. Trois dérives reviennent systématiquement sur le terrain."
          ],
          "bullets": [
            "Le prestataire gratuit : les commerciaux promettent du sur-mesure illimité pour signer le contrat. Le FDE accumule des scripts one-off impossibles à maintenir.",
            "Le mode démo permanente : le FDE enchaîne les POC spectaculaires mais ne franchit jamais la sécurité, le SSO ni la mise en production réelle.",
            "L'îlot coupé du produit : l'équipe Produit ignore les retours terrain. Les FDE recodent cinq fois le même connecteur pour cinq clients différents."
          ],
          "callout": "Signal d'alerte : si un FDE passe plus de 6 mois sur le même compte sans plan de passation ni retour produit, il est devenu un développeur en régie déguisé."
        }
      ],
      "quiz": [
        {
          "id": "f1_q1",
          "question": "Quelle est la différence structurante entre un Solutions Engineer (Avant-vente) et un FDE ?",
          "options": [
            "Le FDE ne parle jamais aux clients, il reste derrière son IDE.",
            "Le Solutions Engineer démontre la faisabilité avant signature ; le FDE porte le déploiement en production réelle et la mesure de valeur.",
            "Le Solutions Engineer coûte moins cher et ne sait pas coder.",
            "Il n'y a aucune différence, c'est un renommage marketing."
          ],
          "answer": 1,
          "explanation": "L'avant-vente s'arrête à la preuve de faisabilité (démo/POC). Le FDE encaisse la réalité de la production : sécurité, permissions, données sales, adoption opérateur et passation."
        },
        {
          "id": "f1_q2",
          "question": "Un commercial demande au FDE de coder un connecteur spécifique non prévu dans la roadmap pour conclure un deal en fin de trimestre, sans horizon de généralisation. Quel anti-pattern menace ?",
          "options": [
            "Le sur-engineering produit",
            "Le FDE utilisé comme prestataire gratuit (dette one-off cachée)",
            "L'excès de gouvernance sécurité",
            "La sur-instrumentation des métriques"
          ],
          "answer": 1,
          "explanation": "Sans expliciter le coût de maintenance du one-off ni le périmètre de passation, l'organisation transforme le FDE en ESN interne gratuite."
        },
        {
          "id": "f1_q3",
          "question": "Sur quel critère principal évalue-t-on la réussite d'une mission FDE ?",
          "options": [
            "Le nombre de lignes de code et de pull requests mergées",
            "La beauté de l'architecture microservices déployée",
            "L'adoption mesurée d'un système utile en prod et la capitalisation vers la plateforme",
            "Le nombre de présentations réalisées au comité de direction"
          ],
          "answer": 2,
          "explanation": "Le FDE optimise le résultat opérationnel mesurable chez le client et la réutilisabilité produit, pas le volume de code ni l'élégance théorique."
        },
        {
          "id": "f1_q4",
          "question": "Pourquoi un SWE Produit classique ne remplace-t-il pas simplement le FDE ?",
          "options": [
            "Parce que le SWE Produit optimise pour N clients et protège la roadmap générale, loin des irritants spécifiques d'un compte.",
            "Parce que le SWE Produit ne connaît pas les APIs.",
            "Parce que le SWE Produit refuse de mettre du code en production.",
            "Parce que le FDE ne fait pas d'ingénierie logicielle."
          ],
          "answer": 0,
          "explanation": "Les deux rôles ont des incitations complémentaires : le SWE Produit généralise pour N clients ; le FDE absorbe l'ambiguïté d'un terrain précis pour débloquer la valeur et identifier ce qui mérite d'entrer dans le core."
        },
        {
          "id": "f1_q5",
          "question": "Que doit faire un FDE lorsqu'une brique développée pour un client ne peut pas se généraliser ?",
          "options": [
            "La cacher dans un dépôt privé pour ne pas ralentir la livraison.",
            "Refuser systématiquement tout développement spécifique.",
            "Expliciter ce qui reste custom, pourquoi, qui le maintient et combien coûte cette dette.",
            "Forcer l'équipe Produit à l'intégrer dans le core quoi qu'il arrive."
          ],
          "answer": 2,
          "explanation": "Le FDE ne cache jamais un one-off. Il assume le compromis en nommant explicitement la dette, son propriétaire et son coût."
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
            "Le discours managérial décrit rarement le vrai travail. Le FDE commence par observer l'opérateur réel : quels écrans il ouvre, quels fichiers Excel il bricole en parallèle, quel est le système de record, et combien coûte une erreur.",
            "Le Wedge est le plus petit périmètre qui prouve une boucle complète de valeur : entrée réelle -> action ou décision -> mesure -> itération. Tout ce qui n'est pas indispensable à cette boucle sort du périmètre initial."
          ],
          "bullets": [
            "Définir la baseline avant d'écrire une ligne de code (temps moyen actuel, taux d'erreur, coût de reprise).",
            "Fixer le seuil « assez bon pour déployer » et la condition d'échec explicite.",
            "Couplage aval : un wedge trop large déclenche immédiatement des blocages sécurité/légal et triple le délai avant la première mise en production."
          ],
          "callout": "Un bon wedge se déploie en 2 à 4 semaines. S'il faut 6 mois pour voir un premier utilisateur réel, ce n'est pas un wedge, c'est un projet tunnel."
        },
        {
          "id": "f2_m2",
          "code": "F2.2",
          "title": "Du Wedge à l'intégration déployable (Jour 2)",
          "paragraphs": [
            "Une fois le wedge cadré, le FDE affronte la réalité technique du SI client : authentification (SSO, OIDC, SAML), droits granulaires (RBAC/ABAC), APIs mal documentées, schémas qui changent sans préavis et effets de bord.",
            "Le design déployable privilégie la sûreté opérationnelle : idempotence des appels, reprise sur erreur, files d'attente ou batch maîtrisé, observabilité actionnable et kill switch."
          ],
          "bullets": [
            "Contrôler la fraîcheur et la qualité des données avant d'automatiser une action.",
            "Prévoir les états vides, les erreurs lisibles par l'opérateur et la piste d'audit.",
            "Couplage amont : si les droits d'accès client ne sont pas assez granulaires pour une écriture automatique, il faut redécouper le wedge (ex. passer en mode suggestion avec validation humaine)."
          ],
          "callout": "Tension vitesse / sûreté : la sûreté gagne sur les données, les droits et les actions irréversibles. La vitesse gagne sur le reste via un wedge plus petit."
        },
        {
          "id": "f2_m3",
          "code": "F2.3",
          "title": "Mise en prod et gestion des parties prenantes (Jour 3 — Matin)",
          "paragraphs": [
            "Mettre en production ne signifie pas pousser du code : c'est activer un système de façon progressive (feature flags, cohorte pilote, rollback testé) tout en instrumentant la métrique métier.",
            "Le FDE traduit le même état d'avancement en quatre langages sans diluer les risques : Opérateur (ce qui change dans la journée), Engineering client (contrats d'interface et runbooks), Sécurité/Légal (données touchées et blast radius), Exec (résultat, délai, décision demandée)."
          ],
          "bullets": [
            "Ne jamais mesurer uniquement des logs techniques (latence HTTP 200) : mesurer l'impact métier (temps économisé, décisions validées, taux de rejet opérateur).",
            "Rendre les blocages politiques visibles comme des risques de delivery datés avec un propriétaire."
          ],
          "callout": "Sans instrumentation métier en production, il est impossible de prouver la valeur à l'Exec lors du point de renouvellement."
        },
        {
          "id": "f2_m4",
          "code": "F2.4",
          "title": "Retour plateforme vs dette assumée (Jour 3 — Après-midi)",
          "paragraphs": [
            "La boucle FDE ne se ferme que lorsque l'apprentissage terrain remonte vers le produit core. À la fin du déploiement, le FDE trie rigoureusement ce qui a été construit.",
            "Ce qui revient dans plusieurs comptes devient une spécification produit étayée par des chiffres terrain. Ce qui reste spécifique au client est documenté comme dette custom assumée, avec un coût de maintenance et un plan de passation."
          ],
          "bullets": [
            "Fournir à l'équipe Produit un cas chiffré : combien de jours FDE perdus si la brique reste custom.",
            "Couplage aval : sans retour plateforme, chaque nouveau client coûte aussi cher que le premier et la marge de l'éditeur s'effondre."
          ],
          "callout": "Pas de héros ponctuel : résoudre un problème client en silence sans capitaliser est une victoire locale et une défaite organisationnelle."
        }
      ],
      "quiz": [
        {
          "id": "f2_q1",
          "question": "Quel est l'impact direct d'un wedge mal cadré (trop large) sur la phase d'intégration ?",
          "options": [
            "Aucun, il suffit d'ajouter des développeurs.",
            "Il multiplie les systèmes sources, élargit le blast radius sécurité et retarde la mise en production réelle.",
            "Il simplifie le dialogue avec le RSSI.",
            "Il améliore automatiquement la qualité des données."
          ],
          "answer": 1,
          "explanation": "Chaque système source et chaque permission d'écriture ajoutés au wedge multiplient les validations sécurité/légal et les points de défaillance."
        },
        {
          "id": "f2_q2",
          "question": "Lors de l'intégration, vous découvrez que l'API du client ne gère pas les droits par entité et permet potentiellement de modifier les dossiers d'un autre service. Quelle est la bonne réaction FDE ?",
          "options": [
            "Ignorer le problème pour tenir la date de démo et corriger plus tard.",
            "Redécouper le wedge : bloquer l'écriture automatique ou passer par une validation humaine avec cloisonnement strict.",
            "Demander les identifiants administrateur global du client.",
            "Arrêter définitivement le projet sans proposer d'alternative."
          ],
          "answer": 1,
          "explanation": "La sûreté gagne toujours sur les droits et les actions irréversibles. On protège la date en réduisant le périmètre d'action, jamais en créant un angle mort de sécurité."
        },
        {
          "id": "f2_q3",
          "question": "Qu'attend un sponsor Exec dans un point d'avancement FDE ?",
          "options": [
            "Le schéma détaillé des files Kafka et des retries HTTP.",
            "Le résultat mesuré face à la baseline, le délai, le risque résiduel et la décision attendue de sa part.",
            "La liste complète des tickets Jira fermés dans la semaine.",
            "Un discours rassurant qui masque les blocages politiques."
          ],
          "answer": 1,
          "explanation": "L'Exec arbitre sur le résultat, le calendrier, le risque résiduel et les décisions à prendre pour lever les blocages. L'architecture détaillée appartient à l'Engineering client."
        },
        {
          "id": "f2_q4",
          "question": "Pourquoi l'instrumentation métier en production est-elle indispensable à la dernière étape (retour plateforme) ?",
          "options": [
            "Parce qu'elle remplace les tests unitaires.",
            "Parce que sans preuve chiffrée d'usage et de valeur, l'équipe Produit ne peut pas prioriser l'industrialisation face au reste de la roadmap.",
            "Parce que c'est obligatoire pour utiliser GitHub.",
            "Uniquement pour facturer des frais supplémentaires."
          ],
          "answer": 1,
          "explanation": "Les équipes Produit arbitrent sur des faits. Des métriques d'adoption et le coût de maintenance évité transforment une demande terrain en priorité produit crédible."
        },
        {
          "id": "f2_q5",
          "question": "Que signifie l'idempotence dans une intégration FDE ?",
          "options": [
            "Le fait qu'une API réponde toujours en moins de 100 ms.",
            "Le fait que rejouer la même requête (suite à un timeout ou un retry) produise exactement le même état final sans créer de doublon ni d'effet de bord.",
            "Le fait de chiffrer les données au repos.",
            "Le fait d'utiliser un seul langage de programmation."
          ],
          "answer": 1,
          "explanation": "En milieu hostile (réseaux instables, webhooks dupliqués), l'idempotence évite la double facturation, les commandes dupliquées ou la corruption d'état lors des reprises."
        }
      ],
      "caseStudy": {
        "type": "causal_audit",
        "title": "Exercice final F2 : Audit d'un déploiement raté",
        "intro": "Contexte : Un outil de tri automatique de tickets logistiques a été déployé après 4 mois de travail. Après 10 jours en production, 85 % des opérateurs contournent l'outil et reviennent à leur tableur Excel. L'API ERP renvoie pourtant 99,8 % de HTTP 200. Remontez la chaîne de causalité et arbitrez le plan de reprise en 2 semaines.",
        "steps": [
          {
            "id": "c1",
            "prompt": "1. Cause racine la plus probable de l'écart entre le 99,8 % de HTTP 200 et le rejet à 85 % par les opérateurs :",
            "options": [
              "Le serveur manque de RAM.",
              "Le cadrage s'est appuyé sur le discours managérial sans observer le workflow réel : l'interface ne gère pas les exceptions terrain (commandes partielles) et les métriques ne mesuraient que la technique.",
              "Les opérateurs résistent au changement par principe et doivent être sanctionnés."
            ],
            "expected": 1,
            "explanation": "Un taux de HTTP 200 ne mesure jamais l'utilité métier. L'absence d'observation terrain lors de la découverte produit un outil inadapté aux cas réels."
          },
          {
            "id": "c2",
            "prompt": "2. Première action à mener dès le Jour 1 de la reprise :",
            "options": [
              "Lancer une refonte complète de l'architecture backend pendant 6 semaines.",
              "S'asseoir 3 heures avec 3 opérateurs réels, lister les 3 motifs de contournement majoritaires et activer un mécanisme d'abstention/reprise manuelle propre.",
              "Envoyer un email au directeur pour demander de bloquer l'accès à Excel."
            ],
            "expected": 1,
            "explanation": "Retour immédiat au terrain. Comprendre les 3 irritants qui cassent la journée de l'opérateur permet de redécouper un wedge viable."
          },
          {
            "id": "c3",
            "prompt": "3. Quel objectif réaliste poser à l'Exec pour le jalon à 2 semaines ?",
            "options": [
              "Promettre 100 % d'automatisation sur tous les types de tickets.",
              "Réduire le périmètre aux 2 typologies de tickets propres (60 % du volume), ajouter une piste d'audit et un fallback manuel, et viser >= 75 % d'adoption mesurée sur une cohorte pilote de 5 opérateurs.",
              "Ne donner aucune métrique pour éviter de s'engager."
            ],
            "expected": 1,
            "explanation": "Wedge étroit, métrique opérationnelle claire, cohorte pilote et garde-fous : c'est la seule manière crédible de restaurer la confiance."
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
            "Un cahier des charges de 20 pages est presque toujours un piège : il mélange des souhaits politiques, des solutions prématurées et des hypothèses non vérifiées. Le FDE le déconstruit pour isoler la décision critique, son coût d'erreur et le système de record.",
            "À l'issue du cadrage, trois chiffres existent noir sur blanc : la baseline actuelle, le seuil « assez bon pour déployer » et la condition d'arrêt si l'hypothèse s'avère fausse en deux semaines."
          ],
          "bullets": [
            "Séparer fait observé, inférence, hypothèse et inconnu.",
            "Définir explicitement ce qui est DEDANS et ce qui est DEHORS du wedge.",
            "Lab S2 : recadrer un RFP de 20 pages en un wedge livrable en 3 semaines avec jalons datés."
          ],
          "callout": "Si un inconnu bloque le design, poser une question précise. Sinon avancer avec une hypothèse explicite et ce qui l'invaliderait."
        },
        {
          "id": "f3_m2",
          "code": "M2 (S3-S5)",
          "title": "Intégration en milieu hostile",
          "paragraphs": [
            "En mission FDE, les systèmes clients ne respectent pas les manuels : webhooks manquants, rate limits non documentés, fuseaux horaires incohérents, PII mélangées dans des champs texte libre et changements de schéma silencieux.",
            "L'ingénieur apprend à concevoir des connecteurs défensifs : validation stricte de schéma en entrée (quarantaine des lignes invalides), clés d'idempotence, backoff exponentiel, lignage des données et principe du moindre privilège."
          ],
          "bullets": [
            "Batch vs stream : choisir le batch borné tant que le temps réel n'apporte pas un gain métier démontré.",
            "Gestion des secrets, isolation tenant et journalisation des accès sans fuite de PII.",
            "Lab S5 : brancher un service sur deux sources volontairement cassées (latence erratique, doublons, colonnes renommées sans préavis)."
          ],
          "callout": "Un connecteur qui échoue silencieusement est pire qu'un connecteur qui s'arrête bruyamment : il corrompt la confiance métier."
        },
        {
          "id": "f3_m3",
          "code": "M3 (S6-S7)",
          "title": "Design déployable et sûreté opérationnelle",
          "paragraphs": [
            "La frontière entre un prototype et un système opéré passe par la capacité à encaisser une panne un vendredi à 17 h sans perdre de données. L'architecture reste minimale mais dotée de garde-fous industriels.",
            "Chaque déploiement inclut des SLO pragmatiques, des alertes actionnables (pas de bruit), des feature flags, un déploiement progressif (canary / cohorte pilote), un rollback testé et un kill switch accessible."
          ],
          "bullets": [
            "Interfaces opérateurs : prévoir les états vides, les messages d'erreur exploitables et la piste d'audit complète.",
            "Rien ne « reste de la démo » : supprimer tokens partagés, contournements CORS et comptes génériques avant la prod.",
            "Lab S7 : mener une mise en prod progressive avec injection de pannes en direct et rollback sous contrainte de temps."
          ],
          "callout": "Un rollback non testé avant la mise en production n'existe pas."
        },
        {
          "id": "f3_m4",
          "code": "M4 (S8-S9)",
          "title": "IA, RAG et Agents sous contrôle",
          "paragraphs": [
            "L'IA n'est déployée que lorsqu'elle bat une approche déterministe sur une tâche bornée. Avant d'optimiser le moindre prompt ou de choisir un modèle, le FDE construit un jeu d'évaluation représentatif issu des vraies données client (cas nominaux, cas limites, pièges).",
            "Sur le RAG, la récupération se mesure indépendamment de la génération : respect strict des ACL/droits documentaires, citations vérifiables et capacité d'abstention. Sur les agents, on impose des outils minimaux, des limites d'action, des traces complètes et un humain dans la boucle dès que l'erreur coûte cher."
          ],
          "bullets": [
            "Refuser « on mettra un vector store » sans stratégie de chunking, filtrage de droits et métriques de rappel/précision.",
            "Rejeter les benchmarks publics comme preuve sur les données du client et éviter le fine-tuning avant d'avoir épuisé contexte, outils et evals.",
            "Lab S9 : remplacer un prototype LLM fragile par un workflow hybride évalué avec tests de régression et fallback déterministe."
          ],
          "callout": "Pas d'agent autonome là où un workflow déterministe avec un appel LLM borné suffit."
        },
        {
          "id": "f3_m5",
          "code": "M5 (S10-S11)",
          "title": "Parties prenantes, arbitrages et retour plateforme",
          "paragraphs": [
            "Un FDE sénior débloque autant par la clarté de sa communication que par son code. Il sait dire non sans rompre la relation, nommer les trade-offs (délai, risque, coût, dette, lock-in) et ne jamais promettre à la place du client ou de l'équipe Produit.",
            "Il structure le passage de relais : runbooks pour l'Engineering client, dossier sécurité pour le RSSI, bilan chiffré pour l'Exec et proposition d'industrialisation pour le Product Manager."
          ],
          "bullets": [
            "Traduire le même fait technique en quatre formats adaptés : Opérateur, Engineering client, Sécurité/Légal, Exec.",
            "Transformer une contrainte politique en risque daté avec propriétaire explicite.",
            "Lab S11 : jeux de rôle face à un RSSI bloquant, un sponsor impatient et un PM qui refuse la demande d'évolution."
          ],
          "callout": "Ne jamais dire « ça dépend » sans nommer l'axe de décision et votre choix par défaut."
        },
        {
          "id": "f3_m6",
          "code": "Phase B (M4-M18)",
          "title": "Passage au niveau Sénior : les 4 preuves terrain",
          "paragraphs": [
            "Aucune formation théorique ne fabrique un FDE sénior. La Phase A (12 semaines) rend un ingénieur autonome sur un déploiement complexe. La séniorité se valide sur le terrain réel, entre le 4e et le 18e mois, par quatre preuves observables et vérifiables."
          ],
          "bullets": [
            "Preuve 1 : avoir livré seul un wedge de bout en bout jusqu'à l'adoption mesurée par des opérateurs réels.",
            "Preuve 2 : avoir arrêté ou redécoupé un projet mal parti en convainquant un sponsor Exec sur la base de faits et de risques.",
            "Preuve 3 : avoir géré un incident en production sans perte de données ni rupture de confiance client, suivi d'un post-mortem et d'un durcissement.",
            "Preuve 4 : avoir fait entrer au moins une brique terrain dans le produit core, en chiffrant le coût de maintien custom évité."
          ],
          "callout": "La séniorité FDE n'est pas un titre d'ancienneté : c'est la capacité prouvée à protéger la valeur client et la plateforme sous pression réelle."
        }
      ],
      "quiz": [
        {
          "id": "f3_q1",
          "question": "Avant d'optimiser les prompts d'un pipeline IA chez un client, quelle étape est obligatoire ?",
          "options": [
            "Fine-tuner un modèle open-source sur un jeu de données synthétique.",
            "Construire un jeu d'évaluation sur des cas réels du client avec une baseline mesurée.",
            "Déployer un système multi-agents pour couvrir tous les cas.",
            "Choisir le modèle le plus cher du marché."
          ],
          "answer": 1,
          "explanation": "Sans jeu d'évaluation sur données réelles et baseline, impossible de savoir si une modification de prompt améliore le système ou crée des régressions silencieuses."
        },
        {
          "id": "f3_q2",
          "question": "Dans un système RAG en entreprise, quel risque sécurité est le plus fréquemment oublié lors des prototypes ?",
          "options": [
            "La couleur de l'interface de chat.",
            "Le respect des droits d'accès (ACL) sur les documents indexés : un utilisateur ne doit jamais récupérer un extrait auquel il n'a pas accès dans la source.",
            "Le choix du format JSON vs YAML.",
            "La taille du logo client."
          ],
          "answer": 1,
          "explanation": "Un index vectoriel global sans filtrage strict des permissions (ACL/RBAC) crée une fuite de données interne majeure dès la mise en production."
        },
        {
          "id": "f3_q3",
          "question": "Le client souhaite absolument du streaming temps réel (Kafka) pour un rapport financier consulté une fois par matinée. Que recommande un FDE ?",
          "options": [
            "Accepter Kafka pour faire plaisir à l'équipe technique.",
            "Recommander un batch planifié simple et idempotent, en nommant le trade-off (délai divisé par 3, risque opérationnel réduit, zéro gain métier au temps réel).",
            "Construire les deux en parallèle.",
            "Refuser le projet."
          ],
          "answer": 1,
          "explanation": "Choisir le plus simple qui tient les contraintes métier. Le temps réel non justifié ajoute de la latence de livraison et de la complexité d'exploitation."
        },
        {
          "id": "f3_q4",
          "question": "Un agent IA doit modifier des dossiers de remboursement clients. Quel garde-fou est prioritaire ?",
          "options": [
            "Lui donner un accès admin complet pour éviter les erreurs de permission.",
            "Limiter ses outils, imposer un plafond d'action, journaliser chaque appel et exiger une validation humaine au-delà d'un seuil financier défini.",
            "Désactiver les logs pour gagner en latence.",
            "Masquer à l'opérateur que la décision vient d'un modèle."
          ],
          "answer": 1,
          "explanation": "Outils minimaux, permissions étroites, traces complètes et humain dans la boucle dès que le coût d'erreur est élevé."
        },
        {
          "id": "f3_q5",
          "question": "Qu'est-ce qui valide réellement le passage au niveau FDE Sénior en Phase B ?",
          "options": [
            "L'obtention de 100 % à un QCM théorique.",
            "Quatre preuves observables en mission réelle (wedge adopté, redécoupage assumé face à un Exec, incident prod maîtrisé, brique remontée dans le core).",
            "Avoir passé 2 ans dans l'entreprise.",
            "Avoir rédigé la documentation marketing du produit."
          ],
          "answer": 1,
          "explanation": "La séniorité FDE s'éprouve sur des blocages réels en production et en gouvernance, jamais uniquement en laboratoire."
        },
        {
          "id": "f3_q6",
          "question": "Face à un PM qui refuse d'intégrer votre connecteur terrain dans le produit core, quel argument est le plus efficace ?",
          "options": [
            "Insister sur le fait que le client actuel est très mécontent.",
            "Présenter des faits chiffrés : récurrence sur plusieurs comptes, coût de maintenance custom évité, et interface généralisable déjà validée en prod.",
            "Contourner le PM et merger directement dans le dépôt core.",
            "Abandonner le client."
          ],
          "answer": 1,
          "explanation": "Le FDE parle en coûts, récurrence et design éprouvé, pas en urgence émotionnelle d'un compte isolé."
        }
      ],
      "caseStudy": {
        "type": "capstone",
        "title": "Capstone S12 : Simulation de déploiement en 3 actes",
        "intro": "Vous déployez un système d'aide à la validation de factures fournisseurs chez un groupe industriel (wedge initial : 1 filiale, 200 factures/jour, validation humaine obligatoire au-dessus de 5 000 EUR). Trois crises surviennent coup sur coup. Arbitrez chaque acte.",
        "acts": [
          {
            "id": "act1",
            "day": "Acte 1 — Jour 3 : Changement de périmètre",
            "situation": "Le sponsor Exec, enthousiasmé par les premiers tests, demande par email d'inclure 4 autres filiales et le paiement automatique immédiat avant le comité de vendredi.",
            "options": [
              "Accepter pour montrer de la réactivité et travailler de nuit.",
              "Répondre avec un arbitrage clair : tenir le wedge de vendredi sur 1 filiale avec validation humaine pour prouver la fiabilité, et proposer un jalon chiffré (S+3) pour les 4 filiales une fois le taux d'erreur validé sous 1 %.",
              "Ignorer l'email et livrer uniquement ce qui était prévu sans prévenir."
            ],
            "expected": 1,
            "explanation": "Dire non sans bloquer la relation : protéger la sûreté sur les actions irréversibles (paiement), tenir la preuve de valeur vendredi, et transformer la demande en phase 2 conditionnée par une métrique."
          },
          {
            "id": "act2",
            "day": "Acte 2 — Jour 4 : Blocage RSSI",
            "situation": "Le RSSI bloque la mise en production : il découvre que les PDF contiennent des RIB et craint une rétention non maîtrisée par le fournisseur LLM.",
            "options": [
              "Contourner la sécurité en lançant la prod sur un serveur de test.",
              "Produire sous 2 h une fiche de blast radius : masquage PII/RIB avant appel LLM (extraction déterministe des champs sensibles), zéro rétention contractuelle (ZDR), journal d'audit et validation conjointe sur un échantillon anonymisé.",
              "Dire au sponsor que le RSSI bloque tout et attendre."
            ],
            "expected": 1,
            "explanation": "On traite le RSSI comme un partenaire de gestion du risque : réduire concrètement la surface d'exposition (masquage déterministe des RIB, ZDR, audit) plutôt que négocier à vide."
          },
          {
            "id": "act3",
            "day": "Acte 3 — Jour 5 : Incident de données en production",
            "situation": "Deux heures après l'ouverture pilote, l'ERP client pousse un export où le séparateur décimal passe de « . » à « , ». 18 factures sont rejetées et 2 risquent un montant multiplié par 100.",
            "options": [
              "Laisser tourner le temps de corriger le parseur en production.",
              "Activer immédiatement le kill switch sur l'ingestion automatique, isoler les 20 factures en quarantaine, prévenir les opérateurs avec procédure de reprise manuelle, puis ajouter un test de validation de schéma + contrôle de cohérence montant avant réouverture.",
              "Supprimer les 20 factures de la base pour repartir proprement."
            ],
            "expected": 1,
            "explanation": "Zéro perte de données, arrêt propre via kill switch, communication immédiate aux opérateurs, puis durcissement par test de non-régression avant réactivation."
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
      "role": "Explorer, rejouer et documenter des APIs client mal documentées avant d'écrire le moindre connecteur.",
      "when": "Dès le Jour 1 de découverte technique pour tester auth, pagination, rate limits et codes d'erreur réels.",
      "pitfall": "Se fier à une documentation Swagger périmée au lieu de vérifier les payloads réels sur l'environnement client."
    },
    {
      "id": "t02",
      "name": "OpenAPI / JSON Schema / Pydantic",
      "category": "Intégration & API",
      "role": "Verrouiller les contrats d'interface et valider strictement les données entrantes/sortantes.",
      "when": "À chaque frontière avec un système client pour isoler immédiatement les dérives de schéma.",
      "pitfall": "Laisser passer des champs optionnels non typés qui cassent silencieusement un calcul en aval."
    },
    {
      "id": "t03",
      "name": "Temporal / Celery / SQS",
      "category": "Intégration & API",
      "role": "Orchestrer des workflows durables avec retries contrôlés, dead-letter queues et reprise sur panne.",
      "when": "Dès qu'une chaîne d'appels externes dépasse quelques secondes ou touche plusieurs systèmes instables.",
      "pitfall": "Enchaîner des appels HTTP synchrones sans timeout ni clé d'idempotence."
    },
    {
      "id": "t04",
      "name": "ngrok / Tailscale / SSH Tunneling",
      "category": "Intégration & API",
      "role": "Tester des webhooks et diagnostiquer des flux réseau en environnement cloisonné (avec accord sécu).",
      "when": "En phase de cadrage ou de debug d'intégration sur environnement de pré-production autorisé.",
      "pitfall": "Oublier un tunnel ouvert ou l'utiliser en contournant la politique réseau du RSSI."
    },
    {
      "id": "t05",
      "name": "DuckDB / SQL (PostgreSQL)",
      "category": "Données & Qualité",
      "role": "Profiler rapidement des exports sales (CSV, Parquet, JSON) et établir la baseline chiffrée en quelques minutes.",
      "when": "Dès la réception du premier échantillon de données client pour détecter doublons, nulls et anomalies.",
      "pitfall": "Construire un pipeline complexe avant d'avoir compté les valeurs nulles et les clés cassées dans la source."
    },
    {
      "id": "t06",
      "name": "dbt (data build tool)",
      "category": "Données & Qualité",
      "role": "Structurer des transformations SQL versionnées, testées (unicité, non-nullité, intégrité) et documentées.",
      "when": "Lorsque plusieurs tables sources doivent être nettoyées et reliées avec un lignage auditable.",
      "pitfall": "Empiler des requêtes ad hoc non testées directement dans le code applicatif."
    },
    {
      "id": "t07",
      "name": "Great Expectations / Soda / Pandera",
      "category": "Données & Qualité",
      "role": "Poser des contrats de qualité de données automatisés avec mise en quarantaine en cas d'anomalie.",
      "when": "En entrée de tout pipeline alimenté par un ERP, un CRM ou des fichiers déposés par des humains.",
      "pitfall": "Alerter sur 40 règles mineures jusqu'à ce que personne ne lise plus les alertes."
    },
    {
      "id": "t08",
      "name": "Airbyte / Fivetran / Scripts Python bornés",
      "category": "Données & Qualité",
      "role": "Ingérer des sources standards (connecteurs gérés) ou spécifiques (scripts idempotents simples).",
      "when": "Choisir un connecteur géré pour du standard (Salesforce, HubSpot) et un script court pour du legacy spécifique.",
      "pitfall": "Recoder un connecteur standard complet ou forcer un outil générique sur une API maison tordue."
    },
    {
      "id": "t09",
      "name": "OpenTelemetry (Traces, Logs, Métriques)",
      "category": "Observabilité & Prod",
      "role": "Tracer une requête de bout en bout entre l'interface opérateur, le backend, le LLM et l'API client.",
      "when": "Dès le premier déploiement pilote pour diagnostiquer en minutes et non en jours.",
      "pitfall": "Logger des payloads bruts contenant des données personnelles (PII) ou des secrets."
    },
    {
      "id": "t10",
      "name": "Datadog / Grafana + Prometheus",
      "category": "Observabilité & Prod",
      "role": "Suivre les SLO, la latence, les taux d'erreur et surtout les métriques métier en production.",
      "when": "Pour piloter le lancement pilote et prouver la valeur à l'Exec sur un tableau de bord partagé.",
      "pitfall": "Surveiller uniquement le CPU et les HTTP 200 sans aucun indicateur d'adoption ou d'erreur métier."
    },
    {
      "id": "t11",
      "name": "Sentry",
      "category": "Observabilité & Prod",
      "role": "Capturer les exceptions applicatives (frontend et backend) avec contexte reproductible.",
      "when": "Indispensable sur les interfaces opérateurs pour voir ce qui casse réellement dans leur journée.",
      "pitfall": "Ne pas filtrer les erreurs non critiques ni relier les alertes à un propriétaire d'astreinte."
    },
    {
      "id": "t12",
      "name": "LaunchDarkly / Unleash / Feature Flags",
      "category": "Observabilité & Prod",
      "role": "Déployer progressivement par cohorte et disposer d'un kill switch instantané sans redéployer.",
      "when": "À chaque ouverture d'une nouvelle fonctionnalité ou d'une automatisation à risque.",
      "pitfall": "Accumuler des flags obsolètes jamais nettoyés qui rendent le comportement imprévisible."
    },
    {
      "id": "t13",
      "name": "Docker / Terraform / GitHub Actions",
      "category": "Observabilité & Prod",
      "role": "Garantir des déploiements reproductibles, versionnés et un rollback rapide en un clic.",
      "when": "Dès le passage hors poste local, y compris pour un déploiement on-premise ou VPC client.",
      "pitfall": "Faire des modifications manuelles en SSH sur le serveur de production (configuration drift)."
    },
    {
      "id": "t14",
      "name": "Langfuse / Arize Phoenix / Braintrust",
      "category": "IA, Evals & Agents",
      "role": "Tracer chaque appel LLM (prompts, coûts, latences, outils appelés) et faire tourner des campagnes d'évaluation.",
      "when": "Obligatoire avant toute mise en prod d'un workflow IA pour détecter les régressions.",
      "pitfall": "Évaluer un prompt « au feeling » sur 3 exemples au lieu d'un dataset réel versionné."
    },
    {
      "id": "t15",
      "name": "Promptfoo / Pytest + Golden Datasets",
      "category": "IA, Evals & Agents",
      "role": "Automatiser les tests de non-régression IA dans la CI sur des cas réels et des tests d'injection.",
      "when": "Avant chaque changement de modèle, de prompt ou de stratégie de récupération RAG.",
      "pitfall": "Utiliser des benchmarks publics au lieu des cas pièges tirés de la production du client."
    },
    {
      "id": "t16",
      "name": "Presidio / Regex déterministes (Masquage PII)",
      "category": "IA, Evals & Agents",
      "role": "Détecter et masquer les données sensibles (RIB, NSS, emails) avant envoi vers un modèle externe.",
      "when": "Systématiquement lorsque le dossier sécurité impose une réduction du blast radius PII.",
      "pitfall": "Croire qu'un prompt « ignore les données sensibles » suffit à satisfaire un RSSI."
    },
    {
      "id": "t17",
      "name": "Hybrid Search (BM25 + Vecteurs + Filtres ACL)",
      "category": "IA, Evals & Agents",
      "role": "Combiner recherche lexicale exacte (codes, références) et sémantique tout en appliquant les droits d'accès.",
      "when": "Sur tout projet RAG métier manipulant des références produit, contrats ou procédures internes.",
      "pitfall": "Déployer une recherche purement vectorielle qui rate les numéros de référence exacts et ignore les ACL."
    },
    {
      "id": "t18",
      "name": "OIDC / SAML 2.0 / Okta / Entra ID",
      "category": "Sécurité & IAM",
      "role": "Intégrer l'authentification unique (SSO) et la gestion des groupes/rôles de l'entreprise cliente.",
      "when": "Prérequis quasi systématique pour obtenir le feu vert production d'un grand compte.",
      "pitfall": "Traiter le SSO en fin de projet alors qu'il dépend souvent d'une équipe IAM externe aux délais longs."
    },
    {
      "id": "t19",
      "name": "Vault / AWS Secrets Manager / GCP Secret Manager",
      "category": "Sécurité & IAM",
      "role": "Stocker, faire tourner et auditer les clés API, certificats et identifiants sans jamais les commiter.",
      "when": "Dès la première connexion à un environnement client.",
      "pitfall": "Partager des clés de production par messagerie ou les laisser dans un fichier .env non chiffré."
    },
    {
      "id": "t20",
      "name": "OPA (Open Policy Agent) / Modèles RBAC-ABAC",
      "category": "Sécurité & IAM",
      "role": "Centraliser et tester les règles d'autorisation fines et l'isolation multi-tenant.",
      "when": "Dès que plusieurs entités, filiales ou niveaux hiérarchiques cohabitent sur la même instance.",
      "pitfall": "Disperser des conditions `if user.role == ...` incohérentes dans 15 endpoints différents."
    },
    {
      "id": "t21",
      "name": "ADR (Architecture Decision Records) & Runbooks",
      "category": "Delivery & Parties prenantes",
      "role": "Documenter les arbitrages (options écartées, trade-offs, dette custom) et les procédures d'exploitation.",
      "when": "À chaque décision structurante et avant la passation à l'Engineering client ou au Support.",
      "pitfall": "Garder tout le contexte dans la tête du FDE et bloquer toute passation future."
    },
    {
      "id": "t22",
      "name": "Linear / Jira + Tableau de risques datés",
      "category": "Delivery & Parties prenantes",
      "role": "Rendre visibles les dépendances client, les jalons courts et le propriétaire unique de chaque risque.",
      "when": "Dès le kick-off du wedge pour aligner Opérateurs, Engineering client, Sécurité et Exec.",
      "pitfall": "Laisser un blocage politique sans date limite ni propriétaire explicite jusqu'à la veille du go-live."
    }
  ]
};
