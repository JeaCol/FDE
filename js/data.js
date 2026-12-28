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
            "Avant d'idéaliser le titre, il faut le regarder froidement : « Forward Deployed Engineer » (FDE), popularisé par Palantir puis repris en boucle par les éditeurs IA, est aussi un buzzword du moment. Ce qu'il désigne — un ingénieur logiciel expérimenté capable de livrer en production dans un système d'information client complexe — existait bien avant sous d'autres noms : Staff Implementation Engineer, Solutions Architect qui code ou Tech Lead terrain.",
            "S'il répond malgré tout à un vrai problème structurel dans le logiciel B2B complexe, c'est parce qu'un produit générique échoue rarement par manque de fonctionnalités sur sa brochure : il échoue à l'atterrissage. Entre la signature du contrat et le premier opérateur qui utilise réellement l'outil tous les matins, il y a un fossé d'intégration, de données imparfaites, de sécurité et d'habitudes métier que ni le support ni la roadmap produit ne savent absorber seuls."
          ],
          "sections": [
            {
              "heading": "Le fossé d'atterrissage : là où meurent les déploiements",
              "paragraphs": [
                "Dans un grand compte ou une ETI industrielle, aucune donnée n'est propre et aucun processus ne correspond exactement au diagramme officiel. Les identifiants clients sont dupliqués entre l'ERP et le CRM, le SSO impose un provisionnement par une équipe IAM débordée, et les opérateurs maintiennent un fichier Excel parallèle pour gérer les 15 % d'exceptions que le logiciel historique ne couvre pas.",
                "Si l'éditeur envoie uniquement un Customer Success Manager ou un consultant fonctionnel, celui-ci constate les blocages mais ne peut ni inspecter les payloads API, ni écrire un connecteur idempotent, ni négocier un schéma de sécurité crédible avec le RSSI. À l'inverse, si l'éditeur renvoie chaque irritant client vers l'équipe SWE Produit, la roadmap core explose sous des cas particuliers incompatibles entre eux."
              ],
              "example": {
                "title": "Exemple terrain — Pourquoi la démo ne survit pas au Jour 1",
                "body": "En avant-vente, un outil d'aide au rapprochement de factures traite 20 PDF propres en 40 secondes. Une fois signé, le client fournit 12 000 factures réelles : 18 % sont des scans penchés, 4 % sont des doublons de relance fournisseur, et les bons de commande SAP contiennent des lignes annulées sans indicateur explicite. Sans ingénieur sur place capable de profiler les données, redécouper le périmètre et construire une quarantaine propre, le déploiement s'enlise pendant 6 mois et le contrat n'est jamais renouvelé."
              }
            },
            {
              "heading": "Ce qui distingue un vrai mandat FDE d'un simple renommage",
              "paragraphs": [
                "Créer des fiches de poste « FDE » sans changer l'organisation ne sert à rien. Le rôle n'a d'existence réelle que si deux conditions sont réunies simultanément : un ownership direct sur la mise en production du premier cas d'usage chez le client, et une autorité concrète pour rapatrier dans le produit core ce qui se répète d'un compte à l'autre.",
                "Sans ownership production, on retombe dans l'avant-vente (on enchaîne les POC spectaculaires qui ne passent jamais le RSSI). Sans autorité de retour vers le produit, on retombe dans le modèle ESN (on facture ou on offre du développement sur mesure jusqu'à étouffer la marge de l'éditeur)."
              ],
              "bullets": [
                "Problème d'abord : avant d'ouvrir un IDE ou de dessiner une architecture, comprendre qui agit au quotidien, sur quelles données, quelle décision est prise, combien coûte une erreur et qui a intérêt à ce que ça marche (ou échoue).",
                "Le terrain prime sur l'élégance : une intégration sobre qui passe le SSO, le RBAC, la latence réseau et les données sales bat systématiquement un design théoriquement parfait mais bloqué en revue sécurité.",
                "Double loyauté assumée : livrer un résultat opérationnel mesurable chez le client tout en protégeant la maintenabilité de la plateforme éditeur."
              ]
            },
            {
              "heading": "Quand ne PAS créer d'équipe FDE",
              "paragraphs": [
                "Un modèle déployé coûte cher en ingénieurs séniors et ne passe à l'échelle que si la valeur annuelle par contrat (ACV) et la complexité d'intégration le justifient. Sur un produit SaaS self-serve vendu quelques centaines d'euros par mois, recruter des FDE est une erreur économique : il faut investir dans des SWE Produit, un onboarding sans friction et de la documentation claire, pas masquer des défauts produit par de la main-d'œuvre ingénieur."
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
            "La confusion entre FDE, Solutions Engineer, Consultant ESN, TAM et SWE Produit est la première cause d'échec des équipes déployées. Non pas pour des raisons d'ego ou d'organigramme, mais parce que chacun de ces métiers répond à des incitations économiques et temporelles différentes. Quand on demande au mauvais rôle de porter la mauvaise phase, les effets pervers apparaissent en quelques semaines.",
            "Quatre axes suffisent pour tracer une frontière nette, indépendamment de l'intitulé RH utilisé dans votre entreprise : qui porte l'exploitation de la mise en production client, à quelle distance des opérateurs réels il travaille, sur quel horizon temporel il est évalué, et quelle boucle de retour il alimente vers le produit core."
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
                "C'est la frontière la plus souvent violée. Un bon Solutions Engineer sait coder, comprend les APIs et construit vite un prototype convaincant pour sécuriser une signature. Mais son incitation est de prouver la faisabilité en 5 jours : il utilise un jeu de données nettoyé, un compte de service partagé, pas de gestion de reprise sur panne et aucun runbook.",
                "Le drame survient quand le client, ravi par la démo, demande de « laisser tourner le POC en pilote dès lundi ». Si le FDE (ou l'équipe d'implémentation) accepte de promouvoir tel quel un prototype d'avant-vente sans repasser par les fondamentaux (authentification, droits, validation de schéma, observabilité, kill switch), le premier incident de production ruine la crédibilité de l'éditeur."
              ]
            },
            {
              "heading": "FDE vs SWE Produit : une tension saine à arbitrer",
              "paragraphs": [
                "Un SWE Produit protège la cohérence d'une plateforme utilisée par N clients sur plusieurs années. Il doit refuser les raccourcis spécifiques qui casseraient les migrations futures ou doubleraient la surface de tests. Un FDE, lui, doit débloquer une valeur mesurable sur un terrain réel en quelques semaines.",
                "Cette tension n'est pas un dysfonctionnement : c'est le moteur du modèle. Sans SWE Produit pour dire non aux cas isolés, le produit devient un assemblage ingérable de drapeaux clients. Sans FDE pour confronter la plateforme à des SI hostiles, la roadmap core reste théorique et passe à côté des vrais bloqueurs d'adoption."
              ]
            },
            {
              "heading": "FDE vs TAM / Support : savoir organiser sa propre sortie",
              "paragraphs": [
                "Un FDE n'a pas vocation à devenir le point de support permanent du compte qu'il a déployé. Dès le lancement du premier périmètre (wedge), la passation doit être préparée : documentation d'exploitation (runbooks) pour l'Engineering client et le Support éditeur, tableaux de bord d'adoption partagés avec le TAM, et calendrier clair de désengagement.",
                "Si le sponsor client appelle encore le FDE six mois plus tard pour une erreur 500 sur un export standard, le problème n'est pas relationnel : c'est que la frontière de passation n'a jamais été tenue."
              ],
              "example": {
                "title": "Règle de passation opérationnelle",
                "body": "Une mission FDE est terminée quand trois critères sont réunis : (1) la métrique métier cible est mesurée en production sur au moins 30 jours, (2) le Support ou l'Engineering client sait diagnostiquer et relancer le système sans appeler le FDE grâce aux runbooks, et (3) le tri entre briques remontées dans le produit core et code custom assumé a été acté par écrit."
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
            "Même en recrutant d'excellents ingénieurs, une organisation FDE se dégrade vite si la direction commerciale, le produit et l'ingénierie ne protègent pas ses frontières. Dans la pratique, presque tous les échecs d'équipes FDE proviennent de quatre dérives structurelles prévisibles."
          ],
          "sections": [
            {
              "heading": "1. L'effet buzzword (renommage sans mandat)",
              "paragraphs": [
                "Pour attirer des ingénieurs sur un marché tendu ou rassurer des investisseurs, certaines entreprises renomment leur équipe de support avancé, d'avant-vente ou d'intégrateurs en « Forward Deployed Engineers ». Rien ne change dans les faits : ils n'ont ni accès au dépôt core, ni droit de veto sur un périmètre irréaliste, ni temps alloué à la capitalisation produit.",
                "Résultat prévisible sous 6 à 9 mois : les ingénieurs séniors recrutés sur la promesse d'un rôle produit-terrain comprennent le décalage et partent, tandis que l'entreprise reste avec une équipe de prestations mal dimensionnée."
              ]
            },
            {
              "heading": "2. Le prestataire gratuit (dette one-off cachée)",
              "paragraphs": [
                "En fin de trimestre, la pression commerciale pousse à promettre du sur-mesure pour conclure un contrat stratégique : un connecteur pour un ERP maison, un workflow d'approbation unique ou un export réglementaire spécifique. Si le FDE absorbe cette demande en silence pour « sauver le deal », il crée une dette invisible.",
                "Au bout d'un an, l'équipe passe 70 % de son temps à maintenir des scripts spécifiques pour d'anciens clients et n'a plus aucune capacité pour déployer les nouveaux comptes. Le remède n'est pas de refuser tout développement spécifique, mais d'expliciter son coût, son propriétaire et sa date de fin avant de l'écrire."
              ]
            },
            {
              "heading": "3. Le mode démo permanente (zéro mise en prod)",
              "paragraphs": [
                "Un FDE qui adore explorer de nouveaux problèmes mais évite la friction administrative (revue RSSI, intégration SSO, contrats de données, conduite du changement opérateur) finit par enchaîner les prototypes brillants qui ne franchissent jamais la porte de la production.",
                "Ce syndrome est amplifié par de mauvais KPI : si l'on félicite l'équipe au moment de la présentation au COMEX plutôt que 60 jours après l'ouverture réelle aux opérateurs, l'organisation récompense le théâtre technique."
              ]
            },
            {
              "heading": "4. L'îlot coupé du produit core",
              "paragraphs": [
                "Lorsque l'équipe Produit considère les FDE comme une « équipe services » secondaire et ignore leurs retours, le coût de déploiement ne baisse jamais. Les FDE recodent cinq fois la même gestion de droits, le même connecteur SFTP ou le même mécanisme de quarantaine pour cinq clients différents.",
                "L'antidote est bilatéral : la direction Produit doit réserver une capacité réelle pour absorber les briques terrain éprouvées, et les FDE doivent présenter des dossiers chiffrés (récurrence sur N comptes, jours d'ingénierie économisés, contrat d'interface déjà validé en prod) plutôt que de remonter l'urgence émotionnelle d'un seul client."
              ],
              "example": {
                "title": "Diagnostic rapide de santé d'une équipe FDE",
                "body": "Posez trois questions en revue trimestrielle : (1) Quel pourcentage des déploiements lancés il y a 90 jours sont encore utilisés chaque semaine par de vrais opérateurs ? (2) Combien de FDE sont immobilisés depuis plus de 6 mois sur un même compte sans date de sortie ? (3) Combien de capacités terrain sont entrées dans le produit core ce trimestre ? Si les réponses sont inconnues, le modèle dérive déjà."
              }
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
            "Une mission terrain commence presque toujours par un énoncé vague : « automatiser la gestion des litiges », « accélérer le rapprochement comptable » ou « mettre de l'IA sur nos tickets support ». Si l'ingénieur traduit cet énoncé directement en architecture technique, il construit la mauvaise solution à grande vitesse.",
            "Le travail du Jour 1 consiste à descendre du discours managérial au travail réel. On observe deux ou trois opérateurs sur leur poste pendant une demi-journée : quels écrans ils ouvrent, quelles données ils copient-collent, quels fichiers Excel parallèles servent à contourner l'ERP, où ils perdent réellement du temps et combien coûte une erreur en bout de chaîne."
          ],
          "sections": [
            {
              "heading": "Séparer faits, inférences, hypothèses et inconnus",
              "paragraphs": [
                "En phase de découverte, un manager vous donnera souvent des ordres de grandeur approximatifs (« 95 % de nos dossiers sont propres », « les opérateurs passent 3 heures par jour dessus »). Ce ne sont pas des faits : ce sont des hypothèses déclaratives. Le FDE les vérifie immédiatement par deux moyens : l'observation directe et le profilage d'un échantillon réel de données (avec DuckDB ou SQL en une heure).",
                "Noter explicitement ce qui est prouvé, ce qui est supposé et ce qui reste inconnu évite les mauvaises surprises trois semaines plus tard. Si un inconnu bloque le design (par exemple la structure exacte d'un droit d'accès), on pose une question précise et on attend la réponse ; sinon on avance avec une hypothèse écrite et le critère qui l'invaliderait."
              ]
            },
            {
              "heading": "Définir la baseline, le seuil Go et la condition d'arrêt",
              "paragraphs": [
                "Avant d'écrire une ligne de code, trois repères doivent exister par écrit. D'abord la baseline actuelle : combien de minutes par dossier, quel taux d'erreur, quel volume quotidien. Ensuite le seuil « assez bon pour déployer » : on ne vise pas 100 % de perfection dès la V1, on vise le niveau à partir duquel l'opérateur gagne réellement du temps sans augmenter le risque métier.",
                "Enfin, la condition d'échec : qu'est-ce qui prouverait, au bout de deux semaines de pilote, que notre approche ne fonctionne pas et doit être arrêtée ou recadrée ? Poser cette condition dès le départ protège contre les projets zombies."
              ]
            },
            {
              "heading": "Découper le Wedge : une seule boucle complète de valeur",
              "paragraphs": [
                "Un wedge n'est pas un « mini-POC » sans sécurité ; c'est le plus petit système complet qui traverse toute la chaîne en production : une entrée réelle, une action ou suggestion utile, une mesure d'impact et une boucle d'itération. Tout ce qui n'est pas indispensable pour prouver cette première boucle sort explicitement du périmètre (colonne DEHORS).",
                "Le couplage avec l'aval est brutal : chaque source de données supplémentaire ou chaque permission d'écriture ajoutée au wedge double les revues sécurité, multiplie les cas limites et repousse la première mesure réelle de plusieurs mois."
              ],
              "example": {
                "title": "Exemple de recadrage — De 6 mois à 3 semaines",
                "body": "Demande initiale : « Automatiser le traitement et le paiement des factures fournisseurs des 5 filiales européennes. » Wedge retenu : « 1 seule filiale (200 factures/jour), extraction assistée et contrôle d'écart avec le bon de commande, validation humaine obligatoire au-dessus de 5 000 EUR, zéro paiement automatique en V1. » En retirant 4 filiales et l'action financière irréversible, la revue RSSI passe en 4 jours au lieu de 3 mois."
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
            "Une fois le wedge borné, l'ingénieur affronte la réalité du système d'information client. Sur le papier, il y a une API REST et un annuaire d'entreprise. Sur le terrain, la documentation Swagger a deux ans de retard, les rate limits ne sont pas documentés, les webhooks arrivent parfois en double (ou pas du tout), et certains champs texte libre mélangent commentaires métier et données personnelles (PII).",
            "L'objectif n'est pas de concevoir une architecture brillante, mais une intégration défensive capable de survivre à un réseau instable, à un schéma qui change sans préavis et à un audit sécurité."
          ],
          "sections": [
            {
              "heading": "Identité, droits et isolement avant les fonctionnalités",
              "paragraphs": [
                "Le SSO (OIDC ou SAML 2.0 via Okta / Entra ID) et le contrôle d'accès (RBAC / ABAC) sont presque toujours sur le chemin critique parce qu'ils dépendent d'une équipe IAM client surchargée. Les traiter en dernière semaine est une erreur classique qui décale le lancement d'un mois.",
                "La règle d'arbitrage est non négociable : la sûreté gagne toujours sur les données, les droits et les actions irréversibles. Si l'API cliente ne permet pas de cloisonner les écritures par entité, on ne contourne pas le problème avec un filtre dans le frontend : on remonte d'un cran et on redécoupe le wedge (par exemple en passant en mode proposition validée par un opérateur habilité)."
              ]
            },
            {
              "heading": "Contrats de données, idempotence et quarantaine",
              "paragraphs": [
                "Toute donnée qui franchit la frontière du SI client doit passer par une validation de schéma stricte (Pydantic, JSON Schema, Pandera). Lorsqu'une colonne est renommée ou qu'un séparateur décimal change, le système ne doit jamais deviner silencieusement ni corrompre le système de record : les lignes invalides partent en quarantaine avec une alerte lisible et un lignage clair.",
                "De même, toute écriture vers un système externe doit être idempotente. Si un appel POST expire au bout de 30 secondes alors que l'ERP a bien créé la commande, un retry naïf crée un doublon. Une clé d'idempotence déterministe (ex. hash de la source + identifiant métier) ou une vérification d'état préalable élimine cette classe entière d'incidents."
              ]
            },
            {
              "heading": "Interfaces pour opérateurs : états vides, erreurs et reprise",
              "paragraphs": [
                "Un système déployable ne s'arrête pas au backend. Un opérateur qui tombe sur un écran blanc, un message « Error 500 » ou une suggestion sans explication retourne immédiatement sur son tableur Excel. L'interface doit montrer clairement la source de chaque valeur, permettre de corriger ou d'outrepasser une suggestion en un clic, et enregistrer qui a validé quoi (piste d'audit)."
              ],
              "example": {
                "title": "Batch borné vs streaming temps réel",
                "body": "Un ingénieur client propose d'installer Kafka + Debezium pour synchroniser les bons de commande. En vérifiant le terrain, on constate que l'ERP génère les bons une fois par nuit et que les opérateurs travaillent à partir de 8 h 30. Un batch quotidien idempotent exécuté à 6 h avec contrôle qualité et reprise automatique coûte 5 fois moins cher à opérer, se livre en 3 jours et répond exactement au besoin métier."
              }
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
            "Mettre en production ne signifie pas fusionner une branche `main` et envoyer un email d'annonce. C'est ouvrir un flux réel de façon progressive — sur une cohorte pilote limitée, derrière un feature flag, avec un rollback testé et un kill switch immédiatement actionnable — tout en mesurant l'impact opérationnel dès la première heure.",
            "En parallèle, la réussite d'un déploiement dépend autant de la clarté de la communication que de la qualité du code. Un même fait technique doit être traduit pour quatre interlocuteurs différents sans jamais diluer le risque ni promettre à la place d'un autre."
          ],
          "sections": [
            {
              "heading": "Instrumentation métier vs illusion des métriques techniques",
              "paragraphs": [
                "Surveiller uniquement le CPU, la latence P95 et le taux de réponses HTTP 200 crée une fausse impression de santé. Une API peut répondre en 120 ms avec 99,9 % de succès HTTP tout en produisant des résultats que 80 % des opérateurs rejettent ou contournent.",
                "Dès le lancement pilote, le tableau de bord doit exposer côte à côte la santé technique (erreurs, latences, files en quarantaine) et la santé métier : volume traité, temps médian par dossier, taux d'acceptation des suggestions, taux de bascule en manuel et motifs de rejet."
              ]
            },
            {
              "heading": "Traduire sans diluer : les 4 langages du FDE",
              "paragraphs": [
                "Envoyer un post-mortem plein de stacktraces au VP Opérations est aussi inefficace que d'envoyer un résumé commercial flou au RSSI. Chaque partie prenante attend les faits qui lui permettent de prendre sa décision :"
              ],
              "bullets": [
                "Opérateur : ce qui change concrètement dans sa journée, ce qui peut encore casser, et comment reprendre la main en manuel sans rien perdre.",
                "Engineering client : les contrats d'interface, les SLO, l'ownership de chaque brique, les runbooks de reprise et ce qui est attendu de leur équipe.",
                "Security / Legal : quelles données sont touchées (PII), où elles transitent, la politique de rétention / sous-traitance et le blast radius maximal en cas d'incident.",
                "Exec : le résultat mesuré face à la baseline, le calendrier, le risque résiduel et la décision précise attendue de lui — jamais de schéma d'architecture."
              ]
            },
            {
              "heading": "Traiter les blocages politiques comme des risques de delivery",
              "paragraphs": [
                "Dans un grand compte, un retard vient plus souvent d'un désaccord entre l'IT et le métier ou d'une attente de validation sécurité que d'un bug. Masquer ces blocages par diplomatie ne fait que retarder la crise jusqu'à la veille du go-live. Un FDE les rend visibles dans un tableau de risques partagé : description factuelle, impact sur le jalon, propriétaire unique et date limite."
              ],
              "example": {
                "title": "Exemple de point Exec en 4 lignes",
                "body": "« Pilote Filiale Est : 5/5 opérateurs actifs, temps médian passé de 6m30 à 2m45 sur 320 factures (0 erreur critique). Risque actif : l'équipe IAM n'a pas encore provisionné le groupe Entra ID pour la cohorte élargie (décalage estimé : +10 jours). Décision demandée : valider la priorité avec le Directeur IT avant jeudi 16 h pour tenir le jalon S3. »"
              }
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
            "La boucle FDE ne se ferme jamais à la mise en production : elle se ferme quand ce qui a été appris sur le terrain est trié et capitalisé. Sans cette étape, chaque nouveau client exige exactement le même effort d'ingénierie que le premier, et le modèle économique de l'éditeur s'effondre sous le poids des exceptions.",
            "À la clôture d'un wedge, le FDE réalise un audit lucide de tout ce qu'il a dû construire ou contourner, et classe chaque brique en deux catégories nettes : ce qui doit revenir dans le produit core, et ce qui reste spécifique au compte."
          ],
          "sections": [
            {
              "heading": "Convaincre l'équipe Produit avec des faits, pas avec l'urgence",
              "paragraphs": [
                "Les Product Managers reçoivent des dizaines de demandes par semaine et protègent leur roadmap. Arriver en disant « le client X exige cette fonctionnalité » échoue presque toujours. Ce qui fait basculer une priorisation, c'est un dossier court et chiffré : sur combien de comptes existants ou en pipe ce problème réapparaît, combien de jours FDE ont été consommés pour le contourner, et quel contrat d'interface propre a déjà fait ses preuves en production."
              ]
            },
            {
              "heading": "Assumer et borner la dette custom",
              "paragraphs": [
                "Tout ne doit pas entrer dans le produit core. Un mapping de 12 codes analytiques propres à un ERP maison des années 1990 n'a rien à faire dans la plateforme générique. Le FDE assume ce caractère custom par écrit (via un ADR) : pourquoi cette brique reste isolée, combien coûte sa maintenance annuelle, comment elle est isolée pour ne pas bloquer les mises à jour du produit, et qui en hérite après la passation."
              ],
              "example": {
                "title": "Tri de fin de mission — Exemple concret",
                "body": "Remonte dans le core : le module de quarantaine sur dérive de schéma SFTP et le masquage déterministe de RIB avant appel LLM (récurrent sur 4 clients industriels, 15 jours FDE économisés par déploiement). Reste custom et documenté : le script de correspondance des 12 codes analytiques Filiale Est (isolé en fichier de configuration versionné, maintenu par l'IT client)."
              }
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
            "Un cahier des charges (RFP) de 20 pages est presque toujours un piège : il mélange des compromis politiques internes au client, des solutions techniques prématurées (« déployer un agent autonome sur Kafka ») et des hypothèses jamais vérifiées sur la qualité des données. Le premier réflexe d'un FDE confirmé est de déconstruire ce document pour retrouver la décision métier élémentaire.",
            "Avant de concevoir la moindre architecture, six questions doivent recevoir une réponse concrète : qui agit réellement, sur quelles données, quelle décision est prise, quel est le coût d'une erreur (faux positif vs faux négatif), dans quel délai la décision doit tomber, et quel est l'incentive réel de l'opérateur qui va utiliser l'outil."
          ],
          "sections": [
            {
              "heading": "Déconstruire un RFP en 48 heures",
              "paragraphs": [
                "Plutôt que de répondre ligne par ligne aux 120 exigences du cahier des charges, on isole la boucle de valeur centrale : où le temps est-il perdu ou le risque financier concentré ? On demande ensuite deux accès immédiats : 2 heures d'observation sur le poste d'un opérateur et un échantillon brut (non nettoyé) de 500 à 1 000 enregistrements réels.",
                "Cet échantillon passé dans DuckDB ou PostgreSQL révèle en une heure ce que dix réunions ne disent jamais : taux de valeurs nulles, doublons silencieux, champs texte libre utilisés comme fourre-tout et écarts entre les référentiels."
              ]
            },
            {
              "heading": "Poser la baseline, le seuil Go et le contrat d'invalidité",
              "paragraphs": [
                "Le cadrage s'achève par un document court (1 à 2 pages, pas un slide deck de 40 pages) contenant trois chiffres non négociables : la baseline mesurée aujourd'hui, le seuil « assez bon pour déployer » qui déclenche le passage en pilote, et la condition d'arrêt qui prouverait en deux semaines que l'hypothèse est fausse.",
                "Toute zone d'ombre est classée explicitement : fait observé, inférence, hypothèse ou inconnu. Si un inconnu bloque le design (par exemple le modèle de droits), on pose une question unique et précise ; sinon on avance avec une hypothèse datée et ce qui l'invaliderait."
              ],
              "example": {
                "title": "Lab S2 — Recadrage d'un RFP",
                "body": "Face à un RFP de 20 pages demandant un portail multi-entités connecté à 4 ERP, l'exercice consiste à rédiger en 1 page le wedge livrable en 3 semaines (1 entité, 1 source, 1 métrique), la liste explicite de ce qui est DEHORS, et les 3 risques clients datés avec un propriétaire unique par risque."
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
            "En production chez un client réel, les systèmes sources ne respectent presque jamais les contrats théoriques : pagination incohérente, rate limits non documentés qui renvoient du HTTP 500 au lieu de 429, fuseaux horaires mélangés, données personnelles (PII) glissées dans des champs « commentaires » et colonnes renommées sans préavis lors d'une mise à jour nocturne.",
            "L'ingénieur apprend à concevoir des connecteurs défensifs qui partent du principe que la source finira par mentir, ralentir ou dupliquer ses événements."
          ],
          "sections": [
            {
              "heading": "Connecteurs défensifs : validation, quarantaine et reprise",
              "paragraphs": [
                "Chaque frontière d'entrée impose une validation de schéma stricte (OpenAPI, JSON Schema, Pydantic, Pandera). La question clé face à une ligne invalide n'est jamais « comment la faire passer quand même », mais « faut-il isoler cette ligne en quarantaine ou rejeter tout le lot ? ». Sur des factures indépendantes, la quarantaine partielle évite de bloquer 9 985 lignes propres à cause de 15 lignes corrompues ; sur une balance comptable, l'intégrité atomique impose de stopper le lot entier.",
                "Côté appels sortants, les retries doivent toujours combiner backoff exponentiel avec jitter, timeouts bornés, dead-letter queue (SQS, Temporal, Celery) et clés d'idempotence pour qu'un timeout réseau ne se transforme jamais en double écriture."
              ]
            },
            {
              "heading": "Sécurité réelle dès le Jour 1 : rien qui « reste de la démo »",
              "paragraphs": [
                "Les raccourcis de prototype ont une fâcheuse tendance à survivre jusqu'en production : clé API stockée dans un `.env` partagé, compte de service avec droits administrateur global, absence d'isolation tenant ou logs qui impriment des payloads contenant des RIB ou des emails.",
                "Un connecteur déployable applique le moindre privilège dès le premier commit : secrets gérés dans Vault ou Secrets Manager, authentification SSO (OIDC/SAML) intégrée tôt, règles d'autorisation centralisées (OPA ou RBAC/ABAC explicite) et journal d'audit horodaté sans fuite de PII."
              ],
              "example": {
                "title": "Lab S5 — Survie sur deux sources volontairement cassées",
                "body": "Le service doit synchroniser deux APIs instables simulant des incidents réels : latence erratique (200 ms à 35 s), webhooks livrés en double, disparition soudaine d'une colonne et pic de 429. La validation vérifie zéro doublon créé, zéro perte de donnée et une alerte claire identifiant la dérive de schéma."
              }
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
            "La différence entre un prototype et un système opéré ne se mesure pas quand tout va bien : elle se mesure un vendredi à 17 h quand une dépendance externe tombe ou qu'un opérateur signale une anomalie sur un dossier sensible. Le design reste volontairement minimal — pas de microservices gratuits ni de complexité prématurée — mais équipé de garde-fous industriels.",
            "L'architecture minimale qui tient les contraintes gagne toujours sur l'architecture « moderne » que personne chez le client ne saura déboguer après votre départ."
          ],
          "sections": [
            {
              "heading": "SLO pragmatiques, alertes actionnables et déploiement progressif",
              "paragraphs": [
                "On ne définit pas 30 alertes qui finissent en sourdine dans Slack : on définit quelques SLO directement liés à la promesse métier (fraîcheur des données, taux de succès d'ingestion, latence des écrans opérateurs) et des alertes qui pointent toutes vers une action claire dans un runbook.",
                "L'ouverture se fait toujours par paliers : cohorte pilote de 3 à 5 opérateurs derrière un feature flag (LaunchDarkly, Unleash ou table de config simple), avec un kill switch capable de couper l'automatisation en quelques secondes sans redéployer. Les flags temporaires de déploiement ont une date de suppression pour ne pas accumuler de code mort."
              ]
            },
            {
              "heading": "Concevoir pour l'opérateur et tester le rollback avant le go-live",
              "paragraphs": [
                "L'interface opérateur fait partie intégrante de la sûreté : elle gère proprement les états vides, explique les erreurs en français clair (jamais un code interne opaque), affiche les sources et permet de basculer un cas complexe en traitement manuel avec piste d'audit.",
                "Enfin, un rollback qui n'a été écrit que sur un wiki n'existe pas. Avant l'ouverture pilote, l'équipe exécute réellement la procédure de retour arrière en pré-production (Docker/Terraform/CI reproductible, zéro bricolage SSH en prod) et chronomètre le temps de reprise."
              ],
              "example": {
                "title": "Lab S7 — Mise en prod progressive sous injection de pannes",
                "body": "Ouverture d'une nouvelle règle de routage sur 10 % du trafic, injection en direct d'une corruption de payload amont, déclenchement du kill switch en moins de 60 secondes, isolement des dossiers touchés et rétablissement sans perte de données ni coupure de l'interface opérateur."
              }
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
            "Sur les projets IA, la discipline FDE consiste à résister au culte de la nouveauté : l'IA n'est déployée que lorsqu'elle bat une approche déterministe sur une tâche bornée, évaluable et rentable en coût/latence. Si une expression régulière, un arbre de règles ou une requête SQL résout 95 % du problème de façon prévisible, un LLM n'a rien à faire là.",
            "Quand le langage naturel ou des documents non structurés justifient réellement un modèle, l'ingénierie commence par l'évaluation et les garde-fous, jamais par l'optimisation de prompt au feeling."
          ],
          "sections": [
            {
              "heading": "Eval avant prompt et rejet des benchmarks publics",
              "paragraphs": [
                "Un score public sur MMLU ou un classement généraliste ne prouve rien sur les factures scannées ou les tickets support remplis d'acronymes internes d'un client. Avant de choisir un modèle ou d'affiner un prompt, le FDE assemble un golden dataset de 50 à 150 cas réels couvrant les cas nominaux, les cas limites et les pièges connus, puis automatise les tests de non-régression en CI (Promptfoo, Pytest, Langfuse/Braintrust).",
                "Le fine-tuning n'est envisagé qu'après avoir épuisé la qualité des données en entrée, le chunking, les outils déterministes et l'évaluation. Fine-tuner un modèle sur un mauvais pipeline de données ajoute du lock-in et un coût de maintenance sans résoudre la cause racine."
              ]
            },
            {
              "heading": "RAG industriel : récupération mesurée, recherche hybride et ACL strictes",
              "paragraphs": [
                "« On va mettre les documents dans un vector store » est un drapeau rouge. En entreprise, un RAG fiable sépare l'évaluation de la récupération (rappel, précision des passages trouvés) de celle de la génération. Il combine presque toujours recherche lexicale exacte (BM25 pour les références produit, numéros de contrat, codes erreur) et recherche sémantique vectorielle.",
                "Surtout, les droits d'accès (ACL) doivent être appliqués comme filtre dur au niveau de la requête de récupération, jamais confiés au prompt système. Un RAG d'entreprise doit aussi citer ses sources exactes et savoir s'abstenir quand l'information n'est pas dans les documents autorisés."
              ]
            },
            {
              "heading": "Agents bornés, résistance à l'injection et humain dans la boucle",
              "paragraphs": [
                "On ne déploie pas un agent autonome là où un workflow déterministe avec un ou deux appels LLM bornés suffit. Si un agent est réellement nécessaire, il reçoit le strict minimum d'outils, des permissions étroites, un plafond d'actions/itérations, des traces complètes et une validation humaine obligatoire dès qu'une action est irréversible ou financièrement sensible.",
                "Toute donnée externe (email entrant, PDF fournisseur, page web) est considérée comme potentiellement hostile : la résistance à l'injection de prompt repose sur des contrôles déterministes hors LLM (plafonds, listes blanches, validation humaine), jamais sur une simple consigne textuelle."
              ],
              "example": {
                "title": "Lab S9 — Remplacer un prototype agent fragile par un workflow évalué",
                "body": "Un prototype multi-agents met 18 secondes à répondre, coûte 0,14 EUR par dossier et hallucine des montants sur 12 % des cas. Refonte en workflow déterministe (masquage PII + extraction structurée + recherche hybride filtrée ACL + fallback manuel) : latence divisée par 4, coût divisé par 6 et 0 régression sur le golden dataset."
              }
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
            "À partir d'un certain niveau technique, la majorité des projets ne bloquent plus sur du code : ils bloquent sur des arbitrages non formulés, des peurs légitimes côté sécurité, des attentes irréalistes côté sponsor ou une friction entre le terrain et la roadmap produit. Un FDE sénior débloque par la clarté factuelle.",
            "Savoir dire non sans casser la relation repose sur une structure simple : recommandation d'abord, faits qui la fondent, trade-off explicite (délai, risque, coût, dette, lock-in), et option alternative datée."
          ],
          "sections": [
            {
              "heading": "Nommer les trade-offs et refuser le « ça dépend » mou",
              "paragraphs": [
                "Répondre « ça dépend » en réunion laisse le client dans le flou et donne l'impression d'un manque de maîtrise. Un ingénieur terrain nomme toujours l'axe de décision et son choix par défaut : « Si l'objectif est d'ouvrir le pilote dans 3 semaines, on reste en batch quotidien idempotent ; on ne passe au streaming que si le métier prouve un gain mesurable à descendre sous 15 minutes de fraîcheur. »",
                "De la même manière, un FDE ne promet jamais à la place du client (délai de l'équipe IAM) ni à la place de l'équipe Produit (date d'entrée dans la roadmap core). Il rend chaque dépendance explicite avec un propriétaire et une échéance."
              ]
            },
            {
              "heading": "Passation propre et dossier de retour plateforme",
              "paragraphs": [
                "La sortie d'un compte se prépare dès la mi-parcours : ADR résumant les choix structurants et la dette custom assumée, runbooks testés avec l'Engineering client, dossier de blast radius archivé avec le RSSI, et bilan chiffré pour le sponsor Exec.",
                "Côté éditeur, le FDE présente au Product Manager une synthèse factuelle des briques candidates au produit core : nombre de comptes concernés, coût de maintien custom évité sur 12 mois, et contrat d'interface déjà validé en production."
              ],
              "example": {
                "title": "Lab S11 — Trois arbitrages sous pression",
                "body": "Mises en situation consécutives : (1) un RSSI qui bloque pour risque de rétention PII -> répondre par une fiche blast radius + masquage déterministe ; (2) un sponsor qui veut quadrupler le périmètre à J-2 -> protéger le wedge et conditionner la phase 2 à une métrique ; (3) un PM qui refuse un connecteur -> chiffrer la récurrence multi-comptes."
              }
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
            "Aucune formation théorique, aucun QCM ni aucune simulation en laboratoire ne fabrique un ingénieur déployé sénior. Les 12 semaines de Phase A rendent un ingénieur logiciel autonome sur un déploiement complexe en milieu dégradé. La séniorité réelle se prouve ensuite en mission, entre le 4e et le 18e mois, face à de vrais utilisateurs, de vraies pannes et de vrais enjeux politiques.",
            "Ces quatre preuves observables valent d'ailleurs bien au-delà du buzzword « FDE » : elles définissent tout ingénieur sénior capable de livrer de la valeur en production dans des environnements clients complexes, quel que soit son intitulé exact (FDE, Staff Implementation Engineer ou Principal Solutions Architect)."
          ],
          "sections": [
            {
              "heading": "Les quatre preuves vérifiables de séniorité",
              "paragraphs": [
                "Chaque preuve correspond à un blocage réel surmonté avec des artefacts vérifiables (métriques de prod, ADR, post-mortem, PR core) :"
              ],
              "bullets": [
                "Preuve 1 — Adoption mesurée : avoir cadré et livré seul un wedge de bout en bout jusqu'à une adoption durable mesurée sur de vrais opérateurs (au-delà de 30 à 60 jours après le lancement).",
                "Preuve 2 — Courage de recadrage : avoir arrêté ou redécoupé un projet mal engagé en convainquant un sponsor Exec sur la base de faits, de risques datés et d'une alternative viable.",
                "Preuve 3 — Sang-froid sous incident : avoir géré un incident de production sans perte de données ni rupture de confiance client, suivi d'un post-mortem honnête et d'un durcissement durable.",
                "Preuve 4 — Effet levier plateforme : avoir fait entrer au moins une brique terrain dans le produit core, en chiffrant le coût de maintenance custom évité sur les déploiements suivants."
              ]
            },
            {
              "heading": "Comment évaluer objectivement sa progression en Phase B",
              "paragraphs": [
                "Tenir un journal court par mission : quelle était la baseline au Jour 1, quel wedge a été choisi, quels risques ont failli faire dérailler le déploiement, quelle décision difficile a été assumée et ce qui est resté dans le produit six mois après votre départ. C'est ce bilan factuel — pas l'ancienneté — qui distingue un ingénieur déployé autonome d'un sénior."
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
