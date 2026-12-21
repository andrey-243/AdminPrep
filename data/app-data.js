window.ADMINPREP_DATA = {
  "version": 1,
  "lessons": [
    {
      "id": "lesson-01",
      "number": "01",
      "title": "Intro to Certification",
      "shortTitle": "Certification intro",
      "weight": null,
      "description": {
        "en": "Understand the certification path, exam format and how to prepare.",
        "fr": "Comprendre le parcours de certification, le format de l’examen et la méthode de préparation."
      },
      "topics": [
        {
          "id": "exam-format",
          "title": "Exam format & objectives",
          "priority": "master",
          "status": "starter",
          "summary": {
            "en": "Know the exam structure, timing, passing score and official objective domains.",
            "fr": "Connaître la structure de l’examen, sa durée, le seuil de réussite et les domaines officiels."
          },
          "content": {
            "en": {
              "overview": "The certification exam tests whether an administrator can configure and maintain a Salesforce org, support users, manage data, automate processes and analyze information.",
              "how": "Use the current official exam guide as the source of truth. Check the version and exam objectives before revising; exam coverage can change.",
              "use": "Use the objective weights to allocate revision time. Give more time to high-weight domains while maintaining a baseline across every domain.",
              "comparisons": "Separate the course structure (10 lessons) from the official exam structure (8 weighted domains). One lesson can map to part of a domain, and one official domain can span multiple lessons.",
              "limitations": "Course videos are learning material, not a guarantee that every current exam objective is covered. Verify changes against Salesforce documentation.",
              "exam": "Learn the exam format and domain weights, but do not rely on memorizing weights alone. Practise scenario-based questions."
            },
            "fr": {
              "overview": "L’examen vérifie qu’un administrateur sait configurer et maintenir une organisation Salesforce, accompagner les utilisateurs, gérer les données, automatiser des processus et analyser les informations.",
              "how": "Utilise le guide officiel actuel comme référence. Vérifie sa version et les objectifs de l’examen avant tes révisions : le programme peut évoluer.",
              "use": "Répartis ton temps selon le poids des domaines. Consacre davantage de temps aux domaines les plus importants tout en couvrant l’ensemble du programme.",
              "comparisons": "Distingue la structure de la formation (10 leçons) de la structure officielle de l’examen (8 domaines pondérés). Une leçon peut couvrir une partie d’un domaine et un domaine peut s’étendre sur plusieurs leçons.",
              "limitations": "Les vidéos de formation ne garantissent pas que chaque objectif actuel de l’examen soit couvert. Vérifie les évolutions dans la documentation Salesforce.",
              "exam": "Mémorise le format et les poids des domaines, mais ne te limite pas à apprendre les pourcentages. Entraîne-toi surtout sur des scénarios."
            }
          },
          "sources": [
            {
              "title": "Trailhead | Salesforce Certified Platform Administrator (credential and exam guide)",
              "url": "https://trailhead.salesforce.com/credentials/administrator"
            }
          ]
        }
      ]
    },
    {
      "id": "lesson-02",
      "number": "02",
      "title": "Configuration and Setup",
      "shortTitle": "Configuration & Setup",
      "weight": 15,
      "description": {
        "en": "Configure company settings, manage users and licenses, and apply Salesforce security controls.",
        "fr": "Configurer les paramètres de l’organisation, gérer les utilisateurs et les licences, et appliquer les contrôles de sécurité Salesforce."
      },
      "topics": [
        {
          "id": "company-settings",
          "title": "Company Information & Org Configuration",
          "priority": "understand",
          "summary": {
            "en": "Understand the organization-level settings and the Company Information page.",
            "fr": "Comprendre les paramètres globaux de l’organisation et la page Company Information."
          },
          "content": {
            "en": {
              "overview": "• Company Information is the org-level reference for the Organization ID, edition, and license counts.",
              "how": "• Setup → Company Information: check org details and licenses.\n• Use dedicated Setup pages for currencies, fiscal year, Business Hours, search, and UI settings.",
              "use": "• Check license capacity before onboarding.",
              "comparisons": "• Org default = starting value; users can override supported personal settings.\n• Company Information = summary; many settings live elsewhere in Setup.",
              "limitations": "• Options and licenses depend on edition and purchased products.",
              "exam": "• Find org details and license counts in Company Information.\n• Separate org defaults from user preferences.",
              "keyPoints": [
                "Company Information is a reference page, not every Setup setting."
              ],
              "scenario": {
                "title": "Prepare an org for a new country.",
                "prompt": "Confirm the org ID, license capacity, locale, and time zone.",
                "answer": "Start at Setup → Company Information. Check currencies and other settings in their dedicated Setup pages."
              }
            },
            "fr": {
              "overview": "• Company Information regroupe les références de l’org : Organization ID, édition et licences.",
              "how": "• Setup → Company Information : vérifie les détails de l’org et les licences.\n• Les devises, l’exercice fiscal, Business Hours, la recherche et l’interface ont leurs pages Setup dédiées.",
              "use": "• Vérifie les licences disponibles avant l’onboarding.",
              "comparisons": "• Valeur par défaut de l’org = point de départ ; l’utilisateur peut remplacer certains paramètres personnels.\n• Company Information = page récapitulative ; beaucoup de réglages sont ailleurs dans Setup.",
              "limitations": "• Les options et licences dépendent de l’édition et des produits achetés.",
              "exam": "• Pour l’Organization ID et les licences, pense à Company Information.\n• Distingue valeur par défaut de l’org et préférence utilisateur.",
              "keyPoints": [
                "Company Information est une page de référence, pas l’ensemble de Setup."
              ],
              "scenario": {
                "title": "Préparer l’org pour un nouveau pays.",
                "prompt": "Confirmer l’ID de l’org, les licences, le locale et le fuseau horaire.",
                "answer": "Commence par Setup → Company Information. Vérifie les devises et autres réglages dans leurs pages Setup dédiées."
              }
            }
          },
          "sources": [
            {
              "title": "Trailhead | Study Up on Configuration and Setup",
              "url": "https://trailhead.salesforce.com/fr/content/learn/modules/administrator-certification-prep-setup-and-objects/study-up-on-org-setup"
            },
            {
              "title": "Salesforce Help | Manage Information About Your Company",
              "url": "https://help.salesforce.com/s/articleView?id=company_information_fields.htm&language=en_US&type=0"
            }
          ]
        },
        {
          "id": "locale-currency-fiscal",
          "title": "Locale, Currency & Fiscal Year",
          "priority": "understand",
          "summary": {
            "en": "Separate language, regional formatting, time zone, currency behavior and fiscal calendar settings.",
            "fr": "Distinguer la langue, les formats régionaux, le fuseau horaire, les devises et le calendrier fiscal."
          },
          "content": {
            "en": {
              "overview": "• Language = UI text; Locale = regional format; Time Zone = displayed time.\n• Currency = amounts; Fiscal Year = reporting periods.",
              "how": "• Set org defaults separately; users can choose supported personal settings.\n• Multi-currency org: manage Corporate Currency, active currencies, and conversion rates.",
              "use": "• Example: English UI, Polish dates, Warsaw time.",
              "comparisons": "• Date format → Locale; local clock → Time Zone; translated UI → Language.\n• Currency Locale = format; Corporate Currency = reporting base. Standard FY ≠ Custom FY.",
              "limitations": "• Custom Fiscal Years cannot be disabled.",
              "exam": "• DD/MM/YYYY → Locale.\n• EUR/USD → Multi-Currency; 4-4-5 → Custom Fiscal Year.",
              "keyPoints": [
                "Language, Locale, and Time Zone control different settings."
              ],
              "scenario": {
                "title": "Configure international reporting.",
                "prompt": "The org needs English UI, Polish formats, Warsaw time, EUR reporting, and a 4-4-5 calendar.",
                "answer": "Set each option separately. Review the impact before enabling multiple currencies or a custom fiscal year."
              }
            },
            "fr": {
              "overview": "• Language = langue UI ; Locale = format régional ; Time Zone = heure affichée.\n• Currency = montants ; Fiscal Year = périodes de reporting.",
              "how": "• Configure les valeurs par défaut séparément ; l’utilisateur peut choisir certains paramètres personnels.\n• Org multi-currency : gère Corporate Currency, les devises actives et les taux de conversion.",
              "use": "• Exemple : interface anglaise, dates polonaises, heure de Varsovie.",
              "comparisons": "• Format de date → Locale ; heure locale → Time Zone ; interface traduite → Language.\n• Currency Locale = format ; Corporate Currency = base de reporting. Standard FY ≠ Custom FY.",
              "limitations": "• Custom Fiscal Year ne peut pas être désactivé.",
              "exam": "• JJ/MM/AAAA → Locale.\n• EUR/USD → Multi-Currency ; 4-4-5 → Custom Fiscal Year.",
              "keyPoints": [
                "Language, Locale et Time Zone ont des rôles distincts."
              ],
              "scenario": {
                "title": "Configurer un reporting international.",
                "prompt": "L’org veut une interface anglaise, des formats polonais, l’heure de Varsovie, EUR et un calendrier 4-4-5.",
                "answer": "Configure chaque option séparément. Évalue l’impact avant d’activer Multi-Currency ou un exercice fiscal personnalisé."
              }
            }
          },
          "sources": [
            {
              "title": "Salesforce Help | Language, Locale, and Currency Settings",
              "url": "https://help.salesforce.com/s/articleView?id=admin_language_locale_currency.htm&language=en_US&type=5"
            },
            {
              "title": "Salesforce Help | Set the Fiscal Year",
              "url": "https://help.salesforce.com/s/articleView?id=xcloud.setting_the_fiscal_year.htm&language=en_US&type=5"
            }
          ]
        },
        {
          "id": "ui-defaults",
          "title": "UI Features, Search & Default Pages",
          "priority": "understand",
          "summary": {
            "en": "Know where admins configure organization UI behavior, search, list views and default Lightning pages.",
            "fr": "Savoir où configurer l’interface, la recherche, les listes et les pages Lightning par défaut."
          },
          "content": {
            "en": {
              "overview": "• UI settings shape navigation and page content. They do not grant data access.",
              "how": "• Org UI/search settings: Setup.\n• List Views: object tab.\n• Home pages: Lightning App Builder, then activate for an audience.",
              "use": "• Give Sales and Service different Home pages.",
              "comparisons": "• Home Page = landing page; Page Layout = record fields/buttons; Lightning Record Page = page composition.\n• List View = filtered records, not a report or sharing rule.",
              "limitations": "• Page assignment and public List Views do not grant record access.",
              "exam": "• Different Home page by app/profile → Lightning App Builder activation.\n• Filtered record list → List View.",
              "keyPoints": [
                "List Views and Reports do not change sharing."
              ],
              "scenario": {
                "title": "Different Home pages for two teams.",
                "prompt": "Sales wants a pipeline Home page; Service wants a case-focused one.",
                "answer": "Build and assign the pages in Lightning App Builder. Check data access separately."
              }
            },
            "fr": {
              "overview": "• Les réglages UI organisent la navigation et les pages. Ils n’accordent pas l’accès aux données.",
              "how": "• Interface/recherche de l’org : Setup.\n• List Views : onglet de l’objet.\n• Home pages : Lightning App Builder, puis activation pour une audience.",
              "use": "• Attribue des Home pages différentes à Sales et Service.",
              "comparisons": "• Home Page = accueil ; Page Layout = champs/boutons du record ; Lightning Record Page = composition de page.\n• List View = records filtrés, pas un rapport ni une règle de partage.",
              "limitations": "• L’affectation d’une page et une List View publique ne donnent pas accès aux enregistrements.",
              "exam": "• Home page différente selon app/profile → activation dans Lightning App Builder.\n• Liste filtrée → List View.",
              "keyPoints": [
                "List Views et Reports ne changent pas le partage."
              ],
              "scenario": {
                "title": "Deux Home pages pour deux équipes.",
                "prompt": "Sales veut une Home page orientée pipeline ; Service une page orientée cases.",
                "answer": "Crée et attribue les pages dans Lightning App Builder. Vérifie séparément l’accès aux données."
              }
            }
          },
          "sources": [
            {
              "title": "Salesforce Help | Set Up Lightning Experience Home Page",
              "url": "https://help.salesforce.com/s/articleView?id=admin_home_lex_intro.htm&language=en_US&type=5"
            },
            {
              "title": "Salesforce Help | Set a New Default Home Page",
              "url": "https://help.salesforce.com/s/articleView?id=xcloud.admin_home_lex_set_default.htm&language=en_US&type=5"
            }
          ]
        },
        {
          "id": "user-management",
          "title": "User Management & User Lifecycle",
          "priority": "master",
          "summary": {
            "en": "Create, maintain, freeze and deactivate users while preserving ownership and business continuity.",
            "fr": "Créer, gérer, suspendre et désactiver les utilisateurs sans perdre la continuité métier."
          },
          "content": {
            "en": {
              "overview": "• A User record links a person to a unique username, license, Profile, and login settings.",
              "how": "• Setup → Users: assign a unique email-format username, compatible license, and Profile.\n• Freeze blocks login but keeps the user active.",
              "use": "• Freeze now during an investigation or while fixing dependencies.",
              "comparisons": "• Freeze = login blocked; license stays assigned.\n• Deactivate = login blocked; license is released.",
              "limitations": "• Deactivation does not transfer owned records.",
              "exam": "• Need an immediate block but cannot deactivate yet → Freeze.\n• Need to release the license → resolve dependencies, then Deactivate.",
              "keyPoints": [
                "Username must use email format and be unique across Salesforce orgs."
              ],
              "scenario": {
                "title": "An employee leaves.",
                "prompt": "The user owns open opportunities and is a default case owner.",
                "answer": "Freeze the user. Reassign records and dependencies, then deactivate to release the license."
              }
            },
            "fr": {
              "overview": "• L’enregistrement User relie une personne à un username unique, une licence, un Profile et des réglages de connexion.",
              "how": "• Setup → Users : attribue un username au format email, une licence compatible et un Profile.\n• Freeze bloque la connexion mais garde l’utilisateur actif.",
              "use": "• Utilise Freeze immédiatement pendant une enquête ou la résolution de dépendances.",
              "comparisons": "• Freeze = connexion bloquée ; licence conservée.\n• Deactivate = connexion bloquée ; licence libérée.",
              "limitations": "• La désactivation ne transfère pas les enregistrements détenus.",
              "exam": "• Blocage immédiat, désactivation impossible → Freeze.\n• Libérer la licence → résoudre les dépendances, puis Deactivate.",
              "keyPoints": [
                "Le username respecte le format email et est unique dans toutes les orgs Salesforce."
              ],
              "scenario": {
                "title": "Départ d’un salarié.",
                "prompt": "L’utilisateur possède des opportunités ouvertes et est propriétaire par défaut des cases.",
                "answer": "Fais Freeze. Réattribue les records et dépendances, puis Deactivate pour libérer la licence."
              }
            }
          },
          "sources": [
            {
              "title": "Trailhead | Add Users Management Guidelines",
              "url": "https://trailhead.salesforce.com/content/learn/modules/lex_implementation_user_setup_mgmt/lex_implementation_user_setup_mgmt_adding_users-hoc"
            },
            {
              "title": "Salesforce Help | Considerations for Editing Users",
              "url": "https://help.salesforce.com/s/articleView?id=platform.users_edit_considerations.htm&language=en_US&type=5"
            }
          ]
        },
        {
          "id": "licenses",
          "title": "User Licenses, Feature Licenses & Permission Set Licenses",
          "priority": "master",
          "summary": {
            "en": "Understand the entitlement layers that determine which Salesforce features a user can access.",
            "fr": "Comprendre les différentes licences qui déterminent les fonctionnalités accessibles à un utilisateur."
          },
          "content": {
            "en": {
              "overview": "• Licenses define a user’s product entitlement. User, Feature, and Permission Set Licenses are different.",
              "how": "• User License = base access and compatible Profiles.\n• Feature License = specific feature; PSL = extra licensed entitlement, often paired with a Permission Set.",
              "use": "• Match the user’s job to the base license.",
              "comparisons": "• User License = base.\n• Feature License = feature entitlement; PSL = additional entitlement; Permission Set = permission grant, not a license.",
              "limitations": "• A Permission Set cannot bypass license restrictions.",
              "exam": "• Permission cannot be assigned? Check base-license compatibility and required PSL/Feature License.",
              "keyPoints": [
                "Every user needs a User License."
              ],
              "scenario": {
                "title": "A feature permission is unavailable.",
                "prompt": "Salesforce rejects a Permission Set assignment for a feature.",
                "answer": "Check the base license, feature entitlement, and required PSL."
              }
            },
            "fr": {
              "overview": "• Les licences définissent les fonctionnalités accessibles. User, Feature et Permission Set Licenses sont distinctes.",
              "how": "• User License = accès de base et Profiles compatibles.\n• Feature License = fonctionnalité précise ; PSL = droit supplémentaire, souvent associé à un Permission Set.",
              "use": "• Choisis la licence de base selon le travail de l’utilisateur.",
              "comparisons": "• User License = base.\n• Feature License = droit à une fonction ; PSL = droit supplémentaire ; Permission Set = permission, pas une licence.",
              "limitations": "• Un Permission Set ne contourne pas les restrictions de licence.",
              "exam": "• Permission impossible à attribuer ? Vérifie la compatibilité de licence et la PSL/Feature License requise.",
              "keyPoints": [
                "Chaque utilisateur a besoin d’une User License."
              ],
              "scenario": {
                "title": "Une permission de fonctionnalité manque.",
                "prompt": "Salesforce refuse l’attribution d’un Permission Set lié à une fonctionnalité.",
                "answer": "Vérifie la licence de base, le droit à la fonctionnalité et la PSL requise."
              }
            }
          },
          "sources": [
            {
              "title": "Salesforce Help | User Licenses",
              "url": "https://help.salesforce.com/s/articleView?id=users_understanding_license_types.htm&language=en_US&type=5"
            },
            {
              "title": "Salesforce Help | User License Type Options",
              "url": "https://help.salesforce.com/s/articleView?id=platform.users_license_types_options.htm&language=en_US&type=5"
            },
            {
              "title": "Salesforce Help | Permission Set Licenses",
              "url": "https://help.salesforce.com/s/articleView?id=users_permissionset_licenses_about.htm&language=en_US"
            }
          ]
        },
        {
          "id": "profiles-permissions",
          "title": "Profiles, Permission Sets & Permission Set Groups",
          "priority": "master",
          "summary": {
            "en": "Assign a baseline profile, then grant additional access through reusable permission sets and groups.",
            "fr": "Attribuer un Profile de base puis accorder des accès supplémentaires avec des Permission Sets réutilisables."
          },
          "content": {
            "en": {
              "overview": "• One Profile per user: defaults and permissions. Permission Sets add targeted access; Groups bundle sets for a job.",
              "how": "• Use Profiles for default apps, record types, and page layouts.\n• Add Permission Sets for extra grants; trace them in Setup → Users → View Summary → Access Granted By.",
              "use": "• Two analysts need Export Reports → assign a Permission Set to them.",
              "comparisons": "• Profile = required; can grant permissions.\n• Permission Set = targeted grant; Permission Set Group = bundled grants. Muting only affects its group.",
              "limitations": "• Grants are additive; remove every granting source to revoke access.",
              "exam": "• Defaults → Profile. Extra access → Permission Set. Job bundle → Permission Set Group.\n• Still has access after muting? Check other grant sources.",
              "keyPoints": [
                "Permission Set Groups combine included permissions."
              ],
              "scenario": {
                "title": "A muted permission still works.",
                "prompt": "Delete is muted in one Permission Set Group, but the user can still delete Accounts.",
                "answer": "Check the Profile, direct Permission Sets, and other Permission Set Groups."
              }
            },
            "fr": {
              "overview": "• Un Profile par utilisateur : réglages par défaut et permissions. Les Permission Sets ajoutent des accès ; les Groups les regroupent par fonction.",
              "how": "• Garde sur le Profile les apps, record types et page layouts par défaut.\n• Ajoute des Permission Sets ; trouve leur source via Setup → Users → View Summary → Access Granted By.",
              "use": "• Deux analystes doivent exporter des rapports → attribue-leur un Permission Set.",
              "comparisons": "• Profile = obligatoire ; peut accorder des permissions.\n• Permission Set = droit ciblé ; Permission Set Group = droits regroupés. Le muting agit dans son groupe.",
              "limitations": "• Les droits s’ajoutent ; supprime chaque source pour retirer l’accès.",
              "exam": "• Paramètres par défaut → Profile. Accès ciblé → Permission Set. Paquet métier → Permission Set Group.\n• Accès toujours présent après muting ? Vérifie les autres sources.",
              "keyPoints": [
                "Un Permission Set Group combine les permissions de ses Permission Sets."
              ],
              "scenario": {
                "title": "Un droit neutralisé reste actif.",
                "prompt": "Delete est muté dans un Permission Set Group, mais l’utilisateur peut toujours supprimer des Accounts.",
                "answer": "Vérifie le Profile, les Permission Sets directs et les autres groupes attribués."
              }
            }
          },
          "sources": [
            {
              "title": "Salesforce Help | Manage User Access",
              "url": "https://help.salesforce.com/s/articleView?id=xcloud.security_user_access_overview.htm&language=en_US&type=5"
            },
            {
              "title": "Salesforce Help | Configure Default Settings in Profiles",
              "url": "https://help.salesforce.com/s/articleView?id=users_profiles_orig_ui_editing.htm&language=en_US&type=5"
            },
            {
              "title": "Salesforce Help | Permission Set Groups",
              "url": "https://help.salesforce.com/s/articleView?id=sf.perm_set_groups.htm&language=en_US&type=5"
            },
            {
              "title": "Salesforce Help | Revoke Permissions and Access",
              "url": "https://help.salesforce.com/s/articleView?id=permissions_revoking_access.htm&language=en_US&type=5"
            },
            {
              "title": "Salesforce Help | Muting Permission Sets",
              "url": "https://help.salesforce.com/s/articleView?id=perm_set_groups_muting.htm&language=en_US&type=5"
            },
            {
              "title": "Salesforce Help | View a User’s Access Summary",
              "url": "https://help.salesforce.com/s/articleView?id=platform.users_access_summary.htm&language=en_US&type=5"
            }
          ]
        },
        {
          "id": "security-layers",
          "title": "Salesforce Security Model: Object, Field & Record Access",
          "priority": "master",
          "summary": {
            "en": "Understand the layered model that combines license entitlement, object permissions, field security and record sharing.",
            "fr": "Comprendre le modèle en couches qui combine licences, permissions objet, sécurité des champs et partage des enregistrements."
          },
          "content": {
            "en": {
              "overview": "• Access is layered: identity, license, object, field, then record.",
              "how": "• Diagnose from login to the specific record.\n• Profile and Permission Sets grant permissions; sharing controls record access.",
              "use": "• Can open an Opportunity but cannot see Commission__c? Check Field-Level Security.",
              "comparisons": "• Object = actions; Field-Level Security = fields; Sharing = individual records.\n• Page Layout = presentation, not security.",
              "limitations": "• Sharing cannot replace object Read.",
              "exam": "• Cannot create → object permission; hidden field → FLS.\n• Missing colleague’s record → sharing; cannot log in → identity/session.",
              "keyPoints": [
                "A sharing grant does not provide object permission."
              ],
              "layers": [
                {
                  "label": "1 · Login & identity",
                  "desc": "Can the user start a session?"
                },
                {
                  "label": "2 · License",
                  "desc": "Is the feature included?"
                },
                {
                  "label": "3 · Object",
                  "desc": "Can the user perform this action?"
                },
                {
                  "label": "4 · Field",
                  "desc": "Can the user read or edit this field?"
                },
                {
                  "label": "5 · Record",
                  "desc": "Can the user access this record?"
                }
              ],
              "scenario": {
                "title": "A record is visible, but a field is not.",
                "prompt": "A rep can open an Opportunity but cannot see Commission__c.",
                "answer": "Check Field-Level Security first; the user already has record access."
              }
            },
            "fr": {
              "overview": "• L’accès comporte plusieurs couches : identité, licence, objet, champ, puis enregistrement.",
              "how": "• Diagnostique de la connexion jusqu’au record précis.\n• Profile et Permission Sets accordent des permissions ; le partage contrôle les records.",
              "use": "• L’Opportunity s’ouvre, mais Commission__c est invisible ? Vérifie la Field-Level Security.",
              "comparisons": "• Objet = actions ; Field-Level Security = champs ; Sharing = enregistrements précis.\n• Page Layout = présentation, pas sécurité.",
              "limitations": "• Le partage ne remplace pas Read sur l’objet.",
              "exam": "• Impossible de créer → permission objet ; champ invisible → FLS.\n• Record d’un collègue invisible → partage ; connexion bloquée → identité/session.",
              "keyPoints": [
                "Un partage n’accorde pas la permission objet."
              ],
              "layers": [
                {
                  "label": "1 · Connexion & identité",
                  "desc": "L’utilisateur peut-il ouvrir une session ?"
                },
                {
                  "label": "2 · Licence",
                  "desc": "La fonctionnalité est-elle incluse ?"
                },
                {
                  "label": "3 · Objet",
                  "desc": "L’utilisateur peut-il effectuer cette action ?"
                },
                {
                  "label": "4 · Champ",
                  "desc": "Peut-il lire ou modifier ce champ ?"
                },
                {
                  "label": "5 · Enregistrement",
                  "desc": "Peut-il accéder à ce record ?"
                }
              ],
              "scenario": {
                "title": "Un record est visible, mais pas un champ.",
                "prompt": "Un commercial ouvre une Opportunity mais ne voit pas Commission__c.",
                "answer": "Vérifie d’abord la Field-Level Security ; l’utilisateur a déjà accès au record."
              }
            }
          },
          "sources": [
            {
              "title": "Salesforce Help | Manage User Access",
              "url": "https://help.salesforce.com/s/articleView?id=xcloud.security_user_access_overview.htm&language=en_US&type=5"
            },
            {
              "title": "Trailhead | Improve Record Access Control in Your Org",
              "url": "https://trailhead.salesforce.com/content/learn/modules/data_security/data_security_records"
            }
          ]
        },
        {
          "id": "org-wide-defaults",
          "title": "Organization-Wide Defaults (OWD)",
          "priority": "master",
          "summary": {
            "en": "Set the baseline record access for users who do not own a record.",
            "fr": "Définir l’accès par défaut aux enregistrements pour les utilisateurs qui n’en sont pas propriétaires."
          },
          "content": {
            "en": {
              "overview": "• OWD sets baseline record access for records a user does not own. Start restrictive, then open access.",
              "how": "• Setup → Sharing Settings → Organization-Wide Defaults.\n• Choose a supported option: Private, Public Read Only, Public Read/Write, or Controlled by Parent.",
              "use": "• Opportunity OWD = Private when reps see their own deals and managers gain access through the hierarchy.",
              "comparisons": "• Private = owner plus explicit/hierarchy access.\n• Public Read Only/Read Write = broader record visibility.",
              "limitations": "• OWD does not grant object or field permissions.",
              "exam": "• Start restrictive, then share → Private OWD.\n• Child inherits parent → Controlled by Parent, where supported.",
              "keyPoints": [
                "OWD controls record access, not permission to use the object."
              ],
              "scenario": {
                "title": "Private opportunities with manager access.",
                "prompt": "Reps see their own opportunities; managers see their teams’ records.",
                "answer": "Set OWD to Private and use the Role Hierarchy. Check object permissions separately."
              }
            },
            "fr": {
              "overview": "• OWD définit l’accès initial aux records non détenus. Commence restrictif, puis élargis si besoin.",
              "how": "• Setup → Sharing Settings → Organization-Wide Defaults.\n• Choisis une option compatible : Private, Public Read Only, Public Read/Write ou Controlled by Parent.",
              "use": "• OWD Opportunity = Private si les commerciaux voient leurs deals et les managers ceux de leurs équipes via la hiérarchie.",
              "comparisons": "• Private = propriétaire et accès accordé/hiérarchique.\n• Public Read Only/Read Write = visibilité plus large.",
              "limitations": "• OWD n’accorde ni permission objet ni permission champ.",
              "exam": "• Partir du plus restrictif puis partager → OWD Private.\n• L’enfant hérite du parent → Controlled by Parent, si disponible.",
              "keyPoints": [
                "OWD contrôle les records, pas le droit d’utiliser l’objet."
              ],
              "scenario": {
                "title": "Opportunités privées, visibilité manager.",
                "prompt": "Les commerciaux voient leurs opportunités ; les managers celles de leur équipe.",
                "answer": "Définis OWD sur Private et utilise la Role Hierarchy. Vérifie aussi les permissions objet."
              }
            }
          },
          "sources": [
            {
              "title": "Salesforce Help | Organization-Wide Sharing Defaults",
              "url": "https://help.salesforce.com/s/articleView?id=security_sharing_owd_about.htm&language=en_US&type=5"
            },
            {
              "title": "Trailhead | Improve Record Access Control in Your Org",
              "url": "https://trailhead.salesforce.com/content/learn/modules/data_security/data_security_records"
            }
          ]
        },
        {
          "id": "role-hierarchy-sharing",
          "title": "Role Hierarchy, Sharing Rules & Manual Sharing",
          "priority": "master",
          "summary": {
            "en": "Extend record access for managers, teams and groups without changing object permissions.",
            "fr": "Étendre l’accès aux enregistrements pour les managers, équipes et groupes sans modifier les permissions objet."
          },
          "content": {
            "en": {
              "overview": "• Role Hierarchy, Sharing Rules, and Manual Sharing extend record access beyond OWD.",
              "how": "• Role Hierarchy = managers access subordinate records.\n• Sharing Rule = automatic access by owner or criteria.",
              "use": "• Managers need team records → Role Hierarchy.",
              "comparisons": "• Hierarchy = managers; Sharing Rule = repeatable owner/criteria access; Manual Sharing = one-record exception.\n• Profiles/Permission Sets grant object/field permissions, not record visibility.",
              "limitations": "• Sharing mechanisms open access; they do not restrict below OWD.",
              "exam": "• Managers → Role Hierarchy; owner/criteria → Sharing Rule.\n• One record/person → Manual Sharing.",
              "keyPoints": [
                "Sharing Rules cannot make access more restrictive than OWD."
              ],
              "scenario": {
                "title": "Share a subset of Leads with Marketing.",
                "prompt": "Marketing needs Read access to Webinar leads owned by Sales.",
                "answer": "Use a criteria-based Sharing Rule for the Marketing public group."
              }
            },
            "fr": {
              "overview": "• Role Hierarchy, Sharing Rules et Manual Sharing élargissent l’accès aux records au-delà de l’OWD.",
              "how": "• Role Hierarchy = accès managérial aux records des subordonnés.\n• Sharing Rule = partage automatique par propriétaire ou critères.",
              "use": "• Les managers voient l’équipe → Role Hierarchy.",
              "comparisons": "• Hierarchy = managers ; Sharing Rule = partage récurrent par propriétaire/critères ; Manual Sharing = exception sur un record.\n• Profiles/Permission Sets gèrent les permissions objet/champ, pas la visibilité des records.",
              "limitations": "• Ces outils élargissent l’accès ; ils ne le restreignent pas sous l’OWD.",
              "exam": "• Managers → Role Hierarchy ; propriétaire/critères → Sharing Rule.\n• Un record/une personne → Manual Sharing.",
              "keyPoints": [
                "Les Sharing Rules ne peuvent pas restreindre l’accès sous l’OWD."
              ],
              "scenario": {
                "title": "Partager certains Leads avec Marketing.",
                "prompt": "Marketing doit lire les Leads Webinar détenus par Sales.",
                "answer": "Utilise une Sharing Rule basée sur des critères pour le groupe public Marketing."
              }
            }
          },
          "sources": [
            {
              "title": "Trailhead | Improve Record Access Control in Your Org",
              "url": "https://trailhead.salesforce.com/content/learn/modules/data_security/data_security_records"
            },
            {
              "title": "Salesforce Help | Sharing Rules",
              "url": "https://help.salesforce.com/s/articleView?id=platform.security_about_sharing_rules.htm&language=en_US&type=5"
            },
            {
              "title": "Salesforce Help | Sharing Rule Types",
              "url": "https://help.salesforce.com/s/articleView?id=security_sharing_cbs_about.htm&language=en_US&type=0"
            }
          ]
        },
        {
          "id": "sandboxes",
          "title": "Sandboxes & Environments",
          "priority": "understand",
          "summary": {
            "en": "Choose the appropriate non-production environment for development, testing, UAT and release validation.",
            "fr": "Choisir l’environnement hors production adapté au développement, aux tests, à l’UAT et à la validation des mises en production."
          },
          "content": {
            "en": {
              "overview": "• Sandboxes isolate development and testing from Production. Types differ by copied data and refresh interval.",
              "how": "• Developer/Developer Pro = metadata only; Partial Copy = selected sample data.\n• Full = metadata and production data.",
              "use": "• Build/configure → Developer. More test data → Developer Pro. Selected production sample → Partial Copy. Full-scale UAT → Full.",
              "comparisons": "• Refresh interval: Developer 1 day; Developer Pro 1 day; Partial Copy 5 days; Full 29 days.\n• Interval is the wait between refresh requests, not copy duration.",
              "limitations": "• Refresh replaces sandbox contents; protect sandbox-only work.\n• Changes do not deploy to Production automatically.",
              "exam": "• Match the data-copy need to the sandbox type.\n• Memorize refresh intervals: 1 / 1 / 5 / 29 days.",
              "keyPoints": [
                "Partial Copy needs a Sandbox Template."
              ],
              "scenario": {
                "title": "Run a full-copy acceptance test.",
                "prompt": "The business needs end-to-end UAT with production data.",
                "answer": "Choose a Full sandbox. Save sandbox-only work before refreshing."
              }
            },
            "fr": {
              "overview": "• Les sandboxes isolent développement et tests de Production. Leur type dépend des données copiées et du délai de refresh.",
              "how": "• Developer/Developer Pro = métadonnées ; Partial Copy = échantillon de données.\n• Full = métadonnées et données de Production.",
              "use": "• Développement → Developer. Plus de données de test → Developer Pro. Échantillon Production → Partial Copy. UAT complet → Full.",
              "comparisons": "• Délai de refresh : Developer 1 jour ; Developer Pro 1 jour ; Partial Copy 5 jours ; Full 29 jours.\n• C’est l’attente entre deux refreshes, pas leur durée.",
              "limitations": "• Un refresh remplace le contenu ; protège le travail propre à la sandbox.\n• Les changements ne sont pas déployés automatiquement en Production.",
              "exam": "• Choisis le type selon les données à copier.\n• Retiens les délais : 1 / 1 / 5 / 29 jours.",
              "keyPoints": [
                "Partial Copy nécessite un Sandbox Template."
              ],
              "scenario": {
                "title": "Tester avec une copie complète.",
                "prompt": "Le métier veut réaliser un UAT de bout en bout avec les données de Production.",
                "answer": "Choisis une sandbox Full. Sauvegarde le travail propre à la sandbox avant le refresh."
              }
            }
          },
          "sources": [
            {
              "title": "Salesforce Help | Sandbox Refresh",
              "url": "https://help.salesforce.com/s/articleView?id=platform.data_sandbox_refresh.htm&language=en_US&type=5"
            },
            {
              "title": "Salesforce Help | Sandbox Types and Management Best Practices",
              "url": "https://help.salesforce.com/s/articleView?id=000212583&language=en_US&type=1"
            }
          ]
        },
        {
          "id": "login-security",
          "title": "Login, Identity & Session Security",
          "priority": "understand",
          "summary": {
            "en": "Control when and from where users can log in, verify identity and protect active sessions.",
            "fr": "Contrôler quand et depuis où les utilisateurs se connectent, vérifier leur identité et sécuriser les sessions."
          },
          "content": {
            "en": {
              "overview": "• Login controls determine who can authenticate, from where, and under what session conditions.",
              "how": "• Login Hours and Profile IP Ranges are set on Profiles.\n• Network Access trusted IPs reduce some verification prompts; they do not block other IPs.",
              "use": "• Restrict a finance Profile to office/VPN IPs and business hours.",
              "comparisons": "• Profile IP Ranges = block IPs; Trusted IPs = reduce prompts.\n• Login Hours/Session Settings = time/session; MFA/SSO = authentication, not sharing.",
              "limitations": "• Users may remain on a page after Login Hours end, but cannot take further actions.",
              "exam": "• Off-network block → Profile IP Ranges; trusted location → Network Access.\n• Hours → Login Hours; idle timeout → Session Settings; identity → MFA/SSO.",
              "keyPoints": [
                "Trusted IPs do not act as a block-list."
              ],
              "scenario": {
                "title": "Restrict office access and schedule.",
                "prompt": "Users may log in only from corporate IPs on weekdays.",
                "answer": "Configure Profile IP Ranges and Profile Login Hours. Trusted IPs alone do not block other addresses."
              }
            },
            "fr": {
              "overview": "• Les contrôles de connexion définissent qui peut s’authentifier, d’où et avec quelles conditions de session.",
              "how": "• Login Hours et Profile IP Ranges se règlent sur les Profiles.\n• Network Access Trusted IPs réduit certains challenges ; ne bloque pas les autres IP.",
              "use": "• Limite le Profile Finance aux IP du bureau/VPN et aux horaires ouvrés.",
              "comparisons": "• Profile IP Ranges = bloquer des IP ; Trusted IPs = réduire les challenges.\n• Login Hours/Session Settings = horaires/session ; MFA/SSO = authentification, pas partage.",
              "limitations": "• Après la fin des Login Hours, l’utilisateur peut rester sur la page mais ne peut plus agir.",
              "exam": "• Bloquer hors réseau → Profile IP Ranges ; lieu de confiance → Network Access.\n• Horaires → Login Hours ; inactivité → Session Settings ; identité → MFA/SSO.",
              "keyPoints": [
                "Trusted IPs ne constituent pas une liste de blocage."
              ],
              "scenario": {
                "title": "Limiter le réseau et les horaires.",
                "prompt": "Les utilisateurs ne se connectent que depuis les IP de l’entreprise en semaine.",
                "answer": "Configure Profile IP Ranges et Profile Login Hours. Trusted IPs seuls ne bloquent pas les autres adresses."
              }
            }
          },
          "sources": [
            {
              "title": "Salesforce Help | View and Edit Login Hours in Profiles",
              "url": "https://help.salesforce.com/s/articleView?id=platform.login_hours.htm&language=en_US&type=5"
            },
            {
              "title": "Salesforce Help | Network Access and Profile-Based IP Restrictions",
              "url": "https://help.salesforce.com/s/articleView?id=000386441&language=en_US&type=1"
            },
            {
              "title": "Salesforce Help | App and System Settings in Profiles",
              "url": "https://help.salesforce.com/s/articleView?id=users_profiles_system_perms.htm&language=en_US&type=0"
            },
            {
              "title": "Salesforce Help | Modify Session Security Settings",
              "url": "https://help.salesforce.com/s/articleView?id=sf.admin_sessions.htm&language=en_US&type=5"
            },
            {
              "title": "Salesforce Help | Auditing",
              "url": "https://help.salesforce.com/s/articleView?id=security_overview_auditing.htm&language=en_US"
            }
          ]
        },
        {
          "id": "security-controls-audit",
          "title": "Org Security Controls: Setup Audit Trail & Agent Access",
          "priority": "master",
          "summary": {
            "en": "Understand how admins audit configuration changes and control which employees can use Agentforce agents.",
            "fr": "Comprendre comment auditer les changements de configuration et contrôler quels employés peuvent utiliser les agents Agentforce."
          },
          "content": {
            "en": {
              "overview": "• Setup Audit Trail = who changed Setup, what, and when.",
              "how": "• View Setup Audit Trail to review Setup changes.\n• Employee Agent Access controls employees; agent-user permissions separately control the agent’s data/actions.",
              "use": "• Unexpected Profile change → Setup Audit Trail.",
              "comparisons": "• Setup Audit Trail = Setup changes; Login History = sign-ins.\n• Identity Verification History = checks; employee access ≠ agent data access.",
              "limitations": "• Setup Audit Trail is not a record-field audit log.",
              "exam": "• Setup change → Setup Audit Trail; sign-in → Login History.\n• Identity check → Identity Verification History; agent data issue → inspect agent user.",
              "keyPoints": [
                "Setup Audit Trail: 20 latest changes; download covers up to 180 days."
              ],
              "scenario": {
                "title": "Limit an agent pilot and investigate a change.",
                "prompt": "Only five support specialists should use an Employee agent. An admin also needs to identify who changed a Profile.",
                "answer": "Assign agent access with a targeted Permission Set. Check View Setup Audit Trail for the Profile change."
              }
            },
            "fr": {
              "overview": "• Setup Audit Trail = qui a modifié Setup, quoi et quand.",
              "how": "• View Setup Audit Trail pour revoir les changements Setup.\n• Employee Agent Access vise les employés ; les permissions de l’agent user régissent ses données/actions.",
              "use": "• Changement inattendu de Profile → Setup Audit Trail.",
              "comparisons": "• Setup Audit Trail = changements Setup ; Login History = connexions.\n• Identity Verification History = vérifications ; accès employé ≠ accès données de l’agent.",
              "limitations": "• Setup Audit Trail ne suit pas les modifications des champs métier.",
              "exam": "• Changement Setup → Setup Audit Trail ; connexion → Login History.\n• Vérification d’identité → Identity Verification History ; problème de données agent → agent user.",
              "keyPoints": [
                "Setup Audit Trail : 20 changements récents ; téléchargement jusqu’à 180 jours."
              ],
              "scenario": {
                "title": "Limiter un pilote Agentforce et enquêter.",
                "prompt": "Cinq spécialistes Support doivent utiliser un Employee Agent. Il faut aussi identifier l’auteur d’un changement de Profile.",
                "answer": "Attribue l’accès agent avec un Permission Set ciblé. Cherche le changement dans View Setup Audit Trail."
              }
            }
          },
          "sources": [
            {
              "title": "Salesforce Help | Monitor Setup Changes with Setup Audit Trail",
              "url": "https://help.salesforce.com/s/articleView?id=admin_monitorsetup.htm&language=en_US&type=5"
            },
            {
              "title": "Salesforce Help | Monitor and Audit Security in Salesforce",
              "url": "https://help.salesforce.com/s/articleView?id=xcloud.security_audit.htm&language=en_US&type=5"
            },
            {
              "title": "Salesforce Help | Manage Employee Agent Access",
              "url": "https://help.salesforce.com/s/articleView?id=ai.agent_manage_aea_access.htm&language=en_US&type=5"
            },
            {
              "title": "Salesforce Help | Configure Service Agent Access",
              "url": "https://help.salesforce.com/s/articleView?id=ai.agent_user.htm&language=en_US&type=5"
            }
          ]
        }
      ]
    },
    {
      "id": "lesson-03",
      "number": "03",
      "title": "Object Manager and Lightning App Builder",
      "shortTitle": "Object Manager & App Builder",
      "weight": 15,
      "description": {
        "en": "Model business data and configure the Salesforce user experience.",
        "fr": "Modéliser les données métier et configurer l’expérience utilisateur Salesforce."
      },
      "topics": [
        {
          "id": "standard-custom-objects",
          "title": "Standard & custom objects",
          "priority": "master",
          "summary": {
            "en": "Choose standard objects or create custom objects to represent business data.",
            "fr": "Choisir des objets standards ou créer des objets personnalisés pour représenter les données métier."
          },
          "content": {
            "en": {
              "overview": "• Objects organize records of one business entity. Account, Contact, Lead, and Opportunity are standard objects.\n• Custom objects hold information specific to a business when a standard object does not fit.",
              "how": "• Start in Setup → Object Manager to inspect an object, fields, relationships, and page layouts.\n• Custom objects have a record name field. Its API name typically ends in __c.",
              "use": "• Use Opportunity for a sale. Create a custom Property object for a real-estate portfolio.",
              "comparisons": "• Standard object = Salesforce-provided structure and features.\n• Custom object = admin-defined structure for org-specific data.",
              "limitations": "• Custom objects still need access, fields, relationships, and a user-facing tab or navigation entry where needed.\n• Deleting objects or fields can affect stored data and dependencies.",
              "exam": "• Reuse a suitable standard object first.\n• Choose a custom object for a distinct entity, not just to add a few fields to an existing one.",
              "keyPoints": [
                "Objects contain records; fields define the information stored on each record."
              ],
              "scenario": {
                "title": "Track equipment rentals.",
                "prompt": "The company needs records for rented equipment, separate from Accounts and Opportunities.",
                "answer": "Create a custom Rental object and relate it to the relevant standard records."
              }
            },
            "fr": {
              "overview": "• Un objet organise les enregistrements d’une même entité métier. Account, Contact, Lead et Opportunity sont des objets standards.\n• Un objet personnalisé stocke une information propre à l’entreprise quand aucun objet standard ne convient.",
              "how": "• Dans Setup → Object Manager, consulte les objets, champs, relations et page layouts.\n• Un objet personnalisé possède un champ de nom. Son API Name se termine généralement par __c.",
              "use": "• Utilise Opportunity pour une vente. Crée un objet personnalisé Property pour un portefeuille immobilier.",
              "comparisons": "• Objet standard = structure et fonctions fournies par Salesforce.\n• Objet personnalisé = structure définie par l’admin pour les données propres à l’org.",
              "limitations": "• Un objet personnalisé nécessite aussi des accès, champs, relations et, si besoin, un onglet ou une entrée de navigation.\n• La suppression d’objets ou de champs peut affecter les données et dépendances.",
              "exam": "• Réutilise d’abord un objet standard adapté.\n• Crée un objet personnalisé pour une entité distincte, pas seulement pour ajouter quelques champs à un objet existant.",
              "keyPoints": [
                "Les objets contiennent des enregistrements ; les champs définissent leurs informations."
              ],
              "scenario": {
                "title": "Suivre les locations de matériel.",
                "prompt": "L’entreprise veut des enregistrements pour le matériel loué, séparés des Accounts et des Opportunities.",
                "answer": "Crée un objet Rental personnalisé et relie-le aux enregistrements standards utiles."
              }
            },
            "sources": [
              {
                "title": "Salesforce Trailhead | Get to Know Objects",
                "url": "https://trailhead.salesforce.com/data_modeling/objects_intro"
              },
              {
                "title": "Salesforce Help | Standard and Custom Objects",
                "url": "https://help.salesforce.com/s/articleView?id=sf.basics_object_types.htm&language=en_US&type=5"
              },
              {
                "title": "Salesforce Help | Object Manager",
                "url": "https://help.salesforce.com/s/articleView?id=sf.extend_click_find_objectmgmt_lex.htm&language=en_US&type=5"
              }
            ]
          },
          "sources": [
            {
              "title": "Salesforce Trailhead | Get to Know Objects",
              "url": "https://trailhead.salesforce.com/data_modeling/objects_intro"
            },
            {
              "title": "Salesforce Help | Standard and Custom Objects",
              "url": "https://help.salesforce.com/s/articleView?id=sf.basics_object_types.htm&language=en_US&type=5"
            },
            {
              "title": "Salesforce Help | Object Manager",
              "url": "https://help.salesforce.com/s/articleView?id=sf.extend_click_find_objectmgmt_lex.htm&language=en_US&type=5"
            }
          ]
        },
        {
          "id": "fields-data-types",
          "title": "Fields & data types",
          "priority": "master",
          "summary": {
            "en": "Select field types, configure properties and understand field dependencies.",
            "fr": "Choisir les types de champs, leurs propriétés et les dépendances."
          },
          "content": {
            "en": {
              "overview": "• A field stores one attribute on a record. Choose its type to match how users enter, calculate, or select the value.\n• Common types include Text, Number, Currency, Date, Checkbox, Picklist, Formula, and relationship fields.",
              "how": "• Create or edit fields in Setup → Object Manager → Fields & Relationships.\n• Formula fields calculate a value. Roll-Up Summary fields aggregate related detail records.",
              "use": "• Use Checkbox for a yes/no flag and Picklist for a controlled choice.\n• Use Currency for an amount and DateTime when both date and time matter.",
              "comparisons": "• Formula = calculation from values available to the formula.\n• Roll-Up Summary = COUNT, SUM, MIN, or MAX over related records in a supported relationship.",
              "limitations": "• Roll-Up Summary generally requires detail records in a Master-Detail relationship; Salesforce also supports specific standard-object rollups.\n• Changing field types can affect existing values and dependencies.",
              "exam": "• Need a user-entered value? Choose an input field type.\n• Need a derived value? Consider Formula. Need a parent total? Consider Roll-Up Summary.",
              "keyPoints": [
                "Pick the field type from the data and behavior required, not from its label."
              ],
              "scenario": {
                "title": "Calculate a parent total.",
                "prompt": "Each custom Invoice has related Invoice Line records. Users need the total line amount on the Invoice.",
                "answer": "Use a Roll-Up Summary on Invoice with SUM over the related detail records."
              }
            },
            "fr": {
              "overview": "• Un champ stocke une propriété d’un enregistrement. Choisis son type selon la saisie, le calcul ou la sélection attendue.\n• Types courants : Text, Number, Currency, Date, Checkbox, Picklist, Formula et champs de relation.",
              "how": "• Crée ou modifie les champs dans Setup → Object Manager → Fields & Relationships.\n• Un champ Formula calcule une valeur. Un Roll-Up Summary agrège des enregistrements détail liés.",
              "use": "• Checkbox pour oui/non ; Picklist pour un choix contrôlé.\n• Currency pour un montant ; DateTime quand la date et l’heure comptent.",
              "comparisons": "• Formula = calcul à partir des valeurs accessibles à la formule.\n• Roll-Up Summary = COUNT, SUM, MIN ou MAX sur des enregistrements liés dans une relation compatible.",
              "limitations": "• Un Roll-Up Summary nécessite généralement des enregistrements détail en Master-Detail ; Salesforce prend aussi en charge certains rollups sur objets standards.\n• Changer le type d’un champ peut affecter les valeurs existantes et les dépendances.",
              "exam": "• Valeur saisie par l’utilisateur ? Choisis un champ de saisie.\n• Valeur dérivée ? Pense à Formula. Total sur le parent ? Pense à Roll-Up Summary.",
              "keyPoints": [
                "Choisis le type selon la donnée et le comportement attendus, pas seulement selon le libellé."
              ],
              "scenario": {
                "title": "Calculer un total parent.",
                "prompt": "Chaque Invoice personnalisée possède des Invoice Lines. Les utilisateurs veulent le total sur l’Invoice.",
                "answer": "Crée un Roll-Up Summary sur Invoice avec SUM des enregistrements détail associés."
              }
            },
            "sources": [
              {
                "title": "Salesforce Trailhead | Get to Know Fields",
                "url": "https://trailhead.salesforce.com/data_modeling/objects_intro"
              },
              {
                "title": "Salesforce Help | Custom Field Types",
                "url": "https://help.salesforce.com/s/articleView?id=sf.custom_field_types.htm&language=en_US&type=5"
              },
              {
                "title": "Salesforce Help | Roll-Up Summary Fields",
                "url": "https://help.salesforce.com/s/articleView?id=sf.fields_about_roll_up_summary_fields.htm&language=en_US&type=5"
              }
            ]
          },
          "sources": [
            {
              "title": "Salesforce Trailhead | Get to Know Fields",
              "url": "https://trailhead.salesforce.com/data_modeling/objects_intro"
            },
            {
              "title": "Salesforce Help | Custom Field Types",
              "url": "https://help.salesforce.com/s/articleView?id=sf.custom_field_types.htm&language=en_US&type=5"
            },
            {
              "title": "Salesforce Help | Roll-Up Summary Fields",
              "url": "https://help.salesforce.com/s/articleView?id=sf.fields_about_roll_up_summary_fields.htm&language=en_US&type=5"
            }
          ]
        },
        {
          "id": "object-relationships",
          "title": "Object relationships",
          "priority": "master",
          "summary": {
            "en": "Lookup, master-detail and many-to-many relationships.",
            "fr": "Relations Lookup, Master-Detail et many-to-many."
          },
          "content": {
            "en": {
              "overview": "• Relationship fields connect records across objects.\n• Lookup is a looser link. Master-Detail creates a dependent parent-child relationship.",
              "how": "• Create the relationship field on the child side.\n• A junction object with two Master-Detail relationships is the standard pattern for many-to-many data.",
              "use": "• Use Lookup when the related record can stand alone or have independent ownership.\n• Use Master-Detail when the detail belongs to one parent and should inherit its owner and sharing.",
              "comparisons": "• Lookup: optionality and record behavior can be configured; child ownership and sharing remain independent.\n• Master-Detail: parent is required, access inherits from the master, and deleting the master deletes its detail records.",
              "limitations": "• A detail record can have only one master in a Master-Detail relationship.\n• Roll-Up Summary fields require a supported relationship; a standard custom junction object can have two masters.",
              "exam": "• Need a parent total? Master-Detail can support Roll-Up Summary.\n• Need a flexible link? Lookup. Need many-to-many? Junction object.",
              "keyPoints": [
                "The relationship type affects ownership, sharing, deletion, and available rollups."
              ],
              "scenario": {
                "title": "Connect students and courses.",
                "prompt": "A student can take many courses, and each course can have many students.",
                "answer": "Create an Enrollment junction object related to Student and Course."
              }
            },
            "fr": {
              "overview": "• Les champs de relation relient des enregistrements de plusieurs objets.\n• Lookup est un lien souple. Master-Detail crée une relation parent-enfant dépendante.",
              "how": "• Crée le champ de relation du côté enfant.\n• Un objet junction avec deux relations Master-Detail est le modèle classique du many-to-many.",
              "use": "• Choisis Lookup si l’enregistrement lié peut exister seul ou garder son propre propriétaire.\n• Choisis Master-Detail si le détail dépend d’un parent et doit hériter de son propriétaire et de son partage.",
              "comparisons": "• Lookup : l’obligation du lien et le comportement peuvent être configurés ; propriétaire et partage de l’enfant restent indépendants.\n• Master-Detail : parent obligatoire, accès hérité du maître et suppression du maître qui supprime ses détails.",
              "limitations": "• Un enregistrement détail n’a qu’un seul maître dans une relation Master-Detail.\n• Roll-Up Summary nécessite une relation compatible ; un junction personnalisé classique peut avoir deux maîtres.",
              "exam": "• Besoin d’un total parent ? Master-Detail peut permettre un Roll-Up Summary.\n• Lien souple ? Lookup. Many-to-many ? Objet junction.",
              "keyPoints": [
                "Le type de relation change la propriété, le partage, la suppression et les rollups disponibles."
              ],
              "scenario": {
                "title": "Relier des élèves et des cours.",
                "prompt": "Un élève peut suivre plusieurs cours et chaque cours peut avoir plusieurs élèves.",
                "answer": "Crée un objet junction Enrollment relié à Student et Course."
              }
            },
            "sources": [
              {
                "title": "Salesforce Trailhead | Object Relationships",
                "url": "https://trailhead.salesforce.com/content/learn/modules/data_modeling/object_relationships"
              },
              {
                "title": "Salesforce Help | Roll-Up Summary Fields",
                "url": "https://help.salesforce.com/s/articleView?id=sf.fields_about_roll_up_summary_fields.htm&language=en_US&type=5"
              }
            ]
          },
          "sources": [
            {
              "title": "Salesforce Trailhead | Object Relationships",
              "url": "https://trailhead.salesforce.com/content/learn/modules/data_modeling/object_relationships"
            },
            {
              "title": "Salesforce Help | Roll-Up Summary Fields",
              "url": "https://help.salesforce.com/s/articleView?id=sf.fields_about_roll_up_summary_fields.htm&language=en_US&type=5"
            }
          ]
        },
        {
          "id": "record-types-processes",
          "title": "Record types & business processes",
          "priority": "master",
          "summary": {
            "en": "Provide different business processes, picklist values and page experiences.",
            "fr": "Proposer différents processus métier, valeurs de listes et expériences de page."
          },
          "content": {
            "en": {
              "overview": "• Record Types offer different business processes, picklist values, and page layouts to users of the same object.\n• Business Processes define lifecycle values for Leads, Opportunities, and Cases.",
              "how": "• Create the process first when needed: Sales Process for Opportunity stages; Support Process for Case statuses; Lead Process for Lead statuses.\n• Link it to a Record Type, then make that type available to the intended users.",
              "use": "• Create separate Opportunity Record Types when teams need different sales stages or picklist choices.",
              "comparisons": "• Business Process = available lifecycle values.\n• Record Type = combines a process, selected picklist values, and a page-layout assignment.",
              "limitations": "• Record Types do not secure records or grant object and field permissions.\n• They add setup and user-choice complexity; use them only for real process differences.",
              "exam": "• Different Opportunity stages? Sales Processes plus Record Types.\n• Different fields or related lists? Page Layouts. Different data access? Permissions and sharing.",
              "keyPoints": [
                "Record Types tailor the user’s record-creation choices; they are not security controls."
              ],
              "scenario": {
                "title": "Separate sales pipelines.",
                "prompt": "Enterprise and SMB sales teams need different Opportunity stages.",
                "answer": "Create a Sales Process for each stage set and a Record Type for each team."
              }
            },
            "fr": {
              "overview": "• Les Record Types proposent différents business processes, valeurs de picklist et page layouts aux utilisateurs d’un objet.\n• Les Business Processes définissent les étapes de cycle de vie des Leads, Opportunities et Cases.",
              "how": "• Crée d’abord le processus nécessaire : Sales Process pour les étapes Opportunity ; Support Process pour les statuts Case ; Lead Process pour les statuts Lead.\n• Lie-le à un Record Type, puis rends ce type disponible aux utilisateurs concernés.",
              "use": "• Crée des Record Types Opportunity distincts si les équipes ont besoin d’étapes de vente ou de choix différents.",
              "comparisons": "• Business Process = valeurs de cycle de vie disponibles.\n• Record Type = associe un processus, des valeurs de picklist et une affectation de page layout.",
              "limitations": "• Les Record Types ne sécurisent pas les enregistrements et n’accordent pas de permissions objet ou champ.\n• Ils ajoutent des choix et réglages ; utilise-les seulement si le processus diffère réellement.",
              "exam": "• Étapes Opportunity différentes ? Sales Processes et Record Types.\n• Champs ou related lists différents ? Page Layouts. Accès aux données différent ? Permissions et partage.",
              "keyPoints": [
                "Les Record Types adaptent les choix de création ; ce ne sont pas des contrôles de sécurité."
              ],
              "scenario": {
                "title": "Séparer les pipelines commerciaux.",
                "prompt": "Les équipes grands comptes et PME ont besoin d’étapes Opportunity différentes.",
                "answer": "Crée un Sales Process par liste d’étapes et un Record Type par équipe."
              }
            },
            "sources": [
              {
                "title": "Salesforce Trailhead | Create Record Types",
                "url": "https://trailhead.salesforce.com/content/learn/projects/customize-a-salesforce-object/create-record-types"
              },
              {
                "title": "Salesforce Trailhead | Case Record Types and Support Processes",
                "url": "https://trailhead.salesforce.com/content/learn/projects/create-a-process-for-managing-support-cases/support-cases-record-types"
              }
            ]
          },
          "sources": [
            {
              "title": "Salesforce Trailhead | Create Record Types",
              "url": "https://trailhead.salesforce.com/content/learn/projects/customize-a-salesforce-object/create-record-types"
            },
            {
              "title": "Salesforce Trailhead | Case Record Types and Support Processes",
              "url": "https://trailhead.salesforce.com/content/learn/projects/create-a-process-for-managing-support-cases/support-cases-record-types"
            }
          ]
        },
        {
          "id": "page-layouts",
          "title": "Page layouts & Lightning record pages",
          "priority": "master",
          "summary": {
            "en": "Control record-page composition and dynamic visibility.",
            "fr": "Organiser les pages d’enregistrement et gérer leur visibilité dynamique."
          },
          "content": {
            "en": {
              "overview": "• Page Layouts control record fields, sections, related lists, buttons, and actions.\n• Lightning Record Pages control the arrangement of Lightning components around record details.",
              "how": "• Assign layouts by profile and Record Type.\n• Build and activate Lightning Record Pages in Lightning App Builder.",
              "use": "• Put fields in a different order? Edit the Page Layout when the page uses Record Detail.\n• Place fields and components in flexible regions? Use a Lightning Record Page; Dynamic Forms is supported for compatible objects.",
              "comparisons": "• Page Layout Editor = contents and behavior of the record-detail block.\n• Lightning App Builder = page regions and components; visibility rules can show components conditionally.",
              "limitations": "• Page Layouts do not grant field access; Field-Level Security still applies.\n• Dynamic Forms and some components depend on object and feature support.",
              "exam": "• A field is missing? Check both the layout or Dynamic Forms setup and Field-Level Security.\n• Record page activation controls which audience receives a Lightning page.",
              "keyPoints": [
                "A Lightning Record Page and a Page Layout solve different UI problems."
              ],
              "scenario": {
                "title": "Show different record details.",
                "prompt": "Support and Sales users need different related lists and fields for the same object.",
                "answer": "Assign suitable Page Layouts by profile and Record Type; check FLS for field access."
              }
            },
            "fr": {
              "overview": "• Les Page Layouts contrôlent les champs, sections, related lists, boutons et actions d’un enregistrement.\n• Les Lightning Record Pages organisent les composants autour des détails de l’enregistrement.",
              "how": "• Affecte les layouts par Profile et Record Type.\n• Crée et active les Lightning Record Pages dans Lightning App Builder.",
              "use": "• Réordonner les champs dans Record Detail ? Modifie le Page Layout.\n• Placer champs et composants librement ? Utilise une Lightning Record Page ; Dynamic Forms dépend des objets compatibles.",
              "comparisons": "• Page Layout Editor = contenu et comportement du bloc de détails.\n• Lightning App Builder = régions et composants ; les règles de visibilité affichent les composants selon des conditions.",
              "limitations": "• Les Page Layouts n’accordent pas l’accès aux champs ; Field-Level Security reste applicable.\n• Dynamic Forms et certains composants dépendent de la compatibilité de l’objet et des fonctionnalités.",
              "exam": "• Champ absent ? Vérifie le layout ou Dynamic Forms, ainsi que Field-Level Security.\n• L’activation de la page détermine les utilisateurs qui reçoivent la Lightning page.",
              "keyPoints": [
                "Lightning Record Page et Page Layout répondent à des besoins UI différents."
              ],
              "scenario": {
                "title": "Afficher des détails différents.",
                "prompt": "Les équipes Support et Sales veulent des related lists et champs différents sur le même objet.",
                "answer": "Affecte les Page Layouts selon Profile et Record Type ; vérifie FLS pour l’accès aux champs."
              }
            },
            "sources": [
              {
                "title": "Salesforce Help | Page Layouts or Lightning App Builder?",
                "url": "https://help.salesforce.com/s/articleView?id=platform.lightning_pages_or_page_layouts_when_to_choose.htm&language=en_US&type=5"
              },
              {
                "title": "Salesforce Help | Page Layout Elements in Lightning Experience",
                "url": "https://help.salesforce.com/s/articleView?id=layouts_in_lex.htm&language=en_US"
              },
              {
                "title": "Salesforce Help | Visibility Rules on Lightning Pages",
                "url": "https://help.salesforce.com/s/articleView?id=sf.lightning_page_components_visibility.htm&language=en_US&type=5"
              }
            ]
          },
          "sources": [
            {
              "title": "Salesforce Help | Page Layouts or Lightning App Builder?",
              "url": "https://help.salesforce.com/s/articleView?id=platform.lightning_pages_or_page_layouts_when_to_choose.htm&language=en_US&type=5"
            },
            {
              "title": "Salesforce Help | Page Layout Elements in Lightning Experience",
              "url": "https://help.salesforce.com/s/articleView?id=layouts_in_lex.htm&language=en_US"
            },
            {
              "title": "Salesforce Help | Visibility Rules on Lightning Pages",
              "url": "https://help.salesforce.com/s/articleView?id=sf.lightning_page_components_visibility.htm&language=en_US&type=5"
            }
          ]
        },
        {
          "id": "lightning-app-builder",
          "title": "Lightning App Builder",
          "priority": "understand",
          "summary": {
            "en": "Configure app pages, record pages and home pages with components.",
            "fr": "Configurer les pages d’application, d’enregistrement et d’accueil avec des composants."
          },
          "content": {
            "en": {
              "overview": "• Lightning App Builder is a drag-and-drop tool for App, Home, and Record pages.\n• Add standard or custom components, arrange regions, preview, save, then activate the page.",
              "how": "• Activation assigns a page to an org default or supported app, record type, profile, and form factor.\n• Component visibility rules use conditions such as record values, user permissions, or device context.",
              "use": "• Build a focused Home Page for a team or a Record Page that highlights the information needed for a role.",
              "comparisons": "• App Page = workspace available in app navigation.\n• Home Page = landing page. Record Page = layout for a record of an object.",
              "limitations": "• Page type is chosen at creation and cannot be changed later.\n• Component visibility changes the interface; it does not secure data. Use permissions for access control.",
              "exam": "• Choose the page type from where users need the page.\n• Choose activation settings to control where and for whom the page is used.",
              "keyPoints": [
                "Lightning App Builder composes pages; it does not replace object and field permissions."
              ],
              "scenario": {
                "title": "Build a focused sales workspace.",
                "prompt": "Sales reps want a custom workspace page reachable from their app navigation.",
                "answer": "Build an App Page in Lightning App Builder and add it to the relevant app navigation."
              }
            },
            "fr": {
              "overview": "• Lightning App Builder est un outil glisser-déposer pour les pages App, Home et Record.\n• Ajoute des composants standards ou personnalisés, organise les régions, prévisualise, enregistre et active la page.",
              "how": "• L’activation affecte une page par défaut à l’org ou selon app, Record Type, Profile et format d’écran compatibles.\n• Les règles de visibilité utilisent des conditions comme les valeurs d’enregistrement, permissions utilisateur ou appareil.",
              "use": "• Crée une Home Page ciblée pour une équipe ou une Record Page qui met en avant les informations utiles à un rôle.",
              "comparisons": "• App Page = espace de travail accessible depuis la navigation d’une app.\n• Home Page = page d’accueil. Record Page = page d’un enregistrement d’objet.",
              "limitations": "• Le type de page est choisi à la création et ne peut pas être changé ensuite.\n• La visibilité d’un composant modifie l’interface, pas la sécurité des données. Utilise les permissions pour contrôler l’accès.",
              "exam": "• Choisis le type selon l’endroit où les utilisateurs doivent trouver la page.\n• L’activation définit où et pour qui la page est utilisée.",
              "keyPoints": [
                "Lightning App Builder compose les pages ; il ne remplace pas les permissions objet et champ."
              ],
              "scenario": {
                "title": "Créer un espace commercial ciblé.",
                "prompt": "Les commerciaux veulent une page personnalisée accessible dans la navigation de leur app.",
                "answer": "Crée une App Page dans Lightning App Builder et ajoute-la à la navigation de l’app concernée."
              }
            },
            "sources": [
              {
                "title": "Salesforce Help | Lightning Page Types",
                "url": "https://help.salesforce.com/s/articleView?id=platform.lightning_page_types.htm&language=en_US&type=5"
              },
              {
                "title": "Salesforce Help | Visibility Rules on Lightning Pages",
                "url": "https://help.salesforce.com/s/articleView?id=sf.lightning_page_components_visibility.htm&language=en_US&type=5"
              },
              {
                "title": "Salesforce Trailhead | Object Manager and Lightning App Builder Exam Prep",
                "url": "https://trailhead.salesforce.com/de/content/learn/modules/administrator-certification-prep-setup-and-objects/practice-user-setup"
              }
            ]
          },
          "sources": [
            {
              "title": "Salesforce Help | Lightning Page Types",
              "url": "https://help.salesforce.com/s/articleView?id=platform.lightning_page_types.htm&language=en_US&type=5"
            },
            {
              "title": "Salesforce Help | Visibility Rules on Lightning Pages",
              "url": "https://help.salesforce.com/s/articleView?id=sf.lightning_page_components_visibility.htm&language=en_US&type=5"
            },
            {
              "title": "Salesforce Trailhead | Object Manager and Lightning App Builder Exam Prep",
              "url": "https://trailhead.salesforce.com/de/content/learn/modules/administrator-certification-prep-setup-and-objects/practice-user-setup"
            }
          ]
        },
        {
          "id": "schema-builder",
          "title": "Schema Builder & configuration tools",
          "priority": "deep-dive",
          "summary": {
            "en": "Visualize objects, fields and relationships.",
            "fr": "Visualiser les objets, champs et relations."
          },
          "content": {
            "en": {
              "overview": "• Schema Builder is a visual map of objects, fields, and relationships in the org.\n• It helps admins inspect the data model without opening every object separately.",
              "how": "• Open Setup → Schema Builder and select the objects to display.\n• Drag supported elements onto the canvas to create custom objects, fields, and relationships.",
              "use": "• Use it to explain a data model, spot missing links, or plan a small structural change.",
              "comparisons": "• Schema Builder = visual model and supported metadata changes.\n• Object Manager = detailed settings for one object. Lightning App Builder = user-facing pages.",
              "limitations": "• It changes org metadata, not individual business records.\n• Not every field type is supported for creation in the canvas; Geolocation is an example.",
              "exam": "• Need a visual overview of object relationships? Schema Builder.\n• Need detailed field setup or page configuration? Use the relevant Object Manager or page editor.",
              "keyPoints": [
                "Schema Builder is a modeling aid, not a tool for editing record data."
              ],
              "scenario": {
                "title": "Review an unfamiliar data model.",
                "prompt": "Before adding a new custom object, an admin needs to see how current objects connect.",
                "answer": "Use Schema Builder to display the objects, fields, and relationships visually."
              }
            },
            "fr": {
              "overview": "• Schema Builder est une carte visuelle des objets, champs et relations de l’org.\n• Il aide à inspecter le modèle sans ouvrir chaque objet séparément.",
              "how": "• Ouvre Setup → Schema Builder et choisis les objets à afficher.\n• Glisse les éléments compatibles sur la zone pour créer des objets personnalisés, champs et relations.",
              "use": "• Utilise-le pour expliquer le modèle, repérer un lien manquant ou préparer une petite évolution structurelle.",
              "comparisons": "• Schema Builder = modèle visuel et changements de métadonnées compatibles.\n• Object Manager = réglages détaillés d’un objet. Lightning App Builder = pages utilisateur.",
              "limitations": "• Il modifie les métadonnées de l’org, pas les enregistrements métier.\n• Tous les types de champs ne peuvent pas être créés sur le canevas ; Geolocation en est un exemple.",
              "exam": "• Besoin de voir les relations entre objets ? Schema Builder.\n• Réglage détaillé de champ ou de page ? Utilise Object Manager ou l’éditeur de page concerné.",
              "keyPoints": [
                "Schema Builder aide à modéliser ; il ne modifie pas les données des enregistrements."
              ],
              "scenario": {
                "title": "Étudier un modèle de données inconnu.",
                "prompt": "Avant de créer un objet, l’admin veut visualiser les liens entre les objets existants.",
                "answer": "Utilise Schema Builder pour afficher visuellement objets, champs et relations."
              }
            },
            "sources": [
              {
                "title": "Salesforce Help | Design Your Data Model with Schema Builder",
                "url": "https://help.salesforce.com/s/articleView?id=sf.schema_builder.htm&language=en_US"
              },
              {
                "title": "Salesforce Help | Create Objects with Schema Builder",
                "url": "https://help.salesforce.com/s/articleView?id=sf.schema_builder_elements_objects.htm&language=en_US&type=5"
              }
            ]
          },
          "sources": [
            {
              "title": "Salesforce Help | Design Your Data Model with Schema Builder",
              "url": "https://help.salesforce.com/s/articleView?id=sf.schema_builder.htm&language=en_US"
            },
            {
              "title": "Salesforce Help | Create Objects with Schema Builder",
              "url": "https://help.salesforce.com/s/articleView?id=sf.schema_builder_elements_objects.htm&language=en_US&type=5"
            }
          ]
        }
      ]
    },
    {
      "id": "lesson-04",
      "number": "04",
      "title": "Sales, Marketing, Service and Support Applications",
      "shortTitle": "Sales & Service Apps",
      "weight": 20,
      "weightLabel": {
        "en": "20% combined",
        "fr": "20% cumulés"
      },
      "description": {
        "en": "Manage leads, campaigns, opportunities, cases and service processes.",
        "fr": "Gérer les leads, campagnes, opportunités, cases et processus de service."
      },
      "topics": [
        {
          "id": "lead-management",
          "title": "Lead management",
          "priority": "master",
          "summary": {
            "en": "Lead lifecycle, conversion, assignment and queues.",
            "fr": "Cycle de vie des leads, conversion, attribution et files d’attente."
          },
          "content": {
            "en": {
              "overview": "• A Lead is an unqualified prospect.\n• Qualify it before treating it as a sales deal.",
              "how": "• Track status, source, owner and activities.\n• Assignment Rules route matching new leads to a user or queue.\n• Convert a qualified Lead into an Account and Contact, and optionally an Opportunity.",
              "use": "• Use Leads when marketing and sales qualify prospects before account-based selling.\n• Keep unqualified prospects as Leads.",
              "comparisons": "• Lead = prospect to qualify.\n• Contact = person linked to an Account.\n• Lead conversion can create or match an Account and Contact; the Opportunity is optional.",
              "limitations": "• Conversion is intended for qualified prospects; it is not a duplicate-check or merge tool.\n• Assignment depends on rule activation and how the record is submitted.",
              "exam": "• Know the conversion outcome and the purpose of Lead Assignment Rules.\n• A Lead can be converted without creating an Opportunity.",
              "keyPoints": [
                "Qualify → convert → work the Opportunity.",
                "Assignment Rule routes; queue holds shared work."
              ],
              "scenario": {
                "title": "Route and qualify a prospect",
                "prompt": "A new web prospect should be reviewed by the regional sales team. After qualification, sales wants to track a possible deal. What is the flow?",
                "answer": "Route the Lead with an Assignment Rule to the right user or queue. Convert it when qualified, creating or matching an Account and Contact and optionally creating an Opportunity."
              }
            },
            "fr": {
              "overview": "• Un Lead est un prospect pas encore qualifié.\n• Qualifie-le avant d’en faire une opportunité.",
              "how": "• Suis le statut, la source, le propriétaire et les activités.\n• Les Assignment Rules dirigent les leads correspondants vers un utilisateur ou une queue.\n• Convertis un Lead qualifié en Account et Contact, avec une Opportunity facultative.",
              "use": "• Utilise les Leads quand marketing et ventes qualifient les prospects avant le suivi commercial par compte.\n• Garde les prospects non qualifiés comme Leads.",
              "comparisons": "• Lead = prospect à qualifier.\n• Contact = personne rattachée à un Account.\n• La conversion peut créer ou associer un Account et un Contact ; l’Opportunity est facultative.",
              "limitations": "• La conversion concerne les prospects qualifiés ; elle ne remplace pas un contrôle ou une fusion de doublons.\n• L’attribution dépend de l’activation de la règle et du mode de création du record.",
              "exam": "• Connais le résultat de conversion et le rôle des Lead Assignment Rules.\n• Un Lead peut être converti sans créer d’Opportunity.",
              "keyPoints": [
                "Qualifier → convertir → suivre l’Opportunity.",
                "L’Assignment Rule attribue ; la queue centralise le travail partagé."
              ],
              "scenario": {
                "title": "Attribuer et qualifier un prospect",
                "prompt": "Un nouveau prospect web doit être examiné par l’équipe commerciale régionale. Après qualification, l’équipe veut suivre une vente potentielle. Quel est le parcours ?",
                "answer": "Dirige le Lead avec une Assignment Rule vers le bon utilisateur ou la bonne queue. Convertis-le une fois qualifié : crée ou associe un Account et un Contact, et crée éventuellement une Opportunity."
              }
            }
          },
          "sources": [
            {
              "title": "Leads and Opportunities | Trailhead",
              "url": "https://trailhead.salesforce.com/content/learn/modules/leads_opportunities_lightning_experience"
            }
          ]
        },
        {
          "id": "campaign-management",
          "title": "Campaign management",
          "priority": "understand",
          "summary": {
            "en": "Campaign records, members, statuses and influence basics.",
            "fr": "Campagnes, membres, statuts et notions d’influence."
          },
          "content": {
            "en": {
              "overview": "• A Campaign records a marketing initiative.\n• Campaign Members are usually Leads or Contacts included in it; supported Account Campaign Members can also include Accounts.",
              "how": "• Add Leads or Contacts as members.\n• Set member statuses such as Sent, Responded or Attended.\n• Mark which statuses count as responses to report campaign results.",
              "use": "• Track an event, email, webinar or other marketing effort.\n• Compare member engagement and associated pipeline.",
              "comparisons": "• Campaign = initiative.\n• Campaign Member = targeted person and their status in this initiative.\n• Campaign Influence connects campaigns with opportunities for attribution analysis.",
              "limitations": "• A member status only has the meaning assigned by the organization.\n• Influence and attribution depend on configured models and supported features.",
              "exam": "• Distinguish campaign records from campaign members.\n• Use member statuses to track response; use campaign reporting to assess results.",
              "keyPoints": [
                "Campaign = initiative.",
                "Member Status = response or progress.",
                "Influence = studied link between campaign and opportunity."
              ],
              "scenario": {
                "title": "Measure webinar response",
                "prompt": "Marketing wants to identify invitees who attended and compare the event with later sales. What should be tracked?",
                "answer": "Add Leads and Contacts as Campaign Members, use an Attended status, and report on campaign members and related opportunities. Attribution analysis uses Campaign Influence where configured."
              }
            },
            "fr": {
              "overview": "• Une Campaign représente une action marketing.\n• Les Campaign Members sont généralement des Leads ou Contacts ; les Account Campaign Members peuvent aussi inclure des Accounts si la fonction est disponible.",
              "how": "• Ajoute des Leads ou Contacts comme membres.\n• Définis des statuts de membre : Sent, Responded ou Attended.\n• Indique quels statuts comptent comme réponse pour analyser les résultats.",
              "use": "• Suis un événement, un email, un webinaire ou une autre action marketing.\n• Compare l’engagement des membres et le pipeline associé.",
              "comparisons": "• Campaign = action marketing.\n• Campaign Member = personne ciblée et son statut pour cette action.\n• Campaign Influence relie les campagnes aux opportunités pour analyser leur influence.",
              "limitations": "• Le statut d’un membre a le sens défini par l’organisation.\n• L’influence et l’attribution dépendent des modèles configurés et des fonctions disponibles.",
              "exam": "• Distingue la Campaign de ses Campaign Members.\n• Utilise les statuts pour suivre les réponses et les rapports pour analyser les résultats.",
              "keyPoints": [
                "Campaign = action marketing.",
                "Member Status = réponse ou progression.",
                "Influence = lien analysé entre campagne et opportunité."
              ],
              "scenario": {
                "title": "Mesurer les réponses à un webinaire",
                "prompt": "Le marketing veut identifier les invités présents et rapprocher l’événement des ventes ultérieures. Que faut-il suivre ?",
                "answer": "Ajoute les Leads et Contacts comme Campaign Members, utilise le statut Attended et crée des rapports sur les membres et les opportunités associées. L’analyse d’attribution utilise Campaign Influence si elle est configurée."
              }
            }
          },
          "sources": [
            {
              "title": "Campaign Basics | Trailhead",
              "url": "https://trailhead.salesforce.com/content/learn/modules/campaign_basics"
            }
          ]
        },
        {
          "id": "opportunity-management",
          "title": "Opportunity management",
          "priority": "master",
          "summary": {
            "en": "Opportunity stages, sales processes, products and schedules.",
            "fr": "Étapes des opportunités, processus de vente, produits et échéanciers."
          },
          "content": {
            "en": {
              "overview": "• An Opportunity tracks a potential sale for an Account.\n• Its Stage records where the deal is in the sales process.",
              "how": "• Sales Processes define the available Opportunity stages for a process.\n• Products are added through a Price Book.\n• Contact Roles identify people involved in the deal.\n• Revenue schedules track when a product is paid for; quantity schedules track delivery installments.",
              "use": "• Track value, close date, stage, products and stakeholders for a deal.\n• Use Opportunity Products when the deal includes specific items and prices.\n• Use schedules when payments or deliveries are spread over time.",
              "comparisons": "• Opportunity = potential deal.\n• Stage = deal step.\n• Sales Process = set of available stages.\n• Product and Price Book entries describe what is sold and at what price.\n• Quantity Schedule = delivery timing; Revenue Schedule = payment/revenue timing.",
              "limitations": "• Stages and probabilities are organization-configurable.\n• Opportunity Products require compatible Price Book entries.\n• Schedule types and availability depend on product and org settings.",
              "exam": "• Know that a qualified Lead may create an Opportunity.\n• Do not confuse Opportunity Stage with a Campaign Member Status.\n• Quantity = delivered; revenue = paid.",
              "keyPoints": [
                "Stage describes sales progress.",
                "Price Book supplies the product price.",
                "Contact Role names a stakeholder."
              ],
              "scenario": {
                "title": "Track a multi-product deal",
                "prompt": "A rep is negotiating a sale with an existing customer and must track two products, the expected close date and the buyer. Which records and fields matter?",
                "answer": "Create an Opportunity for the Account, set its Stage and Close Date, add the products from a Price Book, and identify the buyer with an Opportunity Contact Role."
              }
            },
            "fr": {
              "overview": "• Une Opportunity suit une vente potentielle pour un Account.\n• Son Stage indique où en est la vente dans le processus commercial.",
              "how": "• Les Sales Processes définissent les étapes disponibles pour un processus de vente.\n• Les produits sont ajoutés via un Price Book.\n• Les Contact Roles identifient les personnes impliquées dans la vente.\n• Les Revenue Schedules suivent les paiements ; les Quantity Schedules suivent les livraisons échelonnées.",
              "use": "• Suis le montant, la date de clôture, l’étape, les produits et les interlocuteurs d’une vente.\n• Utilise les Opportunity Products quand la vente contient des articles et prix précis.\n• Utilise les schedules quand paiements ou livraisons sont répartis dans le temps.",
              "comparisons": "• Opportunity = vente potentielle.\n• Stage = étape de la vente.\n• Sales Process = ensemble des étapes disponibles.\n• Products et Price Book indiquent ce qui est vendu et à quel prix.\n• Quantity Schedule = calendrier de livraison ; Revenue Schedule = calendrier de paiement/revenu.",
              "limitations": "• Les étapes et probabilités sont configurables par l’organisation.\n• Les Opportunity Products nécessitent des entrées compatibles dans un Price Book.\n• Les types de schedule et leur disponibilité dépendent du produit et des réglages de l’org.",
              "exam": "• Un Lead qualifié peut créer une Opportunity.\n• Ne confonds pas Opportunity Stage et Campaign Member Status.\n• Quantity = livré ; revenue = payé.",
              "keyPoints": [
                "Stage décrit l’avancement commercial.",
                "Price Book fournit le prix du produit.",
                "Contact Role désigne un interlocuteur."
              ],
              "scenario": {
                "title": "Suivre une vente avec plusieurs produits",
                "prompt": "Un commercial négocie avec un client existant. Il doit suivre deux produits, la date de clôture prévue et l’acheteur. Quels enregistrements et champs utiliser ?",
                "answer": "Crée une Opportunity pour l’Account, renseigne son Stage et sa Close Date, ajoute les produits du Price Book et identifie l’acheteur avec un Opportunity Contact Role."
              }
            }
          },
          "sources": [
            {
              "title": "Work Your Opportunities | Trailhead",
              "url": "https://trailhead.salesforce.com/content/learn/modules/leads_opportunities_lightning_experience/work-your-opportunities"
            },
            {
              "title": "Opportunity Management | Trailhead",
              "url": "https://trailhead.salesforce.com/content/learn/modules/opportunity-management"
            },
            {
              "title": "Product Schedules | Salesforce Help",
              "url": "https://help.salesforce.com/s/articleView?id=sales.products_schedules_def.htm&language=en_US&type=5"
            }
          ]
        },
        {
          "id": "sales-productivity",
          "title": "Sales productivity & forecasting",
          "priority": "understand",
          "summary": {
            "en": "Activities, products, quotes and forecasting capabilities.",
            "fr": "Activités, produits, devis et fonctionnalités de prévision."
          },
          "content": {
            "en": {
              "overview": "• Activities help sales reps organize follow-up.\n• Pipeline shows open Opportunities; a forecast estimates expected results for a period.\n• A Quote presents proposed prices for products or services.",
              "how": "• Log calls and emails; create Tasks and Events.\n• Forecasts use Opportunity data and configured forecast settings.\n• Forecast categories group deals by expected outcome.\n• Create Quotes from an Opportunity and its products; a Quote can sync product changes with its Opportunity.",
              "use": "• Use Tasks for follow-up work and Events for scheduled meetings.\n• Use pipeline to inspect all open deals; use forecasts for expected results against a period or quota.",
              "comparisons": "• Task = action to do.\n• Event = scheduled calendar activity.\n• Pipeline = all open deals.\n• Forecast = expected subset for a defined period.\n• An Opportunity tracks the deal; a Quote presents a proposed offer. Multiple Quotes can exist, but only one syncs at a time.",
              "limitations": "• Forecast results depend on accurate Opportunity data and org configuration.\n• A forecast is an estimate, not a guarantee or a report of every open deal.\n• Quote availability depends on edition and permissions.",
              "exam": "• Pipeline is broader than forecast.\n• Stage and forecast category are related concepts but are not interchangeable.",
              "keyPoints": [
                "Task = next action.",
                "Event = calendar slot.",
                "Pipeline = open deals.",
                "Forecast = expected business for a period."
              ],
              "scenario": {
                "title": "Separate pipeline from forecast",
                "prompt": "A manager wants to see every open deal and, separately, estimate revenue likely to close this quarter. Which view answers each need?",
                "answer": "Use the pipeline to inspect all open Opportunities. Use the forecast to review expected results for the quarter."
              }
            },
            "fr": {
              "overview": "• Les activités aident les commerciaux à organiser leur suivi.\n• Le pipeline montre les Opportunities ouvertes ; la forecast estime les résultats attendus sur une période.\n• Un Quote présente les prix proposés pour des produits ou services.",
              "how": "• Consigne les appels et emails ; crée des Tasks et Events.\n• Les forecasts utilisent les données des Opportunities et les paramètres configurés.\n• Les catégories de forecast regroupent les ventes selon leur issue attendue.\n• Crée des Quotes depuis une Opportunity et ses produits ; un Quote peut synchroniser les changements de produits avec son Opportunity.",
              "use": "• Utilise les Tasks pour les actions de suivi et les Events pour les rendez-vous planifiés.\n• Utilise le pipeline pour examiner les ventes ouvertes et les forecasts pour estimer les résultats d’une période ou d’un quota.",
              "comparisons": "• Task = action à faire.\n• Event = activité planifiée au calendrier.\n• Pipeline = ventes ouvertes.\n• Forecast = sous-ensemble attendu pour une période donnée.\n• L’Opportunity suit la vente ; le Quote présente une offre. Plusieurs Quotes sont possibles, mais un seul est synchronisé à la fois.",
              "limitations": "• La forecast dépend de données d’Opportunity exactes et de la configuration de l’org.\n• C’est une estimation, pas une garantie ni la liste de toutes les ventes ouvertes.\n• La disponibilité des Quotes dépend de l’édition et des permissions.",
              "exam": "• Le pipeline est plus large que la forecast.\n• Stage et forecast category sont liées, mais ne sont pas interchangeables.",
              "keyPoints": [
                "Task = prochaine action.",
                "Event = créneau au calendrier.",
                "Pipeline = ventes ouvertes.",
                "Forecast = résultat attendu pour une période."
              ],
              "scenario": {
                "title": "Distinguer pipeline et forecast",
                "prompt": "Un manager veut voir toutes les ventes ouvertes et, séparément, estimer le revenu susceptible d’être conclu ce trimestre. Quel outil répond à chaque besoin ?",
                "answer": "Utilise le pipeline pour examiner toutes les Opportunities ouvertes. Utilise la forecast pour consulter les résultats attendus du trimestre."
              }
            }
          },
          "sources": [
            {
              "title": "Get Started with Sales Forecasting | Trailhead",
              "url": "https://trailhead.salesforce.com/content/learn/modules/sales-forecasting/get-started-with-sales-forecasting"
            },
            {
              "title": "Quotes | Salesforce Help",
              "url": "https://help.salesforce.com/s/articleView?id=quotes_overview.htm&language=en_US&type=5"
            },
            {
              "title": "How Quote Syncing Works | Salesforce Help",
              "url": "https://help.salesforce.com/s/articleView?id=sales.quotes_synch_overview.htm&language=en_US&type=5"
            }
          ]
        },
        {
          "id": "case-management",
          "title": "Case management",
          "priority": "master",
          "summary": {
            "en": "Case lifecycle, assignment, queues and escalation.",
            "fr": "Cycle de vie des cases, attribution, files d’attente et escalade."
          },
          "content": {
            "en": {
              "overview": "• A Case records a customer issue or support request.\n• Ownership, status, priority and origin help manage its lifecycle.",
              "how": "• Assignment Rules route matching incoming cases to a user or queue.\n• Queues let a group share and pick up unassigned work.\n• Support Processes define available case statuses for a process.\n• Email-to-Case and Web-to-Case capture requests from those channels.\n• Case Teams add collaborators to a case. Knowledge provides support articles.",
              "use": "• Use queues for shared workloads.\n• Use assignment criteria to route by attributes such as origin, type or product.\n• For the wider exam scope, review case channels, collaboration with Case Teams, Knowledge, and Experience Cloud support sites.",
              "comparisons": "• Assignment Rule = initial routing.\n• Queue = shared ownership/work list.\n• Escalation Rule = action on a case that meets criteria after a time condition.",
              "limitations": "• Assignment depends on the rule being active and the record being submitted to use it.\n• A queue does not resolve a case; a user still works it.",
              "exam": "• For routing, choose an Assignment Rule.\n• For shared workload, choose a queue.\n• For time-based escalation, choose an Escalation Rule.\n• Official exam prep also lists Web-to-Case, Email-to-Case, Case Teams, Knowledge, and Experience Cloud sites.",
              "keyPoints": [
                "Case = customer issue.",
                "Assignment Rule routes it.",
                "Queue shares ownership.",
                "Support Process controls available statuses."
              ],
              "scenario": {
                "title": "Route product support cases",
                "prompt": "Incoming email cases about Product A must be handled by a specialist group. Which setup should the admin choose?",
                "answer": "Create a queue for the specialist group and an active Case Assignment Rule entry that routes matching cases to that queue."
              }
            },
            "fr": {
              "overview": "• Un Case enregistre un problème ou une demande d’assistance client.\n• Propriétaire, statut, priorité et origine aident à suivre son traitement.",
              "how": "• Les Assignment Rules dirigent les cases entrants correspondants vers un utilisateur ou une queue.\n• Les queues permettent à une équipe de partager et prendre en charge le travail.\n• Les Support Processes définissent les statuts disponibles pour un processus.\n• Email-to-Case et Web-to-Case créent des cases depuis ces canaux.\n• Les Case Teams ajoutent des collaborateurs. Knowledge fournit des articles de support.",
              "use": "• Utilise les queues pour répartir une charge partagée.\n• Utilise des critères d’attribution selon l’origine, le type ou le produit.\n• Pour couvrir le périmètre officiel élargi, révise les canaux de création, les Case Teams, Knowledge et les sites de support Experience Cloud.",
              "comparisons": "• Assignment Rule = attribution initiale.\n• Queue = file de travail partagée.\n• Escalation Rule = action sur un case correspondant à des critères après un délai.",
              "limitations": "• L’attribution suppose une règle active et une création qui l’utilise.\n• Une queue ne résout pas le case : un utilisateur doit le traiter.",
              "exam": "• Pour diriger un case, choisis une Assignment Rule.\n• Pour partager la charge, choisis une queue.\n• Pour une escalade après délai, choisis une Escalation Rule.\n• Le programme officiel cite aussi Web-to-Case, Email-to-Case, Case Teams, Knowledge et les sites Experience Cloud.",
              "keyPoints": [
                "Case = demande client.",
                "Assignment Rule l’attribue.",
                "Queue partage le travail.",
                "Support Process contrôle les statuts disponibles."
              ],
              "scenario": {
                "title": "Attribuer les cases d’un produit",
                "prompt": "Les cases reçus par email sur le produit A doivent être traités par une équipe spécialisée. Quel réglage choisir ?",
                "answer": "Crée une queue pour l’équipe spécialisée et une entrée active de Case Assignment Rule qui dirige les cases correspondants vers cette queue."
              }
            }
          },
          "sources": [
            {
              "title": "Automate Case Management | Trailhead",
              "url": "https://trailhead.salesforce.com/content/learn/modules/service_lex/service_lex_case_manage"
            },
            {
              "title": "Case Teams | Salesforce Help",
              "url": "https://help.salesforce.com/s/articleView?id=service.caseteam_setup.htm&language=en_US"
            },
            {
              "title": "Service and Support Applications | Trailhead",
              "url": "https://trailhead.salesforce.com/content/learn/modules/administrator-certification-prep-applications-activities-and-mobile/prep-for-service-and-support-applications"
            },
            {
              "title": "Prep for Service and Support Applications | Trailhead",
              "url": "https://trailhead.salesforce.com/content/learn/modules/administrator-certification-prep-applications-activities-and-mobile/prep-for-service-and-support-applications"
            }
          ]
        },
        {
          "id": "service-automation",
          "title": "Service automation & entitlements",
          "priority": "understand",
          "summary": {
            "en": "Auto-response, escalation, entitlements and service processes.",
            "fr": "Réponses automatiques, escalade, droits de service et processus support."
          },
          "content": {
            "en": {
              "overview": "• Service automation handles acknowledgement, routing and time-based service commitments.\n• Entitlements define the support a customer is eligible to receive.",
              "how": "• Auto-Response Rules send a customer an automatic reply based on case criteria.\n• Escalation Rules act on matching cases after a time condition.\n• Entitlement Processes apply Milestones such as first response or resolution targets.",
              "use": "• Acknowledge case receipt with an auto-response.\n• Escalate a case that remains unresolved.\n• Track service-level steps with entitlement milestones.",
              "comparisons": "• Auto-response = customer acknowledgement.\n• Escalation = reassignment or notification after conditions/time.\n• Entitlement = eligible support.\n• Milestone = measurable required service step.",
              "limitations": "• Entitlements and Milestones require setup and supported org capabilities.\n• Targets and actions depend on the configured process; do not assume a universal SLA.",
              "exam": "• Match the need to the tool: acknowledgement, overdue case, or service commitment.\n• Milestones belong to an Entitlement Process.",
              "keyPoints": [
                "Confirm receipt → Auto-Response Rule.",
                "Act when overdue → Escalation Rule.",
                "Track response/resolution target → Entitlement Process + Milestone."
              ],
              "scenario": {
                "title": "Meet a first-response commitment",
                "prompt": "A support manager wants customers to receive a receipt confirmation and wants reps to track a contractual first-response target. Which features fit?",
                "answer": "Use an Auto-Response Rule for the confirmation. Use an Entitlement Process with a first-response Milestone for the service target."
              }
            },
            "fr": {
              "overview": "• L’automatisation du service gère les confirmations, l’attribution et les engagements de délai.\n• Les Entitlements définissent le support auquel un client a droit.",
              "how": "• Les Auto-Response Rules envoient une réponse automatique selon les critères du case.\n• Les Escalation Rules agissent après un délai sur les cases correspondants.\n• Les Entitlement Processes appliquent des Milestones comme le délai de première réponse ou de résolution.",
              "use": "• Confirme la réception du case avec une réponse automatique.\n• Escalade un case qui reste non résolu.\n• Suis les engagements de service avec les milestones d’entitlement.",
              "comparisons": "• Auto-response = confirmation au client.\n• Escalation = réattribution ou notification selon des critères et un délai.\n• Entitlement = support auquel le client a droit.\n• Milestone = étape de service mesurable et requise.",
              "limitations": "• Les Entitlements et Milestones nécessitent une configuration et des fonctions disponibles dans l’org.\n• Cibles et actions dépendent du processus configuré : aucun SLA universel n’est à supposer.",
              "exam": "• Associe le besoin à l’outil : confirmation, case en retard ou engagement de service.\n• Les Milestones font partie d’un Entitlement Process.",
              "keyPoints": [
                "Confirmer la réception → Auto-Response Rule.",
                "Agir en cas de retard → Escalation Rule.",
                "Suivre un délai cible → Entitlement Process + Milestone."
              ],
              "scenario": {
                "title": "Respecter un délai de première réponse",
                "prompt": "Un responsable support veut confirmer la réception au client et permettre aux agents de suivre un délai contractuel de première réponse. Quelles fonctions utiliser ?",
                "answer": "Utilise une Auto-Response Rule pour la confirmation. Utilise un Entitlement Process avec un Milestone de première réponse pour l’engagement de service."
              }
            }
          },
          "sources": [
            {
              "title": "Entitlements: Terms to Know | Salesforce Help",
              "url": "https://help.salesforce.com/s/articleView?id=service.entitlements_terms.htm&language=en_US&type=5"
            },
            {
              "title": "Create a Milestone | Salesforce Help",
              "url": "https://help.salesforce.com/s/articleView?id=sf.entitlements_setting_milestones.htm&language=en_US&type=5"
            },
            {
              "title": "Automate Case Management | Trailhead",
              "url": "https://trailhead.salesforce.com/content/learn/modules/service_lex/service_lex_case_manage"
            }
          ]
        }
      ]
    },
    {
      "id": "lesson-05",
      "number": "05",
      "title": "Productivity and Collaboration",
      "shortTitle": "Productivity & Collaboration",
      "weight": 10,
      "description": {
        "en": "Help users collaborate and work efficiently across Salesforce.",
        "fr": "Aider les utilisateurs à collaborer et à travailler efficacement dans Salesforce."
      },
      "topics": [
        {
          "id": "activities",
          "title": "Activities: tasks & events",
          "priority": "master",
          "summary": {
            "en": "Track calls, tasks, events and activity timelines.",
            "fr": "Suivre appels, tâches, événements et chronologies d’activité."
          },
          "content": {
            "en": {
              "overview": "• Activities record follow-up work and scheduled time with people or records.",
              "how": "• Task = to-do, call or follow-up with an owner and due date.\n• Event = meeting or appointment with a start and end time.\n• Relate activities to people (Who) and business records (What).\n• Public Calendar = group events; Resource Calendar = shared resources such as rooms.\n• Enable Multiday Events in Activity Settings for Events spanning multiple days.",
              "use": "• Use Tasks for work that must be completed.\n• Use Events for scheduled meetings.\n• Use a Public Calendar for team events and a Resource Calendar to schedule shared resources.",
              "comparisons": "• Task = action due; Event = time booked.\n• Activity Timeline = record-level history; Calendar = scheduled events.\n• Public Calendar = shared group schedule; Resource Calendar = shared resource booking.",
              "limitations": "• Users only see and edit activities allowed by their access and sharing settings.\n• Calendar options require setup access; multiday Events depend on the org setting.",
              "exam": "• Reminder to do something → Task; meeting at a defined time → Event.\n• Team schedule → Public Calendar; room or equipment booking → Resource Calendar.\n• Multiday Events require the Activity Settings option.",
              "keyPoints": [
                "Task = to-do.",
                "Event = scheduled time.",
                "Calendar = coordinate events.",
                "Public = group events; Resource = shared resource booking."
              ],
              "scenario": {
                "title": "Plan follow-up and a meeting",
                "prompt": "A rep must call a prospect tomorrow and meet them Friday at 10:00. What should they create?",
                "answer": "Create a Task for the call and an Event for the meeting. Relate them to the prospect and relevant record."
              }
            },
            "fr": {
              "overview": "• Les activités enregistrent les actions à faire et les rendez-vous avec des personnes ou des enregistrements.",
              "how": "• Task = action à faire, appel ou suivi avec un propriétaire et une échéance.\n• Event = réunion ou rendez-vous avec une heure de début et de fin.\n• Relie les activités aux personnes (Who) et aux enregistrements métier (What).\n• Public Calendar = événements d’un groupe ; Resource Calendar = réservation d’une ressource partagée, comme une salle.\n• Active Enable Multiday Events dans Activity Settings pour les Events de plusieurs jours.",
              "use": "• Utilise les Tasks pour les actions à réaliser.\n• Utilise les Events pour les rendez-vous planifiés.\n• Utilise un Public Calendar pour les événements d’équipe et un Resource Calendar pour réserver une ressource partagée.",
              "comparisons": "• Task = action à faire ; Event = créneau réservé.\n• Activity Timeline = historique du record ; Calendar = événements planifiés.\n• Public Calendar = planning partagé d’un groupe ; Resource Calendar = réservation d’une ressource partagée.",
              "limitations": "• Les utilisateurs ne voient et modifient que les activités permises par leurs accès et paramètres de partage.\n• La création de calendriers dépend des accès Setup ; les Events multijours dépendent du réglage de l’org.",
              "exam": "• Rappel pour faire une action → Task ; réunion à une heure précise → Event.\n• Planning d’équipe → Public Calendar ; réservation d’une salle ou ressource → Resource Calendar.\n• Les Events multijours nécessitent le réglage correspondant dans Activity Settings.",
              "keyPoints": [
                "Task = action à faire.",
                "Event = créneau planifié.",
                "Calendar = coordonner les événements.",
                "Public = événements de groupe ; Resource = réservation de ressource."
              ],
              "scenario": {
                "title": "Planifier un suivi et une réunion",
                "prompt": "Un commercial doit appeler un prospect demain et le rencontrer vendredi à 10 h. Que doit-il créer ?",
                "answer": "Crée une Task pour l’appel et un Event pour le rendez-vous. Relie-les au prospect et à l’enregistrement concerné."
              }
            }
          },
          "sources": [
            {
              "title": "Activities: Tasks, Events, and Calendars | Salesforce Help",
              "url": "https://help.salesforce.com/s/articleView?id=activities.htm&language=en_US&type=5"
            },
            {
              "title": "Study Up on Activity Management and Collaboration | Trailhead",
              "url": "https://trailhead.salesforce.com/content/learn/modules/administrator-certification-prep-applications-activities-and-mobile/study-up-on-activity-management-and-collaboration"
            },
            {
              "title": "Customization Options for Events and Calendars | Salesforce Help",
              "url": "https://help.salesforce.com/s/articleView?id=sf.customizeactivities_eventcaloptions.htm&language=en_US&type=5"
            },
            {
              "title": "Create and Manage a Public Calendar or a Resource Calendar | Salesforce Help",
              "url": "https://help.salesforce.com/s/articleView?id=customize_groupcal.htm&language=en_US&type=5"
            }
          ]
        },
        {
          "id": "chatter",
          "title": "Chatter & collaboration",
          "priority": "understand",
          "summary": {
            "en": "Use feeds, groups, mentions and collaboration features.",
            "fr": "Utiliser les flux, groupes, mentions et fonctions collaboratives."
          },
          "content": {
            "en": {
              "overview": "• Chatter supports collaboration through feeds, posts, comments, groups and mentions.",
              "how": "• Share updates in a user, group or record feed.\n• Use groups for ongoing discussion around a team or project.\n• Follow people, groups or records; use @mentions to draw attention.",
              "use": "• Use a record feed to discuss work in context.\n• Use a private group for discussion limited to its members.\n• Use mentions when a colleague needs to notice a post or comment.",
              "comparisons": "• Record feed = conversation about one record.\n• Chatter group = shared discussion space.\n• Following surfaces updates; it does not grant access to the underlying record.",
              "limitations": "• A Chatter post or mention does not grant access to a record or private group.\n• Visibility depends on record access, group membership and sharing settings.",
              "exam": "• Separate collaboration from authorization.\n• A mention notifies; the record’s sharing model still controls access.",
              "keyPoints": [
                "Feed = updates and discussion.",
                "Group = shared space.",
                "Mention ≠ access grant."
              ],
              "scenario": {
                "title": "Discuss a private account",
                "prompt": "A teammate is mentioned on a private Account record they cannot access. Can the mention give them access?",
                "answer": "No. A mention can notify someone, but record sharing and permissions still control visibility."
              }
            },
            "fr": {
              "overview": "• Chatter facilite la collaboration avec des flux, publications, commentaires, groupes et mentions.",
              "how": "• Partage des nouvelles dans un flux utilisateur, de groupe ou de record.\n• Utilise les groupes pour les échanges continus d’une équipe ou d’un projet.\n• Suis des personnes, groupes ou records ; utilise @mention pour attirer l’attention.",
              "use": "• Utilise le flux d’un record pour discuter du travail dans son contexte.\n• Utilise un groupe privé pour limiter les échanges à ses membres.\n• Mentionne un collègue qui doit voir une publication ou un commentaire.",
              "comparisons": "• Flux de record = discussion sur un enregistrement.\n• Groupe Chatter = espace de discussion partagé.\n• Suivre affiche les actualités ; cela n’accorde pas l’accès au record.",
              "limitations": "• Une publication ou mention Chatter ne donne pas accès à un record ou groupe privé.\n• La visibilité dépend des accès au record, de l’appartenance au groupe et des règles de partage.",
              "exam": "• Distingue collaboration et autorisation.\n• Une mention avertit ; le partage du record continue de contrôler l’accès.",
              "keyPoints": [
                "Feed = actualités et discussion.",
                "Group = espace partagé.",
                "Mention ≠ autorisation d’accès."
              ],
              "scenario": {
                "title": "Discuter d’un compte privé",
                "prompt": "Un collègue est mentionné sur un Account privé auquel il n’a pas accès. La mention lui ouvre-t-elle l’accès ?",
                "answer": "Non. La mention peut l’avertir, mais les permissions et le partage contrôlent toujours la visibilité du record."
              }
            }
          },
          "sources": [
            {
              "title": "Chatter Basics | Trailhead",
              "url": "https://trailhead.salesforce.com/content/learn/modules/chatter_basics_for_users"
            },
            {
              "title": "Customize Your Chatter Experience | Trailhead",
              "url": "https://trailhead.salesforce.com/content/learn/modules/chatter_basics_for_users/chatter_basics_for_users_customize"
            }
          ]
        },
        {
          "id": "slack",
          "title": "Slack integration",
          "priority": "deep-dive",
          "summary": {
            "en": "Understand common Salesforce and Slack collaboration scenarios.",
            "fr": "Comprendre les scénarios courants de collaboration Salesforce et Slack."
          },
          "content": {
            "en": {
              "overview": "• Salesforce and Slack can bring team conversation alongside Salesforce work.",
              "how": "• Salesforce Channels connect a Slack channel with a Salesforce record.\n• Users can collaborate in context from supported record pages.\n• Setup and available actions depend on the connected org, Slack workspace and permissions.",
              "use": "• Discuss an Opportunity with its account team without losing the record context.\n• Coordinate work on a customer issue, while keeping Salesforce records as the structured data source.",
              "comparisons": "• Chatter is Salesforce’s native feed and group collaboration.\n• Slack provides channel-based messaging and can connect channels to records.\n• Both rely on their own membership and access controls.",
              "limitations": "• Integration is not automatic in every org; setup and supported editions/features vary.\n• Access to Salesforce records remains permission-controlled; a Slack channel is not a substitute for record sharing.",
              "exam": "• Identify Slack as a collaboration tool connected to Salesforce work.\n• Do not confuse channel membership with Salesforce record access.",
              "keyPoints": [
                "Slack channel = team conversation.",
                "Salesforce Channel = channel linked to a record.",
                "Salesforce permissions still apply."
              ],
              "scenario": {
                "title": "Collaborate on a deal",
                "prompt": "A deal team wants a shared Slack conversation connected to an Opportunity. What does the admin configure, and what still controls record visibility?",
                "answer": "Configure Salesforce Channels for the supported object and add the component to the record page. Salesforce permissions still control who can access the Opportunity."
              }
            },
            "fr": {
              "overview": "• Salesforce et Slack peuvent rapprocher les échanges d’équipe du travail dans Salesforce.",
              "how": "• Les Salesforce Channels relient un canal Slack à un record Salesforce.\n• Les utilisateurs collaborent dans le contexte des pages de record prises en charge.\n• La configuration et les actions dépendent de l’org, de l’espace Slack et des permissions.",
              "use": "• Discute d’une Opportunity avec l’équipe du compte en gardant le contexte du record.\n• Coordonne le traitement d’un problème client en conservant les données structurées dans Salesforce.",
              "comparisons": "• Chatter propose des flux et groupes natifs Salesforce.\n• Slack fournit des échanges par canal et peut relier un canal à un record.\n• Chaque outil conserve ses propres contrôles d’accès et d’appartenance.",
              "limitations": "• L’intégration n’est pas automatique dans toutes les orgs ; configuration, éditions et fonctions disponibles varient.\n• L’accès aux records Salesforce reste contrôlé par les permissions ; un canal Slack ne remplace pas le partage.",
              "exam": "• Identifie Slack comme un outil de collaboration lié au travail Salesforce.\n• Ne confonds pas l’appartenance à un canal et l’accès au record Salesforce.",
              "keyPoints": [
                "Canal Slack = échange d’équipe.",
                "Salesforce Channel = canal relié à un record.",
                "Les permissions Salesforce s’appliquent toujours."
              ],
              "scenario": {
                "title": "Collaborer sur une vente",
                "prompt": "Une équipe veut un canal Slack partagé relié à une Opportunity. Que configure l’admin et qu’est-ce qui contrôle toujours la visibilité du record ?",
                "answer": "Configure Salesforce Channels pour l’objet pris en charge et ajoute le composant à la page de record. Les permissions Salesforce déterminent toujours qui peut accéder à l’Opportunity."
              }
            }
          },
          "sources": [
            {
              "title": "Set Up and Manage Salesforce Channels in Your Org | Salesforce Help",
              "url": "https://help.salesforce.com/s/articleView?id=slack.slack_salesforce_channels_setup.htm&language=en_US&type=5"
            },
            {
              "title": "Manage Salesforce Records in Slack | Salesforce Help",
              "url": "https://help.salesforce.com/s/articleView?id=sf.slack_apps_sales_manage_salesforce_records_in_slack.htm&language=en_US&type=5"
            }
          ]
        },
        {
          "id": "mobile-app",
          "title": "Salesforce Mobile App",
          "priority": "understand",
          "summary": {
            "en": "Review mobile capabilities and mobile-specific configuration.",
            "fr": "Étudier les capacités mobiles et leur configuration."
          },
          "content": {
            "en": {
              "overview": "• The Salesforce Mobile App gives users access to Salesforce records and actions on a phone or tablet.",
              "how": "• The selected Lightning app shapes the mobile navigation.\n• Mobile quick actions support common create or update tasks.\n• Compact Layouts surface key record fields; mobile access still follows user permissions.",
              "use": "• Put the objects and actions users need at the top of the mobile navigation.\n• Use Compact Layouts for the key fields users should see quickly.",
              "comparisons": "• Compact Layout = key fields in highlights/preview areas.\n• Page Layout = record detail fields and actions.\n• Lightning Record Page = page regions and components.",
              "limitations": "• Mobile UI and some actions differ from desktop.\n• Offline access depends on cached data and supported actions; not all org data is automatically available offline.",
              "exam": "• Mobile navigation → edit the relevant Lightning app’s navigation items.\n• Key fields at the top of a record → Compact Layout.\n• The official prep outline includes Compact Layouts in this domain.",
              "keyPoints": [
                "Navigation = Lightning app.",
                "Key fields = Compact Layout.",
                "Offline ≠ all data."
              ],
              "scenario": {
                "title": "Surface the right mobile information",
                "prompt": "Mobile users need Account name and priority immediately, and the most-used objects first in navigation. What should the admin configure?",
                "answer": "Set the object’s Compact Layout for key fields and reorder the relevant Lightning app’s navigation items."
              }
            },
            "fr": {
              "overview": "• Salesforce Mobile App permet d’accéder aux records et actions Salesforce sur téléphone ou tablette.",
              "how": "• La Lightning app sélectionnée détermine la navigation mobile.\n• Les quick actions mobiles facilitent les créations ou mises à jour courantes.\n• Les Compact Layouts affichent les champs importants ; les permissions utilisateur restent appliquées.",
              "use": "• Place en haut de la navigation mobile les objets et actions utiles aux utilisateurs.\n• Utilise les Compact Layouts pour afficher rapidement les champs clés.",
              "comparisons": "• Compact Layout = champs clés dans les zones de synthèse/aperçu.\n• Page Layout = détails et actions du record.\n• Lightning Record Page = régions et composants de la page.",
              "limitations": "• L’interface mobile et certaines actions diffèrent du bureau.\n• L’accès hors ligne dépend des données en cache et des actions prises en charge ; toutes les données ne sont pas disponibles automatiquement.",
              "exam": "• Navigation mobile → modifie les éléments de navigation de la Lightning app concernée.\n• Champs clés en haut du record → Compact Layout.\n• Le programme officiel inclut Compact Layout dans ce domaine.",
              "keyPoints": [
                "Navigation = Lightning app.",
                "Champs clés = Compact Layout.",
                "Hors ligne ≠ toutes les données."
              ],
              "scenario": {
                "title": "Afficher les bonnes informations sur mobile",
                "prompt": "Les utilisateurs mobiles doivent voir immédiatement le nom et la priorité du compte, avec les objets les plus utilisés en tête de navigation. Que configure l’admin ?",
                "answer": "Configure le Compact Layout de l’objet pour les champs clés et réorganise les éléments de navigation de la Lightning app concernée."
              }
            }
          },
          "sources": [
            {
              "title": "Salesforce Mobile App Customization | Trailhead",
              "url": "https://trailhead.salesforce.com/content/learn/modules/salesforce1_mobile_app"
            },
            {
              "title": "Customize a Lightning App Navigation Menu in the Salesforce Mobile App | Salesforce Help",
              "url": "https://help.salesforce.com/s/articleView?id=sf.salesforce_app_customize_lex_app.htm&language=en_US&type=5"
            },
            {
              "title": "Compact Layouts | Salesforce Help",
              "url": "https://help.salesforce.com/s/articleView?id=platform.compact_layout_overview.htm&language=en_US&type=5"
            },
            {
              "title": "Work Offline with the Salesforce Mobile App | Salesforce Help",
              "url": "https://help.salesforce.com/s/articleView?id=sf.salesforce_app_offline.htm&language=en_US&type=5"
            }
          ]
        },
        {
          "id": "appexchange",
          "title": "AppExchange",
          "priority": "understand",
          "summary": {
            "en": "Evaluate, install and manage third-party apps.",
            "fr": "Évaluer, installer et gérer des applications tierces."
          },
          "content": {
            "en": {
              "overview": "• AppExchange is Salesforce’s marketplace for apps, components and solutions.",
              "how": "• Check the listing, compatibility requirements, permissions, provider and package type.\n• Test the package in a sandbox when possible.\n• Review installation access and security notifications before installing.",
              "use": "• Find a solution that extends Salesforce without building it from scratch.\n• Compare managed packages when provider upgrades matter with unmanaged packages when metadata customization is required.",
              "comparisons": "• Managed package = controlled distribution and provider upgrades; components are generally not editable.\n• Unmanaged package = components can be customized, but updates are not delivered as managed upgrades.",
              "limitations": "• Compatibility, licenses, permissions and data access vary by solution.\n• A marketplace listing or security review does not replace evaluating the package for your org and users.",
              "exam": "• Review compatibility and security before installation.\n• Know the managed vs unmanaged package trade-off.\n• Current Salesforce certification prep also uses the name AgentExchange for marketplace-app use cases.",
              "keyPoints": [
                "Assess fit and permissions.",
                "Test before broad rollout.",
                "Managed = provider upgrades; unmanaged = editable."
              ],
              "scenario": {
                "title": "Choose and install an extension",
                "prompt": "A team wants an AppExchange solution that needs record permissions and custom fields. What should the admin check before installing it widely?",
                "answer": "Review compatibility, required permissions and data access, package type and provider information. Test it in a sandbox before production rollout."
              }
            },
            "fr": {
              "overview": "• AppExchange est la marketplace Salesforce d’applications, composants et solutions.",
              "how": "• Vérifie la fiche, la compatibilité, les permissions, l’éditeur et le type de package.\n• Teste le package dans une sandbox si possible.\n• Examine les droits d’installation et alertes de sécurité avant l’installation.",
              "use": "• Trouve une solution qui étend Salesforce sans tout développer.\n• Compare les managed packages si les mises à niveau de l’éditeur comptent, et les unmanaged packages si la personnalisation des métadonnées est nécessaire.",
              "comparisons": "• Managed package = distribution contrôlée et mises à niveau par l’éditeur ; composants généralement non modifiables.\n• Unmanaged package = composants personnalisables, mais sans mises à niveau gérées par l’éditeur.",
              "limitations": "• Compatibilité, licences, permissions et accès aux données varient selon la solution.\n• Une fiche marketplace ou revue de sécurité ne remplace pas l’évaluation du package pour l’org et ses utilisateurs.",
              "exam": "• Vérifie compatibilité et sécurité avant installation.\n• Connais le compromis managed vs unmanaged package.\n• Le support officiel de préparation utilise aussi le nom AgentExchange pour les cas d’usage d’applications marketplace.",
              "keyPoints": [
                "Évalue l’adéquation et les permissions.",
                "Teste avant un déploiement large.",
                "Managed = mises à niveau éditeur ; unmanaged = modifiable."
              ],
              "scenario": {
                "title": "Choisir et installer une extension",
                "prompt": "Une équipe veut une solution AppExchange qui nécessite des permissions sur les records et des champs personnalisés. Que vérifier avant un déploiement large ?",
                "answer": "Vérifie la compatibilité, les permissions et accès aux données requis, le type de package et les informations de l’éditeur. Teste la solution en sandbox avant la production."
              }
            }
          },
          "sources": [
            {
              "title": "Install AppExchange Packages | Trailhead",
              "url": "https://trailhead.salesforce.com/content/learn/modules/appexchange_basics/appexchange_basics_install"
            },
            {
              "title": "Before You Install an AppExchange Package | Salesforce Help",
              "url": "https://help.salesforce.com/s/articleView?id=sf.pkg_subscriber_before_install.htm&language=en_US&type=5"
            },
            {
              "title": "Unauthorized Managed Packages | Salesforce Help",
              "url": "https://help.salesforce.com/s/articleView?id=xcloud.appexchange_install_notification.htm&language=en_US&type=5"
            },
            {
              "title": "Study Up on Activity Management and Collaboration | Trailhead",
              "url": "https://trailhead.salesforce.com/content/learn/modules/administrator-certification-prep-applications-activities-and-mobile/study-up-on-activity-management-and-collaboration"
            }
          ]
        }
      ]
    },
    {
      "id": "lesson-06",
      "number": "06",
      "title": "Data Management",
      "shortTitle": "Data Management",
      "weight": null,
      "weightLabel": {
        "en": "Part of 17% domain",
        "fr": "Partie du domaine à 17%"
      },
      "description": {
        "en": "Import, update, transfer, export and protect Salesforce data quality.",
        "fr": "Importer, mettre à jour, transférer, exporter et protéger la qualité des données Salesforce."
      },
      "topics": [
        {
          "id": "import-wizard",
          "title": "Data Import Wizard",
          "priority": "master",
          "summary": {
            "en": "Import supported objects and understand matching and duplicate behavior.",
            "fr": "Importer les objets pris en charge et comprendre le rapprochement et les doublons."
          },
          "content": {
            "en": {
              "overview": "• Data Import Wizard is the guided option for common import and update jobs.",
              "how": "• Import supported standard or custom objects from a CSV.\n• Choose add, update, or add and update.\n• Map columns and select how records are matched.",
              "use": "• Use it for a smaller, guided import of supported objects.\n• Match existing records by Salesforce ID or a suitable unique/external ID to update instead of duplicating.",
              "comparisons": "• Wizard = guided, supported objects, CSV.\n• Data Loader = client for broader object and bulk operations.\n• Wizard matching determines insert vs update.",
              "limitations": "• Object support and import features vary; inspect the wizard before preparing a file.\n• Validation, duplicate and required-field checks can reject rows.",
              "exam": "• Supported object + guided CSV job → Data Import Wizard.\n• Update existing records → include a reliable matching key and map it correctly.",
              "keyPoints": [
                "Confirm object support.",
                "Map fields.",
                "Choose a matching key before import."
              ],
              "scenario": {
                "title": "Update existing leads",
                "prompt": "A CSV contains existing Leads with their Salesforce IDs and corrected phone numbers. Which tool and matching key should be used?",
                "answer": "Use Data Import Wizard for the supported Lead update, match by Salesforce ID, and map the phone column."
              }
            },
            "fr": {
              "overview": "• Data Import Wizard est l’outil guidé pour les imports et mises à jour courants.",
              "how": "• Importe des objets standards ou personnalisés pris en charge depuis un CSV.\n• Choisis ajout, mise à jour, ou ajout et mise à jour.\n• Associe les colonnes et définis le rapprochement des records.",
              "use": "• Utilise-le pour un import guidé de taille modérée sur les objets pris en charge.\n• Fais correspondre les records par Salesforce ID ou un identifiant unique/externe pour les mettre à jour plutôt que les dupliquer.",
              "comparisons": "• Wizard = guidé, objets pris en charge, CSV.\n• Data Loader = client pour davantage d’objets et opérations en masse.\n• Le rapprochement du Wizard détermine l’ajout ou la mise à jour.",
              "limitations": "• Objets et fonctions pris en charge varient ; vérifie l’assistant avant de préparer le fichier.\n• Les validations, doublons et champs obligatoires peuvent rejeter des lignes.",
              "exam": "• Objet pris en charge + import guidé CSV → Data Import Wizard.\n• Mettre à jour des records → inclure une clé de rapprochement fiable et l’associer correctement.",
              "keyPoints": [
                "Vérifie l’objet pris en charge.",
                "Associe les champs.",
                "Choisis la clé de rapprochement avant l’import."
              ],
              "scenario": {
                "title": "Mettre à jour des leads existants",
                "prompt": "Un CSV contient des Leads existants, leur Salesforce ID et des numéros corrigés. Quel outil et quelle clé utiliser ?",
                "answer": "Utilise Data Import Wizard pour la mise à jour de Leads prise en charge, fais le rapprochement par Salesforce ID et associe la colonne téléphone."
              }
            }
          },
          "sources": [
            {
              "title": "Data Import Wizard | Salesforce Help",
              "url": "https://help.salesforce.com/s/articleView?id=sf.data_import_wizard.htm&language=en_US&type=5"
            },
            {
              "title": "Mastering Data Import | Trailhead",
              "url": "https://trailhead.salesforce.com/content/learn/modules/lex_implementation_data_management/lex_implementation_data_import"
            }
          ]
        },
        {
          "id": "data-loader",
          "title": "Data Loader",
          "priority": "master",
          "summary": {
            "en": "Insert, update, upsert, delete, export and hard delete records.",
            "fr": "Insérer, mettre à jour, upsert, supprimer et exporter des enregistrements."
          },
          "content": {
            "en": {
              "overview": "• Data Loader is a client for importing and exporting Salesforce records.",
              "how": "• Insert creates; Update changes; Upsert updates a match or inserts when none is found.\n• Delete sends records to the Recycle Bin; Hard Delete bypasses it.\n• Export retrieves records to a file. Use Salesforce ID or External ID for matching.",
              "use": "• Use Data Loader for larger operations, custom objects, repeatable imports or selected-record exports.\n• Use an External ID to match records from another system and relate imported records.",
              "comparisons": "• Insert = create only.\n• Update = match existing records and change them.\n• Upsert = update-or-insert using a key.\n• Delete and Hard Delete differ by Recycle Bin behavior.",
              "limitations": "• Available actions depend on object support, permissions and org/API availability.\n• Hard-deleted records aren’t recoverable from the Recycle Bin. Back up first and test a small sample.",
              "exam": "• Repeated sync from an external system → Upsert with a unique External ID.\n• Hard Delete = skip Recycle Bin; treat as destructive.",
              "keyPoints": [
                "Insert = new.",
                "Update = existing.",
                "Upsert = match or create.",
                "Hard Delete skips Recycle Bin."
              ],
              "scenario": {
                "title": "Sync accounts from an ERP",
                "prompt": "A nightly file contains Accounts that may already exist. It includes the ERP’s unique key. Which operation avoids creating duplicates?",
                "answer": "Use Upsert and match on the External ID field that stores the ERP key."
              }
            },
            "fr": {
              "overview": "• Data Loader est un client pour importer et exporter des records Salesforce.",
              "how": "• Insert crée ; Update modifie ; Upsert met à jour un record trouvé ou en crée un nouveau.\n• Delete place les records dans la Recycle Bin ; Hard Delete la contourne.\n• Export récupère des records dans un fichier. Utilise Salesforce ID ou External ID pour le rapprochement.",
              "use": "• Utilise Data Loader pour les opérations volumineuses, objets personnalisés, imports répétables ou exports ciblés.\n• Utilise un External ID pour faire correspondre des records d’un autre système et relier les records importés.",
              "comparisons": "• Insert = crée uniquement.\n• Update = retrouve et modifie des records existants.\n• Upsert = met à jour ou insère selon une clé.\n• Delete et Hard Delete diffèrent par le passage dans la Recycle Bin.",
              "limitations": "• Les actions disponibles dépendent de l’objet, des permissions et de l’accès API de l’org.\n• Les records supprimés par Hard Delete ne sont pas récupérables dans la Recycle Bin. Sauvegarde et teste un petit échantillon d’abord.",
              "exam": "• Synchronisation répétée depuis un système externe → Upsert avec un External ID unique.\n• Hard Delete = ignore la Recycle Bin ; opération à risque.",
              "keyPoints": [
                "Insert = nouveau.",
                "Update = existant.",
                "Upsert = rapproche ou crée.",
                "Hard Delete ignore la Recycle Bin."
              ],
              "scenario": {
                "title": "Synchroniser des comptes depuis un ERP",
                "prompt": "Un fichier nocturne contient des Accounts qui existent peut-être déjà. Il inclut la clé unique de l’ERP. Quelle opération évite les doublons ?",
                "answer": "Utilise Upsert et fais le rapprochement avec le champ External ID qui contient la clé ERP."
              }
            }
          },
          "sources": [
            {
              "title": "Data Loader | Salesforce Help",
              "url": "https://help.salesforce.com/s/articleView?id=xcloud.data_loader_about.htm&language=en_US&type=5"
            },
            {
              "title": "Insert, Update, or Delete Data Using Data Loader | Salesforce Developers",
              "url": "https://developer.salesforce.com/docs/platform/data-loader-impl/guide/inserting-updating-or-deleting-data.html"
            },
            {
              "title": "Import Related Records with an External ID | Salesforce Help",
              "url": "https://help.salesforce.com/s/articleView?id=How-do-I-use-an-External-ID-to-import-related-records&language=en_US&type=1"
            }
          ]
        },
        {
          "id": "data-quality",
          "title": "Data quality: validation & duplicates",
          "priority": "master",
          "summary": {
            "en": "Validation rules, matching rules and duplicate rules.",
            "fr": "Règles de validation, de rapprochement et de doublons."
          },
          "content": {
            "en": {
              "overview": "• Data-quality tools enforce valid values and detect possible duplicate records.",
              "how": "• Validation Rule evaluates a formula; when it returns true for invalid data, Salesforce shows an error and blocks the save.\n• Matching Rule defines how Salesforce compares records.\n• Duplicate Rule decides what to do with a match: allow, alert, report or block.",
              "use": "• Require a valid close date, phone format or field combination with validation.\n• Detect likely same-person/company records with matching criteria.\n• Use duplicate actions to warn or prevent creation.",
              "comparisons": "• Validation Rule = is this value allowed?\n• Matching Rule = do these records look alike?\n• Duplicate Rule = what action follows a match?\n• Merge combines duplicate records when the business has confirmed they represent one entity.",
              "limitations": "• Imports and API changes can still be subject to validation and duplicate behavior.\n• Matching quality depends on chosen fields and criteria; test for false matches and missed duplicates.",
              "exam": "• Invalid data on save → Validation Rule.\n• Identify possible duplicates → Matching Rule.\n• Warn, allow or block → Duplicate Rule.",
              "keyPoints": [
                "Validation checks values.",
                "Matching identifies candidates.",
                "Duplicate rule applies an action."
              ],
              "scenario": {
                "title": "Prevent invalid and duplicate contacts",
                "prompt": "A Contact must have an email, and Salesforce should warn when a likely duplicate is created. Which rules are needed?",
                "answer": "Use a Validation Rule for the email requirement. Use a Matching Rule to identify likely duplicates and a Duplicate Rule to show the warning."
              }
            },
            "fr": {
              "overview": "• Les outils de qualité vérifient les valeurs et détectent les doublons possibles.",
              "how": "• Une Validation Rule évalue une formule ; si elle indique une donnée invalide, Salesforce affiche une erreur et bloque l’enregistrement.\n• Matching Rule définit comment comparer les records.\n• Duplicate Rule décide quoi faire d’une correspondance : autoriser, avertir, signaler ou bloquer.",
              "use": "• Exige une date de clôture, un format téléphonique ou une combinaison de champs valide avec une validation.\n• Détecte les records représentant probablement la même personne ou entreprise.\n• Utilise l’action de doublon pour avertir ou empêcher la création.",
              "comparisons": "• Validation Rule = cette valeur est-elle autorisée ?\n• Matching Rule = ces records se ressemblent-ils ?\n• Duplicate Rule = quelle action après correspondance ?\n• Merge regroupe des doublons confirmés comme une seule entité métier.",
              "limitations": "• Les imports et changements API restent soumis aux validations et règles de doublons.\n• La qualité du rapprochement dépend des champs et critères choisis ; teste les faux positifs et doublons manqués.",
              "exam": "• Donnée invalide à l’enregistrement → Validation Rule.\n• Identifier les doublons possibles → Matching Rule.\n• Avertir, autoriser ou bloquer → Duplicate Rule.",
              "keyPoints": [
                "Validation contrôle les valeurs.",
                "Matching identifie les candidats.",
                "Duplicate Rule applique une action."
              ],
              "scenario": {
                "title": "Éviter les contacts invalides et en doublon",
                "prompt": "Un Contact doit avoir un email et Salesforce doit avertir lorsqu’un doublon probable est créé. Quelles règles faut-il ?",
                "answer": "Utilise une Validation Rule pour exiger l’email. Utilise une Matching Rule pour identifier les doublons probables et une Duplicate Rule pour afficher l’avertissement."
              }
            }
          },
          "sources": [
            {
              "title": "Validation Rules | Salesforce Help",
              "url": "https://help.salesforce.com/s/articleView?id=platform.fields_about_field_validation.htm&language=en_US&type=5"
            },
            {
              "title": "Customize Matching Rules | Salesforce Help",
              "url": "https://help.salesforce.com/s/articleView?id=matching_rules_create.htm&language=en_US&type=5"
            },
            {
              "title": "Customize Duplicate Rules | Salesforce Help",
              "url": "https://help.salesforce.com/s/articleView?id=sf.duplicate_rules_create.htm&language=en_US&type=5"
            },
            {
              "title": "Practice Data and Analytics Management | Trailhead",
              "url": "https://trailhead.salesforce.com/content/learn/modules/administrator-certification-prep-security-and-data-management/review-data-management"
            }
          ]
        },
        {
          "id": "mass-transfer-delete",
          "title": "Mass transfer & mass delete",
          "priority": "understand",
          "summary": {
            "en": "Transfer record ownership and remove records in bulk.",
            "fr": "Transférer la propriété des enregistrements et supprimer en masse."
          },
          "content": {
            "en": {
              "overview": "• Mass tools handle ownership changes or removal of a selected set of records.",
              "how": "• Mass Transfer changes ownership for supported records that meet criteria.\n• Mass Delete finds supported records using filters, then deletes the selected results.\n• Data Loader can perform bulk operations where the object and permissions support them.",
              "use": "• Transfer records from a departing owner to a successor.\n• Remove a mistakenly imported batch after checking the criteria and records.\n• For bulk field updates, use an update/import tool rather than ownership transfer.",
              "comparisons": "• Mass Transfer = change Owner.\n• Mass Delete = remove selected records matching criteria.\n• Data Loader = file-based insert/update/upsert/delete for supported objects.",
              "limitations": "• Available record types and permissions differ between tools.\n• Review the selected records and export a backup before a bulk delete or ownership change.",
              "exam": "• New owner needed → Mass Transfer.\n• Remove a filtered batch → Mass Delete.\n• Change field values → import/update operation.",
              "keyPoints": [
                "Transfer = ownership.",
                "Delete = remove records.",
                "Update = change field values."
              ],
              "scenario": {
                "title": "Reassign a former employee’s accounts",
                "prompt": "A sales rep leaves. The manager needs supported Accounts transferred to a successor while preserving their records. Which tool fits?",
                "answer": "Use Mass Transfer Records with the departing owner as the source and the successor as the new owner. Review related-record options before confirming."
              }
            },
            "fr": {
              "overview": "• Les outils de masse changent le propriétaire ou suppriment un ensemble de records.",
              "how": "• Mass Transfer change le propriétaire des records pris en charge qui répondent aux critères.\n• Mass Delete filtre des records pris en charge, puis supprime les résultats sélectionnés.\n• Data Loader peut opérer en masse si l’objet et les permissions le permettent.",
              "use": "• Transfère les records d’un propriétaire qui part vers son remplaçant.\n• Supprime un lot importé par erreur après vérification des filtres et résultats.\n• Pour mettre à jour des champs en masse, utilise un outil de mise à jour plutôt que le transfert de propriété.",
              "comparisons": "• Mass Transfer = change le Owner.\n• Mass Delete = supprime les records sélectionnés selon des critères.\n• Data Loader = insert/update/upsert/delete par fichier pour les objets pris en charge.",
              "limitations": "• Les types de records et permissions disponibles varient selon l’outil.\n• Vérifie les records sélectionnés et exporte une sauvegarde avant un transfert ou une suppression en masse.",
              "exam": "• Nouveau propriétaire requis → Mass Transfer.\n• Supprimer un lot filtré → Mass Delete.\n• Modifier des champs → opération d’import/mise à jour.",
              "keyPoints": [
                "Transfer = propriété.",
                "Delete = supprimer des records.",
                "Update = modifier des champs."
              ],
              "scenario": {
                "title": "Réattribuer les comptes d’un ancien employé",
                "prompt": "Un commercial quitte l’entreprise. Le manager doit transférer ses Accounts pris en charge à un successeur. Quel outil choisir ?",
                "answer": "Utilise Mass Transfer Records avec l’ancien propriétaire comme source et le successeur comme nouveau propriétaire. Vérifie les options des records associés avant de confirmer."
              }
            }
          },
          "sources": [
            {
              "title": "Mass Transfer Records | Salesforce Help",
              "url": "https://help.salesforce.com/s/articleView?id=admin_transfer.htm&language=en_US&type=5"
            },
            {
              "title": "Delete Multiple Records and Reports | Salesforce Help",
              "url": "https://help.salesforce.com/s/articleView?id=sf.admin_massdelete.htm"
            },
            {
              "title": "Practice Data and Analytics Management | Trailhead",
              "url": "https://trailhead.salesforce.com/content/learn/modules/administrator-certification-prep-security-and-data-management/review-data-management"
            }
          ]
        },
        {
          "id": "export-backup",
          "title": "Export, backup & recovery",
          "priority": "master",
          "summary": {
            "en": "Schedule exports and plan for data recovery.",
            "fr": "Planifier les exports et anticiper la récupération des données."
          },
          "content": {
            "en": {
              "overview": "• An export is a data copy; a recovery plan explains how to restore it safely.",
              "how": "• Data Export Service creates CSV archives and can be scheduled where the org supports it.\n• Select needed objects and related files/content. Download and retain the files outside Setup.\n• Restore parent records before children, then reconnect relationships using the correct IDs.",
              "use": "• Keep recurring exports for business recovery and audit needs.\n• Before a bulk change, preserve the affected data and a clear restore procedure.",
              "comparisons": "• Data Export Service = org data archive; can include files when selected.\n• Data Loader Export = query-selected records to a working file.\n• Report export = report results, not a full recovery copy.",
              "limitations": "• Export timing and scheduling vary by edition and system load.\n• Export files have a limited download window; store completed files safely.\n• Data exports are not a one-click restore: relationships and record IDs may need repair.",
              "exam": "• Recurring archive → Data Export Service.\n• Recovery → restore in dependency order and remap relationships when IDs change.\n• Chapters 6 and 7 share the 17% Data and Analytics Management domain.",
              "keyPoints": [
                "Schedule/export.",
                "Download and retain.",
                "Restore parents before children."
              ],
              "scenario": {
                "title": "Recover accounts and contacts",
                "prompt": "An export is available after an accidental deletion. Accounts have new IDs when restored, and their Contacts must be relinked. What order should the admin follow?",
                "answer": "Restore Accounts first. Update the Contact recovery file with the restored Account IDs, then restore the Contacts."
              }
            },
            "fr": {
              "overview": "• Un export est une copie de données ; un plan de reprise explique comment la restaurer correctement.",
              "how": "• Data Export Service crée des archives CSV et peut être planifié selon les capacités de l’org.\n• Sélectionne les objets et fichiers/contenus nécessaires. Télécharge et conserve les fichiers hors de Setup.\n• Restaure les parents avant les enfants, puis rétablis les liens avec les bons IDs.",
              "use": "• Conserve des exports réguliers pour les besoins de reprise et d’audit.\n• Avant une modification en masse, sauvegarde les données concernées et prépare une procédure de restauration.",
              "comparisons": "• Data Export Service = archive de données de l’org ; fichiers inclus si sélectionnés.\n• Data Loader Export = records ciblés par une requête dans un fichier de travail.\n• Export de rapport = résultats du rapport, pas une sauvegarde complète.",
              "limitations": "• Délais et planification d’export varient selon l’édition et la charge système.\n• Les fichiers d’export ont une durée de téléchargement limitée ; conserve-les en lieu sûr.\n• Un export ne se restaure pas en un clic : les liens et IDs peuvent nécessiter une réparation.",
              "exam": "• Archive récurrente → Data Export Service.\n• Reprise → restaure selon les dépendances et remappe les relations si les IDs changent.\n• Les chapitres 6 et 7 partagent le domaine Data and Analytics Management à 17%.",
              "keyPoints": [
                "Planifie/exporte.",
                "Télécharge et conserve.",
                "Restaure les parents avant les enfants."
              ],
              "scenario": {
                "title": "Restaurer des comptes et contacts",
                "prompt": "Un export est disponible après une suppression accidentelle. Les Accounts restaurés ont de nouveaux IDs et leurs Contacts doivent être reliés. Dans quel ordre procéder ?",
                "answer": "Restaure d’abord les Accounts. Mets à jour le fichier des Contacts avec les nouveaux IDs des Accounts, puis restaure les Contacts."
              }
            }
          },
          "sources": [
            {
              "title": "Export Backup Data from Salesforce | Salesforce Help",
              "url": "https://help.salesforce.com/s/articleView?id=sf.admin_exportdata.htm&language=en_US&type=5"
            },
            {
              "title": "Back Up Data for Recovery | Salesforce Help",
              "url": "https://help.salesforce.com/s/articleView?id=xcloud.availability_back_up_data_for_recovery.htm&language=en_US&type=5"
            },
            {
              "title": "Recover Records and Data in Salesforce | Salesforce Help",
              "url": "https://help.salesforce.com/s/articleView?id=000321526&language=en_US&type=1"
            },
            {
              "title": "Get Started with Administrator Certification Prep | Trailhead",
              "url": "https://trailhead.salesforce.com/content/learn/modules/administrator-certification-prep-setup-and-objects/get-started-with-administrator-certification-prep"
            }
          ]
        },
        {
          "id": "data-management-tools",
          "title": "Data management tools & limits",
          "priority": "deep-dive",
          "summary": {
            "en": "Understand storage, recycle bin and operational considerations.",
            "fr": "Comprendre le stockage, la corbeille et les contraintes opérationnelles."
          },
          "content": {
            "en": {
              "overview": "• Monitor storage and choose the right tool before changing data at scale.",
              "how": "• Storage Usage shows Data Storage and File Storage separately.\n• Recycle Bin holds soft-deleted records for possible recovery.\n• Hard Delete bypasses the Recycle Bin; deleted records can’t be restored from it.",
              "use": "• Check storage before importing records or files.\n• Use Recycle Bin to recover an eligible accidental deletion.\n• Use hard delete only when permanent removal is intended and an appropriate backup exists.",
              "comparisons": "• Data Storage = records and structured data.\n• File Storage = files and content.\n• Delete = soft delete to Recycle Bin; Hard Delete skips it.",
              "limitations": "• Storage allocations depend on org edition and licenses; monitor actual usage in Setup.\n• Recycle Bin is not a backup and is not included in Data Export Service exports.",
              "exam": "• Data vs file capacity → Storage Usage.\n• Recover a recent soft delete → Recycle Bin.\n• Permanent deletion → Hard Delete; no Recycle Bin recovery.",
              "keyPoints": [
                "Monitor data and file storage separately.",
                "Recycle Bin ≠ backup.",
                "Hard Delete skips recovery bin."
              ],
              "scenario": {
                "title": "Check storage and recover a deletion",
                "prompt": "File storage is nearly full, and a user deleted a needed Contact. Where should the admin check usage and look for the Contact?",
                "answer": "Check Data and File Storage separately in Setup → Storage Usage. Look for the Contact in the Recycle Bin; a hard-deleted record won’t be there."
              }
            },
            "fr": {
              "overview": "• Surveille le stockage et choisis le bon outil avant toute modification à grande échelle.",
              "how": "• Storage Usage affiche séparément Data Storage et File Storage.\n• Recycle Bin conserve les records supprimés normalement pour une récupération possible.\n• Hard Delete contourne la Recycle Bin ; ces records ne peuvent pas être restaurés depuis celle-ci.",
              "use": "• Vérifie le stockage avant d’importer des records ou fichiers.\n• Utilise Recycle Bin pour récupérer une suppression accidentelle éligible.\n• Utilise Hard Delete uniquement si la suppression définitive est voulue et qu’une sauvegarde adaptée existe.",
              "comparisons": "• Data Storage = records et données structurées.\n• File Storage = fichiers et contenus.\n• Delete = suppression réversible dans Recycle Bin ; Hard Delete la contourne.",
              "limitations": "• Les allocations de stockage dépendent de l’édition et des licences ; surveille l’usage réel dans Setup.\n• Recycle Bin n’est pas une sauvegarde et son contenu n’est pas inclus dans les exports Data Export Service.",
              "exam": "• Capacité data vs files → Storage Usage.\n• Récupérer une suppression récente normale → Recycle Bin.\n• Suppression définitive → Hard Delete ; pas de récupération via Recycle Bin.",
              "keyPoints": [
                "Surveille data et file storage séparément.",
                "Recycle Bin ≠ sauvegarde.",
                "Hard Delete contourne la corbeille."
              ],
              "scenario": {
                "title": "Vérifier le stockage et récupérer une suppression",
                "prompt": "Le stockage des fichiers est presque plein et un utilisateur a supprimé un Contact utile. Où vérifier l’usage et chercher le Contact ?",
                "answer": "Vérifie séparément Data Storage et File Storage dans Setup → Storage Usage. Cherche le Contact dans Recycle Bin ; un record supprimé définitivement ne s’y trouvera pas."
              }
            }
          },
          "sources": [
            {
              "title": "Data and Storage Resources | Salesforce Help",
              "url": "https://help.salesforce.com/s/articleView?id=xcloud.admin_monitorresources.htm&language=en_US&type=5"
            },
            {
              "title": "Recover Records and Data in Salesforce | Salesforce Help",
              "url": "https://help.salesforce.com/s/articleView?id=000321526&language=en_US&type=1"
            },
            {
              "title": "Data Loader | Salesforce Developers",
              "url": "https://developer.salesforce.com/docs/platform/data-loader-impl/guide/deleting-data.html"
            }
          ]
        }
      ]
    },
    {
      "id": "lesson-07",
      "number": "07",
      "title": "Reporting & Analytics",
      "shortTitle": "Reporting & Analytics",
      "weight": null,
      "weightLabel": {
        "en": "Part of 17% domain",
        "fr": "Partie du domaine à 17%"
      },
      "description": {
        "en": "Build reports and dashboards that make business data actionable.",
        "fr": "Construire des rapports et tableaux de bord qui rendent les données exploitables."
      },
      "topics": [
        {
          "id": "report-types",
          "title": "Report types",
          "priority": "master",
          "summary": {
            "en": "Tabular, summary, matrix and joined reports; standard and custom report types.",
            "fr": "Rapports tabulaires, récapitulatifs, matriciels et joints ; types standards et personnalisés."
          },
          "content": {
            "en": {
              "overview": "• A report type sets which records and fields a report can use.\n• A report format controls how those results are arranged.",
              "how": "• Standard report types cover common object relationships.\n• A custom report type sets a primary object and which related records and fields are available.\n• Choose Tabular, Summary, Matrix, or Joined to shape the output.",
              "use": "• “Accounts with Contacts” includes accounts with related contacts.\n• Choose “with or without” when parents without children must remain in the results.",
              "comparisons": "• Report type = which data is available.\n• Format = how the data is displayed.\n• Summary groups rows; Matrix groups rows and columns.",
              "limitations": "• A report cannot show fields or records excluded by its report type or the user’s access.\n• Changing a custom report type can affect reports built from it.",
              "exam": "• Missing object or relationship → review the report type.\n• Need grouped totals → Summary; compare two groupings → Matrix.",
              "keyPoints": [
                "Type selects records and fields.",
                "Format arranges results.",
                "“With or without” controls parent inclusion."
              ],
              "scenario": {
                "title": "Accounts without opportunities",
                "prompt": "A manager needs every Account, including Accounts with no Opportunities. What report type relationship should the admin select?",
                "answer": "Use an Accounts with or without Opportunities report type. It preserves Accounts even when no related Opportunity exists."
              }
            },
            "fr": {
              "overview": "• Un report type définit les records et champs accessibles au rapport.\n• Le format organise l’affichage des résultats.",
              "how": "• Les report types standards couvrent les relations courantes entre objets.\n• Un report type personnalisé définit l’objet principal et les records/champs associés disponibles.\n• Choisis Tabular, Summary, Matrix ou Joined pour organiser les résultats.",
              "use": "• « Accounts with Contacts » inclut les Accounts avec Contacts associés.\n• Choisis « with or without » pour conserver aussi les parents sans enfants.",
              "comparisons": "• Report type = quelles données sont disponibles.\n• Format = comment les données sont affichées.\n• Summary regroupe les lignes ; Matrix regroupe lignes et colonnes.",
              "limitations": "• Un rapport ne peut pas afficher les champs ou records exclus par son report type ou les accès de l’utilisateur.\n• Modifier un report type personnalisé peut affecter les rapports qui l’utilisent.",
              "exam": "• Objet ou relation manquants → vérifie le report type.\n• Totaux groupés → Summary ; deux axes → Matrix.",
              "keyPoints": [
                "Le type choisit records et champs.",
                "Le format organise les résultats.",
                "« With or without » conserve les parents sans enfant."
              ],
              "scenario": {
                "title": "Accounts sans Opportunity",
                "prompt": "Un manager veut tous les Accounts, y compris ceux sans Opportunity. Quelle relation choisir dans le report type ?",
                "answer": "Choisis un report type Accounts with or without Opportunities. Les Accounts restent inclus même sans Opportunity associée."
              }
            }
          },
          "sources": [
            {
              "title": "Reports | Salesforce Help",
              "url": "https://help.salesforce.com/s/articleView?id=reports_home.htm&language=en_US&type=5"
            },
            {
              "title": "Custom Report Types | Salesforce Help",
              "url": "https://help.salesforce.com/s/articleView?id=reports_report_type_objects.htm&language=en_US&type=0"
            },
            {
              "title": "Considerations and Guidelines for Custom Report Types | Salesforce Help",
              "url": "https://help.salesforce.com/s/articleView?id=xcloud.reports_custom_report_type_considerations.htm&language=en_US&type=5"
            }
          ]
        },
        {
          "id": "report-filters",
          "title": "Report builder, filters & formulas",
          "priority": "master",
          "summary": {
            "en": "Build reports with filters, groupings, buckets and formulas.",
            "fr": "Créer des rapports avec filtres, regroupements, buckets et formules."
          },
          "content": {
            "en": {
              "overview": "• Filters decide which records a report returns.\n• Filter logic combines field filters; cross filters test related records.",
              "how": "• A field filter uses a field, operator, and value.\n• Filter logic combines numbered filters with AND/OR.\n• A cross filter finds parents with or without a related child, optionally narrowed by child fields.\n• Conditional highlighting colors summary values by ranges in a grouped report.",
              "use": "• “Open Opportunities closing this quarter” → field and date filters.\n• “Accounts without Activities” → cross filter.\n• Use a bucket to group values into report-only categories.\n• Highlight high or low grouped totals with conditional highlighting.",
              "comparisons": "• Report filter = limits source report rows.\n• Dashboard filter = lets a viewer change a dashboard view across compatible components.\n• Cross filter = include/exclude parents based on related children.",
              "limitations": "• Filters can hide relevant records if the conditions are too narrow.\n• Filter logic applies to field filters; cross filters have separate behavior and availability varies.\n• Conditional highlighting requires a Summary or Matrix report with a summary field or custom summary formula.",
              "exam": "• Need records with no related child → cross filter “without”.\n• Need OR/AND across field conditions → filter logic.\n• Need color-coded grouped values → conditional highlighting on a Summary/Matrix report with a summary value.",
              "keyPoints": [
                "Field filter = field/operator/value.",
                "Cross filter = parent with/without child.",
                "Check filter logic before trusting totals.",
                "Conditional highlighting = grouped summary values and ranges."
              ],
              "scenario": {
                "title": "Accounts with no open Cases",
                "prompt": "Support wants Accounts with no open Cases. Which report feature directly expresses that request?",
                "answer": "Use an Accounts report with a cross filter “without Cases” and add a child filter for open Case status if needed."
              }
            },
            "fr": {
              "overview": "• Les filters déterminent quels records le rapport retourne.\n• La logique combine les filtres de champs ; les cross filters testent les records liés.",
              "how": "• Un filtre de champ utilise un champ, un opérateur et une valeur.\n• La filter logic combine des filtres numérotés avec AND/OR.\n• Un cross filter trouve les parents avec ou sans enfant associé, avec filtres possibles sur l’enfant.\n• Conditional highlighting colore des valeurs résumées par plages dans un rapport regroupé.",
              "use": "• « Opportunities ouvertes qui ferment ce trimestre » → filtres de champs et de date.\n• « Accounts sans Activities » → cross filter.\n• Un bucket regroupe des valeurs en catégories propres au rapport.\n• Utilise conditional highlighting pour colorer des totaux regroupés selon leur valeur.",
              "comparisons": "• Report filter = limite les lignes du rapport source.\n• Dashboard filter = permet de modifier une vue du dashboard sur des composants compatibles.\n• Cross filter = inclut/exclut des parents selon leurs enfants liés.",
              "limitations": "• Des filtres trop stricts peuvent masquer des records pertinents.\n• La logique concerne les filtres de champs ; les cross filters ont leurs propres règles et disponibilités.\n• Conditional highlighting exige un rapport Summary ou Matrix avec un champ résumé ou une formule de résumé personnalisée.",
              "exam": "• Aucun enfant lié → cross filter « without ».\n• Conditions AND/OR entre champs → filter logic.\n• Valeurs regroupées à colorer → conditional highlighting sur un rapport Summary/Matrix avec une valeur résumée.",
              "keyPoints": [
                "Field filter = champ/opérateur/valeur.",
                "Cross filter = parent avec/sans enfant.",
                "Vérifie la logique avant de conclure sur les totaux.",
                "Conditional highlighting = valeurs résumées regroupées et plages."
              ],
              "scenario": {
                "title": "Accounts sans Cases ouvertes",
                "prompt": "Le support veut les Accounts sans Case ouverte. Quelle fonction exprime directement ce besoin ?",
                "answer": "Utilise un rapport Accounts avec un cross filter « without Cases », puis ajoute au besoin un filtre enfant sur le statut ouvert."
              }
            }
          },
          "sources": [
            {
              "title": "Filters Type Reference | Salesforce Help",
              "url": "https://help.salesforce.com/s/articleView?id=sf.choosing_filter_options.htm&language=en_US&type=5"
            },
            {
              "title": "Cross Filter Considerations and Limits | Salesforce Help",
              "url": "https://help.salesforce.com/s/articleView?id=reports_cross_filters_overview.htm&language=en_US&type=5"
            },
            {
              "title": "Highlight Data Ranges with Conditional Formatting | Salesforce Help",
              "url": "https://help.salesforce.com/s/articleView?id=sf.reports_builder_highlighting.htm&language=en_US&type=5"
            }
          ]
        },
        {
          "id": "dashboards",
          "title": "Dashboards & components",
          "priority": "master",
          "summary": {
            "en": "Choose components, running users and dashboard layouts.",
            "fr": "Choisir les composants, utilisateurs d’exécution et mises en page."
          },
          "content": {
            "en": {
              "overview": "• A dashboard turns report results into charts, tables, and metrics.\n• Its running user affects which records viewers see.",
              "how": "• Each component uses a source report.\n• A static dashboard runs as a chosen user; a dynamic dashboard runs as the viewer.\n• Refresh updates the displayed results from the source reports.",
              "use": "• Use a static dashboard for a shared view with a defined data perspective.\n• Use a dynamic dashboard when each viewer should see data available to their own access.",
              "comparisons": "• Dashboard component = visual summary from a report.\n• Dashboard filter = interactive view control.\n• Running user = data-access perspective, not folder access.",
              "limitations": "• Dashboard data is not automatically live; refresh or schedule it where supported.\n• Dynamic dashboards have edition/feature constraints, including no scheduled refresh or subscription.",
              "exam": "• Same dashboard, different data per viewer → dynamic dashboard.\n• Shared data perspective → select and review the running user carefully.",
              "keyPoints": [
                "Components use source reports.",
                "Running user affects data visibility.",
                "Refresh controls data freshness."
              ],
              "scenario": {
                "title": "Personalized sales dashboard",
                "prompt": "Each sales rep should see only records available to them in one shared dashboard. Which running-user option fits?",
                "answer": "Use a dynamic dashboard that runs as the logged-in viewer, subject to org edition and permissions."
              }
            },
            "fr": {
              "overview": "• Un dashboard transforme les résultats de rapports en graphiques, tableaux et indicateurs.\n• Son running user influe sur les records visibles.",
              "how": "• Chaque composant utilise un rapport source.\n• Un dashboard statique s’exécute comme un utilisateur choisi ; un dashboard dynamique comme le viewer.\n• Refresh actualise les résultats affichés depuis les rapports sources.",
              "use": "• Choisis un dashboard statique pour une vue partagée avec une perspective de données définie.\n• Choisis un dashboard dynamique si chacun doit voir les données autorisées par ses propres accès.",
              "comparisons": "• Composant = résumé visuel d’un rapport.\n• Dashboard filter = contrôle interactif de la vue.\n• Running user = perspective d’accès aux données, pas accès au dossier.",
              "limitations": "• Les données ne sont pas toujours en temps réel ; actualise ou planifie selon les fonctions disponibles.\n• Les dashboards dynamiques ont des contraintes d’édition et de fonctions, dont l’absence de refresh planifié ou d’abonnement.",
              "exam": "• Même dashboard, données selon chaque viewer → dashboard dynamique.\n• Perspective commune → choisis et vérifie le running user.",
              "keyPoints": [
                "Les composants utilisent des rapports sources.",
                "Le running user agit sur la visibilité.",
                "Refresh agit sur la fraîcheur des données."
              ],
              "scenario": {
                "title": "Dashboard commercial personnalisé",
                "prompt": "Chaque commercial doit voir ses records autorisés dans un dashboard partagé. Quel mode d’exécution choisir ?",
                "answer": "Un dashboard dynamique exécuté comme le viewer connecté, selon l’édition et les permissions de l’org."
              }
            }
          },
          "sources": [
            {
              "title": "Dashboard Data Visibility Considerations | Salesforce Help",
              "url": "https://help.salesforce.com/s/articleView?id=analytics.dashboards_view_as_considerations.htm&language=en_US&type=5"
            },
            {
              "title": "Dynamic Dashboards | Salesforce Help",
              "url": "https://help.salesforce.com/s/articleView?id=sf.dashboards_dynamic_overview.htm&language=en_US&type=5"
            },
            {
              "title": "Refresh Dashboard Data | Salesforce Help",
              "url": "https://help.salesforce.com/s/articleView?id=dashboards_refresh.htm&language=en_US&type=0"
            }
          ]
        },
        {
          "id": "folder-sharing",
          "title": "Report & dashboard folder sharing",
          "priority": "master",
          "summary": {
            "en": "Manage folder access and distinguish it from record access.",
            "fr": "Gérer les accès aux dossiers et les distinguer des accès aux enregistrements."
          },
          "content": {
            "en": {
              "overview": "• Report and dashboard folders organize and share analytics assets.\n• Folder access is separate from access to the underlying records.",
              "how": "• Share a folder with users, groups, roles, or territories where supported.\n• Viewer can view; Editor can save changes; Manager can manage folder access and contents.\n• Users still need the relevant permissions and record access.",
              "use": "• Share a team folder with Viewer access for consumers.\n• Give a report builder Editor access when they need to save changes.",
              "comparisons": "• Folder sharing = access to the report/dashboard asset.\n• Record sharing = which Salesforce records the user can see.\n• Dashboard running user can change the data perspective.",
              "limitations": "• Folder access alone does not grant access to every record shown.\n• Personal folders remain private; sharing models and labels can vary by org settings.",
              "exam": "• Can open folder but report fails → check permissions and record access too.\n• Need to share reports → share the containing folder.",
              "keyPoints": [
                "Share the folder to share analytics assets.",
                "Folder access ≠ record access.",
                "Check permissions and running user."
              ],
              "scenario": {
                "title": "Report opens but shows fewer records",
                "prompt": "A teammate can open a report in a shared folder but sees fewer rows than the admin. What should be checked?",
                "answer": "Compare the teammate’s record access and report filters. Folder access lets them reach the report but does not grant record visibility."
              }
            },
            "fr": {
              "overview": "• Les folders de rapports et dashboards organisent et partagent les éléments analytiques.\n• L’accès au dossier est distinct de l’accès aux records.",
              "how": "• Partage un dossier avec utilisateurs, groupes, rôles ou territoires selon les options de l’org.\n• Viewer consulte ; Editor enregistre des changements ; Manager gère le dossier et ses accès.\n• Les permissions requises et l’accès aux records restent nécessaires.",
              "use": "• Partage un dossier d’équipe en Viewer pour les lecteurs.\n• Donne Editor au créateur de rapports qui doit enregistrer ses modifications.",
              "comparisons": "• Folder sharing = accès à l’élément rapport/dashboard.\n• Record sharing = records Salesforce visibles par l’utilisateur.\n• Running user du dashboard peut changer la perspective des données.",
              "limitations": "• L’accès au dossier ne donne pas accès à tous les records affichés.\n• Les dossiers personnels restent privés ; modèle de partage et libellés peuvent dépendre des réglages de l’org.",
              "exam": "• Dossier accessible mais erreur de rapport → vérifie aussi permissions et accès aux records.\n• Partager des rapports → partager le dossier qui les contient.",
              "keyPoints": [
                "Le dossier partage les éléments analytiques.",
                "Accès au dossier ≠ accès aux records.",
                "Vérifie permissions et running user."
              ],
              "scenario": {
                "title": "Le rapport affiche moins de records",
                "prompt": "Un collègue ouvre un rapport partagé, mais voit moins de lignes que l’admin. Que vérifier ?",
                "answer": "Compare son accès aux records et les filtres du rapport. L’accès au dossier ouvre le rapport, mais ne donne pas la visibilité sur les records."
              }
            }
          },
          "sources": [
            {
              "title": "Report and Dashboard Folders | Salesforce Help",
              "url": "https://help.salesforce.com/s/articleView?id=analytics.analytics_sharing.htm&language=en_US&type=5"
            },
            {
              "title": "Access Levels for Report and Dashboard Folders | Salesforce Help",
              "url": "https://help.salesforce.com/s/articleView?id=sf.analytics_folder_access.htm&language=en_US"
            }
          ]
        },
        {
          "id": "subscriptions",
          "title": "Subscriptions & scheduled refresh",
          "priority": "understand",
          "summary": {
            "en": "Send report or dashboard updates to stakeholders.",
            "fr": "Envoyer des mises à jour de rapports ou tableaux de bord aux parties prenantes."
          },
          "content": {
            "en": {
              "overview": "• Subscriptions deliver scheduled report or dashboard updates to selected recipients.\n• They reduce the need to manually check recurring metrics.",
              "how": "• Choose a schedule and recipients for a report subscription.\n• Where supported, set conditions so a notification is sent when a metric reaches a threshold.\n• Dashboard subscriptions refresh and send the dashboard on a schedule.",
              "use": "• Send a weekly pipeline report to a team.\n• Alert stakeholders when a report total crosses a business threshold.",
              "comparisons": "• Subscription = scheduled delivery/notification.\n• Manual refresh = on-demand update.\n• Dashboard subscription is not supported for a dynamic dashboard.",
              "limitations": "• Availability, recipients, and conditions depend on org settings and permissions.\n• Dynamic dashboards can’t be scheduled or subscribed to; check the dashboard type first.",
              "exam": "• Recurring emailed report → report subscription.\n• Dynamic dashboard → manual refresh; no subscription.",
              "keyPoints": [
                "Schedule + recipients control delivery.",
                "Conditions can trigger report notifications where supported.",
                "Dynamic dashboard cannot be subscribed to."
              ],
              "scenario": {
                "title": "Weekly threshold alert",
                "prompt": "A manager wants a weekly report and an alert if open pipeline falls below a target. What feature should be configured?",
                "answer": "Subscribe to the report, set the schedule and recipients, and configure a report condition if it is available in the org."
              }
            },
            "fr": {
              "overview": "• Les subscriptions envoient des mises à jour planifiées de rapports ou dashboards aux destinataires.\n• Elles évitent de vérifier manuellement les indicateurs récurrents.",
              "how": "• Choisis un horaire et des destinataires pour une subscription de rapport.\n• Selon les fonctions disponibles, définis une condition qui déclenche une notification quand un indicateur atteint un seuil.\n• Une subscription de dashboard actualise et envoie le dashboard selon un horaire.",
              "use": "• Envoyer chaque semaine un rapport de pipeline à l’équipe.\n• Alerter les parties prenantes si un total passe sous un seuil métier.",
              "comparisons": "• Subscription = envoi/notification planifié.\n• Refresh manuel = actualisation à la demande.\n• Pas de subscription sur un dashboard dynamique.",
              "limitations": "• Disponibilité, destinataires et conditions dépendent des réglages et permissions de l’org.\n• Les dashboards dynamiques ne peuvent pas être planifiés ni abonnés ; vérifie leur type.",
              "exam": "• Rapport envoyé régulièrement → report subscription.\n• Dashboard dynamique → refresh manuel, sans subscription.",
              "keyPoints": [
                "Horaire + destinataires règlent l’envoi.",
                "Des conditions peuvent déclencher une notification si disponibles.",
                "Pas d’abonnement aux dashboards dynamiques."
              ],
              "scenario": {
                "title": "Alerte hebdomadaire sur un seuil",
                "prompt": "Un manager veut un rapport hebdomadaire et une alerte si le pipeline ouvert passe sous un objectif. Quelle fonction configurer ?",
                "answer": "Abonne-toi au rapport, règle l’horaire et les destinataires, puis configure une condition si l’org la propose."
              }
            }
          },
          "sources": [
            {
              "title": "Schedule and Subscribe to Reports | Salesforce Help",
              "url": "https://help.salesforce.com/s/articleView?id=analytics.reports_subscribe_overview.htm&language=en_US&type=5"
            },
            {
              "title": "Dynamic Dashboards | Salesforce Help",
              "url": "https://help.salesforce.com/s/articleView?id=sf.dashboards_dynamic_overview.htm&language=en_US&type=5"
            }
          ]
        },
        {
          "id": "analytics-limits",
          "title": "Analytics considerations & limits",
          "priority": "deep-dive",
          "summary": {
            "en": "Understand report formats, dashboard limits and refresh considerations.",
            "fr": "Comprendre les formats, limites et contraintes d’actualisation."
          },
          "content": {
            "en": {
              "overview": "• A report is only as complete and current as its type, filters, permissions, and source data.\n• Dashboards summarize report results; they don’t replace a well-built source report.",
              "how": "• Confirm the report type includes the needed records and fields.\n• Check filters, field access, source reports, and the dashboard running user.\n• Refresh to update dashboard results; check “Last Refreshed” for freshness.",
              "use": "• If a chart is missing data, inspect its source report and running-user access.\n• Test filters with a known record before sharing results.",
              "comparisons": "• Report results = records matching the report type, filters, and user access.\n• Dashboard results = report data presented through components and dashboard settings.",
              "limitations": "• Reports and dashboards are not live views of every change.\n• Some options and allocations depend on edition, permissions, and org settings; avoid assuming a universal limit.",
              "exam": "• Unexpected totals → check filters, report type, and record access.\n• Stale dashboard → check Last Refreshed and refresh/schedule settings.",
              "keyPoints": [
                "Validate the source report first.",
                "Data access affects results.",
                "Check freshness and edition-specific constraints."
              ],
              "scenario": {
                "title": "Dashboard total looks outdated",
                "prompt": "A dashboard does not reflect a recent record update. What should the admin inspect first?",
                "answer": "Check Last Refreshed and refresh the dashboard. If the result remains wrong, inspect the source report, filters, and running user access."
              }
            },
            "fr": {
              "overview": "• Un rapport dépend de son type, ses filtres, permissions et données sources.\n• Un dashboard résume des rapports ; il ne remplace pas un rapport source bien construit.",
              "how": "• Vérifie que le report type inclut records et champs nécessaires.\n• Contrôle filtres, accès aux champs, rapports sources et running user.\n• Actualise le dashboard et vérifie « Last Refreshed ».",
              "use": "• Graphique incomplet → inspecte son rapport source et les accès du running user.\n• Teste les filtres avec un record connu avant de partager les résultats.",
              "comparisons": "• Résultats du rapport = records selon report type, filtres et accès utilisateur.\n• Résultats du dashboard = données de rapports présentées selon composants et réglages.",
              "limitations": "• Rapports et dashboards ne reflètent pas en direct chaque changement.\n• Options et allocations dépendent de l’édition, des permissions et des réglages ; aucune limite n’est universelle.",
              "exam": "• Totaux inattendus → vérifie filtres, report type et accès aux records.\n• Dashboard ancien → vérifie Last Refreshed et l’actualisation planifiée/manuelle.",
              "keyPoints": [
                "Vérifie d’abord le rapport source.",
                "Les accès influent sur les résultats.",
                "Contrôle fraîcheur et contraintes de l’édition."
              ],
              "scenario": {
                "title": "Total de dashboard obsolète",
                "prompt": "Un dashboard n’affiche pas une modification récente. Que vérifier en premier ?",
                "answer": "Vérifie Last Refreshed et actualise le dashboard. Si le résultat reste incorrect, inspecte le rapport source, les filtres et l’accès du running user."
              }
            }
          },
          "sources": [
            {
              "title": "Reports | Salesforce Help",
              "url": "https://help.salesforce.com/s/articleView?id=reports_home.htm&language=en_US&type=5"
            },
            {
              "title": "Why Doesn’t My Dashboard Display the Data I Expect? | Salesforce Help",
              "url": "https://help.salesforce.com/s/articleView?id=sf.faq_dashboards_why_display_this_data.htm&language=en_US&type=5"
            },
            {
              "title": "Get Started with Administrator Certification Prep | Trailhead",
              "url": "https://trailhead.salesforce.com/content/learn/modules/administrator-certification-prep-setup-and-objects/get-started-with-administrator-certification-prep"
            }
          ]
        }
      ]
    },
    {
      "id": "lesson-08",
      "number": "08",
      "title": "Automation",
      "shortTitle": "Automation",
      "weight": 15,
      "description": {
        "en": "Choose and configure declarative automation for business processes.",
        "fr": "Choisir et configurer l’automatisation déclarative des processus métier."
      },
      "topics": [
        {
          "id": "flow-builder",
          "title": "Flow Builder fundamentals",
          "priority": "master",
          "summary": {
            "en": "Elements, resources, variables, decisions, assignments and debugging.",
            "fr": "Éléments, ressources, variables, décisions, affectations et débogage."
          },
          "content": {
            "en": {
              "overview": "• Flow Builder automates steps with a visual canvas.\n• A Flow uses elements for actions and resources for stored or calculated values.",
              "how": "• Start defines when the Flow begins.\n• Decision branches on conditions; Assignment sets values; Get Records finds data.\n• Create, Update, and Delete Records perform data changes.",
              "use": "• Use a Decision to route a request by amount.\n• Use a subflow to reuse logic across processes.",
              "comparisons": "• Element = an action or control step.\n• Resource = data the Flow stores or references, such as a variable or formula.",
              "limitations": "• Choose the Flow type before building; available elements vary.\n• Test outcomes and fault paths before activation.",
              "exam": "• Branch → Decision. Set values → Assignment. Find records → Get Records.\n• New declarative automation → Flow Builder.",
              "keyPoints": [
                "Start defines entry.",
                "Elements perform steps.",
                "Resources hold or calculate data."
              ],
              "scenario": {
                "title": "Route a discount request",
                "prompt": "A discount request under 10% needs manager review; a larger discount goes to a director. How should the Flow branch?",
                "answer": "Use a Decision element to check the discount, then connect each outcome to the appropriate approval path or action."
              }
            },
            "fr": {
              "overview": "• Flow Builder automatise des étapes sur un canvas visuel.\n• Un Flow utilise des éléments pour agir et des ressources pour stocker ou calculer des valeurs.",
              "how": "• Start définit le déclenchement.\n• Decision crée des branches ; Assignment définit des valeurs ; Get Records recherche des données.\n• Create, Update et Delete Records modifient des données.",
              "use": "• Utilise Decision pour orienter une demande selon son montant.\n• Utilise un subflow pour réutiliser une logique.",
              "comparisons": "• Element = action ou étape de contrôle.\n• Resource = donnée stockée ou référencée, comme une variable ou formule.",
              "limitations": "• Choisis le type de Flow avant la création ; les éléments disponibles varient.\n• Teste les résultats et chemins d’erreur avant activation.",
              "exam": "• Brancher → Decision. Définir une valeur → Assignment. Chercher → Get Records.\n• Nouvelle automatisation déclarative → Flow Builder.",
              "keyPoints": [
                "Start définit l’entrée.",
                "Les éléments exécutent les étapes.",
                "Les ressources stockent ou calculent."
              ],
              "scenario": {
                "title": "Orienter une demande de remise",
                "prompt": "Une remise sous 10 % est examinée par un manager ; au-delà, par un directeur. Comment créer la branche ?",
                "answer": "Utilise un élément Decision pour vérifier la remise, puis relie chaque résultat à la bonne action ou étape d’approbation."
              }
            }
          },
          "sources": [
            {
              "title": "Get Started with Flows | Salesforce Help",
              "url": "https://help.salesforce.com/s/articleView?id=platform.automate_flow_get_started.htm&language=en_US&type=5"
            },
            {
              "title": "Flow Terminology | Salesforce Help",
              "url": "https://help.salesforce.com/s/articleView?id=platform.automate_flow_terms.htm&language=en_US&type=5"
            }
          ]
        },
        {
          "id": "record-triggered-flow",
          "title": "Record-triggered flows",
          "priority": "master",
          "summary": {
            "en": "Before-save and after-save flows, entry conditions and optimization.",
            "fr": "Flows before-save et after-save, critères de déclenchement et optimisation."
          },
          "content": {
            "en": {
              "overview": "• Record-triggered Flow starts when a record is created, updated, or deleted.\n• Choose before-save or after-save based on the work.",
              "how": "• Before-save (Fast Field Updates) changes fields on the triggering record before save.\n• After-save (Actions and Related Records) can use the saved record ID and affect related records.",
              "use": "• Set a derived field on the triggering record → before-save.\n• Create a related Task, send an email, or update another record → after-save.",
              "comparisons": "• Before-save is optimized for the triggering record only.\n• After-save supports broader actions and may require another save to update that record.",
              "limitations": "• Before-save has a limited element set and can’t change related records.\n• Entry conditions and update settings determine when the Flow fires again.",
              "exam": "• Field update on same record before commit → before-save.\n• Related record/action or record ID needed → after-save.",
              "keyPoints": [
                "Before-save = fast update to triggering record.",
                "After-save = related records and actions.",
                "Set precise entry conditions."
              ],
              "scenario": {
                "title": "Set priority on a new Case",
                "prompt": "When a Case is created, set its Priority from the values on that Case. No other record needs an update. Which optimization fits?",
                "answer": "Use a before-save record-triggered Flow with Fast Field Updates to change the triggering Case before it is saved."
              }
            },
            "fr": {
              "overview": "• Record-triggered Flow se lance lors de la création, modification ou suppression d’un record.\n• Choisis before-save ou after-save selon le travail à faire.",
              "how": "• Before-save (Fast Field Updates) modifie le record déclencheur avant l’enregistrement.\n• After-save (Actions and Related Records) dispose de l’ID enregistré et peut agir sur des records liés.",
              "use": "• Calculer un champ du record déclencheur → before-save.\n• Créer une Task liée, envoyer un email ou modifier un autre record → after-save.",
              "comparisons": "• Before-save est optimisé pour le seul record déclencheur.\n• After-save prend en charge d’autres actions et peut nécessiter une nouvelle sauvegarde pour modifier ce record.",
              "limitations": "• Before-save a un jeu d’éléments limité et ne modifie pas les records liés.\n• Critères d’entrée et réglages déterminent les nouveaux déclenchements.",
              "exam": "• Modifier le même record avant sa sauvegarde → before-save.\n• Record lié, action ou ID nécessaire → after-save.",
              "keyPoints": [
                "Before-save = mise à jour rapide du record déclencheur.",
                "After-save = records liés et actions.",
                "Définis des critères d’entrée précis."
              ],
              "scenario": {
                "title": "Définir la priorité d’une Case",
                "prompt": "À la création d’une Case, définis sa priorité à partir de ses propres champs. Aucun autre record ne change. Quelle optimisation choisir ?",
                "answer": "Utilise un Record-Triggered Flow before-save en Fast Field Updates pour modifier la Case déclencheuse avant sa sauvegarde."
              }
            }
          },
          "sources": [
            {
              "title": "Decide Between Before-Save and After-Save Record-Triggered Flows | Salesforce Help",
              "url": "https://help.salesforce.com/s/articleView?id=platform.automate_flow_build_get_started_record_triggered_before_or_after_save.htm&language=en_US&type=5"
            },
            {
              "title": "Before-Save Record-Triggered Flows | Salesforce Help",
              "url": "https://help.salesforce.com/s/articleView?id=sf.flow_concepts_trigger_record.htm&language=en_US&type=5"
            }
          ]
        },
        {
          "id": "screen-scheduled-flow",
          "title": "Screen, schedule-triggered & autolaunched flows",
          "priority": "master",
          "summary": {
            "en": "Select the right flow type for user interaction or background processing.",
            "fr": "Choisir le bon type de Flow pour une interaction utilisateur ou un traitement en arrière-plan."
          },
          "content": {
            "en": {
              "overview": "• Flow type determines how a Flow starts and whether a person interacts with it.",
              "how": "• Screen Flow guides a user through screens.\n• Autolaunched Flow has no built-in trigger; another Flow, action, or supported process invokes it.\n• Schedule-Triggered Flow runs in the background for records matching criteria at a chosen time/frequency.",
              "use": "• Collect information from a rep → Screen Flow.\n• Reusable background logic → Autolaunched Flow.\n• Process matching records nightly/weekly → Schedule-Triggered Flow.",
              "comparisons": "• User starts and responds → Screen.\n• Another automation invokes → Autolaunched.\n• Time schedule selects a batch → Schedule-Triggered.",
              "limitations": "• Schedule-triggered flows don’t use screens or user interaction.\n• Availability, frequency, and capacity depend on org settings and platform limits.",
              "exam": "• User-facing guided form → Screen Flow.\n• Background when called → Autolaunched.\n• Background by schedule → Schedule-Triggered.",
              "keyPoints": [
                "Choose by launch event.",
                "Screen = interaction.",
                "Schedule = background batch at a set time."
              ],
              "scenario": {
                "title": "Collect missing information",
                "prompt": "A sales rep clicks a button and answers several questions before a lead is updated. Which Flow type fits?",
                "answer": "Use a Screen Flow because the rep must interact with screens and provide answers."
              }
            },
            "fr": {
              "overview": "• Le type détermine le déclenchement du Flow et l’interaction éventuelle avec une personne.",
              "how": "• Screen Flow guide l’utilisateur avec des écrans.\n• Autolaunched Flow n’a pas de déclencheur intégré ; un autre Flow, une action ou un processus le lance.\n• Schedule-Triggered Flow traite en arrière-plan un lot de records correspondant aux critères, à un horaire/fréquence définis.",
              "use": "• Recueillir des informations auprès d’un commercial → Screen Flow.\n• Logique réutilisable en arrière-plan → Autolaunched Flow.\n• Traiter les records correspondants chaque nuit/semaine → Schedule-Triggered Flow.",
              "comparisons": "• Démarrage et saisie par un utilisateur → Screen.\n• Appelé par une autre automatisation → Autolaunched.\n• Lot déclenché à une heure planifiée → Schedule-Triggered.",
              "limitations": "• Un schedule-triggered Flow n’utilise pas d’écrans ni d’interaction utilisateur.\n• Disponibilité, fréquence et capacité dépendent des réglages et limites de la plateforme.",
              "exam": "• Formulaire guidé → Screen Flow.\n• Arrière-plan appelé → Autolaunched.\n• Arrière-plan planifié → Schedule-Triggered.",
              "keyPoints": [
                "Choisis selon le déclencheur.",
                "Screen = interaction.",
                "Schedule = lot en arrière-plan à une heure définie."
              ],
              "scenario": {
                "title": "Recueillir des informations manquantes",
                "prompt": "Un commercial clique sur un bouton, répond à plusieurs questions, puis le Lead est modifié. Quel type de Flow convient ?",
                "answer": "Un Screen Flow, car le commercial doit parcourir des écrans et saisir des réponses."
              }
            }
          },
          "sources": [
            {
              "title": "Flow Types | Salesforce Help",
              "url": "https://help.salesforce.com/s/articleView?id=sf.flow_concepts_type.htm&language=en_US&type=5"
            },
            {
              "title": "Schedule-Triggered Flows | Salesforce Help",
              "url": "https://help.salesforce.com/s/articleView?id=platform.flow_concepts_trigger_schedule.htm&language=en_US&type=5"
            }
          ]
        },
        {
          "id": "approvals",
          "title": "Approval processes",
          "priority": "master",
          "summary": {
            "en": "Approval steps, submission actions and final approval/rejection actions.",
            "fr": "Étapes d’approbation, actions de soumission, d’approbation et de rejet."
          },
          "content": {
            "en": {
              "overview": "• An Approval Process routes a record for review and records approval or rejection.\n• Use it when a business decision needs assigned approvers and a controlled outcome.",
              "how": "• Define entry criteria and approval steps/approvers.\n• Initial submission actions run when submitted.\n• Final approval or rejection actions run when the process ends; submitted records are typically locked.",
              "use": "• Discount above a threshold requires manager approval.\n• Multiple approval steps route to manager, then finance.",
              "comparisons": "• Approval Process manages decision steps and outcomes.\n• A regular Flow automates business logic; it can submit a record for approval.",
              "limitations": "• Classic Approval Processes and newer Flow Approval Processes are distinct features.\n• Available options depend on org setup and permissions.",
              "exam": "• Identify criteria, approver, submission, approval, and rejection actions.\n• Do not confuse a Flow branch with an approval step.",
              "keyPoints": [
                "Criteria decide entry.",
                "Steps assign approvers.",
                "Actions handle submit/approve/reject outcomes."
              ],
              "scenario": {
                "title": "Approve a large discount",
                "prompt": "An Opportunity discount over 30% must be approved by the manager and then finance. What should route and track these decisions?",
                "answer": "Configure an approval process with entry criteria, sequential approvers, and appropriate submission/final actions."
              }
            },
            "fr": {
              "overview": "• Un Approval Process dirige un record pour examen et enregistre l’approbation ou le rejet.\n• Il convient quand la décision métier nécessite des approbateurs désignés et un résultat contrôlé.",
              "how": "• Définis les critères d’entrée, étapes et approbateurs.\n• Les actions de soumission initiale s’exécutent à l’envoi.\n• Les actions finales d’approbation ou de rejet s’exécutent à la fin ; le record soumis est généralement verrouillé.",
              "use": "• Remise supérieure à un seuil à approuver par le manager.\n• Plusieurs étapes : manager, puis Finance.",
              "comparisons": "• Approval Process gère les étapes de décision et leurs résultats.\n• Un Flow classique automatise la logique métier ; il peut soumettre un record pour approbation.",
              "limitations": "• Classic Approval Process et Flow Approval Process sont deux fonctions distinctes.\n• Les options dépendent de la configuration et des permissions de l’org.",
              "exam": "• Repère critères, approbateur, soumission et actions d’approbation/rejet.\n• Ne confonds pas branche de Flow et étape d’approbation.",
              "keyPoints": [
                "Les critères déterminent l’entrée.",
                "Les étapes désignent les approbateurs.",
                "Les actions gèrent soumission/approbation/rejet."
              ],
              "scenario": {
                "title": "Approuver une remise importante",
                "prompt": "Une remise d’Opportunity supérieure à 30 % doit être approuvée par le manager puis Finance. Qu’est-ce qui route et suit ces décisions ?",
                "answer": "Configure un Approval Process avec critères d’entrée, approbateurs séquentiels et actions de soumission/finales adaptées."
              }
            }
          },
          "sources": [
            {
              "title": "Guide to Salesforce Record Approval Processes | Trailhead",
              "url": "https://trailhead.salesforce.com/content/learn/modules/business_process_automation/approvals"
            },
            {
              "title": "Prepare to Create a Classic Approval Process | Salesforce Help",
              "url": "https://help.salesforce.com/s/articleView?id=platform.approvals_checklist.htm&language=en_US&type=5"
            },
            {
              "title": "Flow Types | Salesforce Help",
              "url": "https://help.salesforce.com/s/articleView?id=sf.flow_concepts_type.htm&language=en_US&type=5"
            }
          ]
        },
        {
          "id": "order-execution",
          "title": "Order of execution",
          "priority": "master",
          "summary": {
            "en": "Understand the sequence of platform automation and save operations.",
            "fr": "Comprendre la séquence d’exécution des automatisations et opérations de sauvegarde."
          },
          "content": {
            "en": {
              "overview": "• Order of Execution is the platform sequence for a record save.\n• Automation timing affects which values and changes later steps can see.",
              "how": "• Before-save record-triggered flows run before Apex before triggers.\n• Salesforce validates and saves the record; after triggers and later automation run.\n• After-save record-triggered flows run after the record is saved and its ID is available.",
              "use": "• Trace a save when two automations update the same field.\n• Check whether an update starts another save cycle or another Flow interview.",
              "comparisons": "• Flow Trigger Order arranges same-object before-save flows among themselves, and same-object after-save flows among themselves.\n• It cannot override the platform’s order.",
              "limitations": "• Full order has many platform steps and can change by operation/API context.\n• Recursive updates can re-enter automation; understand entry conditions.",
              "exam": "• Before-save Flow → before Apex trigger.\n• After-save Flow → record saved/ID available.\n• Trigger order doesn’t move an after-save Flow ahead of before-save.",
              "keyPoints": [
                "Learn Flow’s position in the save sequence.",
                "A record update can invoke automation again.",
                "Trigger Order only orders a supported flow group."
              ],
              "scenario": {
                "title": "Flow reads a generated record ID",
                "prompt": "A Flow must create a related Task using the new Case ID. Should it use before-save or after-save?",
                "answer": "Use after-save. The Case has been saved and its ID is available for the related Task."
              }
            },
            "fr": {
              "overview": "• Order of Execution est la séquence de la plateforme lors de la sauvegarde d’un record.\n• Le moment d’exécution détermine quelles valeurs les étapes suivantes peuvent voir.",
              "how": "• Les Record-Triggered Flows before-save passent avant les Apex before triggers.\n• Salesforce valide et sauvegarde le record ; les after triggers et automatisations suivantes s’exécutent.\n• Les Record-Triggered Flows after-save s’exécutent après la sauvegarde, quand l’ID est disponible.",
              "use": "• Retrace une sauvegarde quand deux automatisations modifient le même champ.\n• Vérifie si une mise à jour relance une sauvegarde ou un autre Flow.",
              "comparisons": "• Flow Trigger Order ordonne entre eux les before-save du même objet et, séparément, les after-save du même objet.\n• Il ne peut pas remplacer l’ordre de la plateforme.",
              "limitations": "• L’ordre complet comprend de nombreuses étapes et varie selon l’opération/contexte API.\n• Une mise à jour récursive peut relancer l’automatisation ; vérifie les critères.",
              "exam": "• Before-save Flow → avant Apex before trigger.\n• After-save Flow → record sauvegardé/ID disponible.\n• Trigger Order ne place pas after-save avant before-save.",
              "keyPoints": [
                "Connais la position des Flows dans la sauvegarde.",
                "Une mise à jour peut relancer l’automatisation.",
                "Trigger Order ne concerne qu’un groupe pris en charge."
              ],
              "scenario": {
                "title": "Flow utilisant un ID généré",
                "prompt": "Un Flow doit créer une Task liée avec le nouvel ID de Case. Faut-il choisir before-save ou after-save ?",
                "answer": "Choisis after-save. La Case est sauvegardée et son ID est disponible pour la Task liée."
              }
            }
          },
          "sources": [
            {
              "title": "Triggers and Order of Execution | Salesforce Developers",
              "url": "https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-triggers-order-of-execution.html"
            },
            {
              "title": "Define the Run Order of Record-Triggered Flows | Salesforce Help",
              "url": "https://help.salesforce.com/s/articleView?id=sf.flow_task_trigger_run_order.htm&language=en_US&type=5"
            }
          ]
        },
        {
          "id": "automation-governance",
          "title": "Automation governance & troubleshooting",
          "priority": "deep-dive",
          "summary": {
            "en": "Avoid recursion, manage limits and debug automation behavior.",
            "fr": "Éviter les boucles, gérer les limites et déboguer les automatisations."
          },
          "content": {
            "en": {
              "overview": "• Reliable automation needs clear entry criteria, testing, and an error plan.\n• Prefer Flow Builder for new declarative automation.",
              "how": "• Use Debug/Test tools and review the path and values.\n• Use rollback mode when testing actions that change data.\n• Check fault paths, permissions, and who the Flow runs as.",
              "use": "• Add entry conditions to prevent unnecessary runs.\n• Use labels/API names that make failed elements easy to identify.",
              "comparisons": "• Workflow Rules and Process Builder are legacy tools; new declarative automation belongs in Flow Builder.\n• Existing legacy automation may continue to run.",
              "limitations": "• Automation limits apply per transaction and vary by platform feature.\n• Debugging in isolation may not reproduce other automations in a real save.",
              "exam": "• Automation blueprint also covers Lead/Case Assignment Rules, Escalation Rules, Default Automation User, and AI use cases.\n• Verify the active Flow version and execution context when troubleshooting.",
              "keyPoints": [
                "Test before activation.",
                "Prevent unwanted re-entry.",
                "Inspect errors, permissions, and execution context."
              ],
              "scenario": {
                "title": "Flow changes records during debug",
                "prompt": "An admin debugs a Flow containing Update Records. How can they avoid keeping test changes?",
                "answer": "Select rollback mode when available, and use a sandbox for realistic end-to-end testing."
              }
            },
            "fr": {
              "overview": "• Une automatisation fiable exige des critères d’entrée clairs, des tests et une gestion d’erreur.\n• Privilégie Flow Builder pour les nouvelles automatisations déclaratives.",
              "how": "• Utilise Debug/Test et inspecte le chemin et les valeurs.\n• Active rollback mode pour tester des actions qui modifient les données.\n• Vérifie fault paths, permissions et utilisateur d’exécution.",
              "use": "• Ajoute des critères d’entrée pour éviter les lancements inutiles.\n• Choisis des labels/API names qui aident à identifier l’élément en échec.",
              "comparisons": "• Workflow Rules et Process Builder sont des outils historiques ; les nouvelles automatisations déclaratives se créent dans Flow Builder.\n• Les automatisations historiques existantes peuvent continuer à fonctionner.",
              "limitations": "• Les limites s’appliquent par transaction et varient selon la fonction utilisée.\n• Un debug isolé ne reproduit pas toujours les autres automatisations d’une vraie sauvegarde.",
              "exam": "• Le blueprint couvre aussi Lead/Case Assignment Rules, Escalation Rules, Default Automation User et des cas d’usage AI.\n• En diagnostic, vérifie version active et contexte d’exécution.",
              "keyPoints": [
                "Teste avant activation.",
                "Évite les relances non voulues.",
                "Vérifie erreurs, permissions et contexte d’exécution."
              ],
              "scenario": {
                "title": "Le Flow modifie des données en debug",
                "prompt": "Un admin débogue un Flow avec Update Records. Comment éviter de conserver les modifications de test ?",
                "answer": "Choisis rollback mode quand disponible et utilise un sandbox pour les tests réalistes de bout en bout."
              }
            }
          },
          "sources": [
            {
              "title": "Test or Troubleshoot Flows with the Flow Builder Debugger | Salesforce Help",
              "url": "https://help.salesforce.com/s/articleView?id=platform.flow_test_debug.htm&language=en_US&type=5"
            },
            {
              "title": "Study Up on Workflow and Automation | Trailhead",
              "url": "https://trailhead.salesforce.com/content/learn/modules/administrator-certification-prep-security-and-data-management/study-up-on-security-and-access"
            },
            {
              "title": "Associate Actions with Workflow Rules or Approval Processes | Salesforce Help",
              "url": "https://help.salesforce.com/s/articleView?id=platform.workflow_select_action.htm&language=en_US&type=5"
            }
          ]
        }
      ]
    },
    {
      "id": "lesson-09",
      "number": "09",
      "title": "Agentforce",
      "shortTitle": "Agentforce",
      "weight": 8,
      "description": {
        "en": "Understand Agentforce, Prompt Builder and trusted AI experiences.",
        "fr": "Comprendre Agentforce, Prompt Builder et les expériences d’IA de confiance."
      },
      "topics": [
        {
          "id": "agentforce-overview",
          "title": "Agentforce capabilities & use cases",
          "priority": "master",
          "summary": {
            "en": "Understand agents, topics, actions and common use cases.",
            "fr": "Comprendre les agents, topics, actions et cas d’utilisation."
          },
          "content": {
            "en": {
              "overview": "• Task-oriented AI agents assist employees or customers.\n• They can retrieve information, summarize, or take supported actions.",
              "how": "• Interpret the request and select a relevant topic or task.\n• Follow instructions and call configured actions.",
              "use": "• Answer common support questions from approved knowledge.\n• Summarize a record or start a supported service task.",
              "comparisons": "• An agent interprets requests and coordinates capabilities.\n• A Flow follows configured logic and conditions.",
              "limitations": "• Generative output can be incorrect; test normal and unusual requests.\n• Features and channels depend on current org setup and entitlements.",
              "exam": "• Agentforce is an 8% official exam domain.\n• Distinguish the agent task from the action it invokes.",
              "keyPoints": [
                "Agent = task-oriented AI.",
                "Instructions set boundaries.",
                "Actions perform supported work."
              ],
              "scenario": {
                "title": "Order-status questions",
                "prompt": "Customers ask for order status; unusual cases need a human. What should the design include?",
                "answer": "A narrow service use case, permitted order data, clear instructions and actions, and a human escalation path."
              }
            },
            "fr": {
              "overview": "• Les agents IA Agentforce assistent employés ou clients sur des tâches ciblées.\n• Ils recherchent, résument ou exécutent des actions prises en charge.",
              "how": "• Interprètent la demande et choisissent un topic ou une tâche pertinente.\n• Suivent les instructions et appellent les actions configurées.",
              "use": "• Répondre aux questions courantes avec des Knowledge approuvées.\n• Résumer un record ou lancer une tâche de service prise en charge.",
              "comparisons": "• Un agent interprète les demandes et coordonne des capacités.\n• Un Flow suit une logique et des conditions définies.",
              "limitations": "• Une réponse générée peut être erronée ; teste les cas courants et atypiques.\n• Fonctions et canaux dépendent de la configuration et des droits de l’org.",
              "exam": "• Agentforce représente 8 % du domaine officiel.\n• Distingue la tâche de l’agent de l’action appelée.",
              "keyPoints": [
                "Agent = IA orientée tâche.",
                "Les instructions délimitent le comportement.",
                "Les actions effectuent le travail pris en charge."
              ],
              "scenario": {
                "title": "Questions sur une commande",
                "prompt": "Les clients demandent le statut de leur commande ; les cas atypiques doivent être transmis à un humain. Que prévoir ?",
                "answer": "Un cas d’usage délimité, des données autorisées, des instructions et actions claires, et un transfert humain."
              }
            }
          },
          "sources": [
            {
              "title": "Agentforce agents | Trailhead",
              "url": "https://trailhead.salesforce.com/content/learn/modules/introduction-to-agentforce/get-to-know-agentforce-functionality"
            },
            {
              "title": "Explore Agentforce: autonomous agents | Trailhead",
              "url": "https://trailhead.salesforce.com/content/learn/modules/agentforce-agents-quick-look/discover-agentforce-agents"
            },
            {
              "title": "Administrator exam prep: Automation and Agentforce | Trailhead",
              "url": "https://trailhead.salesforce.com/content/learn/modules/administrator-certification-prep-security-and-data-management/study-up-on-security-and-access"
            }
          ]
        },
        {
          "id": "agent-builder",
          "title": "Agent Builder & configuration",
          "priority": "understand",
          "summary": {
            "en": "Review agent setup, instructions, topics and actions.",
            "fr": "Étudier la configuration des agents, instructions, topics et actions."
          },
          "content": {
            "en": {
              "overview": "• Agentforce Builder configures purpose, behavior, data, and actions.\n• Builder screens change; focus on concepts rather than click paths.",
              "how": "• Define the job and boundaries.\n• Configure instructions, topics or subagents, actions, and data sources.\n• Preview realistic scenarios, refine, then activate the intended version.",
              "use": "• Limit a service agent to order-status questions.\n• Add a human handoff for unsupported or sensitive requests.",
              "comparisons": "• Instructions guide behavior; actions are executable tools.\n• Data sources ground answers but do not authorize changes by themselves.",
              "limitations": "• Access depends on permissions and agent configuration.\n• Templates and options vary by agent type and org entitlements.",
              "exam": "• Match each configuration choice to scope, behavior, data, or action.\n• Test edge cases and requests that must be refused or escalated.",
              "keyPoints": [
                "Set scope before actions.",
                "Preview before activation.",
                "Check access and handoff."
              ],
              "scenario": {
                "title": "Return policy agent",
                "prompt": "An agent can explain return policy but must not issue refunds without approval. What should its setup require?",
                "answer": "Ground answers in approved policy. Allow policy lookup, but route any refund through an authorized approval path."
              }
            },
            "fr": {
              "overview": "• Agentforce Builder règle objectif, comportement, données et actions.\n• Les écrans évoluent ; retiens les concepts plutôt que les clics.",
              "how": "• Définis la tâche et ses limites.\n• Configure instructions, topics ou subagents, actions et sources.\n• Prévisualise des scénarios réalistes, ajuste, puis active la bonne version.",
              "use": "• Limiter un agent aux statuts de commande.\n• Prévoir un transfert humain pour les demandes sensibles ou hors périmètre.",
              "comparisons": "• Les instructions guident ; les actions sont des outils exécutables.\n• Les sources ancrent les réponses sans autoriser seules des modifications.",
              "limitations": "• Les permissions et la configuration gouvernent les accès.\n• Templates et options varient selon le type d’agent et les droits de l’org.",
              "exam": "• Associe chaque réglage au périmètre, comportement, données ou action.\n• Teste les cas limites et demandes à refuser ou transmettre.",
              "keyPoints": [
                "Définis le périmètre avant les actions.",
                "Prévisualise avant activation.",
                "Vérifie accès et transfert."
              ],
              "scenario": {
                "title": "Agent de politique de retour",
                "prompt": "Un agent explique les retours mais ne doit pas rembourser sans approbation. Que prévoir ?",
                "answer": "Ancre les réponses dans la politique approuvée. Autorise la consultation, mais fais passer tout remboursement par une approbation autorisée."
              }
            }
          },
          "sources": [
            {
              "title": "Explore Agentforce Builder | Trailhead",
              "url": "https://trailhead.salesforce.com/content/learn/modules/introduction-to-agent-builder/get-to-know-agent-builder"
            },
            {
              "title": "Agentforce Builder | Salesforce Help",
              "url": "https://help.salesforce.com/s/articleView?id=ai.agentforce_builder.htm&language=en_US&type=5"
            }
          ]
        },
        {
          "id": "prompt-builder",
          "title": "Prompt Builder & template types",
          "priority": "master",
          "summary": {
            "en": "Understand prompt templates, grounding and invocation.",
            "fr": "Comprendre les modèles de prompt, grounding et invocation."
          },
          "content": {
            "en": {
              "overview": "• Prompt Builder creates reusable prompts with instructions and Salesforce context.\n• Grounding adds relevant CRM or approved knowledge.",
              "how": "• Choose a template type for the required input and output.\n• Add concise instructions, resources, and constraints.\n• Preview representative records; refine, activate, and invoke from a supported experience.",
              "use": "• Field Generation helps populate a record field.\n• Flex suits adaptable custom inputs and resources.\n• Standard templates serve supported focused tasks.",
              "comparisons": "• Field Generation targets a field on a record.\n• Flex supports broader custom prompt needs.",
              "limitations": "• A prompt guides generation; it does not guarantee truth.\n• Template types and availability change; verify current Help and org entitlements.",
              "exam": "• Match the template to the user task.\n• Grounding adds context; it does not replace permissions or review.",
              "keyPoints": [
                "Instructions + context shape output.",
                "Choose by task.",
                "Preview realistic examples."
              ],
              "scenario": {
                "title": "Case summary field",
                "prompt": "A support rep wants generated text to populate a Case field. Which template is the direct fit?",
                "answer": "Field Generation, configured for the Case and target field, then previewed with representative records."
              }
            },
            "fr": {
              "overview": "• Prompt Builder crée des prompts réutilisables avec instructions et contexte Salesforce.\n• Le grounding ajoute un contexte CRM ou des connaissances approuvées.",
              "how": "• Choisis le type selon les entrées et le résultat voulu.\n• Ajoute des instructions, ressources et contraintes concises.\n• Prévisualise des records représentatifs, ajuste, active et appelle le template depuis une expérience compatible.",
              "use": "• Field Generation aide à renseigner un champ.\n• Flex convient aux entrées et ressources personnalisées.\n• Les templates standard servent des tâches ciblées prises en charge.",
              "comparisons": "• Field Generation cible un champ de record.\n• Flex couvre des besoins personnalisés plus larges.",
              "limitations": "• Un prompt guide la génération sans garantir la vérité.\n• Types et disponibilité évoluent ; vérifie l’aide et les droits de l’org.",
              "exam": "• Associe le template à la tâche.\n• Le grounding ajoute du contexte ; il ne remplace ni permissions ni revue.",
              "keyPoints": [
                "Instructions + contexte orientent le résultat.",
                "Choisis selon la tâche.",
                "Prévisualise des exemples réalistes."
              ],
              "scenario": {
                "title": "Champ résumé de Case",
                "prompt": "Un agent veut générer du texte dans un champ de Case. Quel template choisir ?",
                "answer": "Field Generation, associé à la Case et au champ cible, puis testé sur des records représentatifs."
              }
            }
          },
          "sources": [
            {
              "title": "Prompt Template Types | Salesforce Help",
              "url": "https://help.salesforce.com/s/articleView?id=sf.prompt_builder_standard_template_types.htm&language=en_US&type=5"
            },
            {
              "title": "Ground Prompt Templates | Salesforce Help",
              "url": "https://help.salesforce.com/s/articleView?id=sf.prompt_builder_ground_template.htm&language=en_US&type=5"
            },
            {
              "title": "Create Effective Agents with Agentforce Builder | Trailhead",
              "url": "https://trailhead.salesforce.com/content/learn/modules/custom-service-agents-with-prompt-builder-and-agentforce/craft-an-effective-prompt-template"
            }
          ]
        },
        {
          "id": "trust-layer",
          "title": "Einstein Trust Layer",
          "priority": "master",
          "summary": {
            "en": "Review privacy, data masking, grounding and safety controls.",
            "fr": "Étudier la confidentialité, le masquage, le grounding et les contrôles de sécurité."
          },
          "content": {
            "en": {
              "overview": "• Einstein Trust Layer adds privacy, grounding, and safety controls to supported generative AI.\n• Secure CRM retrieval respects Salesforce access controls.",
              "how": "• Resolve prompt resources using the executing user access.\n• Apply supported protections such as data masking and prompt defense.\n• Send the secured prompt to the model and apply available response checks.",
              "use": "• Ground a response in CRM data the user can access.\n• Use masking and review for sensitive AI workflows.",
              "comparisons": "• Grounding adds authorized context.\n• Masking replaces supported sensitive values with placeholders when enabled.",
              "limitations": "• Protections differ by feature and configuration.\n• Trust controls reduce risk; they do not remove errors or governance needs.",
              "exam": "• Grounding respects user permissions.\n• Know privacy, masking, and response-safety concepts; verify feature behavior.",
              "keyPoints": [
                "Use permitted data.",
                "Masking depends on feature and setup.",
                "Review generated output."
              ],
              "scenario": {
                "title": "Restricted Account summary",
                "prompt": "A user cannot access a sensitive Account field. Should AI grounding retrieve it for that user?",
                "answer": "No. Retrieval should follow the executing user Salesforce access, including field permissions."
              }
            },
            "fr": {
              "overview": "• Einstein Trust Layer ajoute confidentialité, grounding et sécurité aux fonctions IA prises en charge.\n• La récupération CRM sécurisée respecte les accès Salesforce.",
              "how": "• Résous les ressources du prompt selon les droits de l’utilisateur exécutant.\n• Applique les protections disponibles, comme masquage et défense contre les prompts malveillants.\n• Envoie le prompt protégé au modèle et applique les contrôles de réponse disponibles.",
              "use": "• Ancrer une réponse dans les données CRM accessibles.\n• Utiliser masquage et revue pour les workflows sensibles.",
              "comparisons": "• Le grounding ajoute un contexte autorisé.\n• Le masquage remplace des valeurs sensibles prises en charge si activé.",
              "limitations": "• Les protections varient selon fonction et configuration.\n• Elles réduisent le risque, sans supprimer erreurs ni gouvernance.",
              "exam": "• Le grounding respecte les permissions.\n• Connais confidentialité, masquage et sécurité ; vérifie chaque fonction.",
              "keyPoints": [
                "Utilise les données permises.",
                "Le masquage dépend de la fonction et des réglages.",
                "Relis le résultat généré."
              ],
              "scenario": {
                "title": "Résumé d’un Account restreint",
                "prompt": "Un utilisateur ne peut pas voir un champ sensible d’Account. Le grounding IA doit-il le récupérer pour lui ?",
                "answer": "Non. La récupération doit respecter les accès Salesforce de l’utilisateur, dont les permissions de champ."
              }
            }
          },
          "sources": [
            {
              "title": "Einstein Trust Layer | Salesforce Help",
              "url": "https://help.salesforce.com/s/articleView?id=ai.generative_ai_trust_arch.htm&language=en_US&type=5"
            },
            {
              "title": "Prompt Template Run-time Execution | Salesforce Help",
              "url": "https://help.salesforce.com/s/articleView?id=ai.prompt_builder_runtime.htm&language=en_US&type=5"
            },
            {
              "title": "Follow the Prompt Journey | Trailhead",
              "url": "https://trailhead.salesforce.com/content/learn/modules/the-einstein-trust-layer/follow-the-prompt-journey"
            }
          ]
        },
        {
          "id": "agentforce-governance",
          "title": "Agentforce governance & limits",
          "priority": "deep-dive",
          "summary": {
            "en": "Understand permissions, data access and responsible deployment.",
            "fr": "Comprendre les permissions, accès aux données et déploiement responsable."
          },
          "content": {
            "en": {
              "overview": "• Govern agents like production automation: least privilege, clear scope, testing, monitoring.\n• Salesforce exam prep includes AI concepts in the 8% Agentforce domain.",
              "how": "• Check who can invoke the agent and which data/actions it can use.\n• Test allowed, denied, ambiguous, and escalation scenarios.\n• Review available logs and refine based on evidence.",
              "use": "• Require confirmation for consequential actions.\n• Hand off exceptions to a person; keep the task narrow.",
              "comparisons": "• Guardrails constrain behavior; permissions constrain access.\n• Monitoring shows outcomes but does not prevent every failure.",
              "limitations": "• Builder experience, availability, and observability entitlements evolve.\n• An agent that can answer is not automatically safe to act.",
              "exam": "• Apply least privilege and test refusal/handoff behavior.\n• Verify current exam objectives before the exam.",
              "keyPoints": [
                "Least privilege.",
                "Test boundaries and handoffs.",
                "Monitor and improve."
              ],
              "scenario": {
                "title": "Order cancellation",
                "prompt": "An agent may cancel orders only after identity verification. What controls should be tested?",
                "answer": "Require verification before the action, check permissions, test failed verification and edge cases, and hand off when verification fails."
              }
            },
            "fr": {
              "overview": "• Gouverne les agents comme une automatisation de production : moindre privilège, périmètre clair, tests et suivi.\n• Le plan Salesforce cite l’AI dans le domaine Agentforce de 8 %.",
              "how": "• Vérifie qui lance l’agent et quelles données/actions sont accessibles.\n• Teste demandes autorisées, refusées, ambiguës et transférées.\n• Consulte les journaux disponibles et améliore selon les résultats.",
              "use": "• Exige une confirmation avant une action importante.\n• Transfère les exceptions à un humain et limite la tâche.",
              "comparisons": "• Les garde-fous limitent le comportement ; les permissions limitent les accès.\n• Le suivi montre les résultats sans prévenir tous les échecs.",
              "limitations": "• Builder, disponibilité et droits d’observabilité évoluent.\n• Un agent capable de répondre n’est pas forcément autorisé à agir.",
              "exam": "• Applique le moindre privilège et teste refus/transferts.\n• Vérifie les objectifs officiels actuels avant l’examen.",
              "keyPoints": [
                "Moindre privilège.",
                "Teste les limites et transferts.",
                "Observe et améliore."
              ],
              "scenario": {
                "title": "Annulation de commande",
                "prompt": "Un agent peut annuler une commande seulement après vérification d’identité. Quels contrôles tester ?",
                "answer": "Exiger la vérification avant l’action, vérifier les permissions, tester échecs et cas limites, et transférer si la vérification échoue."
              }
            }
          },
          "sources": [
            {
              "title": "Agentforce Guardrails and Trust Patterns | Trailhead",
              "url": "https://trailhead.salesforce.com/content/learn/modules/trusted-agentic-ai/explore-agentforce-guardrails-and-trust-patterns"
            },
            {
              "title": "Agentforce capabilities | Trailhead",
              "url": "https://trailhead.salesforce.com/content/learn/modules/introduction-to-agentforce/get-to-know-agentforce-functionality"
            },
            {
              "title": "Administrator exam prep: Automation and Agentforce | Trailhead",
              "url": "https://trailhead.salesforce.com/content/learn/modules/administrator-certification-prep-security-and-data-management/study-up-on-security-and-access"
            }
          ]
        }
      ]
    },
    {
      "id": "lesson-10",
      "number": "10",
      "title": "Wrap-Up",
      "shortTitle": "Final review",
      "weight": null,
      "description": {
        "en": "Consolidate the learning path and prepare for the certification exam.",
        "fr": "Consolider les acquis et se préparer à l’examen de certification."
      },
      "topics": [
        {
          "id": "weak-spots",
          "title": "Review weak areas",
          "priority": "master",
          "summary": {
            "en": "Use practice results to revisit topics that need attention.",
            "fr": "Utiliser les résultats des quiz pour revoir les notions à renforcer."
          },
          "content": {
            "en": {
              "overview": "• Turn quiz errors and hesitation into a short priority list.\n• Review the concept, then retest without looking.",
              "how": "• Group misses by chapter and recurring distinction.\n• Prioritize repeated gaps and official high-weight domains.",
              "use": "• Read why the correct choice fits and the alternatives do not.\n• Mark confident only when you can explain and apply the idea.",
              "comparisons": "• A wrong answer identifies a gap to inspect.\n• One lucky correct answer does not prove mastery.",
              "limitations": "• Progress is a study aid, not an official readiness score.\n• Do not overfocus on a low-priority detail.",
              "exam": "• Weighting: Data and Analytics Management 17%; Configuration and Setup, Object Manager, and Automation 15% each.\n• Sales and Marketing, Service and Support, Productivity and Collaboration 10% each; Agentforce 8%.\n• Retest from memory with a new scenario.",
              "keyPoints": [
                "Understand the reason.",
                "Prioritize repeated gaps.",
                "Retest from memory."
              ],
              "scenario": {
                "title": "Repeated access mistakes",
                "prompt": "You miss three questions about record visibility. What should you do next?",
                "answer": "Review the security model and sharing comparisons, then retry the missed questions and a fresh visibility scenario."
              }
            },
            "fr": {
              "overview": "• Transforme erreurs et hésitations en liste prioritaire.\n• Revois la notion puis reteste sans regarder.",
              "how": "• Regroupe les erreurs par chapitre et distinction récurrente.\n• Priorise les lacunes répétées et domaines officiels à fort poids.",
              "use": "• Comprends pourquoi la bonne option convient et les autres non.\n• Marque une notion maîtrisée si tu sais l’expliquer et l’appliquer.",
              "comparisons": "• Une erreur indique une lacune à examiner.\n• Une bonne réponse chanceuse ne prouve pas la maîtrise.",
              "limitations": "• Le suivi aide à réviser ; ce n’est pas un score officiel.\n• Ne surinvestis pas un détail secondaire.",
              "exam": "• Pondération : Data and Analytics Management 17 % ; Configuration and Setup, Object Manager et Automation 15 % chacun.\n• Sales and Marketing, Service and Support, Productivity and Collaboration 10 % chacun ; Agentforce 8 %.\n• Reteste de mémoire sur un nouveau scénario.",
              "keyPoints": [
                "Comprends la raison.",
                "Priorise les lacunes répétées.",
                "Reteste de mémoire."
              ],
              "scenario": {
                "title": "Erreurs répétées sur les accès",
                "prompt": "Tu rates trois questions sur la visibilité des records. Que faire ensuite ?",
                "answer": "Revois le modèle de sécurité et le partage, puis retente ces questions et un nouveau scénario de visibilité."
              }
            }
          },
          "sources": [
            {
              "title": "Administrator Certification Prep | Trailhead",
              "url": "https://trailhead.salesforce.com/content/learn/modules/administrator-certification-prep-setup-and-objects/get-started-with-administrator-certification-prep"
            },
            {
              "title": "Platform Administrator Certification | Trailhead",
              "url": "https://trailhead.salesforce.com/en/credentials/platformadministrator"
            },
            {
              "title": "Administrator exam prep: Automation and Agentforce | Trailhead",
              "url": "https://trailhead.salesforce.com/content/learn/modules/administrator-certification-prep-security-and-data-management/study-up-on-security-and-access"
            }
          ]
        },
        {
          "id": "mock-exam",
          "title": "Full mock exam",
          "priority": "master",
          "summary": {
            "en": "Complete a timed exam simulation and review each answer.",
            "fr": "Réaliser une simulation chronométrée et analyser chaque réponse."
          },
          "content": {
            "en": {
              "overview": "• Mixed practice checks recall across chapters.\n• Timed mock series follow the exam split (60 questions, 105 minutes) but are not the official exam.",
              "how": "• Answer without notes and flag uncertainty.\n• Review explanations, group gaps, then answer a different set.",
              "use": "• Mix chapters after topic quizzes.\n• Compare your review coverage with the official exam guide.",
              "comparisons": "• Practice builds recall.\n• The official guide defines scope and weighting.",
              "limitations": "• Practice does not guarantee readiness or reproduce the official exam.\n• Bank coverage is not proportional to domain weights.",
              "exam": "• Use official domain weights to balance revision.\n• Practice questions are original AdminPrep items.",
              "keyPoints": [
                "Mix chapters.",
                "Track doubts.",
                "Check the official blueprint."
              ],
              "scenario": {
                "title": "Final mixed session",
                "prompt": "How can you use a short mixed quiz without mistaking it for the certification exam?",
                "answer": "Answer without notes, flag uncertain topics, review explanations, and compare coverage with the current official exam guide."
              }
            },
            "fr": {
              "overview": "• Les quiz mélangés vérifient le rappel entre chapitres.\n• Les séries chronométrées suivent la répartition de l’examen (60 questions, 105 minutes) mais ne sont pas l’examen officiel.",
              "how": "• Réponds sans notes et note les doutes.\n• Lis les explications, regroupe les lacunes, puis fais une autre série.",
              "use": "• Mélange les chapitres après les quiz par notion.\n• Compare ta révision au guide officiel actuel.",
              "comparisons": "• Le quiz entraîne le rappel.\n• Le guide officiel définit périmètre et pondération.",
              "limitations": "• Le quiz ne garantit pas la préparation et ne reproduit pas l’examen officiel.\n• La banque ne suit pas nécessairement les poids des domaines.",
              "exam": "• Équilibre la révision selon les poids officiels.\n• Les questions sont des exercices AdminPrep originaux.",
              "keyPoints": [
                "Mélange les chapitres.",
                "Note tes doutes.",
                "Vérifie le blueprint officiel."
              ],
              "scenario": {
                "title": "Dernière série mélangée",
                "prompt": "Comment utiliser un petit quiz mélangé sans le confondre avec l’examen de certification ?",
                "answer": "Réponds sans notes, note les doutes, lis les explications et compare la couverture au guide officiel actuel."
              }
            }
          },
          "sources": [
            {
              "title": "Administrator Certification Prep | Trailhead",
              "url": "https://trailhead.salesforce.com/content/learn/modules/administrator-certification-prep-setup-and-objects/get-started-with-administrator-certification-prep"
            },
            {
              "title": "Platform Administrator Certification | Trailhead",
              "url": "https://trailhead.salesforce.com/en/credentials/platformadministrator"
            },
            {
              "title": "Administrator exam prep: Automation and Agentforce | Trailhead",
              "url": "https://trailhead.salesforce.com/content/learn/modules/administrator-certification-prep-security-and-data-management/study-up-on-security-and-access"
            }
          ]
        },
        {
          "id": "exam-day",
          "title": "Exam-day checklist",
          "priority": "understand",
          "summary": {
            "en": "Prepare logistics, timing and a final revision plan.",
            "fr": "Préparer la logistique, la gestion du temps et les dernières révisions."
          },
          "content": {
            "en": {
              "overview": "• Keep exam logistics separate from content revision.\n• Policies and delivery requirements can change.",
              "how": "• Verify appointment, identification, delivery method, and system requirements through official sources.\n• Plan time for every question; revisit uncertain items if permitted.",
              "use": "• Finish content review before exam day.\n• Rest, prepare materials, and arrive or connect early.",
              "comparisons": "• Official credential instructions outweigh old notes or third-party summaries.",
              "limitations": "• Do not rely on fixed logistics copied from a previous release.",
              "exam": "• Read the requirement before choosing a feature.\n• Eliminate options that solve a different problem.",
              "keyPoints": [
                "Verify current logistics.",
                "Read the requirement first.",
                "Manage time calmly."
              ],
              "scenario": {
                "title": "Old exam notes",
                "prompt": "A saved checklist may be outdated. Where should you verify current appointment requirements?",
                "answer": "Use current Salesforce credential information and the exam provider instructions for your appointment."
              }
            },
            "fr": {
              "overview": "• Sépare la logistique de la révision du contenu.\n• Les règles et modalités peuvent changer.",
              "how": "• Vérifie rendez-vous, pièce d’identité, mode de passage et exigences système avec les sources officielles.\n• Gère ton temps et reviens aux questions incertaines si possible.",
              "use": "• Termine le contenu avant le jour J.\n• Repose-toi et connecte-toi ou arrive en avance.",
              "comparisons": "• Les consignes officielles priment sur de vieilles notes ou résumés tiers.",
              "limitations": "• Ne te fie pas à des modalités copiées d’une ancienne version.",
              "exam": "• Repère le besoin avant de choisir une fonction.\n• Élimine les options qui répondent à un autre problème.",
              "keyPoints": [
                "Vérifie la logistique actuelle.",
                "Repère le besoin d’abord.",
                "Gère ton temps sereinement."
              ],
              "scenario": {
                "title": "Anciennes notes d’examen",
                "prompt": "Une checklist sauvegardée peut être périmée. Où vérifier les exigences actuelles ?",
                "answer": "Consulte les informations de certification Salesforce et les consignes du prestataire pour ton rendez-vous."
              }
            }
          },
          "sources": [
            {
              "title": "Administrator Certification Prep | Trailhead",
              "url": "https://trailhead.salesforce.com/content/learn/modules/administrator-certification-prep-setup-and-objects/get-started-with-administrator-certification-prep"
            },
            {
              "title": "Platform Administrator Certification | Trailhead",
              "url": "https://trailhead.salesforce.com/en/credentials/platformadministrator"
            },
            {
              "title": "Administrator exam prep: Automation and Agentforce | Trailhead",
              "url": "https://trailhead.salesforce.com/content/learn/modules/administrator-certification-prep-security-and-data-management/study-up-on-security-and-access"
            }
          ]
        }
      ]
    }
  ],
  "domains": [
    {
      "id": "config",
      "name": "Configuration and Setup",
      "weight": 15,
      "lessons": [
        "lesson-02"
      ]
    },
    {
      "id": "objects",
      "name": "Object Manager and Lightning App Builder",
      "weight": 15,
      "lessons": [
        "lesson-03"
      ]
    },
    {
      "id": "sales",
      "name": "Sales and Marketing Applications",
      "weight": 10,
      "lessons": [
        "lesson-04"
      ]
    },
    {
      "id": "service",
      "name": "Service and Support Applications",
      "weight": 10,
      "lessons": [
        "lesson-04"
      ]
    },
    {
      "id": "productivity",
      "name": "Productivity and Collaboration",
      "weight": 10,
      "lessons": [
        "lesson-05"
      ]
    },
    {
      "id": "data-analytics",
      "name": "Data and Analytics Management",
      "weight": 17,
      "lessons": [
        "lesson-06",
        "lesson-07"
      ]
    },
    {
      "id": "automation",
      "name": "Automation",
      "weight": 15,
      "lessons": [
        "lesson-08"
      ]
    },
    {
      "id": "agentforce",
      "name": "Agentforce",
      "weight": 8,
      "lessons": [
        "lesson-09"
      ]
    }
  ],
  "comparisons": [
    {
      "id": "profile-permission",
      "title": "Profile vs Permission Set vs Permission Set Group",
      "category": "Security",
      "priority": "master",
      "columns": {
        "en": [
          "Profile",
          "Permission Set",
          "Permission Set Group"
        ],
        "fr": [
          "Profile",
          "Permission Set",
          "Permission Set Group"
        ]
      },
      "rows": {
        "en": [
          [
            "One required baseline per user",
            "Additional permissions for selected users",
            "A bundle of Permission Sets assigned as a unit"
          ],
          [
            "Can hold app, object, field and system permissions plus default settings",
            "Can grant supported app, object, field and system permissions",
            "Combines permissions for a job function"
          ],
          [
            "One per user",
            "Multiple per user",
            "Multiple per user"
          ],
          [
            "Baseline and user defaults",
            "Adds access; does not globally deny other grants",
            "Can use a Muting Permission Set to mute selected permissions contributed by this group"
          ],
          [
            "One Profile is required per user",
            "Assign directly or include in groups; license compatibility applies",
            "One Muting Permission Set per group; the same permission granted elsewhere remains"
          ]
        ],
        "fr": [
          [
            "Une base obligatoire par utilisateur",
            "Permissions supplémentaires pour certains utilisateurs",
            "Regroupement de Permission Sets affecté en bloc"
          ],
          [
            "Peut contenir des permissions app, objet, champ et système, ainsi que des paramètres par défaut",
            "Peut accorder les permissions app, objet, champ et système compatibles",
            "Regroupe les permissions d’une fonction métier"
          ],
          [
            "Un par utilisateur",
            "Plusieurs par utilisateur",
            "Plusieurs par utilisateur"
          ],
          [
            "Base et paramètres utilisateur",
            "Ajoute des accès ; ne crée pas une interdiction globale",
            "Peut utiliser un Muting Permission Set pour neutraliser des droits apportés par ce groupe"
          ],
          [
            "Un Profile obligatoire par utilisateur",
            "Attribution directe ou inclusion dans des groupes ; compatibilité de licence à vérifier",
            "Un Muting Permission Set par groupe ; un droit accordé ailleurs reste actif"
          ]
        ]
      }
    },
    {
      "id": "user-license-types",
      "title": "User License vs Feature License vs Permission Set License",
      "category": "Licensing",
      "priority": "master",
      "columns": {
        "en": [
          "User License",
          "Feature License",
          "Permission Set License"
        ],
        "fr": [
          "User License",
          "Feature License",
          "Permission Set License"
        ]
      },
      "rows": {
        "en": [
          [
            "Base Salesforce/product entitlement",
            "Entitlement to a specific feature",
            "Entitlement to additional licensed functionality"
          ],
          [
            "Determines broad capabilities and compatible profiles",
            "Enables a particular feature for an eligible user",
            "Often must be assigned together with a Permission Set that grants the feature permission"
          ],
          [
            "Every user needs one",
            "Can be assigned to eligible users",
            "Can be assigned to eligible users; a user can have multiple"
          ]
        ],
        "fr": [
          [
            "Droit de base à Salesforce/au produit",
            "Droit d’utiliser une fonctionnalité précise",
            "Droit à des fonctionnalités sous licence supplémentaires"
          ],
          [
            "Détermine les capacités générales et les Profiles compatibles",
            "Active une fonctionnalité pour un utilisateur éligible",
            "Doit souvent être attribuée avec un Permission Set qui accorde la permission de fonctionnalité"
          ],
          [
            "Chaque utilisateur en a besoin d’une",
            "Peut être attribuée aux utilisateurs éligibles",
            "Peut être attribuée aux utilisateurs éligibles ; un utilisateur peut en avoir plusieurs"
          ]
        ]
      }
    },
    {
      "id": "freeze-deactivate",
      "title": "Freeze vs Deactivate User",
      "category": "User management",
      "priority": "master",
      "columns": {
        "en": [
          "Freeze",
          "Deactivate"
        ],
        "fr": [
          "Freeze",
          "Deactivate"
        ]
      },
      "rows": {
        "en": [
          [
            "Blocks login temporarily",
            "Blocks login by making the user inactive"
          ],
          [
            "User remains active",
            "User becomes inactive"
          ],
          [
            "Does not release the user license",
            "Releases the user license for reassignment"
          ],
          [
            "Useful while resolving dependencies",
            "Use when the user should no longer have access; transfer ownership and resolve references first"
          ]
        ],
        "fr": [
          [
            "Bloque temporairement la connexion",
            "Bloque la connexion en rendant l’utilisateur inactif"
          ],
          [
            "L’utilisateur reste actif",
            "L’utilisateur devient inactif"
          ],
          [
            "Ne libère pas la user license",
            "Libère la user license pour réaffectation"
          ],
          [
            "Utile pendant la résolution de dépendances",
            "À utiliser lorsque l’utilisateur ne doit plus accéder à l’org ; transférer les données et résoudre les références au préalable"
          ]
        ]
      }
    },
    {
      "id": "record-sharing-tools",
      "title": "OWD vs Role Hierarchy vs Sharing Rules vs Manual Sharing",
      "category": "Security",
      "priority": "master",
      "columns": {
        "en": [
          "OWD",
          "Role Hierarchy",
          "Sharing Rules",
          "Manual Sharing"
        ],
        "fr": [
          "OWD",
          "Role Hierarchy",
          "Sharing Rules",
          "Manual Sharing"
        ]
      },
      "rows": {
        "en": [
          [
            "Sets the baseline for records users do not own",
            "Extends access upward to managers",
            "Automatically extends access to defined groups",
            "Shares one individual record"
          ],
          [
            "Configured per object",
            "Based on role structure",
            "Based on ownership or record criteria",
            "Granted by owner or user with sufficient rights"
          ],
          [
            "Restrictive starting point",
            "Managerial visibility",
            "Cross-team or criteria-driven access",
            "One-off collaboration"
          ],
          [
            "Does not grant object permissions",
            "Does not grant object permissions",
            "Can only open access beyond OWD",
            "Can only grant access the user is allowed to share"
          ]
        ],
        "fr": [
          [
            "Définit l’accès de base aux enregistrements non détenus",
            "Étend l’accès vers les managers",
            "Étend automatiquement l’accès à des groupes définis",
            "Partage un enregistrement individuel"
          ],
          [
            "Configuré par objet",
            "Basé sur la structure des rôles",
            "Basé sur la propriété ou les critères d’enregistrement",
            "Accordé par le propriétaire ou un utilisateur ayant les droits suffisants"
          ],
          [
            "Point de départ restrictif",
            "Visibilité managériale",
            "Accès transverse ou selon des critères",
            "Collaboration ponctuelle"
          ],
          [
            "N’accorde pas de permissions objet",
            "N’accorde pas de permissions objet",
            "Peut uniquement élargir l’accès au-delà de l’OWD",
            "Ne peut accorder que les accès que l’utilisateur est autorisé à partager"
          ]
        ]
      }
    },
    {
      "id": "ip-controls",
      "title": "Profile IP Ranges vs Network Access Trusted IPs vs Login Hours",
      "category": "Login security",
      "priority": "understand",
      "columns": {
        "en": [
          "Profile IP Ranges",
          "Network Access Trusted IPs",
          "Login Hours"
        ],
        "fr": [
          "Profile IP Ranges",
          "Network Access Trusted IPs",
          "Login Hours"
        ]
      },
      "rows": {
        "en": [
          [
            "Restrict logins to listed IP ranges",
            "Reduce identity-verification prompts from trusted IPs",
            "Restrict login to specified days and times"
          ],
          [
            "A login outside the range is denied",
            "An unlisted IP is not automatically denied by this setting",
            "A login outside the allowed time is denied"
          ],
          [
            "Configured on a Profile",
            "Configured org-wide in Network Access",
            "Configured on a Profile"
          ]
        ],
        "fr": [
          [
            "Limite les connexions aux plages IP listées",
            "Réduit les demandes de vérification depuis les IP de confiance",
            "Limite les connexions à certains jours et horaires"
          ],
          [
            "Une connexion hors plage est refusée",
            "Une IP non listée n’est pas automatiquement refusée par ce paramètre",
            "Une connexion hors horaire autorisé est refusée"
          ],
          [
            "Configuré sur un Profile",
            "Configuré au niveau de l’org dans Network Access",
            "Configuré sur un Profile"
          ]
        ]
      }
    },
    {
      "id": "sandbox-types",
      "title": "Sandbox Types & Refresh Intervals",
      "category": "Environments",
      "priority": "understand",
      "columns": {
        "en": [
          "Developer",
          "Developer Pro",
          "Partial Copy",
          "Full"
        ],
        "fr": [
          "Developer",
          "Developer Pro",
          "Partial Copy",
          "Full"
        ]
      },
      "rows": {
        "en": [
          [
            "Metadata only",
            "Metadata only; more data storage",
            "Metadata plus selected sample data",
            "Metadata plus full production data"
          ],
          [
            "Development/configuration",
            "Development with more test data",
            "Targeted functional testing",
            "QA, UAT and full-copy validation"
          ],
          [
            "1 day",
            "1 day",
            "5 days",
            "29 days"
          ]
        ],
        "fr": [
          [
            "Métadonnées uniquement",
            "Métadonnées ; davantage de stockage de données",
            "Métadonnées et échantillon de données choisi",
            "Métadonnées et copie complète des données de production"
          ],
          [
            "Développement/configuration",
            "Développement avec davantage de données de test",
            "Tests fonctionnels ciblés",
            "QA, UAT et validation avec copie complète"
          ],
          [
            "1 jour",
            "1 jour",
            "5 jours",
            "29 jours"
          ]
        ]
      }
    },
    {
      "id": "lookup-master-detail",
      "title": "Lookup vs Master-Detail",
      "category": "Data model",
      "priority": "master",
      "columns": {
        "en": [
          "Lookup relationship",
          "Master-Detail relationship"
        ],
        "fr": [
          "Lookup relationship",
          "Master-Detail relationship"
        ]
      },
      "rows": {
        "en": [
          [
            "Loosely links two records",
            "Creates a dependent parent-child relationship"
          ],
          [
            "The child can usually exist independently",
            "The detail requires a master record"
          ],
          [
            "Child ownership and sharing remain independent",
            "The detail inherits ownership and sharing from the master"
          ],
          [
            "Can be optional or required by configuration",
            "Deleting the master deletes its detail records; supports roll-up summaries"
          ]
        ],
        "fr": [
          [
            "Relie deux enregistrements de façon souple",
            "Crée une relation parent-enfant dépendante"
          ],
          [
            "L’enfant peut généralement exister seul",
            "Le détail nécessite un enregistrement maître"
          ],
          [
            "L’enfant garde sa propriété et son partage indépendants",
            "Le détail hérite de la propriété et du partage du maître"
          ],
          [
            "La relation peut être facultative ou obligatoire selon le réglage",
            "La suppression du maître supprime ses détails ; permet les Roll-Up Summary"
          ]
        ]
      }
    },
    {
      "id": "audit-history-tools",
      "title": "Setup Audit Trail vs Login History vs Identity Verification History vs Field History Tracking",
      "category": "Security & auditing",
      "priority": "master",
      "columns": {
        "en": [
          "Setup Audit Trail",
          "Login History",
          "Identity Verification History",
          "Field History Tracking"
        ],
        "fr": [
          "Setup Audit Trail",
          "Login History",
          "Identity Verification History",
          "Field History Tracking"
        ]
      },
      "rows": {
        "en": [
          [
            "Tracks configuration changes made in Setup",
            "Tracks successful and failed sign-in attempts",
            "Tracks identity-verification events such as MFA challenges",
            "Tracks changes to selected fields on business records"
          ],
          [
            "Who changed a permission or setting, what changed, and when",
            "Who attempted to log in, when, and from where (as available)",
            "Who completed or attempted an identity check",
            "Which tracked field changed, including old/new values where available"
          ],
          [
            "20 latest changes displayed; downloadable setup history up to 180 days",
            "Login history available for up to 6 months; up to 20,000 records in the UI",
            "Identity verification history available for up to 6 months; up to 20,000 records in the UI",
            "Retention and availability depend on object/field support and tracking configuration"
          ],
          [
            "Admin configuration/change review",
            "Authentication investigation",
            "MFA and identity-verification audit",
            "Business data audit"
          ]
        ],
        "fr": [
          [
            "Suit les changements de configuration réalisés dans Setup",
            "Suit les tentatives de connexion réussies ou échouées",
            "Suit les événements de vérification d’identité, comme les challenges MFA",
            "Suit les changements des champs sélectionnés sur les enregistrements métier"
          ],
          [
            "Qui a modifié une permission ou un paramètre, quoi et quand",
            "Qui a tenté de se connecter, quand et depuis où (selon les informations disponibles)",
            "Qui a réalisé ou tenté une vérification d’identité",
            "Quel champ suivi a changé, avec ancienne/nouvelle valeur lorsque disponible"
          ],
          [
            "20 changements récents affichés ; historique Setup téléchargeable sur 180 jours",
            "Historique des connexions disponible jusqu’à 6 mois ; jusqu’à 20 000 enregistrements dans l’interface",
            "Historique des vérifications disponible jusqu’à 6 mois ; jusqu’à 20 000 enregistrements dans l’interface",
            "La conservation et la disponibilité dépendent du support objet/champ et de la configuration du tracking"
          ],
          [
            "Audit des changements de configuration admin",
            "Enquête sur l’authentification",
            "Audit MFA et vérification d’identité",
            "Audit des données métier"
          ]
        ]
      }
    },
    {
      "id": "standard-custom-objects",
      "title": "Standard Objects vs Custom Objects",
      "category": "Data model",
      "priority": "master",
      "columns": {
        "en": [
          "Standard Object",
          "Custom Object"
        ],
        "fr": [
          "Standard Object",
          "Custom Object"
        ]
      },
      "rows": {
        "en": [
          [
            "Provided with Salesforce for common business data",
            "Created for org-specific business data"
          ],
          [
            "Extend with custom fields and supported configuration",
            "Define fields, relationships, and configuration for the entity"
          ],
          [
            "Prefer when its meaning and behavior fit the use case",
            "Use when no suitable standard object represents the entity"
          ]
        ],
        "fr": [
          [
            "Fourni par Salesforce pour les données métier courantes",
            "Créé pour les données propres à l’org"
          ],
          [
            "Peut être étendu avec des champs personnalisés et réglages compatibles",
            "Définit les champs, relations et réglages de l’entité"
          ],
          [
            "À choisir si son rôle et son comportement correspondent au besoin",
            "À choisir si aucun objet standard ne représente bien l’entité"
          ]
        ]
      }
    },
    {
      "id": "record-types-layouts-pages",
      "title": "Record Types vs Page Layouts vs Lightning Record Pages",
      "category": "Object configuration",
      "priority": "master",
      "columns": {
        "en": [
          "Record Type",
          "Page Layout",
          "Lightning Record Page"
        ],
        "fr": [
          "Record Type",
          "Page Layout",
          "Lightning Record Page"
        ]
      },
      "rows": {
        "en": [
          [
            "Offers business process and picklist choices",
            "Controls record fields, sections, related lists, buttons, and actions",
            "Arranges Lightning components and regions"
          ],
          [
            "Assigned to users; can be associated with a layout",
            "Assigned by profile and Record Type",
            "Activated for an org or supported audience"
          ],
          [
            "Use for different user processes or choices",
            "Use for different record details and actions",
            "Use for different page composition and conditional components"
          ]
        ],
        "fr": [
          [
            "Propose un business process et des choix de picklist",
            "Contrôle les champs, sections, related lists, boutons et actions",
            "Organise les composants Lightning et régions"
          ],
          [
            "Rendu disponible aux utilisateurs ; peut être associé à un layout",
            "Affecté selon Profile et Record Type",
            "Activée pour l’org ou une audience compatible"
          ],
          [
            "À choisir pour des processus ou choix différents",
            "À choisir pour des détails et actions différents",
            "À choisir pour composer une page et afficher des composants selon des conditions"
          ]
        ]
      }
    },
    {
      "id": "lead-vs-contact",
      "title": "Lead vs Contact",
      "category": "Sales",
      "priority": "master",
      "columns": {
        "en": [
          "Lead",
          "Contact"
        ],
        "fr": [
          "Lead",
          "Contact"
        ]
      },
      "rows": {
        "en": [
          [
            "Unqualified prospect",
            "Known person related to an Account"
          ],
          [
            "Used to qualify a potential customer",
            "Used to manage an established relationship"
          ],
          [
            "Can be converted into an Account and Contact, optionally an Opportunity",
            "Already part of the Account-based customer model"
          ]
        ],
        "fr": [
          [
            "Prospect pas encore qualifié",
            "Personne connue rattachée à un Account"
          ],
          [
            "Sert à qualifier un client potentiel",
            "Sert à gérer une relation établie"
          ],
          [
            "Peut être converti en Account et Contact, avec une Opportunity facultative",
            "Fait déjà partie du modèle client organisé par Account"
          ]
        ]
      }
    },
    {
      "id": "campaign-member",
      "title": "Campaign vs Campaign Member",
      "category": "Marketing",
      "priority": "understand",
      "columns": {
        "en": [
          "Campaign",
          "Campaign Member"
        ],
        "fr": [
          "Campaign",
          "Campaign Member"
        ]
      },
      "rows": {
        "en": [
          [
            "The marketing initiative",
            "An eligible Lead or Contact; supported Account Campaign Members can also include Accounts"
          ],
          [
            "Stores campaign details and goals",
            "Stores that person’s status in the campaign"
          ],
          [
            "Analyze performance and related pipeline",
            "Track response such as Sent, Responded or Attended"
          ]
        ],
        "fr": [
          [
            "L’action marketing",
            "Un Lead ou Contact éligible ; les Account Campaign Members peuvent aussi inclure des Accounts si la fonction est disponible"
          ],
          [
            "Contient les détails et objectifs de campagne",
            "Contient le statut de la personne pour la campagne"
          ],
          [
            "Analyser les résultats et le pipeline associé",
            "Suivre la réponse : Sent, Responded ou Attended"
          ]
        ]
      }
    },
    {
      "id": "service-case-rules",
      "title": "Case Assignment vs Auto-Response vs Escalation",
      "category": "Service",
      "priority": "master",
      "columns": {
        "en": [
          "Assignment Rule",
          "Auto-Response Rule",
          "Escalation Rule"
        ],
        "fr": [
          "Assignment Rule",
          "Auto-Response Rule",
          "Escalation Rule"
        ]
      },
      "rows": {
        "en": [
          [
            "Routes a case to a user or queue",
            "Sends an acknowledgement to the customer",
            "Acts on a case after criteria and time are met"
          ],
          [
            "Who should work this case?",
            "Did the customer receive confirmation?",
            "Is this case overdue or needs escalation?"
          ],
          [
            "Runs when a case is created (UI with the assign checkbox, Web-to-Case, Email-to-Case, API)",
            "Runs when a case comes from Web-to-Case or Email-to-Case",
            "Runs on open cases once the time condition is reached, counted in business hours"
          ],
          [
            "One active rule per object; entries are read in order, first match wins",
            "One active rule; entries read in order, first match sends its template",
            "One active rule; entries read in order, each entry can have several time-based actions"
          ]
        ],
        "fr": [
          [
            "Attribue un case à un utilisateur ou une queue",
            "Envoie une confirmation au client",
            "Agit après satisfaction de critères et d’un délai"
          ],
          [
            "Qui doit traiter ce case ?",
            "Le client a-t-il reçu une confirmation ?",
            "Le case est-il en retard ou doit-il être escaladé ?"
          ],
          [
            "S’exécute à la création du case (UI avec la case à cocher, Web-to-Case, Email-to-Case, API)",
            "S’exécute quand le case vient de Web-to-Case ou Email-to-Case",
            "S’exécute sur les cases ouverts une fois le délai atteint, compté en heures ouvrées"
          ],
          [
            "Une seule règle active par objet ; entrées lues dans l’ordre, la première qui correspond gagne",
            "Une seule règle active ; entrées lues dans l’ordre, la première envoie son modèle",
            "Une seule règle active ; entrées lues dans l’ordre, chacune peut avoir plusieurs actions temporelles"
          ]
        ]
      }
    },
    {
      "id": "task-vs-event",
      "title": "Task vs Event",
      "category": "Productivity",
      "priority": "master",
      "columns": {
        "en": [
          "Task",
          "Event"
        ],
        "fr": [
          "Task",
          "Event"
        ]
      },
      "rows": {
        "en": [
          [
            "To-do, call or follow-up",
            "Meeting or scheduled appointment"
          ],
          [
            "Has an owner and due date",
            "Has a start and end time"
          ],
          [
            "Track completion of work",
            "Track time on a calendar"
          ]
        ],
        "fr": [
          [
            "Action, appel ou suivi",
            "Réunion ou rendez-vous planifié"
          ],
          [
            "A un responsable et une échéance",
            "A une heure de début et de fin"
          ],
          [
            "Suivre la réalisation d’une action",
            "Suivre un créneau au calendrier"
          ]
        ]
      }
    },
    {
      "id": "chatter-vs-slack",
      "title": "Chatter vs Slack",
      "category": "Collaboration",
      "priority": "understand",
      "columns": {
        "en": [
          "Chatter",
          "Slack"
        ],
        "fr": [
          "Chatter",
          "Slack"
        ]
      },
      "rows": {
        "en": [
          [
            "Salesforce-native feeds and groups",
            "Channel-based team messaging"
          ],
          [
            "Record feeds keep discussion in Salesforce context",
            "Salesforce Channels can link Slack channels to records"
          ],
          [
            "Salesforce sharing controls record visibility",
            "Salesforce record access still applies to connected work"
          ]
        ],
        "fr": [
          [
            "Flux et groupes natifs Salesforce",
            "Messagerie d’équipe par canaux"
          ],
          [
            "Les flux de record gardent la discussion dans Salesforce",
            "Salesforce Channels peut relier les canaux Slack aux records"
          ],
          [
            "Le partage Salesforce contrôle la visibilité des records",
            "Les accès Salesforce s’appliquent aussi au travail connecté"
          ]
        ]
      }
    },
    {
      "id": "compact-page-layout-record-page",
      "title": "Compact Layout vs Page Layout vs Lightning Record Page",
      "category": "Mobile & UI",
      "priority": "understand",
      "columns": {
        "en": [
          "Compact Layout",
          "Page Layout",
          "Lightning Record Page"
        ],
        "fr": [
          "Compact Layout",
          "Page Layout",
          "Lightning Record Page"
        ]
      },
      "rows": {
        "en": [
          [
            "Key fields in highlights and previews",
            "Record detail fields, sections and actions",
            "Page regions and components"
          ],
          [
            "Record summary at a glance",
            "Record editing/detail structure",
            "Customize the overall page experience"
          ],
          [
            "Assigned per record type",
            "Assigned per profile and record type",
            "Activated per org, app, record type and profile"
          ],
          [
            "Highlights panel, hover cards, top of the record in the mobile app",
            "Feeds the Record Detail component, unless Dynamic Forms places fields directly",
            "Can show components only when visibility filters are met"
          ]
        ],
        "fr": [
          [
            "Champs clés des zones de synthèse et aperçus",
            "Champs, sections et actions du record",
            "Régions et composants de page"
          ],
          [
            "Résumé du record en un coup d’œil",
            "Structure des détails et modifications",
            "Personnaliser l’expérience générale de la page"
          ],
          [
            "Assigné par record type",
            "Assignée par profil et record type",
            "Activée par org, app, record type et profil"
          ],
          [
            "Panneau en-tête, cartes au survol, haut du record dans l’app mobile",
            "Alimente le composant Record Detail, sauf si Dynamic Forms place les champs directement",
            "Peut afficher des composants seulement si des filtres de visibilité sont remplis"
          ]
        ]
      }
    },
    {
      "id": "managed-unmanaged-package",
      "title": "Managed vs Unmanaged Package",
      "category": "AppExchange",
      "priority": "understand",
      "columns": {
        "en": [
          "Managed",
          "Unmanaged"
        ],
        "fr": [
          "Managed",
          "Unmanaged"
        ]
      },
      "rows": {
        "en": [
          [
            "Provider controls upgrades",
            "No managed upgrade path from provider"
          ],
          [
            "Components generally protected from subscriber edits",
            "Components can be customized"
          ],
          [
            "Use when vendor maintenance matters",
            "Use when local customization is needed"
          ]
        ],
        "fr": [
          [
            "Mises à niveau contrôlées par l’éditeur",
            "Pas de voie de mise à niveau gérée par l’éditeur"
          ],
          [
            "Composants généralement protégés des modifications abonné",
            "Composants personnalisables"
          ],
          [
            "À choisir si la maintenance éditeur compte",
            "À choisir si une personnalisation locale est nécessaire"
          ]
        ]
      }
    },
    {
      "id": "wizard-vs-loader",
      "title": "Data Import Wizard vs Data Loader",
      "category": "Data Management",
      "priority": "master",
      "columns": {
        "en": [
          "Data Import Wizard",
          "Data Loader"
        ],
        "fr": [
          "Data Import Wizard",
          "Data Loader"
        ]
      },
      "rows": {
        "en": [
          [
            "Guided import for supported objects",
            "Client for broader object and bulk operations"
          ],
          [
            "CSV input",
            "CSV or database connection for import"
          ],
          [
            "Add, update, add-and-update",
            "Insert, update, upsert, delete, hard delete, export"
          ],
          [
            "Use for a guided, supported import",
            "Use for larger/repeatable or less common operations"
          ],
          [
            "Up to 50,000 records at a time",
            "50,000 to 5 million records (Salesforce guidance)"
          ],
          [
            "Accounts, Contacts, Leads, Solutions, Campaign Members, Person Accounts, custom objects (not Opportunities or Cases)",
            "Almost every object, including Opportunities and Cases"
          ],
          [
            "Can prevent duplicates by matching on name, email or Salesforce ID",
            "No built-in duplicate matching: prepare the file or use an External ID"
          ],
          [
            "No export",
            "Export and Export All (includes deleted and archived records)"
          ]
        ],
        "fr": [
          [
            "Import guidé pour les objets pris en charge",
            "Client pour davantage d’objets et opérations en masse"
          ],
          [
            "Fichier CSV",
            "CSV ou connexion base de données pour importer"
          ],
          [
            "Ajouter, mettre à jour, ajouter et mettre à jour",
            "Insert, update, upsert, delete, hard delete, export"
          ],
          [
            "Pour un import guidé pris en charge",
            "Pour opérations volumineuses/répétables ou moins courantes"
          ],
          [
            "Jusqu’à 50 000 records à la fois",
            "De 50 000 à 5 millions de records (recommandation Salesforce)"
          ],
          [
            "Accounts, Contacts, Leads, Solutions, Campaign Members, Person Accounts, objets personnalisés (pas Opportunity ni Case)",
            "Presque tous les objets, Opportunity et Case compris"
          ],
          [
            "Peut éviter les doublons en rapprochant par nom, email ou ID Salesforce",
            "Pas de rapprochement intégré : préparer le fichier ou utiliser un External ID"
          ],
          [
            "Pas d’export",
            "Export et Export All (inclut records supprimés et archivés)"
          ]
        ]
      }
    },
    {
      "id": "validation-vs-duplicate",
      "title": "Validation vs Matching vs Duplicate Rule",
      "category": "Data Quality",
      "priority": "master",
      "columns": {
        "en": [
          "Validation Rule",
          "Matching Rule",
          "Duplicate Rule"
        ],
        "fr": [
          "Validation Rule",
          "Matching Rule",
          "Duplicate Rule"
        ]
      },
      "rows": {
        "en": [
          [
            "Checks whether values meet a condition",
            "Defines how records are compared",
            "Chooses allow, alert, report or block"
          ],
          [
            "Invalid data → block save",
            "Likely same entity → match",
            "Match found → apply action"
          ],
          [
            "Built in Object Manager on the object",
            "Setup > Duplicate Management",
            "Setup > Duplicate Management, uses one or more matching rules"
          ],
          [
            "Applies to every save: UI, API, imports",
            "Does nothing alone: a duplicate rule or job must use it",
            "Applies on create and edit, with different actions for each"
          ]
        ],
        "fr": [
          [
            "Vérifie que les valeurs respectent une condition",
            "Définit comment comparer les records",
            "Choisit autoriser, avertir, signaler ou bloquer"
          ],
          [
            "Donnée invalide → bloquer",
            "Même entité probable → correspondance",
            "Correspondance → appliquer une action"
          ],
          [
            "Créée dans Object Manager sur l’objet",
            "Setup > Duplicate Management",
            "Setup > Duplicate Management, utilise une ou plusieurs matching rules"
          ],
          [
            "S’applique à chaque enregistrement : UI, API, imports",
            "Ne fait rien seule : une duplicate rule ou un job doit l’utiliser",
            "S’applique à la création et à la modification, avec des actions différentes"
          ]
        ]
      }
    },
    {
      "id": "mass-transfer-vs-delete",
      "title": "Mass Transfer vs Mass Delete",
      "category": "Data Management",
      "priority": "understand",
      "columns": {
        "en": [
          "Mass Transfer",
          "Mass Delete"
        ],
        "fr": [
          "Mass Transfer",
          "Mass Delete"
        ]
      },
      "rows": {
        "en": [
          [
            "Changes record owner",
            "Removes selected records"
          ],
          [
            "Use for owner departure or reassignment",
            "Use for cleanup of filtered records"
          ],
          [
            "Review related records and access",
            "Review criteria and selected results"
          ]
        ],
        "fr": [
          [
            "Change le propriétaire du record",
            "Supprime les records sélectionnés"
          ],
          [
            "Pour départ ou réattribution du propriétaire",
            "Pour nettoyer des records filtrés"
          ],
          [
            "Vérifie les records associés et les accès",
            "Vérifie les critères et résultats sélectionnés"
          ]
        ]
      }
    },
    {
      "id": "data-export-vs-record-export",
      "title": "Data Export vs Data Loader Export vs Report Export",
      "category": "Backup & Export",
      "priority": "understand",
      "columns": {
        "en": [
          "Data Export Service",
          "Data Loader Export",
          "Report Export"
        ],
        "fr": [
          "Data Export Service",
          "Data Loader Export",
          "Report Export"
        ]
      },
      "rows": {
        "en": [
          [
            "Org data archive; can be scheduled where supported",
            "Query-selected records to a working file",
            "Rows returned by a report"
          ],
          [
            "For recurring backup/recovery planning",
            "For targeted extraction or data operations",
            "For analysis and sharing report results"
          ],
          [
            "Files/content can be selected separately",
            "Export only the selected object/query",
            "Does not represent a full org backup"
          ]
        ],
        "fr": [
          [
            "Archive de données d’org ; planifiable selon disponibilité",
            "Records ciblés par requête dans un fichier de travail",
            "Lignes retournées par un rapport"
          ],
          [
            "Pour planifier sauvegarde et reprise",
            "Pour extraction ciblée ou opérations de données",
            "Pour analyser et partager des résultats de rapport"
          ],
          [
            "Fichiers/contenus à sélectionner séparément",
            "Exporte l’objet/la requête sélectionnés",
            "Ne constitue pas une sauvegarde complète de l’org"
          ]
        ]
      }
    },
    {
      "id": "report-formats",
      "title": "Report formats",
      "category": "Reporting & Analytics",
      "priority": "master",
      "columns": {
        "en": [
          "Tabular",
          "Summary",
          "Matrix",
          "Joined"
        ],
        "fr": [
          "Tabular",
          "Summary",
          "Matrix",
          "Joined"
        ]
      },
      "rows": {
        "en": [
          [
            "Rows and columns",
            "Rows grouped with summaries",
            "Rows and columns grouped",
            "Multiple report blocks"
          ],
          [
            "List/details",
            "Totals by one grouping",
            "Compare two groupings",
            "Compare different report views"
          ],
          [
            "No grouping",
            "Up to 3 row groupings",
            "Up to 2 row and 2 column groupings",
            "Up to 5 blocks, each with its own report type and filters"
          ],
          [
            "Dashboard source only with a row limit",
            "Common dashboard source",
            "Common dashboard source",
            "Lets you compare e.g. open and closed cases side by side"
          ]
        ],
        "fr": [
          [
            "Lignes et colonnes",
            "Lignes groupées avec synthèses",
            "Lignes et colonnes regroupées",
            "Plusieurs blocs de rapports"
          ],
          [
            "Liste/détails",
            "Totaux par regroupement",
            "Comparer deux axes",
            "Comparer différentes vues de rapport"
          ],
          [
            "Aucun regroupement",
            "Jusqu’à 3 regroupements de lignes",
            "Jusqu’à 2 regroupements de lignes et 2 de colonnes",
            "Jusqu’à 5 blocs, chacun avec son report type et ses filtres"
          ],
          [
            "Source de dashboard seulement avec une limite de lignes",
            "Source de dashboard courante",
            "Source de dashboard courante",
            "Permet de comparer par exemple les cases ouverts et fermés côte à côte"
          ]
        ]
      }
    },
    {
      "id": "report-type-vs-format",
      "title": "Report type vs report format",
      "category": "Reporting & Analytics",
      "priority": "master",
      "columns": {
        "en": [
          "Report type",
          "Report format"
        ],
        "fr": [
          "Report type",
          "Report format"
        ]
      },
      "rows": {
        "en": [
          [
            "Defines records and fields available",
            "Organizes the returned results"
          ],
          [
            "Object relationships and field availability",
            "Tabular, Summary, Matrix, or Joined"
          ],
          [
            "Cannot be changed on an existing report: create a new report",
            "Can be changed at any time in Report Builder"
          ]
        ],
        "fr": [
          [
            "Définit les records et champs disponibles",
            "Organise les résultats retournés"
          ],
          [
            "Relations d’objets et champs disponibles",
            "Tabular, Summary, Matrix ou Joined"
          ],
          [
            "Impossible à changer sur un rapport existant : créer un nouveau rapport",
            "Modifiable à tout moment dans Report Builder"
          ]
        ]
      }
    },
    {
      "id": "report-filters-vs-dashboard-filters",
      "title": "Report filters vs dashboard filters",
      "category": "Reporting & Analytics",
      "priority": "understand",
      "columns": {
        "en": [
          "Report filters",
          "Dashboard filters"
        ],
        "fr": [
          "Report filters",
          "Dashboard filters"
        ]
      },
      "rows": {
        "en": [
          [
            "Set which rows the source report returns",
            "Let viewers change a dashboard view"
          ],
          [
            "Configured in Report Builder",
            "Applied across compatible dashboard components"
          ],
          [
            "Set by the report author and saved with the report",
            "Picked by the viewer from preset values, without editing the reports"
          ],
          [
            "Support filter logic and cross filters",
            "Each component must use a source report that contains the filtered field"
          ]
        ],
        "fr": [
          [
            "Définissent les lignes retournées par le rapport source",
            "Permettent au viewer de modifier la vue du dashboard"
          ],
          [
            "Réglés dans Report Builder",
            "Appliqués aux composants compatibles du dashboard"
          ],
          [
            "Définis par l’auteur et enregistrés avec le rapport",
            "Choisis par le lecteur parmi des valeurs prédéfinies, sans modifier les rapports"
          ],
          [
            "Acceptent la logique de filtre et les cross filters",
            "Chaque composant doit avoir un rapport source qui contient le champ filtré"
          ]
        ]
      }
    },
    {
      "id": "folder-access-vs-record-access",
      "title": "Folder access vs record access",
      "category": "Reporting & Analytics",
      "priority": "master",
      "columns": {
        "en": [
          "Folder access",
          "Record access"
        ],
        "fr": [
          "Folder access",
          "Record access"
        ]
      },
      "rows": {
        "en": [
          [
            "Lets a user reach the report or dashboard asset",
            "Determines which underlying Salesforce records are visible"
          ],
          [
            "Managed by folder sharing and permissions",
            "Managed by the Salesforce sharing/security model"
          ],
          [
            "Levels: Viewer, Editor, Manager",
            "Comes from OWD, role hierarchy, sharing rules, teams and manual shares"
          ],
          [
            "Same report shared with two users: both can open it",
            "Same report: each user sees only the rows they can access"
          ]
        ],
        "fr": [
          [
            "Permet d’ouvrir le rapport ou dashboard",
            "Détermine les records Salesforce visibles"
          ],
          [
            "Géré par le partage du dossier et les permissions",
            "Géré par le modèle de sécurité et de partage Salesforce"
          ],
          [
            "Niveaux : Viewer, Editor, Manager",
            "Vient de l’OWD, de la hiérarchie des rôles, des sharing rules, des équipes et des partages manuels"
          ],
          [
            "Même rapport partagé à deux utilisateurs : les deux peuvent l’ouvrir",
            "Même rapport : chacun ne voit que les lignes auxquelles il a accès"
          ]
        ]
      }
    },
    {
      "id": "static-vs-dynamic-dashboard",
      "title": "Static vs dynamic dashboard",
      "category": "Reporting & Analytics",
      "priority": "understand",
      "columns": {
        "en": [
          "Static dashboard",
          "Dynamic dashboard"
        ],
        "fr": [
          "Static dashboard",
          "Dynamic dashboard"
        ]
      },
      "rows": {
        "en": [
          [
            "Runs as a configured user",
            "Runs as the logged-in viewer"
          ],
          [
            "Shared data perspective",
            "Each viewer sees data available to them"
          ],
          [
            "Can schedule/subscribe where supported",
            "No scheduled refresh or subscription"
          ]
        ],
        "fr": [
          [
            "S’exécute comme un utilisateur configuré",
            "S’exécute comme le viewer connecté"
          ],
          [
            "Perspective de données commune",
            "Chaque viewer voit les données qui lui sont accessibles"
          ],
          [
            "Planification/subscription selon les fonctions disponibles",
            "Pas de refresh planifié ni de subscription"
          ]
        ]
      }
    },
    {
      "id": "c8-flow-types",
      "title": "Flow types",
      "category": "Automation",
      "priority": "master",
      "columns": {
        "en": [
          "Screen",
          "Autolaunched",
          "Schedule-Triggered"
        ],
        "fr": [
          "Screen",
          "Autolaunched",
          "Schedule-Triggered"
        ]
      },
      "rows": {
        "en": [
          [
            "User interaction",
            "Background when invoked",
            "Background on schedule"
          ],
          [
            "Guided inputs",
            "Reusable logic",
            "Batch of matching records"
          ],
          [
            "User launches or supported placement",
            "Called by a supported source",
            "Time and frequency"
          ]
        ],
        "fr": [
          [
            "Interaction utilisateur",
            "Arrière-plan sur appel",
            "Arrière-plan planifié"
          ],
          [
            "Saisie guidée",
            "Logique réutilisable",
            "Lot de records correspondants"
          ],
          [
            "Lancement utilisateur ou emplacement pris en charge",
            "Appelé par une source prise en charge",
            "Horaire et fréquence"
          ]
        ]
      }
    },
    {
      "id": "c8-before-after-save",
      "title": "Before-save vs after-save Flow",
      "category": "Automation",
      "priority": "master",
      "columns": {
        "en": [
          "Before-save",
          "After-save"
        ],
        "fr": [
          "Before-save",
          "After-save"
        ]
      },
      "rows": {
        "en": [
          [
            "Before database save",
            "After save; ID available"
          ],
          [
            "Update triggering record only",
            "Related records and other actions"
          ],
          [
            "Fast Field Updates",
            "Actions and Related Records"
          ]
        ],
        "fr": [
          [
            "Avant l’enregistrement en base",
            "Après sauvegarde ; ID disponible"
          ],
          [
            "Modifie le record déclencheur uniquement",
            "Records liés et autres actions"
          ],
          [
            "Fast Field Updates",
            "Actions and Related Records"
          ]
        ]
      }
    },
    {
      "id": "c8-approval-vs-flow",
      "title": "Approval Process vs regular Flow",
      "category": "Automation",
      "priority": "understand",
      "columns": {
        "en": [
          "Approval Process",
          "Regular Flow"
        ],
        "fr": [
          "Approval Process",
          "Flow classique"
        ]
      },
      "rows": {
        "en": [
          [
            "Routes records through approval steps",
            "Automates logic and actions"
          ],
          [
            "Assigns approvers; tracks decisions",
            "Branches and updates data"
          ],
          [
            "Submission/final approval/rejection actions",
            "Can submit a record for approval"
          ]
        ],
        "fr": [
          [
            "Route les records par étapes d’approbation",
            "Automatise logique et actions"
          ],
          [
            "Désigne approbateurs ; suit les décisions",
            "Branche et modifie les données"
          ],
          [
            "Actions de soumission/approbation/rejet",
            "Peut soumettre un record pour approbation"
          ]
        ]
      }
    },
    {
      "id": "c8-record-vs-schedule",
      "title": "Record-triggered vs schedule-triggered Flow",
      "category": "Automation",
      "priority": "understand",
      "columns": {
        "en": [
          "Record-triggered",
          "Schedule-triggered"
        ],
        "fr": [
          "Record-triggered",
          "Schedule-triggered"
        ]
      },
      "rows": {
        "en": [
          [
            "Starts on record create/update/delete",
            "Starts at configured time/frequency"
          ],
          [
            "Runs for a record change",
            "Runs for matching record batch"
          ],
          [
            "Use for immediate event response",
            "Use for periodic background work"
          ]
        ],
        "fr": [
          [
            "Démarre à la création/modification/suppression",
            "Démarre selon horaire/fréquence"
          ],
          [
            "Réagit à un changement de record",
            "Traite un lot de records correspondants"
          ],
          [
            "Pour réagir à un événement",
            "Pour un traitement périodique en arrière-plan"
          ]
        ]
      }
    },
    {
      "id": "c8-flow-vs-legacy",
      "title": "Flow Builder vs legacy automation",
      "category": "Automation",
      "priority": "understand",
      "columns": {
        "en": [
          "Flow Builder",
          "Workflow Rules / Process Builder"
        ],
        "fr": [
          "Flow Builder",
          "Workflow Rules / Process Builder"
        ]
      },
      "rows": {
        "en": [
          [
            "Recommended for new declarative automation",
            "Legacy tools; existing automations may continue running"
          ],
          [
            "Build new logic with Flow types/elements",
            "Plan migration of existing logic to Flow"
          ],
          [
            "Migrate to Flow tool converts many workflow rules and processes",
            "Support ended on December 31, 2025: no new ones, migrate the existing ones"
          ]
        ],
        "fr": [
          [
            "Recommandé pour les nouvelles automatisations déclaratives",
            "Outils historiques ; les automatisations existantes peuvent continuer à s’exécuter"
          ],
          [
            "Créer la nouvelle logique avec types/éléments de Flow",
            "Planifier la migration de la logique existante vers Flow"
          ],
          [
            "L’outil Migrate to Flow convertit beaucoup de workflow rules et de processus",
            "Support terminé le 31 décembre 2025 : plus de création, migrer l’existant"
          ]
        ]
      }
    },
    {
      "id": "c9-agent-components",
      "title": "Agent components",
      "category": "Agentforce",
      "priority": "master",
      "columns": {
        "en": [
          "Instructions / topic",
          "Action",
          "Data source"
        ],
        "fr": [
          "Instructions / topic",
          "Action",
          "Source de données"
        ]
      },
      "rows": {
        "en": [
          [
            "Defines scope and behavior",
            "Performs a supported operation",
            "Provides grounding context"
          ],
          [
            "When and how to respond",
            "What the agent can invoke",
            "What information can inform a reply"
          ],
          [
            "Example: “Order status” topic with its instructions",
            "Example: a flow that looks up the order",
            "Example: Knowledge articles, CRM records"
          ]
        ],
        "fr": [
          [
            "Définit périmètre et comportement",
            "Effectue une opération prise en charge",
            "Apporte le contexte de grounding"
          ],
          [
            "Quand et comment répondre",
            "Ce que l’agent peut appeler",
            "Quelles données peuvent guider la réponse"
          ],
          [
            "Exemple : topic « Statut de commande » avec ses instructions",
            "Exemple : un flow qui cherche la commande",
            "Exemple : articles Knowledge, records CRM"
          ]
        ]
      }
    },
    {
      "id": "c9-prompt-types",
      "title": "Prompt template types",
      "category": "Agentforce",
      "priority": "understand",
      "columns": {
        "en": [
          "Sales Email",
          "Field Generation",
          "Record Summary",
          "Flex"
        ],
        "fr": [
          "Sales Email",
          "Field Generation",
          "Record Summary",
          "Flex"
        ]
      },
      "rows": {
        "en": [
          [
            "Drafts a personalized email to a contact or lead",
            "Fills one record field with generated text",
            "Summarizes a record for the user",
            "Any use case, with up to 5 custom inputs"
          ],
          [
            "Launched from the email composer",
            "Launched from the field on a Lightning record page",
            "Used by the Summarize Record action of agents",
            "Called from flows, Apex or agent actions"
          ]
        ],
        "fr": [
          [
            "Rédige un email personnalisé pour un contact ou un lead",
            "Remplit un champ du record avec du texte généré",
            "Résume un record pour l’utilisateur",
            "Tout cas d’usage, avec jusqu’à 5 entrées personnalisées"
          ],
          [
            "Lancé depuis l’éditeur d’email",
            "Lancé depuis le champ sur la page Lightning du record",
            "Utilisé par l’action Summarize Record des agents",
            "Appelé depuis des flows, de l’Apex ou des actions d’agent"
          ]
        ]
      }
    },
    {
      "id": "c9-trust-controls",
      "title": "Grounding, masking & permissions",
      "category": "Agentforce",
      "priority": "master",
      "columns": {
        "en": [
          "Grounding",
          "Masking",
          "Permissions"
        ],
        "fr": [
          "Grounding",
          "Masquage",
          "Permissions"
        ]
      },
      "rows": {
        "en": [
          [
            "Adds authorized context",
            "Hides supported sensitive values",
            "Controls data/action access"
          ],
          [
            "Improves relevance",
            "Protects privacy when enabled",
            "Limits retrieval and actions"
          ],
          [
            "Example: merge fields pull the account’s open cases",
            "Example: email and phone replaced by placeholders before the LLM call",
            "Example: the agent user cannot read Opportunity, so the agent cannot either"
          ]
        ],
        "fr": [
          [
            "Ajoute un contexte autorisé",
            "Masque certaines valeurs sensibles",
            "Contrôle les accès aux données/actions"
          ],
          [
            "Améliore la pertinence",
            "Protège si activé",
            "Limite récupération et actions"
          ],
          [
            "Exemple : des champs de fusion récupèrent les cases ouverts du compte",
            "Exemple : email et téléphone remplacés par des jetons avant l’appel au LLM",
            "Exemple : l’agent user ne lit pas Opportunity, donc l’agent non plus"
          ]
        ]
      }
    },
    {
      "id": "c9-agent-vs-flow",
      "title": "Agentforce agent vs Flow",
      "category": "Agentforce",
      "priority": "understand",
      "columns": {
        "en": [
          "Agent",
          "Flow"
        ],
        "fr": [
          "Agent",
          "Flow"
        ]
      },
      "rows": {
        "en": [
          [
            "Interprets a request within guardrails",
            "Executes configured logic"
          ],
          [
            "Selects configured capabilities",
            "Follows defined paths and conditions"
          ],
          [
            "Can invoke a Flow action",
            "Can be exposed as an agent action"
          ]
        ],
        "fr": [
          [
            "Interprète une demande avec garde-fous",
            "Exécute une logique configurée"
          ],
          [
            "Choisit des capacités prévues",
            "Suit des chemins et conditions définis"
          ],
          [
            "Peut appeler une action Flow",
            "Peut être exposé comme action d’agent"
          ]
        ]
      }
    },
    {
      "id": "c10-study-cycle",
      "title": "Study cycle",
      "category": "Exam preparation",
      "priority": "master",
      "columns": {
        "en": [
          "Practice",
          "Review",
          "Retest"
        ],
        "fr": [
          "Entraînement",
          "Révision",
          "Nouveau test"
        ]
      },
      "rows": {
        "en": [
          [
            "Find gaps and uncertainty",
            "Understand why options fit or fail",
            "Check recall on fresh scenarios"
          ]
        ],
        "fr": [
          [
            "Repère lacunes et doutes",
            "Comprends pourquoi les options conviennent ou non",
            "Teste le rappel sur de nouveaux scénarios"
          ]
        ]
      }
    },
    {
      "id": "c10-practice-vs-guide",
      "title": "Practice bank vs official guide",
      "category": "Exam preparation",
      "priority": "understand",
      "columns": {
        "en": [
          "Practice bank",
          "Official exam guide"
        ],
        "fr": [
          "Banque de quiz",
          "Guide officiel"
        ]
      },
      "rows": {
        "en": [
          [
            "Builds recall and exposes gaps",
            "Defines current scope and weighting"
          ],
          [
            "Not an official exam",
            "Primary source for exam objectives"
          ]
        ],
        "fr": [
          [
            "Entraîne le rappel et révèle les lacunes",
            "Définit périmètre et pondération actuels"
          ],
          [
            "Pas un examen officiel",
            "Source de référence des objectifs"
          ]
        ]
      }
    },
    {
      "id": "kb-teams-splits",
      "title": "Account Team vs Opportunity Team vs Opportunity Splits",
      "category": "Sales",
      "priority": "master",
      "columns": {
        "en": [
          "Account Team",
          "Opportunity Team",
          "Opportunity Splits"
        ],
        "fr": [
          "Account Team",
          "Opportunity Team",
          "Opportunity Splits"
        ]
      },
      "rows": {
        "en": [
          [
            "Users who work together on an account, each with a team role",
            "Users who work together on one deal, each with a team role",
            "Shares credit for the deal among Opportunity Team members"
          ],
          [
            "Requires Account Teams to be enabled",
            "Requires Team Selling to be enabled",
            "Requires Team Selling, then Opportunity Splits"
          ],
          [
            "Grants access to the account and, optionally, its contacts, opportunities and cases",
            "Grants Read or Read/Write access to the opportunity",
            "Grants no access: only members of the Opportunity Team can be credited"
          ],
          [
            "“Who looks after this customer?”",
            "“Who is working this deal?”",
            "“Who gets credit for the revenue?” Revenue splits total 100%, overlay splits do not"
          ]
        ],
        "fr": [
          [
            "Utilisateurs qui travaillent ensemble sur un compte, chacun avec un rôle d’équipe",
            "Utilisateurs qui travaillent ensemble sur une affaire, chacun avec un rôle d’équipe",
            "Répartit le crédit de l’affaire entre les membres de l’Opportunity Team"
          ],
          [
            "Exige d’activer Account Teams",
            "Exige d’activer Team Selling",
            "Exige Team Selling, puis Opportunity Splits"
          ],
          [
            "Donne accès au compte et, au choix, à ses contacts, opportunités et cases",
            "Donne un accès Read ou Read/Write à l’opportunité",
            "Ne donne aucun accès : seuls les membres de l’Opportunity Team peuvent être crédités"
          ],
          [
            "« Qui s’occupe de ce client ? »",
            "« Qui travaille cette affaire ? »",
            "« Qui est crédité du revenu ? » Les revenue splits font 100 %, pas les overlay splits"
          ]
        ]
      }
    },
    {
      "id": "kb-forecast-categories",
      "title": "Forecast categories",
      "category": "Sales",
      "priority": "master",
      "columns": {
        "en": [
          "Category",
          "Meaning",
          "Typical stage",
          "Included in forecast"
        ],
        "fr": [
          "Catégorie",
          "Sens",
          "Stage type",
          "Compte dans la prévision"
        ]
      },
      "rows": {
        "en": [
          [
            "Pipeline",
            "Open deal, outcome still uncertain",
            "Prospecting, Qualification",
            "Open Pipeline"
          ],
          [
            "Best Case",
            "Could close if things go well",
            "Proposal",
            "Best Case (with Commit and Closed)"
          ],
          [
            "Commit",
            "The rep is confident it will close",
            "Negotiation",
            "Commit (with Closed)"
          ],
          [
            "Closed",
            "Won",
            "Closed Won",
            "Closed"
          ],
          [
            "Omitted",
            "Left out of the forecast",
            "Closed Lost",
            "None"
          ]
        ],
        "fr": [
          [
            "Pipeline",
            "Affaire ouverte, issue encore incertaine",
            "Prospecting, Qualification",
            "Open Pipeline"
          ],
          [
            "Best Case",
            "Peut se conclure si tout va bien",
            "Proposal",
            "Best Case (avec Commit et Closed)"
          ],
          [
            "Commit",
            "Le commercial est confiant",
            "Negotiation",
            "Commit (avec Closed)"
          ],
          [
            "Closed",
            "Gagnée",
            "Closed Won",
            "Closed"
          ],
          [
            "Omitted",
            "Exclue des prévisions",
            "Closed Lost",
            "Aucune"
          ]
        ]
      }
    },
    {
      "id": "kb-entitlements",
      "title": "Service Contract vs Entitlement vs Entitlement Process vs Milestone",
      "category": "Service",
      "priority": "master",
      "columns": {
        "en": [
          "Service Contract",
          "Entitlement",
          "Entitlement Process",
          "Milestone"
        ],
        "fr": [
          "Service Contract",
          "Entitlement",
          "Entitlement Process",
          "Milestone"
        ]
      },
      "rows": {
        "en": [
          [
            "Agreement with the customer, can group several entitlements",
            "The support the customer is entitled to, linked to an account, asset or contract",
            "Timeline of the steps a case must follow",
            "One required step with a time limit"
          ],
          [
            "Example: “Gold support 2026”",
            "Example: phone support 24/7",
            "Example: Gold process for high-priority cases",
            "Example: First Response within 1 hour"
          ],
          [
            "Tracks dates and terms",
            "Checked by agents to verify the customer is covered",
            "Applied to the case through its entitlement",
            "Warning, violation and success actions: alerts, field updates, tasks"
          ]
        ],
        "fr": [
          [
            "Accord avec le client, peut regrouper plusieurs entitlements",
            "Le support auquel le client a droit, lié à un compte, un asset ou un contrat",
            "Chronologie des étapes qu’un case doit suivre",
            "Une étape obligatoire avec un délai"
          ],
          [
            "Exemple : « Support Gold 2026 »",
            "Exemple : support téléphonique 24/7",
            "Exemple : processus Gold pour les cases prioritaires",
            "Exemple : première réponse sous 1 heure"
          ],
          [
            "Suit les dates et conditions",
            "Vérifié par les agents pour savoir si le client est couvert",
            "Appliqué au case via son entitlement",
            "Actions d’avertissement, de violation et de succès : alertes, mises à jour, tâches"
          ]
        ]
      }
    },
    {
      "id": "kb-routing",
      "title": "Assignment Rule vs Queue vs Omni-Channel",
      "category": "Service",
      "priority": "master",
      "columns": {
        "en": [
          "Assignment Rule",
          "Queue",
          "Omni-Channel"
        ],
        "fr": [
          "Assignment Rule",
          "Queue",
          "Omni-Channel"
        ]
      },
      "rows": {
        "en": [
          [
            "Decides the owner when a lead or case is created",
            "Shared owner that holds records until someone takes them",
            "Pushes work to an available agent"
          ],
          [
            "Based on record criteria only",
            "Members pick work themselves (pull)",
            "Based on presence status, capacity and optionally skills"
          ],
          [
            "Leads and cases",
            "Leads, cases, orders, custom objects and more",
            "Cases, leads, chats, custom objects through routing configurations"
          ],
          [
            "Often sends records to a queue",
            "Can be the target of an assignment rule",
            "Can route from queues (queue-based) or by skills (skills-based)"
          ]
        ],
        "fr": [
          [
            "Décide du propriétaire à la création d’un lead ou d’un case",
            "Propriétaire partagé qui garde les records jusqu’à ce que quelqu’un les prenne",
            "Pousse le travail vers un agent disponible"
          ],
          [
            "Selon les critères du record seulement",
            "Les membres choisissent eux-mêmes (pull)",
            "Selon le statut de présence, la capacité et éventuellement les compétences"
          ],
          [
            "Leads et cases",
            "Leads, cases, commandes, objets personnalisés, etc.",
            "Cases, leads, chats, objets personnalisés via des routing configurations"
          ],
          [
            "Envoie souvent les records vers une queue",
            "Peut être la cible d’une assignment rule",
            "Peut router depuis des queues (queue-based) ou par compétences (skills-based)"
          ]
        ]
      }
    },
    {
      "id": "kb-report-features",
      "title": "Joined report vs Bucket field vs Summary formula vs Reporting snapshot",
      "category": "Reporting & Analytics",
      "priority": "master",
      "columns": {
        "en": [
          "Joined report",
          "Bucket field",
          "Summary formula",
          "Reporting snapshot"
        ],
        "fr": [
          "Joined report",
          "Bucket field",
          "Summary formula",
          "Reporting snapshot"
        ]
      },
      "rows": {
        "en": [
          [
            "Several blocks side by side, each with its own report type",
            "Groups values into categories without creating a field",
            "Calculation on grouped totals",
            "Saves report results into a custom object on a schedule"
          ],
          [
            "Example: opportunities and cases of the same accounts",
            "Example: Amount into Small, Medium, Large",
            "Example: win rate or % of total per group",
            "Example: open pipeline every Monday to see the trend"
          ],
          [
            "Up to 5 blocks",
            "Exists only in that report",
            "Needs a grouped report (Summary, Matrix, Joined)",
            "Source: tabular or summary report; target: custom object"
          ]
        ],
        "fr": [
          [
            "Plusieurs blocs côte à côte, chacun avec son report type",
            "Regroupe des valeurs en catégories sans créer de champ",
            "Calcul sur les totaux de regroupement",
            "Enregistre les résultats d’un rapport dans un objet personnalisé, selon un planning"
          ],
          [
            "Exemple : opportunités et cases des mêmes comptes",
            "Exemple : Amount en Petit, Moyen, Grand",
            "Exemple : taux de gain ou % du total par groupe",
            "Exemple : pipeline ouvert chaque lundi pour voir la tendance"
          ],
          [
            "Jusqu’à 5 blocs",
            "N’existe que dans ce rapport",
            "Exige un rapport groupé (Summary, Matrix, Joined)",
            "Source : rapport tabular ou summary ; cible : objet personnalisé"
          ]
        ]
      }
    },
    {
      "id": "kb-scheduled-flows",
      "title": "Scheduled path vs Schedule-triggered flow",
      "category": "Automation",
      "priority": "master",
      "columns": {
        "en": [
          "Scheduled path",
          "Schedule-triggered flow"
        ],
        "fr": [
          "Scheduled path",
          "Schedule-triggered flow"
        ]
      },
      "rows": {
        "en": [
          [
            "Part of a record-triggered flow: starts when a record is saved, runs later",
            "Standalone flow that starts at a set time and frequency"
          ],
          [
            "Timing relative to a date field or to the save (e.g. 3 days before Close Date)",
            "Once, daily or weekly"
          ],
          [
            "Works on the record that triggered it",
            "Works on every record that matches its filters"
          ],
          [
            "Example: reminder before a contract ends",
            "Example: every Monday, flag opportunities with no activity"
          ]
        ],
        "fr": [
          [
            "Partie d’un record-triggered flow : démarre à l’enregistrement, s’exécute plus tard",
            "Flow autonome qui démarre à une heure et une fréquence fixées"
          ],
          [
            "Délai relatif à un champ date ou à l’enregistrement (ex. 3 jours avant Close Date)",
            "Une fois, chaque jour ou chaque semaine"
          ],
          [
            "Agit sur le record qui l’a déclenché",
            "Agit sur tous les records qui correspondent à ses filtres"
          ],
          [
            "Exemple : rappel avant la fin d’un contrat",
            "Exemple : chaque lundi, signaler les opportunités sans activité"
          ]
        ]
      }
    },
    {
      "id": "kb-deployment",
      "title": "Sandbox vs Change Set vs data tools",
      "category": "Environments",
      "priority": "master",
      "columns": {
        "en": [
          "Sandbox",
          "Change Set",
          "Data Loader / Import Wizard"
        ],
        "fr": [
          "Sandbox",
          "Change Set",
          "Data Loader / Import Wizard"
        ]
      },
      "rows": {
        "en": [
          [
            "Copy of production to build and test",
            "Moves metadata between connected orgs",
            "Moves records"
          ],
          [
            "Data depends on type: none (Developer), sample (Partial Copy), all (Full)",
            "Never contains data",
            "Data only, no configuration"
          ],
          [
            "Created and refreshed from production",
            "Outbound from the source, inbound in the target; needs a deployment connection",
            "Runs in any org"
          ],
          [
            "Refresh replaces everything in the sandbox",
            "Cannot delete or rename components; deploys all or nothing",
            "Order matters: parents before children"
          ]
        ],
        "fr": [
          [
            "Copie de la production pour construire et tester",
            "Déplace des métadonnées entre orgs connectées",
            "Déplace des records"
          ],
          [
            "Données selon le type : aucune (Developer), échantillon (Partial Copy), toutes (Full)",
            "Ne contient jamais de données",
            "Données seulement, pas de configuration"
          ],
          [
            "Créée et rafraîchie depuis la production",
            "Sortant depuis la source, entrant dans la cible ; exige une deployment connection",
            "S’utilise dans n’importe quelle org"
          ],
          [
            "Le rafraîchissement remplace tout le contenu de la sandbox",
            "Ne peut ni supprimer ni renommer des composants ; déploie tout ou rien",
            "L’ordre compte : parents avant enfants"
          ]
        ]
      }
    },
    {
      "id": "kb-muting",
      "title": "Permission Set Group vs Muting Permission Set",
      "category": "Security",
      "priority": "master",
      "columns": {
        "en": [
          "Permission Set Group",
          "Muting Permission Set"
        ],
        "fr": [
          "Permission Set Group",
          "Muting Permission Set"
        ]
      },
      "rows": {
        "en": [
          [
            "Bundles several permission sets, often by job role",
            "Removes selected permissions inside one permission set group"
          ],
          [
            "Assigned directly to users",
            "Never assigned to users: it lives inside the group"
          ],
          [
            "Members get every permission of its sets",
            "If the profile or another permission set grants the permission, the user keeps it"
          ],
          [
            "Example: “Sales Ops” group",
            "Example: the same group without Delete on Accounts for contractors"
          ]
        ],
        "fr": [
          [
            "Regroupe plusieurs permission sets, souvent par métier",
            "Retire certaines permissions à l’intérieur d’un seul permission set group"
          ],
          [
            "Assigné directement aux utilisateurs",
            "Jamais assigné aux utilisateurs : il vit dans le groupe"
          ],
          [
            "Les membres reçoivent toutes les permissions de ses sets",
            "Si le profil ou un autre permission set donne la permission, l’utilisateur la garde"
          ],
          [
            "Exemple : groupe « Sales Ops »",
            "Exemple : le même groupe sans Delete sur Accounts pour les prestataires"
          ]
        ]
      }
    },
    {
      "id": "kb-profile-role",
      "title": "Profile vs Role",
      "category": "Security",
      "priority": "master",
      "columns": {
        "en": [
          "Profile",
          "Role"
        ],
        "fr": [
          "Profile",
          "Role"
        ]
      },
      "rows": {
        "en": [
          [
            "What a user can do: object and field permissions, apps, login hours and IP ranges",
            "Which records a user can see, through the role hierarchy"
          ],
          [
            "Required: exactly one per user",
            "Optional: at most one per user"
          ],
          [
            "Example: can edit Opportunities",
            "Example: the sales manager sees the team’s Opportunities"
          ]
        ],
        "fr": [
          [
            "Ce que l’utilisateur peut faire : permissions objets et champs, apps, heures et IP de connexion",
            "Quels records il voit, via la hiérarchie des rôles"
          ],
          [
            "Obligatoire : exactement un par utilisateur",
            "Facultatif : au plus un par utilisateur"
          ],
          [
            "Exemple : peut modifier les Opportunities",
            "Exemple : le manager commercial voit les Opportunities de son équipe"
          ]
        ]
      }
    }
  ],
  "glossary": [
    {
      "term": "OWD",
      "full": "Organization-Wide Defaults",
      "category": "Security",
      "en": "The baseline level of record access for users who do not own a record.",
      "fr": "Le niveau de visibilité par défaut des enregistrements pour les utilisateurs qui n’en sont pas propriétaires.",
      "aliases": [
        "Organization-Wide Defaults",
        "Org-Wide Defaults",
        "OWDs"
      ]
    },
    {
      "term": "CRUD",
      "full": "Create, Read, Update, Delete",
      "category": "Security",
      "en": "The basic object-level permissions controlling whether a user can create, view, edit or delete records.",
      "fr": "Les permissions de base au niveau objet : créer, consulter, modifier ou supprimer des enregistrements."
    },
    {
      "term": "FLS",
      "full": "Field-Level Security",
      "category": "Security",
      "en": "Controls whether a user can see or edit a particular field.",
      "fr": "Contrôle la visibilité et la modification d’un champ pour un utilisateur.",
      "aliases": [
        "Field-Level Security",
        "field-level security"
      ]
    },
    {
      "term": "Upsert",
      "full": "Update or Insert",
      "category": "Data management",
      "en": "Updates existing records or inserts new ones based on a matching ID or external ID.",
      "fr": "Met à jour les enregistrements existants ou en crée de nouveaux selon un ID ou External ID.",
      "aliases": [
        "upsert",
        "upserts"
      ]
    },
    {
      "term": "Record Type",
      "full": "Record Type",
      "category": "Object model",
      "en": "Allows different business processes, picklist values and page layouts for users.",
      "fr": "Permet de proposer différents processus métier, valeurs de listes et présentations aux utilisateurs.",
      "aliases": [
        "Record Types",
        "record type",
        "record types"
      ]
    },
    {
      "term": "Flow",
      "full": "Salesforce Flow",
      "category": "Automation",
      "en": "A declarative automation tool used to collect data and execute business logic.",
      "fr": "Outil d’automatisation déclarative permettant de collecter des données et d’exécuter une logique métier.",
      "aliases": [
        "Flows"
      ]
    },
    {
      "term": "Grounding",
      "full": "Prompt grounding",
      "category": "Agentforce",
      "en": "Provides relevant trusted context to a prompt so the model can produce a more context-aware response.",
      "fr": "Apporte un contexte fiable et pertinent à un prompt pour améliorer la réponse du modèle.",
      "aliases": [
        "grounding",
        "grounded",
        "ground"
      ]
    },
    {
      "term": "User License",
      "full": "Base product entitlement",
      "category": "Licensing",
      "en": "The base license assigned to a user; it defines broad Salesforce functionality and compatible profiles.",
      "fr": "Licence de base attribuée à un utilisateur ; elle définit les grandes fonctionnalités Salesforce et les Profiles compatibles.",
      "aliases": [
        "license",
        "licenses",
        "licence",
        "licences"
      ]
    },
    {
      "term": "Feature License",
      "full": "Feature entitlement",
      "category": "Licensing",
      "en": "A license that enables a specific feature for an eligible user.",
      "fr": "Licence qui active une fonctionnalité précise pour un utilisateur éligible."
    },
    {
      "term": "Permission Set License",
      "full": "PSL",
      "category": "Licensing",
      "en": "An entitlement to additional licensed functionality, often paired with a Permission Set that grants the actual feature permissions.",
      "fr": "Droit à des fonctionnalités sous licence supplémentaires, souvent associé à un Permission Set qui accorde les permissions effectives."
    },
    {
      "term": "MFA",
      "full": "Multi-Factor Authentication",
      "category": "Login security",
      "en": "Requires an additional verification factor beyond the primary login credential.",
      "fr": "Exige un facteur de vérification supplémentaire au-delà de l’identifiant de connexion principal.",
      "aliases": [
        "multi-factor authentication"
      ]
    },
    {
      "term": "Trusted IP",
      "full": "Network Access trusted IP range",
      "category": "Login security",
      "en": "An org-level IP range trusted for authentication; it can reduce identity-verification prompts but is not the same as a profile IP restriction.",
      "fr": "Plage IP de confiance au niveau de l’org ; elle peut réduire les demandes de vérification, mais ne remplace pas une restriction IP par Profile.",
      "aliases": [
        "Trusted IP ranges",
        "trusted IP ranges",
        "Network Access"
      ]
    },
    {
      "term": "Sandbox",
      "full": "Non-production Salesforce environment",
      "category": "Environments",
      "en": "A separate org used to develop, configure and test changes before deployment to Production.",
      "fr": "Org séparée permettant de développer, configurer et tester avant le déploiement en Production.",
      "aliases": [
        "sandbox",
        "sandboxes",
        "Sandboxes"
      ]
    },
    {
      "term": "Setup Audit Trail",
      "full": "Salesforce Setup Change History",
      "category": "Security",
      "en": "An audit log of configuration changes made in Setup, showing who changed what and when. The UI shows the 20 latest changes; downloadable history covers up to 180 days.",
      "fr": "Un journal d’audit des changements de configuration réalisés dans Setup, indiquant qui a modifié quoi et quand. L’interface affiche les 20 derniers changements ; l’export couvre jusqu’à 180 jours."
    },
    {
      "term": "Identity Verification History",
      "full": "Identity Verification Event Log",
      "category": "Security",
      "en": "A history of user identity-verification events, including verification events such as MFA challenges.",
      "fr": "Un historique des événements de vérification d’identité des utilisateurs, notamment les vérifications liées aux challenges MFA."
    },
    {
      "term": "Agent Access",
      "full": "Agentforce Employee Agent Access",
      "category": "Agentforce / Security",
      "en": "The Profile or Permission Set-based control that determines which employees can use a specific Agentforce Employee agent.",
      "fr": "Le contrôle fondé sur les Profiles ou Permission Sets qui détermine quels employés peuvent utiliser un Agentforce Employee agent précis."
    },
    {
      "term": "Profile",
      "full": "Profile",
      "category": "Security",
      "en": "A user’s baseline settings and permissions. Each user has exactly one profile.",
      "fr": "Paramètres et permissions de base d’un utilisateur. Chaque utilisateur a exactement un profil.",
      "aliases": [
        "Profiles",
        "profil",
        "profils"
      ]
    },
    {
      "term": "Permission Set",
      "full": "Permission Set",
      "category": "Security",
      "en": "A set of extra permissions added on top of the profile. A user can have several.",
      "fr": "Ensemble de permissions supplémentaires ajoutées au profil. Un utilisateur peut en avoir plusieurs.",
      "aliases": [
        "Permission Sets"
      ]
    },
    {
      "term": "Permission Set Group",
      "full": "Permission Set Group",
      "category": "Security",
      "en": "A bundle of permission sets assigned together, often matching a job role.",
      "fr": "Regroupement de permission sets assignés ensemble, souvent par métier.",
      "aliases": [
        "Permission Set Groups",
        "permission set group"
      ]
    },
    {
      "term": "Muting Permission Set",
      "full": "Muting Permission Set",
      "category": "Security",
      "en": "Lives inside a permission set group and removes selected permissions for all members of that group.",
      "fr": "Placé dans un permission set group, il retire certaines permissions à tous les membres de ce groupe.",
      "aliases": [
        "muting permission set"
      ]
    },
    {
      "term": "Role Hierarchy",
      "full": "Role Hierarchy",
      "category": "Security",
      "en": "Tree of roles that opens record access upward: managers see what their team owns.",
      "fr": "Arbre des rôles qui ouvre l’accès aux records vers le haut : un manager voit ce que possède son équipe.",
      "aliases": [
        "role hierarchy",
        "hiérarchie des rôles",
        "Hiérarchie des rôles"
      ]
    },
    {
      "term": "Role",
      "full": "Role",
      "category": "Security",
      "en": "A position in the role hierarchy. It drives record visibility, not object permissions.",
      "fr": "Position dans la hiérarchie des rôles. Elle joue sur la visibilité des records, pas sur les permissions objet.",
      "aliases": [
        "Roles",
        "Rôle"
      ]
    },
    {
      "term": "Sharing Rule",
      "full": "Sharing Rule",
      "category": "Security",
      "en": "Automatic exception to the OWD that opens record access to groups, based on owner or on field criteria.",
      "fr": "Exception automatique à l’OWD qui ouvre l’accès à des groupes, selon le propriétaire ou des critères de champ.",
      "aliases": [
        "Sharing Rules",
        "sharing rule",
        "sharing rules"
      ]
    },
    {
      "term": "Manual Sharing",
      "full": "Manual Sharing",
      "category": "Security",
      "en": "A one-off share of a single record by its owner or an admin.",
      "fr": "Partage ponctuel d’un seul record par son propriétaire ou un admin.",
      "aliases": [
        "manual sharing",
        "partage manuel"
      ]
    },
    {
      "term": "Public Group",
      "full": "Public Group",
      "category": "Security",
      "en": "A named set of users, roles or other groups, used as a target for sharing.",
      "fr": "Ensemble nommé d’utilisateurs, de rôles ou de groupes, utilisé comme cible de partage.",
      "aliases": [
        "Public Groups",
        "public group",
        "groupe public"
      ]
    },
    {
      "term": "Queue",
      "full": "Queue",
      "category": "Security",
      "en": "A shared owner for records (leads, cases, custom objects) that members can pick up.",
      "fr": "Propriétaire partagé de records (leads, cases, objets) que les membres peuvent prendre.",
      "aliases": [
        "Queues",
        "file d’attente"
      ]
    },
    {
      "term": "View All / Modify All",
      "full": "View All and Modify All",
      "category": "Security",
      "en": "Object permissions that give access to every record of an object, whatever the sharing settings.",
      "fr": "Permissions objet qui donnent accès à tous les records d’un objet, quel que soit le partage.",
      "aliases": [
        "View All",
        "Modify All",
        "View All Data",
        "Modify All Data"
      ]
    },
    {
      "term": "Grant Access Using Hierarchies",
      "full": "Grant Access Using Hierarchies",
      "category": "Security",
      "en": "OWD option that lets managers inherit their team’s record access. Can be unchecked only for custom objects.",
      "fr": "Option d’OWD qui donne aux managers l’accès de leur équipe. Décochable uniquement pour les objets personnalisés."
    },
    {
      "term": "Login Hours",
      "full": "Login Hours",
      "category": "Security",
      "en": "Hours during which users of a profile can log in.",
      "fr": "Plages horaires pendant lesquelles les utilisateurs d’un profil peuvent se connecter.",
      "aliases": [
        "login hours",
        "heures de connexion"
      ]
    },
    {
      "term": "Login IP Ranges",
      "full": "Login IP Ranges",
      "category": "Security",
      "en": "IP addresses from which users of a profile are allowed to log in. Outside them, login is denied.",
      "fr": "Adresses IP depuis lesquelles les utilisateurs d’un profil peuvent se connecter. En dehors, la connexion est refusée.",
      "aliases": [
        "Login IP Range",
        "login IP ranges"
      ]
    },
    {
      "term": "Session Settings",
      "full": "Session Settings",
      "category": "Security",
      "en": "Org settings for session timeout, session locking and security levels.",
      "fr": "Réglages de l’org pour l’expiration, le verrouillage et le niveau de sécurité des sessions.",
      "aliases": [
        "session settings"
      ]
    },
    {
      "term": "Freeze",
      "full": "Freeze user",
      "category": "Security",
      "en": "Blocks a user’s login immediately without deactivating them. The license is still used.",
      "fr": "Bloque la connexion d’un utilisateur sans le désactiver. La licence reste utilisée.",
      "aliases": [
        "freeze",
        "frozen",
        "Frozen",
        "gel",
        "gelé"
      ]
    },
    {
      "term": "Login History",
      "full": "Login History",
      "category": "Security",
      "en": "Log of login attempts with time, IP, method and result.",
      "fr": "Journal des tentatives de connexion : heure, IP, méthode et résultat."
    },
    {
      "term": "Field History Tracking",
      "full": "Field History Tracking",
      "category": "Security",
      "en": "Records old and new values when tracked fields change on a record.",
      "fr": "Enregistre l’ancienne et la nouvelle valeur quand un champ suivi change sur un record.",
      "aliases": [
        "field history"
      ]
    },
    {
      "term": "Change Set",
      "full": "Change Set",
      "category": "Security",
      "en": "Moves metadata (not data) between connected orgs, for example from sandbox to production.",
      "fr": "Déplace des métadonnées (pas des données) entre orgs connectées, par exemple de sandbox vers production.",
      "aliases": [
        "Change Sets",
        "change set",
        "change sets"
      ]
    },
    {
      "term": "Partial Copy",
      "full": "Partial Copy sandbox",
      "category": "Security",
      "en": "Sandbox with all metadata plus a sample of data chosen by a sandbox template.",
      "fr": "Sandbox avec toutes les métadonnées et un échantillon de données choisi par template.",
      "aliases": [
        "Partial Copy sandbox"
      ]
    },
    {
      "term": "Full sandbox",
      "full": "Full sandbox",
      "category": "Security",
      "en": "Sandbox that copies all metadata and all data. Longest refresh interval.",
      "fr": "Sandbox qui copie toutes les métadonnées et toutes les données. Rafraîchissement le plus espacé.",
      "aliases": [
        "Full"
      ]
    },
    {
      "term": "Developer sandbox",
      "full": "Developer and Developer Pro sandboxes",
      "category": "Security",
      "en": "Sandboxes with metadata only, no production data. Developer Pro has more storage.",
      "fr": "Sandboxes avec métadonnées seulement, sans données de production. Developer Pro a plus de stockage.",
      "aliases": [
        "Developer Pro",
        "Developer Pro sandbox",
        "Developer"
      ]
    },
    {
      "term": "Corporate Currency",
      "full": "Corporate Currency",
      "category": "Security",
      "en": "In multi-currency orgs, the reference currency used for conversion rates.",
      "fr": "Dans une org multidevise, devise de référence pour les taux de conversion.",
      "aliases": [
        "corporate currency"
      ]
    },
    {
      "term": "Fiscal Year",
      "full": "Fiscal Year",
      "category": "Security",
      "en": "The company’s financial year. Standard (12 months, any start month) or custom (4-4-5 and other patterns).",
      "fr": "Exercice financier de l’entreprise. Standard (12 mois, n’importe quel mois de départ) ou personnalisé (4-4-5…).",
      "aliases": [
        "fiscal year",
        "exercice fiscal"
      ]
    },
    {
      "term": "Locale",
      "full": "Locale",
      "category": "Security",
      "en": "Controls date, time, number and name formats for a user or the org.",
      "fr": "Définit les formats de date, heure, nombres et noms pour un utilisateur ou l’org."
    },
    {
      "term": "Business Hours",
      "full": "Business Hours",
      "category": "Service",
      "en": "Working hours used by escalation rules, entitlements and case timers.",
      "fr": "Heures ouvrées utilisées par les escalades, les entitlements et les minuteurs de cases.",
      "aliases": [
        "business hours",
        "heures ouvrées"
      ]
    },
    {
      "term": "Lookup Relationship",
      "full": "Lookup Relationship",
      "category": "Objects",
      "en": "Loose link between two objects. The child has its own owner and sharing and can exist alone.",
      "fr": "Lien souple entre deux objets. L’enfant a son propre propriétaire et partage, et peut exister seul.",
      "aliases": [
        "Lookup",
        "lookup",
        "lookup relationship"
      ]
    },
    {
      "term": "Master-Detail Relationship",
      "full": "Master-Detail Relationship",
      "category": "Objects",
      "en": "Tight link: the detail inherits the master’s owner and sharing and is deleted with it. Enables roll-ups.",
      "fr": "Lien fort : le détail hérite du propriétaire et du partage du maître et est supprimé avec lui. Permet les roll-ups.",
      "aliases": [
        "Master-Detail",
        "master-detail",
        "Master-detail"
      ]
    },
    {
      "term": "Junction Object",
      "full": "Junction Object",
      "category": "Objects",
      "en": "Custom object with two master-detail fields, used to build a many-to-many relationship.",
      "fr": "Objet personnalisé avec deux master-detail, pour créer une relation plusieurs-à-plusieurs.",
      "aliases": [
        "junction object"
      ]
    },
    {
      "term": "Roll-Up Summary",
      "full": "Roll-Up Summary field",
      "category": "Objects",
      "en": "Field on a master that counts or totals its detail records (COUNT, SUM, MIN, MAX).",
      "fr": "Champ sur le maître qui compte ou totalise ses détails (COUNT, SUM, MIN, MAX).",
      "aliases": [
        "Roll-up summary",
        "roll-up summary",
        "Roll-Up Summary field",
        "roll-up"
      ]
    },
    {
      "term": "Formula",
      "full": "Formula field",
      "category": "Objects",
      "en": "Read-only field calculated on display from other fields, including parent fields.",
      "fr": "Champ en lecture seule calculé à l’affichage à partir d’autres champs, y compris du parent.",
      "aliases": [
        "formula field",
        "Formula field",
        "champ formule"
      ]
    },
    {
      "term": "Validation Rule",
      "full": "Validation Rule",
      "category": "Objects",
      "en": "Formula that blocks a save and shows an error when data is invalid.",
      "fr": "Formule qui bloque l’enregistrement et affiche une erreur quand la donnée est invalide.",
      "aliases": [
        "Validation Rules",
        "validation rule",
        "validation rules"
      ]
    },
    {
      "term": "Picklist",
      "full": "Picklist",
      "category": "Objects",
      "en": "Field with predefined values. A dependent picklist filters its values based on a controlling field.",
      "fr": "Champ à valeurs prédéfinies. Une picklist dépendante filtre ses valeurs selon un champ de contrôle.",
      "aliases": [
        "picklist",
        "Picklists",
        "dependent picklist"
      ]
    },
    {
      "term": "External ID",
      "full": "External ID",
      "category": "Data",
      "en": "Field flagged as an identifier from another system. Used to match records in upserts.",
      "fr": "Champ marqué comme identifiant d’un autre système. Sert à rapprocher les records lors d’un upsert.",
      "aliases": [
        "External IDs",
        "external ID"
      ]
    },
    {
      "term": "Page Layout",
      "full": "Page Layout",
      "category": "Objects",
      "en": "Controls fields, buttons and related lists on a record, assigned by profile and record type.",
      "fr": "Contrôle champs, boutons et listes associées d’un record, assignée par profil et record type.",
      "aliases": [
        "Page Layouts",
        "page layout",
        "page layouts"
      ]
    },
    {
      "term": "Compact Layout",
      "full": "Compact Layout",
      "category": "Objects",
      "en": "Fields shown in the record highlights panel and at the top of records in the mobile app.",
      "fr": "Champs affichés dans le panneau en-tête et en haut des records dans l’app mobile.",
      "aliases": [
        "compact layout"
      ]
    },
    {
      "term": "Lightning Record Page",
      "full": "Lightning Record Page",
      "category": "Objects",
      "en": "Page built in Lightning App Builder. Assigned by org, app, record type and profile.",
      "fr": "Page construite dans Lightning App Builder. Assignée par org, app, record type et profil.",
      "aliases": [
        "Lightning page",
        "Lightning record page",
        "Lightning pages"
      ]
    },
    {
      "term": "Dynamic Forms",
      "full": "Dynamic Forms",
      "category": "Objects",
      "en": "Places fields directly on a Lightning page with their own visibility rules.",
      "fr": "Place les champs directement sur une page Lightning avec leurs propres règles de visibilité."
    },
    {
      "term": "Lightning App Builder",
      "full": "Lightning App Builder",
      "category": "Objects",
      "en": "Drag-and-drop tool to build Lightning pages (record, app and home pages).",
      "fr": "Outil glisser-déposer pour construire des pages Lightning (record, app, accueil)."
    },
    {
      "term": "Schema Builder",
      "full": "Schema Builder",
      "category": "Objects",
      "en": "Visual view of objects and relationships, which can also create objects and fields.",
      "fr": "Vue visuelle des objets et relations, qui permet aussi de créer objets et champs."
    },
    {
      "term": "Business Process",
      "full": "Business Process",
      "category": "Objects",
      "en": "Defines the available Stage, Status or lead status values. Linked to a record type.",
      "fr": "Définit les valeurs disponibles de Stage ou Status. Lié à un record type.",
      "aliases": [
        "business process",
        "Business Processes"
      ]
    },
    {
      "term": "Sales Process",
      "full": "Sales Process",
      "category": "Sales",
      "en": "Business process for Opportunities: the Stage values a record type can use.",
      "fr": "Business process des Opportunities : les valeurs de Stage utilisables par un record type.",
      "aliases": [
        "sales process",
        "Sales Processes"
      ]
    },
    {
      "term": "Support Process",
      "full": "Support Process",
      "category": "Service",
      "en": "Business process for Cases: the Status values a record type can use.",
      "fr": "Business process des Cases : les valeurs de Status utilisables par un record type.",
      "aliases": [
        "support process"
      ]
    },
    {
      "term": "Path",
      "full": "Path",
      "category": "Objects",
      "en": "Visual guide of the stages of a record, with key fields and guidance per stage.",
      "fr": "Guide visuel des étapes d’un record, avec champs clés et conseils par étape."
    },
    {
      "term": "Lightning App",
      "full": "Lightning App",
      "category": "Objects",
      "en": "A set of tabs, items and settings (navigation, utility bar, branding) for a group of users.",
      "fr": "Ensemble d’onglets, éléments et réglages (navigation, barre utilitaire, couleurs) pour un groupe d’utilisateurs."
    },
    {
      "term": "List View",
      "full": "List View",
      "category": "Objects",
      "en": "Filtered list of records of one object, shown as a table, split view or Kanban.",
      "fr": "Liste filtrée de records d’un objet, en tableau, vue scindée ou Kanban.",
      "aliases": [
        "list view",
        "List Views"
      ]
    },
    {
      "term": "Lead Conversion",
      "full": "Lead Conversion",
      "category": "Sales",
      "en": "Turns a qualified lead into an account, a contact and optionally an opportunity.",
      "fr": "Transforme un lead qualifié en compte, contact et, si on veut, opportunité.",
      "aliases": [
        "lead conversion"
      ]
    },
    {
      "term": "Assignment Rule",
      "full": "Assignment Rule",
      "category": "Sales",
      "en": "Routes new leads or cases to a user or queue. Only one active rule per object; entries are read in order.",
      "fr": "Attribue les nouveaux leads ou cases à un utilisateur ou une file. Une seule règle active par objet ; entrées lues dans l’ordre.",
      "aliases": [
        "Assignment Rules",
        "assignment rule",
        "assignment rules",
        "règle d’assignation"
      ]
    },
    {
      "term": "Web-to-Lead",
      "full": "Web-to-Lead",
      "category": "Sales",
      "en": "Website form that creates leads in Salesforce.",
      "fr": "Formulaire web qui crée des leads dans Salesforce."
    },
    {
      "term": "Campaign Member",
      "full": "Campaign Member",
      "category": "Sales",
      "en": "A lead or contact linked to a campaign, with a member status such as Sent or Responded.",
      "fr": "Lead ou contact lié à une campagne, avec un statut comme Sent ou Responded.",
      "aliases": [
        "Campaign Members",
        "campaign member"
      ]
    },
    {
      "term": "Campaign Hierarchy",
      "full": "Campaign Hierarchy",
      "category": "Sales",
      "en": "Parent and child campaigns whose statistics roll up to the parent.",
      "fr": "Campagnes parentes et enfants dont les statistiques remontent vers la parente.",
      "aliases": [
        "campaign hierarchy",
        "hiérarchie de campagnes",
        "campaign hierarchy statistics",
        "parent campaign",
        "parent campaigns",
        "child campaign",
        "child campaigns",
        "campagne parente",
        "campagnes parentes",
        "campagne enfant",
        "campagnes enfants"
      ]
    },
    {
      "term": "Campaign Influence",
      "full": "Campaign Influence",
      "category": "Sales",
      "en": "Links opportunities to the campaigns that helped generate them, for revenue attribution.",
      "fr": "Relie les opportunités aux campagnes qui y ont contribué, pour attribuer le revenu.",
      "aliases": [
        "Customizable Campaign Influence",
        "campaign influence"
      ]
    },
    {
      "term": "Forecast Category",
      "full": "Forecast Category",
      "category": "Sales",
      "en": "Category (Pipeline, Best Case, Commit, Closed) that decides where an opportunity counts in forecasts.",
      "fr": "Catégorie (Pipeline, Best Case, Commit, Closed) qui décide où une opportunité compte dans les prévisions.",
      "aliases": [
        "forecast category"
      ]
    },
    {
      "term": "Collaborative Forecasts",
      "full": "Collaborative Forecasts",
      "category": "Sales",
      "en": "Forecasting tool that rolls up opportunities by period, category and team, with manager adjustments.",
      "fr": "Outil de prévisions qui cumule les opportunités par période, catégorie et équipe, avec ajustements des managers.",
      "aliases": [
        "Collaborative Forecast"
      ]
    },
    {
      "term": "Price Book",
      "full": "Price Book",
      "category": "Sales",
      "en": "List of products with prices. A product needs a standard price before joining a custom price book.",
      "fr": "Liste de produits avec leurs prix. Un produit doit avoir un prix standard avant un price book personnalisé.",
      "aliases": [
        "Price Books",
        "price book",
        "price books"
      ]
    },
    {
      "term": "Quote",
      "full": "Quote",
      "category": "Sales",
      "en": "Price proposal generated from an opportunity’s products. One quote can sync with the opportunity.",
      "fr": "Proposition de prix créée à partir des produits d’une opportunité. Un devis peut se synchroniser avec elle.",
      "aliases": [
        "Quotes"
      ]
    },
    {
      "term": "Opportunity Team",
      "full": "Opportunity Team",
      "category": "Sales",
      "en": "Users who work together on an opportunity, with roles and access levels (Team Selling).",
      "fr": "Utilisateurs qui travaillent ensemble sur une opportunité, avec rôles et niveaux d’accès (Team Selling).",
      "aliases": [
        "Opportunity Teams",
        "Team Selling"
      ]
    },
    {
      "term": "Opportunity Splits",
      "full": "Opportunity Splits",
      "category": "Sales",
      "en": "Shares revenue credit of an opportunity between team members. Requires Team Selling.",
      "fr": "Répartit le crédit de revenu d’une opportunité entre les membres de l’équipe. Exige Team Selling.",
      "aliases": [
        "Opportunity Split",
        "splits"
      ]
    },
    {
      "term": "Account Team",
      "full": "Account Team",
      "category": "Sales",
      "en": "Users who work together on an account, with roles and access levels.",
      "fr": "Utilisateurs qui travaillent ensemble sur un compte, avec rôles et niveaux d’accès.",
      "aliases": [
        "Account Teams"
      ]
    },
    {
      "term": "Escalation Rule",
      "full": "Escalation Rule",
      "category": "Service",
      "en": "Reassigns or notifies when a case stays open too long, counted in business hours.",
      "fr": "Réassigne ou notifie quand un case reste ouvert trop longtemps, compté en heures ouvrées.",
      "aliases": [
        "Escalation Rules",
        "escalation rule",
        "escalation rules",
        "règle d’escalade"
      ]
    },
    {
      "term": "Auto-Response Rule",
      "full": "Auto-Response Rule",
      "category": "Service",
      "en": "Sends an automatic email to the customer when a lead or case is created through web or email.",
      "fr": "Envoie un email automatique au client quand un lead ou case est créé par web ou email.",
      "aliases": [
        "Auto-Response",
        "auto-response",
        "auto-response rule",
        "auto-réponse"
      ]
    },
    {
      "term": "Email-to-Case",
      "full": "Email-to-Case",
      "category": "Service",
      "en": "Creates cases from emails. On-Demand Email-to-Case needs no software behind the firewall.",
      "fr": "Crée des cases à partir d’emails. La version On-Demand ne demande aucun logiciel derrière le pare-feu.",
      "aliases": [
        "On-Demand Email-to-Case"
      ]
    },
    {
      "term": "Web-to-Case",
      "full": "Web-to-Case",
      "category": "Service",
      "en": "Website form that creates cases in Salesforce.",
      "fr": "Formulaire web qui crée des cases dans Salesforce."
    },
    {
      "term": "Entitlement",
      "full": "Entitlement",
      "category": "Service",
      "en": "Defines the support a customer is entitled to, often with an entitlement process and milestones.",
      "fr": "Définit le support auquel un client a droit, souvent avec un entitlement process et des milestones.",
      "aliases": [
        "Entitlements",
        "entitlement",
        "entitlements"
      ]
    },
    {
      "term": "Milestone",
      "full": "Milestone",
      "category": "Service",
      "en": "Required step with a time limit in an entitlement process, such as First Response.",
      "fr": "Étape obligatoire avec délai dans un entitlement process, comme First Response.",
      "aliases": [
        "Milestones",
        "milestone",
        "milestones"
      ]
    },
    {
      "term": "Omni-Channel",
      "full": "Omni-Channel",
      "category": "Service",
      "en": "Routes work to available agents based on presence status and capacity.",
      "fr": "Route le travail vers les agents disponibles selon leur statut et leur capacité."
    },
    {
      "term": "Knowledge",
      "full": "Salesforce Knowledge",
      "category": "Service",
      "en": "Knowledge base of articles, published to channels (internal, customer, partner, public).",
      "fr": "Base d’articles, publiés sur des canaux (interne, client, partenaire, public).",
      "aliases": [
        "Lightning Knowledge",
        "Knowledge article"
      ]
    },
    {
      "term": "Case Team",
      "full": "Case Team",
      "category": "Service",
      "en": "Group of users with predefined roles who collaborate on a case.",
      "fr": "Groupe d’utilisateurs avec des rôles prédéfinis qui collaborent sur un case.",
      "aliases": [
        "Case Teams"
      ]
    },
    {
      "term": "Macro",
      "full": "Macro",
      "category": "Service",
      "en": "Recorded set of actions that an agent runs in one click on a case.",
      "fr": "Suite d’actions enregistrée que l’agent lance en un clic sur un case.",
      "aliases": [
        "Macros"
      ]
    },
    {
      "term": "Experience Cloud",
      "full": "Experience Cloud",
      "category": "Service",
      "en": "Builds sites and portals for customers and partners.",
      "fr": "Crée des sites et portails pour clients et partenaires.",
      "aliases": [
        "Experience Cloud site"
      ]
    },
    {
      "term": "Chatter",
      "full": "Chatter",
      "category": "Productivity",
      "en": "Salesforce’s collaboration feed: posts, groups, follows and record feeds.",
      "fr": "Fil de collaboration de Salesforce : posts, groupes, abonnements et fils de records."
    },
    {
      "term": "Shared Activities",
      "full": "Shared Activities",
      "category": "Productivity",
      "en": "Lets one task or event relate to several contacts (up to 50).",
      "fr": "Permet de lier une tâche ou un événement à plusieurs contacts (jusqu’à 50)."
    },
    {
      "term": "Briefcase Builder",
      "full": "Briefcase Builder",
      "category": "Productivity",
      "en": "Selects records to make available offline in the Salesforce mobile app.",
      "fr": "Sélectionne les records disponibles hors ligne dans l’app mobile Salesforce.",
      "aliases": [
        "Briefcase"
      ]
    },
    {
      "term": "AppExchange",
      "full": "AppExchange",
      "category": "Productivity",
      "en": "Salesforce marketplace of apps and components to install in an org.",
      "fr": "Marketplace Salesforce d’apps et composants à installer dans une org."
    },
    {
      "term": "Managed Package",
      "full": "Managed Package",
      "category": "Productivity",
      "en": "Upgradeable package whose code and many components are locked by the publisher.",
      "fr": "Package évolutif dont le code et de nombreux composants sont verrouillés par l’éditeur.",
      "aliases": [
        "managed package",
        "Managed Packages"
      ]
    },
    {
      "term": "Unmanaged Package",
      "full": "Unmanaged Package",
      "category": "Productivity",
      "en": "Package copied into the org as editable components, with no upgrades from the publisher.",
      "fr": "Package copié dans l’org en composants modifiables, sans mise à jour de l’éditeur.",
      "aliases": [
        "unmanaged package"
      ]
    },
    {
      "term": "Slack",
      "full": "Slack",
      "category": "Productivity",
      "en": "Messaging platform that connects to Salesforce for alerts, records and Flow actions.",
      "fr": "Messagerie connectable à Salesforce pour alertes, records et actions Flow."
    },
    {
      "term": "Data Import Wizard",
      "full": "Data Import Wizard",
      "category": "Data",
      "en": "Guided browser import for up to 50,000 records of supported objects (not Opportunities or Cases).",
      "fr": "Import guidé dans le navigateur, jusqu’à 50 000 records, objets supportés seulement (pas Opportunity ni Case)."
    },
    {
      "term": "Data Loader",
      "full": "Data Loader",
      "category": "Data",
      "en": "Desktop tool for large imports, updates, upserts, deletes and exports, scriptable from the command line.",
      "fr": "Outil de bureau pour gros imports, mises à jour, upserts, suppressions et exports, automatisable en ligne de commande."
    },
    {
      "term": "Duplicate Rule",
      "full": "Duplicate Rule",
      "category": "Data",
      "en": "Decides what happens when a matching rule finds a duplicate: allow, alert or block.",
      "fr": "Décide quoi faire quand une matching rule trouve un doublon : autoriser, alerter ou bloquer.",
      "aliases": [
        "Duplicate Rules",
        "duplicate rule",
        "duplicate rules"
      ]
    },
    {
      "term": "Matching Rule",
      "full": "Matching Rule",
      "category": "Data",
      "en": "Defines how records are compared to detect duplicates (exact or fuzzy).",
      "fr": "Définit comment comparer les records pour détecter des doublons (exact ou approximatif).",
      "aliases": [
        "Matching Rules",
        "matching rule"
      ]
    },
    {
      "term": "Data Export Service",
      "full": "Data Export Service",
      "category": "Data",
      "en": "Built-in weekly or monthly export of data as CSV files, available for 48 hours.",
      "fr": "Export intégré hebdomadaire ou mensuel des données en CSV, disponible 48 heures.",
      "aliases": [
        "Data Export",
        "data export"
      ]
    },
    {
      "term": "Mass Transfer",
      "full": "Mass Transfer Records",
      "category": "Data",
      "en": "Setup tool that changes the owner of many records at once.",
      "fr": "Outil Setup qui change le propriétaire de nombreux records à la fois.",
      "aliases": [
        "mass transfer",
        "Mass Transfer Accounts"
      ]
    },
    {
      "term": "Recycle Bin",
      "full": "Recycle Bin",
      "category": "Data",
      "en": "Keeps deleted records for 15 days so they can be restored.",
      "fr": "Conserve les records supprimés 15 jours pour pouvoir les restaurer.",
      "aliases": [
        "recycle bin",
        "corbeille"
      ]
    },
    {
      "term": "Hard Delete",
      "full": "Hard Delete",
      "category": "Data",
      "en": "Data Loader delete that bypasses the Recycle Bin. Records cannot be restored.",
      "fr": "Suppression Data Loader qui contourne la corbeille. Records non restaurables.",
      "aliases": [
        "hard delete"
      ]
    },
    {
      "term": "Report Type",
      "full": "Report Type",
      "category": "Analytics",
      "en": "Defines which objects and fields a report can use. Custom report types can include \"with or without\" related records.",
      "fr": "Définit les objets et champs utilisables dans un rapport. Les custom report types gèrent le « avec ou sans » records liés.",
      "aliases": [
        "Report Types",
        "report type",
        "Custom Report Type",
        "custom report type"
      ]
    },
    {
      "term": "Cross Filter",
      "full": "Cross Filter",
      "category": "Analytics",
      "en": "Report filter on related records: parents with or without certain children.",
      "fr": "Filtre de rapport sur les records liés : parents avec ou sans certains enfants.",
      "aliases": [
        "cross filter"
      ]
    },
    {
      "term": "Bucket Field",
      "full": "Bucket Field",
      "category": "Analytics",
      "en": "Groups report values into categories without creating a field on the object.",
      "fr": "Regroupe des valeurs de rapport en catégories sans créer de champ sur l’objet.",
      "aliases": [
        "Bucket",
        "bucket field",
        "bucket"
      ]
    },
    {
      "term": "Joined Report",
      "full": "Joined Report",
      "category": "Analytics",
      "en": "Report made of several blocks, each with its own report type and filters.",
      "fr": "Rapport fait de plusieurs blocs, chacun avec son report type et ses filtres.",
      "aliases": [
        "joined report"
      ]
    },
    {
      "term": "Dynamic Dashboard",
      "full": "Dynamic Dashboard",
      "category": "Analytics",
      "en": "Dashboard that runs as the viewer, so each person sees only their data. Cannot be scheduled.",
      "fr": "Dashboard exécuté en tant que lecteur : chacun ne voit que ses données. Pas de planification.",
      "aliases": [
        "dynamic dashboard"
      ]
    },
    {
      "term": "Reporting Snapshot",
      "full": "Reporting Snapshot",
      "category": "Analytics",
      "en": "Saves a report’s results into a custom object on a schedule to build history.",
      "fr": "Enregistre les résultats d’un rapport dans un objet selon un planning, pour construire un historique.",
      "aliases": [
        "reporting snapshot"
      ]
    },
    {
      "term": "Record-Triggered Flow",
      "full": "Record-Triggered Flow",
      "category": "Automation",
      "en": "Flow that runs when a record is created, updated or deleted. Before-save is fastest for same-record updates.",
      "fr": "Flow qui s’exécute à la création, modification ou suppression d’un record. Le before-save est le plus rapide pour le même record.",
      "aliases": [
        "record-triggered flow",
        "Record-triggered flow",
        "before-save",
        "after-save"
      ]
    },
    {
      "term": "Screen Flow",
      "full": "Screen Flow",
      "category": "Automation",
      "en": "Flow with screens that guides a user, launched from a page, a quick action or a button.",
      "fr": "Flow avec écrans qui guide un utilisateur, lancé depuis une page, une quick action ou un bouton.",
      "aliases": [
        "screen flow",
        "Screen Flows"
      ]
    },
    {
      "term": "Schedule-Triggered Flow",
      "full": "Schedule-Triggered Flow",
      "category": "Automation",
      "en": "Flow that runs once, daily or weekly on records matching filters.",
      "fr": "Flow qui s’exécute une fois, chaque jour ou semaine, sur les records filtrés.",
      "aliases": [
        "schedule-triggered flow",
        "Schedule-triggered flow"
      ]
    },
    {
      "term": "Scheduled Path",
      "full": "Scheduled Path",
      "category": "Automation",
      "en": "Part of a record-triggered flow that runs later, relative to a date or the trigger time.",
      "fr": "Partie d’un record-triggered flow exécutée plus tard, par rapport à une date ou au déclenchement.",
      "aliases": [
        "scheduled path",
        "Scheduled Paths"
      ]
    },
    {
      "term": "Autolaunched Flow",
      "full": "Autolaunched Flow",
      "category": "Automation",
      "en": "Flow without screens, called by other flows, Apex, processes or agents.",
      "fr": "Flow sans écran, appelé par d’autres flows, de l’Apex ou des agents.",
      "aliases": [
        "autolaunched flow",
        "Autolaunched"
      ]
    },
    {
      "term": "Subflow",
      "full": "Subflow",
      "category": "Automation",
      "en": "A flow called from another flow to reuse logic.",
      "fr": "Flow appelé depuis un autre flow pour réutiliser une logique.",
      "aliases": [
        "subflow"
      ]
    },
    {
      "term": "Fault Path",
      "full": "Fault Path",
      "category": "Automation",
      "en": "Connector that handles an element’s error in a flow, for example to log or email it.",
      "fr": "Connecteur qui gère l’erreur d’un élément de flow, par exemple pour l’enregistrer ou l’envoyer.",
      "aliases": [
        "fault path",
        "Fault"
      ]
    },
    {
      "term": "Approval Process",
      "full": "Approval Process",
      "category": "Automation",
      "en": "Routes a record to approvers in steps, can lock it and run actions on approval or rejection.",
      "fr": "Fait valider un record par étapes, peut le verrouiller et lancer des actions à l’approbation ou au rejet.",
      "aliases": [
        "Approval Processes",
        "approval process"
      ]
    },
    {
      "term": "Order of Execution",
      "full": "Order of Execution",
      "category": "Automation",
      "en": "The sequence Salesforce follows on save: before-save flows, triggers, validation rules, save, after-save automation.",
      "fr": "Ordre suivi à l’enregistrement : flows before-save, triggers, validation rules, sauvegarde, automatisations after-save.",
      "aliases": [
        "order of execution"
      ]
    },
    {
      "term": "Workflow Rule",
      "full": "Workflow Rule",
      "category": "Automation",
      "en": "Retired automation tool replaced by Flow.",
      "fr": "Ancien outil d’automatisation retiré, remplacé par Flow.",
      "aliases": [
        "Workflow Rules",
        "workflow rules",
        "Process Builder"
      ]
    },
    {
      "term": "Migrate to Flow",
      "full": "Migrate to Flow",
      "category": "Automation",
      "en": "Setup tool that converts workflow rules and processes into flows.",
      "fr": "Outil Setup qui convertit workflow rules et processus en flows."
    },
    {
      "term": "Agentforce",
      "full": "Agentforce",
      "category": "Agentforce",
      "en": "Salesforce platform for AI agents that reason and take actions on data.",
      "fr": "Plateforme Salesforce d’agents IA qui raisonnent et agissent sur les données."
    },
    {
      "term": "Agent Builder",
      "full": "Agent Builder",
      "category": "Agentforce",
      "en": "Tool to configure an agent: its topics, instructions and actions.",
      "fr": "Outil pour configurer un agent : topics, instructions et actions."
    },
    {
      "term": "Topic",
      "full": "Agent topic",
      "category": "Agentforce",
      "en": "Group of instructions and actions for one kind of request an agent handles.",
      "fr": "Groupe d’instructions et d’actions pour un type de demande que l’agent traite.",
      "aliases": [
        "Topics"
      ]
    },
    {
      "term": "Agent Action",
      "full": "Agent Action",
      "category": "Agentforce",
      "en": "Task an agent can run: a flow, Apex or a prompt template.",
      "fr": "Tâche qu’un agent peut exécuter : un flow, de l’Apex ou un prompt template.",
      "aliases": [
        "agent action",
        "Agent Actions"
      ]
    },
    {
      "term": "Prompt Template",
      "full": "Prompt Template",
      "category": "Agentforce",
      "en": "Reusable prompt built in Prompt Builder, grounded with Salesforce data.",
      "fr": "Prompt réutilisable créé dans Prompt Builder, ancré dans les données Salesforce.",
      "aliases": [
        "Prompt Builder",
        "prompt template",
        "Prompt Templates"
      ]
    },
    {
      "term": "Field Generation",
      "full": "Field Generation template",
      "category": "Agentforce",
      "en": "Prompt template linked to a field that fills it with generated text.",
      "fr": "Prompt template lié à un champ, qu’il remplit avec du texte généré."
    },
    {
      "term": "Einstein Trust Layer",
      "full": "Einstein Trust Layer",
      "category": "Agentforce",
      "en": "Security layer for generative AI: data masking, zero data retention, toxicity checks, audit trail.",
      "fr": "Couche de sécurité pour l’IA générative : masquage, zéro rétention, contrôle de toxicité, audit.",
      "aliases": [
        "Trust Layer"
      ]
    },
    {
      "term": "Testing Center",
      "full": "Agentforce Testing Center",
      "category": "Agentforce",
      "en": "Runs batches of test utterances against an agent and compares expected and actual results.",
      "fr": "Lance des lots de phrases de test sur un agent et compare résultats attendus et obtenus."
    },
    {
      "term": "Flex",
      "full": "Flex prompt template",
      "category": "Agentforce",
      "en": "Prompt template type for any use case not covered by the others. You define up to 5 inputs (records or text) and call it from a flow, Apex or an agent action.",
      "fr": "Type de prompt template pour tout cas non couvert par les autres. On définit jusqu’à 5 entrées (records ou texte) et on l’appelle depuis un flow, de l’Apex ou une action d’agent.",
      "aliases": [
        "Flex template",
        "Flex prompt template"
      ]
    },
    {
      "term": "Sales Email",
      "full": "Sales Email prompt template",
      "category": "Agentforce",
      "en": "Prompt template type that drafts a personalized email to a contact or lead, launched from the email composer.",
      "fr": "Type de prompt template qui rédige un email personnalisé pour un contact ou un lead, lancé depuis l’éditeur d’email.",
      "aliases": [
        "Sales Email template"
      ]
    },
    {
      "term": "Record Summary",
      "full": "Record Summary prompt template",
      "category": "Agentforce",
      "en": "Prompt template type that summarizes a record, used by the Summarize Record action of agents.",
      "fr": "Type de prompt template qui résume un record, utilisé par l’action Summarize Record des agents."
    },
    {
      "term": "Historical Trend Reporting",
      "full": "Historical Trend Reporting",
      "category": "Analytics",
      "en": "Reports how selected field values of Opportunities, Cases, Forecasts or custom objects changed over the last 3 months, without building snapshots.",
      "fr": "Montre comment certains champs des Opportunities, Cases, Forecasts ou objets personnalisés ont évolué sur les 3 derniers mois, sans créer de snapshot.",
      "aliases": [
        "historical trend reporting",
        "Historical Trending"
      ]
    },
    {
      "term": "Advanced Currency Management",
      "full": "Advanced Currency Management",
      "category": "Security",
      "en": "Adds dated exchange rates: opportunities use the rate valid on their Close Date.",
      "fr": "Ajoute des taux de change datés : les opportunités utilisent le taux valable à leur Close Date.",
      "aliases": [
        "dated exchange rates",
        "taux de change datés"
      ]
    },
    {
      "term": "Delegated Administration",
      "full": "Delegated Administration",
      "category": "Security",
      "en": "Lets chosen users manage users of specific roles and assign only listed profiles, without full admin rights.",
      "fr": "Permet à certains utilisateurs de gérer ceux de rôles précis et d’attribuer seulement des profils listés, sans droits admin complets.",
      "aliases": [
        "delegated administration",
        "administration déléguée"
      ]
    },
    {
      "term": "Implicit sharing",
      "full": "Implicit sharing",
      "category": "Security",
      "en": "Automatic access Salesforce adds: owners of Opportunities, Cases or Contacts can read the parent Account.",
      "fr": "Accès ajouté automatiquement : les propriétaires d’Opportunities, Cases ou Contacts peuvent lire le compte parent.",
      "aliases": [
        "implicit sharing",
        "implicit parent sharing",
        "partage implicite"
      ]
    },
    {
      "term": "Field Audit Trail",
      "full": "Field Audit Trail",
      "category": "Security",
      "en": "Shield add-on that keeps field history up to 10 years with a retention policy.",
      "fr": "Option Shield qui garde l’historique des champs jusqu’à 10 ans avec une politique de rétention."
    },
    {
      "term": "Password Policies",
      "full": "Password Policies",
      "category": "Security",
      "en": "Rules for password expiry, length and lockout. Set for the org, or on a profile to override it.",
      "fr": "Règles d’expiration, de longueur et de verrouillage des mots de passe. Pour l’org, ou sur un profil pour la remplacer.",
      "aliases": [
        "password policies",
        "règles de mot de passe"
      ]
    },
    {
      "term": "Cross-object formula",
      "full": "Cross-object formula",
      "category": "Objects",
      "en": "Formula that reads fields of parent records, up to 10 relationships away.",
      "fr": "Formule qui lit les champs des records parents, jusqu’à 10 relations de distance.",
      "aliases": [
        "cross-object formulas",
        "formule inter-objets",
        "formules inter-objets"
      ]
    },
    {
      "term": "Dynamic Related List",
      "full": "Dynamic Related List - Single",
      "category": "Objects",
      "en": "Lightning component showing one related list with its own filters, fields and sort order.",
      "fr": "Composant Lightning qui affiche une liste associée avec ses propres filtres, champs et tri.",
      "aliases": [
        "Dynamic Related List - Single"
      ]
    },
    {
      "term": "Utility bar",
      "full": "Utility bar",
      "category": "Objects",
      "en": "Bar at the bottom of every page of a Lightning app, with tools such as Notes, Recent Items or a flow.",
      "fr": "Barre en bas de chaque page d’une app Lightning, avec des outils comme Notes, éléments récents ou un flow.",
      "aliases": [
        "utility bar",
        "barre utilitaire"
      ]
    },
    {
      "term": "Allow Activities",
      "full": "Allow Activities",
      "category": "Objects",
      "en": "Custom object setting that enables tasks and events on its records.",
      "fr": "Réglage d’objet personnalisé qui active tâches et événements sur ses records."
    },
    {
      "term": "Self-relationship",
      "full": "Self-relationship",
      "category": "Objects",
      "en": "Lookup from an object to the same object, for example an employee’s mentor.",
      "fr": "Lookup d’un objet vers lui-même, par exemple le mentor d’un employé.",
      "aliases": [
        "self lookup",
        "lookup vers soi-même"
      ]
    },
    {
      "term": "Big Deal Alert",
      "full": "Big Deal Alert",
      "category": "Sales",
      "en": "Email sent when an opportunity reaches set Amount and Probability thresholds. One per org.",
      "fr": "Email envoyé quand une opportunité atteint des seuils d’Amount et de Probability. Une seule par org.",
      "aliases": [
        "Big Deal Alerts"
      ]
    },
    {
      "term": "Contacts to Multiple Accounts",
      "full": "Contacts to Multiple Accounts",
      "category": "Sales",
      "en": "Lets one Contact relate to several Accounts: one primary, others indirect.",
      "fr": "Permet de lier un Contact à plusieurs Accounts : un principal, les autres indirects."
    },
    {
      "term": "Forecast adjustment",
      "full": "Forecast adjustment",
      "category": "Sales",
      "en": "Change a manager makes to a forecast amount without editing the opportunities.",
      "fr": "Modification qu’un manager fait sur une prévision sans toucher aux opportunités.",
      "aliases": [
        "manager adjustments",
        "ajustements des managers"
      ]
    },
    {
      "term": "Campaign Member Status",
      "full": "Campaign Member Status",
      "category": "Sales",
      "en": "Status of a campaign member (Sent, Attended…). Statuses marked Responded count as responses.",
      "fr": "Statut d’un membre de campagne (Sent, Attended…). Ceux cochés Responded comptent comme réponses.",
      "aliases": [
        "member status",
        "statut de membre"
      ]
    },
    {
      "term": "Default Case Owner",
      "full": "Default Case Owner",
      "category": "Service",
      "en": "Owner given to Cases that no assignment rule assigns, set in Support Settings.",
      "fr": "Propriétaire des Cases qu’aucune règle n’attribue, défini dans Support Settings."
    },
    {
      "term": "Merge Cases",
      "full": "Merge Cases",
      "category": "Service",
      "en": "Combines up to three Cases into one and keeps their emails, comments and attachments.",
      "fr": "Fusionne jusqu’à trois Cases en un seul et garde emails, commentaires et pièces jointes.",
      "aliases": [
        "fusionner les Cases"
      ]
    },
    {
      "term": "Console app",
      "full": "Lightning console app",
      "category": "Service",
      "en": "App that opens records in tabs and related records in subtabs, for agents working many Cases.",
      "fr": "App qui ouvre les records en onglets et les records liés en sous-onglets, pour les agents.",
      "aliases": [
        "console navigation",
        "mode console",
        "Service Console"
      ]
    },
    {
      "term": "Quick Text",
      "full": "Quick Text",
      "category": "Service",
      "en": "Prepared message an agent inserts into an email or field.",
      "fr": "Message préparé que l’agent insère dans un email ou un champ."
    },
    {
      "term": "Einstein Activity Capture",
      "full": "Einstein Activity Capture",
      "category": "Productivity",
      "en": "Syncs emails and events from Google or Microsoft and shows them on related records automatically.",
      "fr": "Synchronise emails et événements Google ou Microsoft et les affiche automatiquement sur les records liés."
    },
    {
      "term": "Feed tracking",
      "full": "Feed tracking",
      "category": "Productivity",
      "en": "Posts changes of chosen fields to the record’s Chatter feed (up to 20 fields per object).",
      "fr": "Publie les changements de champs choisis dans le fil Chatter du record (jusqu’à 20 par objet).",
      "aliases": [
        "feed tracking"
      ]
    },
    {
      "term": "Object-specific action",
      "full": "Object-specific action",
      "category": "Productivity",
      "en": "Action tied to an object, which can create a linked record with prefilled fields.",
      "fr": "Action liée à un objet, qui peut créer un record lié avec des champs préremplis.",
      "aliases": [
        "object-specific action",
        "action propre à l’objet"
      ]
    },
    {
      "term": "Form factor",
      "full": "App form factor",
      "category": "Productivity",
      "en": "Setting of a Lightning app: Desktop, Phone or both. Decides if the app is in the mobile app.",
      "fr": "Réglage d’une app Lightning : Desktop, Phone ou les deux. Décide si l’app est dans l’app mobile.",
      "aliases": [
        "form factor",
        "format de l’app"
      ]
    },
    {
      "term": "Install for Admins Only",
      "full": "Install for Admins Only",
      "category": "Productivity",
      "en": "Package install option that gives access to administrators only at first.",
      "fr": "Option d’installation de package qui donne d’abord l’accès aux seuls administrateurs."
    },
    {
      "term": "Bulk API",
      "full": "Bulk API",
      "category": "Data",
      "en": "API that loads or deletes large volumes asynchronously in large batches. Data Loader can use it.",
      "fr": "API qui charge ou supprime de gros volumes en asynchrone par grands lots. Data Loader peut l’utiliser."
    },
    {
      "term": "Duplicate job",
      "full": "Duplicate job",
      "category": "Data",
      "en": "Scans existing records with a matching rule and lists duplicate sets.",
      "fr": "Analyse les records existants avec une matching rule et liste les groupes de doublons.",
      "aliases": [
        "duplicate jobs",
        "Duplicate jobs"
      ]
    },
    {
      "term": "State and Country/Territory Picklists",
      "full": "State and Country/Territory Picklists",
      "category": "Data",
      "en": "Standard picklists for states and countries in address fields.",
      "fr": "Picklists standard des pays et états dans les champs d’adresse."
    },
    {
      "term": "Row-level formula",
      "full": "Row-level formula",
      "category": "Analytics",
      "en": "Report formula calculated on each row, without creating a field. One per report.",
      "fr": "Formule de rapport calculée sur chaque ligne, sans créer de champ. Une par rapport.",
      "aliases": [
        "row-level formula",
        "formule au niveau des lignes"
      ]
    },
    {
      "term": "Summary formula",
      "full": "Summary formula",
      "category": "Analytics",
      "en": "Report formula calculated on grouped totals, for example a win rate per group.",
      "fr": "Formule de rapport calculée sur les totaux de regroupement, comme un taux de gain par groupe.",
      "aliases": [
        "summary formula",
        "summary formulas"
      ]
    },
    {
      "term": "Gauge",
      "full": "Gauge component",
      "category": "Analytics",
      "en": "Dashboard component showing one value against a target, with colored ranges.",
      "fr": "Composant de dashboard qui montre une valeur face à un objectif, avec des zones de couleur.",
      "aliases": [
        "gauge",
        "jauge"
      ]
    },
    {
      "term": "Report Chart",
      "full": "Report Chart component",
      "category": "Analytics",
      "en": "Lightning component that shows a report chart on a page, filterable by the record displayed.",
      "fr": "Composant Lightning qui affiche le graphique d’un rapport, filtrable par le record affiché."
    },
    {
      "term": "Loop",
      "full": "Loop element",
      "category": "Automation",
      "en": "Flow element that goes through a collection one item at a time.",
      "fr": "Élément de flow qui parcourt une collection élément par élément."
    },
    {
      "term": "$Record__Prior",
      "full": "$Record__Prior",
      "category": "Automation",
      "en": "Flow variable with the record’s values before the update that triggered the flow.",
      "fr": "Variable de flow avec les valeurs du record avant la mise à jour qui a déclenché le flow."
    },
    {
      "term": "Platform Event",
      "full": "Platform Event",
      "category": "Automation",
      "en": "Message published by Salesforce or an external system. A platform event-triggered flow can react to it.",
      "fr": "Message publié par Salesforce ou un système externe. Un platform event-triggered flow peut y réagir.",
      "aliases": [
        "platform event",
        "platform event-triggered flow",
        "Platform event-triggered flow"
      ]
    },
    {
      "term": "Run Asynchronously",
      "full": "Run Asynchronously path",
      "category": "Automation",
      "en": "After-save flow path that runs after the transaction is committed, required for external callouts.",
      "fr": "Chemin d’un flow after-save exécuté après la validation, obligatoire pour les appels externes."
    },
    {
      "term": "Flow Trigger Explorer",
      "full": "Flow Trigger Explorer",
      "category": "Automation",
      "en": "Shows the record-triggered flows of an object by trigger and in execution order.",
      "fr": "Montre les record-triggered flows d’un objet par déclencheur et dans l’ordre d’exécution."
    },
    {
      "term": "Agentforce Service Agent",
      "full": "Agentforce Service Agent",
      "category": "Agentforce",
      "en": "Agent that talks with customers on channels such as web messaging, with handoff to a human.",
      "fr": "Agent qui discute avec les clients sur des canaux comme la messagerie web, avec passage à un humain.",
      "aliases": [
        "Service Agent"
      ]
    },
    {
      "term": "Messaging for In-App and Web",
      "full": "Messaging for In-App and Web",
      "category": "Agentforce",
      "en": "Channel that adds a chat window to a website or app, used to deploy service agents.",
      "fr": "Canal qui ajoute une fenêtre de discussion à un site ou une app, pour déployer les agents de service."
    },
    {
      "term": "Prompt Template User",
      "full": "Prompt Template User permission set",
      "category": "Agentforce",
      "en": "Permission set that lets users run prompt templates.",
      "fr": "Permission set qui permet aux utilisateurs d’exécuter les prompt templates."
    },
    {
      "term": "Agent user",
      "full": "Agent user",
      "category": "Agentforce",
      "en": "User identity an agent runs as. Its permissions decide which data and actions the agent can reach.",
      "fr": "Identité sous laquelle un agent s’exécute. Ses permissions décident des données et actions accessibles.",
      "aliases": [
        "agent user",
        "Einstein Agent User"
      ]
    },
    {
      "term": "Data Cloud",
      "full": "Data Cloud",
      "category": "Agentforce",
      "en": "Salesforce data platform. Stores, among others, generative AI audit and feedback data.",
      "fr": "Plateforme de données Salesforce. Stocke notamment les données d’audit et de feedback de l’IA générative."
    },
    {
      "term": "Holiday",
      "full": "Holiday",
      "category": "Security",
      "en": "Day linked to business hours when the company is closed. Escalation and entitlement timers skip it.",
      "fr": "Jour rattaché aux heures ouvrées où l’entreprise est fermée. Les escalades et entitlements le sautent.",
      "aliases": [
        "holiday",
        "jour férié"
      ]
    },
    {
      "term": "Salesforce Platform license",
      "full": "Salesforce Platform license",
      "category": "Security",
      "en": "User license for custom apps plus core objects like Accounts and Contacts, without CRM objects such as Opportunities or Leads.",
      "fr": "Licence pour les apps personnalisées et des objets de base comme Accounts et Contacts, sans objets CRM comme Opportunities ou Leads.",
      "aliases": [
        "Salesforce Platform",
        "Platform license",
        "licence Salesforce Platform"
      ]
    },
    {
      "term": "Chatter Free",
      "full": "Chatter Free license",
      "category": "Security",
      "en": "Free license for employees who only use Chatter, with no access to CRM or custom records.",
      "fr": "Licence gratuite pour les employés qui n’utilisent que Chatter, sans accès aux records CRM ou personnalisés."
    },
    {
      "term": "Customer Community",
      "full": "Customer Community license",
      "category": "Security",
      "en": "License for external customers on an Experience Cloud site, for example to manage their own Cases.",
      "fr": "Licence pour des clients externes sur un site Experience Cloud, par exemple pour gérer leurs Cases.",
      "aliases": [
        "Customer Community licenses"
      ]
    },
    {
      "term": "Restriction rule",
      "full": "Restriction rule",
      "category": "Security",
      "en": "Narrows which records a set of users can see, even when the OWD or sharing gives more access.",
      "fr": "Réduit les records visibles pour un groupe d’utilisateurs, même si l’OWD ou le partage en donne plus.",
      "aliases": [
        "restriction rule",
        "restriction rules"
      ]
    },
    {
      "term": "Permission set expiration",
      "full": "Permission set assignment expiration",
      "category": "Security",
      "en": "End date on a permission set or group assignment, after which access is removed automatically.",
      "fr": "Date de fin d’une attribution de permission set ou de groupe, après laquelle l’accès est retiré.",
      "aliases": [
        "expiration date",
        "date d’expiration"
      ]
    },
    {
      "term": "Single sign-on",
      "full": "Single sign-on (SSO)",
      "category": "Security",
      "en": "Login through the company identity provider instead of a Salesforce password.",
      "fr": "Connexion via le fournisseur d’identité de l’entreprise au lieu d’un mot de passe Salesforce.",
      "aliases": [
        "SSO",
        "single sign-on",
        "authentification unique"
      ]
    },
    {
      "term": "Log in as",
      "full": "Log in as another user",
      "category": "Security",
      "en": "Lets an admin use Salesforce as a user to reproduce an issue. Needs granted access or an org setting; logged in Setup Audit Trail.",
      "fr": "Permet à un admin d’utiliser Salesforce en tant qu’un utilisateur. Exige un accès accordé ou un réglage ; tracé dans Setup Audit Trail.",
      "aliases": [
        "Log in as",
        "login access"
      ]
    },
    {
      "term": "Delegated approver",
      "full": "Delegated approver",
      "category": "Automation",
      "en": "User set on a user record to receive and act on that user’s approval requests.",
      "fr": "Utilisateur défini sur un record utilisateur pour recevoir et traiter ses demandes d’approbation.",
      "aliases": [
        "Delegated Approver",
        "approbateur délégué"
      ]
    },
    {
      "term": "Text (Encrypted)",
      "full": "Encrypted text field",
      "category": "Objects",
      "en": "Text field stored encrypted and shown with a mask. Only users with View Encrypted Data see the full value.",
      "fr": "Champ texte chiffré affiché avec un masque. Seuls ceux qui ont View Encrypted Data voient la valeur complète.",
      "aliases": [
        "View Encrypted Data"
      ]
    },
    {
      "term": "Global value set",
      "full": "Global value set",
      "category": "Objects",
      "en": "One list of picklist values shared by picklists on any object. Those picklists are always restricted.",
      "fr": "Liste de valeurs partagée par des picklists de n’importe quel objet. Ces picklists sont toujours restreintes.",
      "aliases": [
        "global value set",
        "global value sets"
      ]
    },
    {
      "term": "Custom object tab",
      "full": "Custom object tab",
      "category": "Objects",
      "en": "Tab that lets users reach a custom object from the App Launcher and app navigation.",
      "fr": "Onglet qui permet d’atteindre un objet personnalisé depuis l’App Launcher et la navigation.",
      "aliases": [
        "custom object tab"
      ]
    },
    {
      "term": "Require Validation for Converted Leads",
      "full": "Require Validation for Converted Leads",
      "category": "Sales",
      "en": "Lead setting that makes conversion respect the validation rules of the records it creates.",
      "fr": "Réglage de Lead qui fait respecter à la conversion les validation rules des records créés."
    },
    {
      "term": "Primary Campaign Source",
      "full": "Primary Campaign Source",
      "category": "Sales",
      "en": "Opportunity field naming the campaign that gets credit when campaign influence models are not used.",
      "fr": "Champ d’Opportunity qui désigne la campagne créditée quand les modèles d’influence ne sont pas utilisés."
    },
    {
      "term": "Opportunity History",
      "full": "Opportunity History",
      "category": "Sales",
      "en": "Automatic history of an opportunity’s stage, amount, probability and close date changes.",
      "fr": "Historique automatique des changements d’étape, montant, probabilité et date d’une opportunité."
    },
    {
      "term": "Kanban",
      "full": "Kanban view",
      "category": "Productivity",
      "en": "List view shown as cards in columns by a picklist; dragging a card updates the field.",
      "fr": "List view affichée en cartes, en colonnes selon une picklist ; déplacer une carte met à jour le champ."
    },
    {
      "term": "Skills-based routing",
      "full": "Skills-based routing",
      "category": "Service",
      "en": "Omni-Channel routing that sends work to available agents who have the required skills.",
      "fr": "Routage Omni-Channel qui envoie le travail aux agents disponibles ayant les compétences requises.",
      "aliases": [
        "skills-based routing",
        "routage par compétences"
      ]
    },
    {
      "term": "Data category",
      "full": "Data category",
      "category": "Service",
      "en": "Label used to classify Knowledge articles; data category visibility controls who sees which articles.",
      "fr": "Étiquette qui classe les articles Knowledge ; leur visibilité décide qui voit quels articles.",
      "aliases": [
        "data categories",
        "Data categories",
        "data category visibility"
      ]
    },
    {
      "term": "reCAPTCHA",
      "full": "reCAPTCHA",
      "category": "Service",
      "en": "Check that blocks spam submissions on Web-to-Case and Web-to-Lead forms.",
      "fr": "Contrôle qui bloque les envois indésirables sur les formulaires Web-to-Case et Web-to-Lead."
    },
    {
      "term": "Routing address",
      "full": "Email-to-Case routing address",
      "category": "Service",
      "en": "Support email address in Email-to-Case, with its own case origin, priority and owner.",
      "fr": "Adresse email de support dans Email-to-Case, avec son origine, sa priorité et son propriétaire de case.",
      "aliases": [
        "routing address",
        "adresse de routage"
      ]
    },
    {
      "term": "Milestone action",
      "full": "Milestone action",
      "category": "Service",
      "en": "Action on a milestone: warning before the deadline, violation after it, success when met.",
      "fr": "Action sur un milestone : avertissement avant l’échéance, violation après, succès s’il est tenu.",
      "aliases": [
        "warning action",
        "violation action",
        "success action",
        "action d’avertissement"
      ]
    },
    {
      "term": "Chatter External",
      "full": "Chatter External user",
      "category": "Productivity",
      "en": "External person invited into private Chatter groups that allow customers. Sees only those groups.",
      "fr": "Personne externe invitée dans des groupes Chatter privés qui autorisent les clients. Ne voit que ces groupes.",
      "aliases": [
        "allows customers",
        "autorise les clients"
      ]
    },
    {
      "term": "Lightning email template",
      "full": "Lightning email template",
      "category": "Productivity",
      "en": "Reusable email with merge fields that fill in record values when sent.",
      "fr": "Email réutilisable avec des champs de fusion remplis à l’envoi.",
      "aliases": [
        "email template",
        "email templates",
        "modèle d’email"
      ]
    },
    {
      "term": "Mobile Publisher",
      "full": "Mobile Publisher",
      "category": "Productivity",
      "en": "Builds a branded version of the Salesforce mobile app for the Apple and Google stores.",
      "fr": "Crée une version aux couleurs de l’entreprise de l’app mobile Salesforce pour les stores Apple et Google."
    },
    {
      "term": "List Email",
      "full": "List Email",
      "category": "Productivity",
      "en": "Sends an individual email, with merge fields, to each record selected in a list view.",
      "fr": "Envoie un email individuel, avec champs de fusion, à chaque record sélectionné dans une list view."
    },
    {
      "term": "Library",
      "full": "Files library",
      "category": "Productivity",
      "en": "Shared space for Salesforce Files with member access levels and file versions.",
      "fr": "Espace partagé de Salesforce Files avec niveaux d’accès et versions de fichiers.",
      "aliases": [
        "shared library",
        "bibliothèque partagée",
        "Salesforce Files"
      ]
    },
    {
      "term": "Export All",
      "full": "Data Loader Export All",
      "category": "Data",
      "en": "Exports records including those in the Recycle Bin and archived activities.",
      "fr": "Exporte les records, y compris ceux de la corbeille et les activités archivées."
    },
    {
      "term": "Mass Delete Records",
      "full": "Mass Delete Records",
      "category": "Data",
      "en": "Setup tool that deletes up to 250 records at a time for supported objects.",
      "fr": "Outil Setup qui supprime jusqu’à 250 records à la fois pour les objets pris en charge.",
      "aliases": [
        "Mass Delete"
      ]
    },
    {
      "term": "ISCHANGED",
      "full": "ISCHANGED()",
      "category": "Data",
      "en": "Formula function that returns true when a field is being changed.",
      "fr": "Fonction de formule qui renvoie vrai quand un champ est en train de changer."
    },
    {
      "term": "PRIORVALUE",
      "full": "PRIORVALUE()",
      "category": "Data",
      "en": "Formula function that returns a field’s value before the current edit.",
      "fr": "Fonction de formule qui renvoie la valeur d’un champ avant la modification en cours."
    },
    {
      "term": "Filter logic",
      "full": "Filter logic",
      "category": "Analytics",
      "en": "Combines numbered report filters with AND, OR and parentheses.",
      "fr": "Combine les filtres numérotés d’un rapport avec AND, OR et des parenthèses.",
      "aliases": [
        "filter logic",
        "logique de filtre"
      ]
    },
    {
      "term": "Running user",
      "full": "Dashboard running user",
      "category": "Analytics",
      "en": "User whose record access a static dashboard uses to show data.",
      "fr": "Utilisateur dont l’accès aux records sert à afficher les données d’un dashboard statique.",
      "aliases": [
        "running user",
        "View My Team’s Dashboards"
      ]
    },
    {
      "term": "Collection Filter",
      "full": "Collection Filter",
      "category": "Automation",
      "en": "Flow element that keeps items of an existing collection that meet conditions, with no new query.",
      "fr": "Élément de flow qui garde les éléments d’une collection remplissant des conditions, sans nouvelle requête."
    },
    {
      "term": "Custom Error",
      "full": "Custom Error element",
      "category": "Automation",
      "en": "Flow element that stops a save or delete and shows a message to the user.",
      "fr": "Élément de flow qui arrête un enregistrement ou une suppression et affiche un message."
    },
    {
      "term": "System context",
      "full": "System context",
      "category": "Automation",
      "en": "Flow run mode that ignores the running user’s object and field permissions.",
      "fr": "Mode d’exécution d’un flow qui ignore les permissions objet et champ de l’utilisateur.",
      "aliases": [
        "system context",
        "contexte système"
      ]
    },
    {
      "term": "Final approval actions",
      "full": "Final approval actions",
      "category": "Automation",
      "en": "Actions run when the last approval is given: field updates, emails, record unlock.",
      "fr": "Actions lancées à la dernière approbation : mises à jour, emails, déverrouillage.",
      "aliases": [
        "final approval actions",
        "actions d’approbation finale"
      ]
    },
    {
      "term": "Process Automation Settings",
      "full": "Process Automation Settings",
      "category": "Automation",
      "en": "Setup page for flow settings, including who receives flow error emails.",
      "fr": "Page Setup des réglages de flows, dont les destinataires des emails d’erreur."
    },
    {
      "term": "Email alert",
      "full": "Email alert",
      "category": "Automation",
      "en": "Reusable email action with a template and recipients, callable from flows and approvals.",
      "fr": "Action email réutilisable avec modèle et destinataires, appelable depuis flows et approbations.",
      "aliases": [
        "email alert",
        "Email Alert",
        "email alerts"
      ]
    },
    {
      "term": "Retriever",
      "full": "Data Cloud retriever",
      "category": "Agentforce",
      "en": "Fetches the most relevant passages from a Data Cloud search index to ground a prompt (RAG).",
      "fr": "Récupère les passages les plus pertinents d’un index Data Cloud pour ancrer un prompt (RAG).",
      "aliases": [
        "retriever",
        "search index"
      ]
    },
    {
      "term": "Einstein Setup",
      "full": "Einstein Setup",
      "category": "Agentforce",
      "en": "Setup page where generative AI is turned on for the org.",
      "fr": "Page Setup où l’on active l’IA générative pour l’org."
    },
    {
      "term": "Data masking",
      "full": "Trust Layer data masking",
      "category": "Agentforce",
      "en": "Replaces sensitive values with placeholders before a prompt reaches the LLM, then restores them.",
      "fr": "Remplace les valeurs sensibles par des jetons avant l’envoi au LLM, puis les rétablit.",
      "aliases": [
        "data masking",
        "masquage des données"
      ]
    }
  ],
  "questions": [
    {
      "id": "q1",
      "lessonId": "lesson-02",
      "topicId": "profiles-permissions",
      "domain": "config",
      "type": "single",
      "question": {
        "en": "A sales manager needs additional export permissions, but other sales reps should keep their current access. What should the admin use?",
        "fr": "Un responsable commercial a besoin de permissions d’export supplémentaires, mais les autres commerciaux doivent conserver leurs accès actuels. Que doit faire l’admin ?"
      },
      "options": [
        {
          "en": "Edit the profile for all sales reps",
          "fr": "Modifier le Profile de tous les commerciaux"
        },
        {
          "en": "Assign a Permission Set to the manager",
          "fr": "Attribuer un Permission Set au responsable"
        },
        {
          "en": "Change the role hierarchy",
          "fr": "Modifier la Role Hierarchy"
        },
        {
          "en": "Change the organization-wide defaults",
          "fr": "Modifier les Organization-Wide Defaults"
        }
      ],
      "answer": 1,
      "explanation": {
        "en": "A Permission Set adds permissions to selected users without changing the baseline profile for everyone else.",
        "fr": "Un Permission Set ajoute des permissions à certains utilisateurs sans modifier le Profile de base de tous les autres."
      },
      "distractorExplanations": {
        "en": [
          "Editing a Profile changes baseline access for everyone assigned to it.",
          "",
          "Roles affect record-level access, not export permissions.",
          "OWD sets record access, not a user’s report-export capability."
        ],
        "fr": [
          "Modifier le Profile change les accès de base de toutes les personnes qui y sont affectées.",
          "",
          "Les rôles gèrent l’accès aux enregistrements, pas les permissions d’export.",
          "OWD définit l’accès aux enregistrements, pas la capacité d’exporter des rapports."
        ]
      }
    },
    {
      "id": "c2-q01",
      "lessonId": "lesson-02",
      "topicId": "company-settings",
      "domain": "config",
      "type": "single",
      "question": {
        "en": "A new admin needs the Salesforce Organization ID and an overview of purchased and used licenses. Where should they look?",
        "fr": "Un nouvel admin doit retrouver l’Organization ID et un aperçu des licences achetées et utilisées. Où doit-il aller ?"
      },
      "options": [
        {
          "en": "Company Information",
          "fr": "Company Information"
        },
        {
          "en": "Object Manager",
          "fr": "Object Manager"
        },
        {
          "en": "Sharing Settings",
          "fr": "Sharing Settings"
        },
        {
          "en": "App Manager",
          "fr": "App Manager"
        }
      ],
      "answer": 0,
      "explanation": {
        "en": "The Company Information page summarizes core org details, including the Organization ID and license information.",
        "fr": "La page Company Information centralise les informations principales de l’org, dont l’Organization ID et les informations de licences."
      },
      "distractorExplanations": {
        "en": [
          "",
          "Object Manager configures objects and fields; it does not summarize org ID and license counts.",
          "Sharing Settings configures record-level defaults and sharing.",
          "App Manager manages apps, not core org details and license counts."
        ],
        "fr": [
          "",
          "Object Manager règle les objets et champs ; il ne récapitule pas l’ID et les licences de l’org.",
          "Sharing Settings règle les valeurs par défaut et le partage des enregistrements.",
          "App Manager gère les apps, pas les informations générales et licences de l’org."
        ]
      }
    },
    {
      "id": "c2-q02",
      "lessonId": "lesson-02",
      "topicId": "locale-currency-fiscal",
      "domain": "config",
      "type": "single",
      "question": {
        "en": "Users need dates displayed in DD/MM/YYYY format, but the interface language should remain English. Which setting should the admin change?",
        "fr": "Les utilisateurs veulent afficher les dates au format JJ/MM/AAAA, mais conserver l’interface en anglais. Quel paramètre l’admin doit-il modifier ?"
      },
      "options": [
        {
          "en": "Default Language",
          "fr": "Default Language"
        },
        {
          "en": "Locale",
          "fr": "Locale"
        },
        {
          "en": "Time Zone",
          "fr": "Time Zone"
        },
        {
          "en": "Corporate Currency",
          "fr": "Corporate Currency"
        }
      ],
      "answer": 1,
      "explanation": {
        "en": "Locale controls regional formatting such as dates and numbers. Language controls interface text.",
        "fr": "Locale contrôle les formats régionaux comme les dates et les nombres. Language contrôle le texte de l’interface."
      },
      "distractorExplanations": {
        "en": [
          "Language changes interface text, not regional date formatting.",
          "",
          "Time Zone controls displayed time, not date order.",
          "Corporate Currency is a monetary setting, not a locale format."
        ],
        "fr": [
          "Language change la langue de l’interface, pas le format régional des dates.",
          "",
          "Time Zone règle l’heure affichée, pas l’ordre jour/mois/année.",
          "Corporate Currency est un réglage monétaire, pas un format régional."
        ]
      }
    },
    {
      "id": "c2-q03",
      "lessonId": "lesson-02",
      "topicId": "locale-currency-fiscal",
      "domain": "config",
      "type": "single",
      "question": {
        "en": "A company uses a 4-4-5 financial calendar. Which fiscal-year option best fits this requirement?",
        "fr": "Une entreprise utilise un calendrier financier 4-4-5. Quel type d’exercice fiscal convient le mieux ?"
      },
      "options": [
        {
          "en": "Standard Fiscal Year",
          "fr": "Standard Fiscal Year"
        },
        {
          "en": "Custom Fiscal Year",
          "fr": "Custom Fiscal Year"
        },
        {
          "en": "Multiple Currencies",
          "fr": "Multiple Currencies"
        },
        {
          "en": "Corporate Currency",
          "fr": "Corporate Currency"
        }
      ],
      "answer": 1,
      "explanation": {
        "en": "A custom fiscal year supports non-standard fiscal period structures. It cannot be disabled after activation, so plan carefully.",
        "fr": "Un Custom Fiscal Year prend en charge une structure de périodes non standard. Il ne peut pas être désactivé après activation : il faut donc planifier soigneusement."
      },
      "distractorExplanations": {
        "en": [
          "The standard fiscal year uses a standard month-based structure, not a 4-4-5 calendar.",
          "",
          "Multiple Currencies controls currency handling, not fiscal periods.",
          "Corporate Currency sets the org’s corporate currency, not its calendar structure."
        ],
        "fr": [
          "L’exercice standard suit une structure calendaire classique, pas un calendrier 4-4-5.",
          "",
          "Multiple Currencies gère les devises, pas les périodes fiscales.",
          "Corporate Currency définit la devise de l’org, pas la structure de son calendrier."
        ]
      }
    },
    {
      "id": "c2-q04",
      "lessonId": "lesson-02",
      "topicId": "ui-defaults",
      "domain": "config",
      "type": "single",
      "question": {
        "en": "A company wants a different Lightning Home page for Sales and Service users. What should the admin use?",
        "fr": "Une entreprise veut une Lightning Home page différente pour les utilisateurs Sales et Service. Quel outil l’admin doit-il utiliser ?"
      },
      "options": [
        {
          "en": "Page Layout editor",
          "fr": "Éditeur de Page Layout"
        },
        {
          "en": "Lightning App Builder page activation/assignment",
          "fr": "Activation/affectation de page dans Lightning App Builder"
        },
        {
          "en": "Sharing Rules",
          "fr": "Sharing Rules"
        },
        {
          "en": "Field-Level Security",
          "fr": "Field-Level Security"
        }
      ],
      "answer": 1,
      "explanation": {
        "en": "Home pages are built in Lightning App Builder and assigned/activated for the appropriate org, app, or app/profile audience.",
        "fr": "Les Home pages sont construites dans Lightning App Builder puis activées/affectées à l’org, à une app ou à une audience app/profile appropriée."
      },
      "distractorExplanations": {
        "en": [
          "Page Layouts arrange record details, not Lightning Home page assignments.",
          "",
          "Sharing Rules grant record access; they do not assign pages.",
          "Field-Level Security controls field access, not a user’s Home page."
        ],
        "fr": [
          "Les Page Layouts organisent les détails d’un enregistrement, pas l’affectation d’une Home Page Lightning.",
          "",
          "Les Sharing Rules accordent l’accès aux enregistrements ; elles n’affectent pas les pages.",
          "Field-Level Security contrôle l’accès aux champs, pas la Home Page."
        ]
      }
    },
    {
      "id": "c2-q05",
      "lessonId": "lesson-02",
      "topicId": "user-management",
      "domain": "config",
      "type": "single",
      "question": {
        "en": "An employee has left. The admin must block login and make the user license available for a replacement. What should they do?",
        "fr": "Un salarié a quitté l’entreprise. L’admin doit bloquer sa connexion et rendre sa licence disponible pour un remplaçant. Que doit-il faire ?"
      },
      "options": [
        {
          "en": "Freeze the user",
          "fr": "Freeze l’utilisateur"
        },
        {
          "en": "Deactivate the user",
          "fr": "Deactivate l’utilisateur"
        },
        {
          "en": "Change the user role",
          "fr": "Modifier le rôle utilisateur"
        },
        {
          "en": "Remove the user from a public group",
          "fr": "Retirer l’utilisateur d’un groupe public"
        }
      ],
      "answer": 1,
      "explanation": {
        "en": "Deactivation makes the user inactive and releases the user license. Freezing blocks login but does not release the license.",
        "fr": "La désactivation rend l’utilisateur inactif et libère la user license. Freeze bloque la connexion mais ne libère pas la licence."
      },
      "distractorExplanations": {
        "en": [
          "Freezing blocks login but does not release the user license.",
          "",
          "Changing a role does not deactivate the account or release its license.",
          "Removing a public-group membership does not block login or deactivate the user."
        ],
        "fr": [
          "Freeze bloque la connexion mais ne libère pas la licence utilisateur.",
          "",
          "Changer le rôle ne désactive pas le compte et ne libère pas sa licence.",
          "Retirer l’utilisateur d’un groupe public ne bloque pas la connexion et ne désactive pas son compte."
        ]
      }
    },
    {
      "id": "c2-q06",
      "lessonId": "lesson-02",
      "topicId": "user-management",
      "domain": "config",
      "type": "single",
      "question": {
        "en": "A user cannot be deactivated yet because they are referenced as a default owner in an automation. What is the best immediate action?",
        "fr": "Un utilisateur ne peut pas encore être désactivé car il est référencé comme propriétaire par défaut dans une automatisation. Quelle est la meilleure action immédiate ?"
      },
      "options": [
        {
          "en": "Delete the user record",
          "fr": "Supprimer l’enregistrement User"
        },
        {
          "en": "Freeze the user while the dependency is resolved",
          "fr": "Freeze l’utilisateur pendant la résolution de la dépendance"
        },
        {
          "en": "Change the org-wide defaults",
          "fr": "Modifier les OWD"
        },
        {
          "en": "Remove the user license first",
          "fr": "Retirer d’abord la user license"
        }
      ],
      "answer": 1,
      "explanation": {
        "en": "Freeze blocks login while the admin resolves dependencies that prevent deactivation.",
        "fr": "Freeze bloque la connexion pendant que l’admin résout les dépendances qui empêchent la désactivation."
      },
      "distractorExplanations": {
        "en": [
          "Deleting a user is not the safe way to resolve dependencies and is generally unavailable for users with business history.",
          "",
          "OWD controls record access, not a dependency that prevents deactivation.",
          "Removing a license first does not resolve the automation reference; freeze is the immediate login block."
        ],
        "fr": [
          "Supprimer l’utilisateur ne résout pas proprement les dépendances et n’est généralement pas possible pour un compte ayant un historique métier.",
          "",
          "OWD contrôle l’accès aux enregistrements, pas une dépendance qui bloque la désactivation.",
          "Retirer la licence ne résout pas la référence d’automatisation ; Freeze bloque immédiatement la connexion."
        ]
      }
    },
    {
      "id": "c2-q07",
      "lessonId": "lesson-02",
      "topicId": "user-management",
      "domain": "config",
      "type": "single",
      "question": {
        "en": "A username is rejected as a duplicate, although the email address is different. What should the admin check?",
        "fr": "Un username est refusé comme doublon alors que l’adresse email est différente. Que doit vérifier l’admin ?"
      },
      "options": [
        {
          "en": "Only usernames in the current org",
          "fr": "Uniquement les usernames de l’org actuelle"
        },
        {
          "en": "Whether the username exists in any Salesforce org, including trials and sandboxes",
          "fr": "Si le username existe dans n’importe quelle org Salesforce, y compris les orgs d’essai et sandbox"
        },
        {
          "en": "Whether the user has a role",
          "fr": "Si l’utilisateur possède un rôle"
        },
        {
          "en": "Whether the profile is custom",
          "fr": "Si le Profile est personnalisé"
        }
      ],
      "answer": 1,
      "explanation": {
        "en": "Usernames must be globally unique across Salesforce orgs. The username and email fields can differ.",
        "fr": "Les usernames doivent être uniques dans l’ensemble des orgs Salesforce. Les champs username et email peuvent être différents."
      },
      "distractorExplanations": {
        "en": [
          "Salesforce usernames must be unique across all orgs, not only this one.",
          "",
          "A role is not required for username uniqueness.",
          "A custom Profile does not allow a duplicate username."
        ],
        "fr": [
          "Les usernames Salesforce doivent être uniques dans toutes les orgs, pas seulement celle-ci.",
          "",
          "Un rôle n’est pas requis pour l’unicité du username.",
          "Un Profile personnalisé n’autorise pas un username déjà utilisé."
        ]
      }
    },
    {
      "id": "c2-q08",
      "lessonId": "lesson-02",
      "topicId": "licenses",
      "domain": "config",
      "type": "single",
      "question": {
        "en": "A user needs access to a feature that is not included in their base user license and requires a Permission Set License. What must the admin generally assign?",
        "fr": "Un utilisateur a besoin d’une fonctionnalité non incluse dans sa User License et qui nécessite une Permission Set License. Que doit généralement attribuer l’admin ?"
      },
      "options": [
        {
          "en": "Only a new Profile",
          "fr": "Uniquement un nouveau Profile"
        },
        {
          "en": "The Permission Set License and the Permission Set containing the feature permissions",
          "fr": "La Permission Set License et le Permission Set qui contient les permissions de la fonctionnalité"
        },
        {
          "en": "A Role and a Sharing Rule",
          "fr": "Un Role et une Sharing Rule"
        },
        {
          "en": "Only a Feature License checkbox",
          "fr": "Uniquement une case Feature License"
        }
      ],
      "answer": 1,
      "explanation": {
        "en": "For PSL-based features, the user generally needs the entitlement (PSL) and the Permission Set that grants the feature permissions.",
        "fr": "Pour les fonctionnalités reposant sur une PSL, l’utilisateur a généralement besoin du droit (PSL) et du Permission Set qui accorde les permissions de la fonctionnalité."
      },
      "distractorExplanations": {
        "en": [
          "A Profile alone does not supply the required Permission Set License entitlement and feature grants.",
          "",
          "Roles and Sharing Rules manage record visibility, not a licensed feature entitlement.",
          "A Feature License alone may not provide the required permission grants; this scenario requires the PSL and Permission Set."
        ],
        "fr": [
          "Un Profile seul ne fournit ni l’entitlement Permission Set License requis ni les permissions de la fonctionnalité.",
          "",
          "Les rôles et Sharing Rules gèrent la visibilité des enregistrements, pas l’entitlement d’une fonctionnalité sous licence.",
          "Une Feature License seule peut ne pas accorder les permissions requises ; ce cas demande la PSL et le Permission Set."
        ]
      }
    },
    {
      "id": "c2-q09",
      "lessonId": "lesson-02",
      "topicId": "licenses",
      "domain": "config",
      "type": "single",
      "question": {
        "en": "Which statement about a Salesforce Platform user license is the safest?",
        "fr": "Quelle affirmation concernant une Salesforce Platform User License est la plus juste ?"
      },
      "options": [
        {
          "en": "It grants every Sales Cloud and Service Cloud feature",
          "fr": "Elle donne accès à toutes les fonctionnalités Sales Cloud et Service Cloud"
        },
        {
          "en": "It is a base license intended for a defined subset of Salesforce functionality, including eligible custom apps",
          "fr": "C’est une licence de base destinée à un sous-ensemble défini de fonctionnalités Salesforce, notamment certaines applications personnalisées"
        },
        {
          "en": "It is the same as a Permission Set License",
          "fr": "Elle est identique à une Permission Set License"
        },
        {
          "en": "It controls record visibility through the role hierarchy",
          "fr": "Elle contrôle la visibilité des enregistrements via la Role Hierarchy"
        }
      ],
      "answer": 1,
      "explanation": {
        "en": "User license types define different baseline capabilities. Check the current license matrix for exact included objects and features.",
        "fr": "Les types de User License définissent différentes capacités de base. Consulte la matrice de licences actuelle pour connaître les objets et fonctionnalités exacts."
      },
      "distractorExplanations": {
        "en": [
          "A Platform license does not grant every Sales Cloud and Service Cloud feature.",
          "",
          "A Permission Set License is an additional entitlement, not the base user license.",
          "Role hierarchy affects record access; it does not define the user-license capabilities."
        ],
        "fr": [
          "Une licence Platform ne donne pas accès à toutes les fonctions Sales Cloud et Service Cloud.",
          "",
          "Une Permission Set License est un entitlement supplémentaire, pas la licence utilisateur de base.",
          "La hiérarchie des rôles agit sur l’accès aux enregistrements, pas sur les capacités de la licence."
        ]
      }
    },
    {
      "id": "c2-q10",
      "lessonId": "lesson-02",
      "topicId": "profiles-permissions",
      "domain": "config",
      "type": "single",
      "question": {
        "en": "A user is assigned a Permission Set Group with Delete muted. The user can still delete Accounts. What should the admin check first?",
        "fr": "Un utilisateur reçoit un Permission Set Group où Delete est neutralisé, mais il peut toujours supprimer des Accounts. Que doit vérifier l’admin en premier ?"
      },
      "options": [
        {
          "en": "Whether Delete is also granted by the Profile, another Permission Set, or another group",
          "fr": "Si Delete est aussi accordé par le Profile, un autre Permission Set ou un autre groupe"
        },
        {
          "en": "Whether the user has a role above the record owner",
          "fr": "Si l’utilisateur a un Role supérieur à celui du propriétaire de l’enregistrement"
        },
        {
          "en": "Whether the Account OWD is Public Read/Write",
          "fr": "Si l’OWD des Accounts est Public Read/Write"
        },
        {
          "en": "Whether the user’s Login Hours allow access",
          "fr": "Si les Login Hours de l’utilisateur autorisent l’accès"
        }
      ],
      "answer": 0,
      "explanation": {
        "en": "Muting only suppresses a permission contributed by that Permission Set Group. The same permission remains effective if another assigned source grants it.",
        "fr": "Le muting neutralise seulement le droit apporté par ce Permission Set Group. Le même droit reste actif si une autre source attribuée à l’utilisateur l’accorde."
      },
      "distractorExplanations": {
        "en": [
          "",
          "The hierarchy can grant record visibility but does not explain an object Delete permission.",
          "OWD controls record access, not whether the user has object-level Delete permission.",
          "Login Hours restrict when a user can log in, not which object permissions are granted."
        ],
        "fr": [
          "",
          "La hiérarchie peut ouvrir la visibilité des enregistrements, mais n’explique pas la permission Delete sur l’objet.",
          "OWD contrôle l’accès aux enregistrements, pas la permission objet Delete.",
          "Login Hours limitent les horaires de connexion, pas les permissions objet accordées."
        ]
      }
    },
    {
      "id": "c2-q11",
      "lessonId": "lesson-02",
      "topicId": "profiles-permissions",
      "domain": "config",
      "type": "single",
      "question": {
        "en": "A user receives a permission from one Permission Set Group but the admin wants to mute it only within that group. What should they use?",
        "fr": "Un utilisateur reçoit une permission via un Permission Set Group, mais l’admin veut la neutraliser uniquement dans ce groupe. Que doit-il utiliser ?"
      },
      "options": [
        {
          "en": "A second Profile",
          "fr": "Un second Profile"
        },
        {
          "en": "Muting Permission Set",
          "fr": "Muting Permission Set"
        },
        {
          "en": "Organization-Wide Defaults",
          "fr": "Organization-Wide Defaults"
        },
        {
          "en": "Login Hours",
          "fr": "Login Hours"
        }
      ],
      "answer": 1,
      "explanation": {
        "en": "A Muting Permission Set mutes selected permissions contributed by the Permission Sets inside that Permission Set Group. It is not a global deny.",
        "fr": "Un Muting Permission Set neutralise certaines permissions apportées par les Permission Sets du Permission Set Group. Ce n’est pas une interdiction globale."
      },
      "distractorExplanations": {
        "en": [
          "A second Profile is not the tool for muting one grant inside one Permission Set Group.",
          "",
          "OWD sets record access defaults, not object or system permission grants.",
          "Login Hours control login times, not permission grants."
        ],
        "fr": [
          "Un second Profile ne neutralise pas un droit dans un seul Permission Set Group.",
          "",
          "OWD définit l’accès par défaut aux enregistrements, pas les permissions objet ou système.",
          "Login Hours contrôlent les horaires de connexion, pas les permissions accordées."
        ]
      }
    },
    {
      "id": "c2-q26",
      "lessonId": "lesson-02",
      "topicId": "profiles-permissions",
      "domain": "config",
      "type": "single",
      "question": {
        "en": "A job function consistently needs three Permission Sets. Which feature lets an admin bundle and assign those grants as a unit?",
        "fr": "Une fonction métier a régulièrement besoin de trois Permission Sets. Quelle fonctionnalité permet à l’admin de les regrouper et de les attribuer en bloc ?"
      },
      "options": [
        {
          "en": "Permission Set Group",
          "fr": "Permission Set Group"
        },
        {
          "en": "Role Hierarchy",
          "fr": "Role Hierarchy"
        },
        {
          "en": "Organization-Wide Defaults",
          "fr": "Organization-Wide Defaults"
        },
        {
          "en": "Page Layout",
          "fr": "Page Layout"
        }
      ],
      "answer": 0,
      "explanation": {
        "en": "A Permission Set Group bundles multiple Permission Sets, combines their permissions, and can be assigned to users as a unit.",
        "fr": "Un Permission Set Group regroupe plusieurs Permission Sets, combine leurs permissions et peut s’attribuer aux utilisateurs en bloc."
      },
      "distractorExplanations": {
        "en": [
          "",
          "Role Hierarchy describes record-access relationships, not bundles of permissions.",
          "OWD sets record visibility defaults, not permission bundles.",
          "Page Layout controls record-page presentation, not permission assignment."
        ],
        "fr": [
          "",
          "Role Hierarchy décrit les relations d’accès aux enregistrements, pas des groupes de permissions.",
          "OWD définit la visibilité par défaut des enregistrements, pas des permissions regroupées.",
          "Page Layout contrôle la présentation de la page, pas l’affectation de permissions."
        ]
      }
    },
    {
      "id": "c2-q27",
      "lessonId": "lesson-02",
      "topicId": "profiles-permissions",
      "domain": "config",
      "type": "single",
      "question": {
        "en": "An admin needs to find which Profile or Permission Set grants a user a specific permission. Where should they look?",
        "fr": "Un admin veut savoir quel Profile ou Permission Set accorde une permission précise à un utilisateur. Où doit-il regarder ?"
      },
      "options": [
        {
          "en": "The user’s Access Summary and the Access Granted By action",
          "fr": "Le résumé des accès de l’utilisateur et l’action Access Granted By"
        },
        {
          "en": "The role hierarchy chart",
          "fr": "Le schéma de la hiérarchie des rôles"
        },
        {
          "en": "The object’s Organization-Wide Defaults settings",
          "fr": "Les paramètres Organization-Wide Defaults de l’objet"
        },
        {
          "en": "The user’s Login History",
          "fr": "L’historique de connexion de l’utilisateur"
        }
      ],
      "answer": 0,
      "explanation": {
        "en": "From Setup → Users, open the user and click View Summary. Access Granted By identifies the Profile, Permission Set, or Permission Set Group that grants the selected permission.",
        "fr": "Dans Setup → Users, ouvre l’utilisateur puis clique sur View Summary. Access Granted By indique le Profile, le Permission Set ou le Permission Set Group qui accorde la permission sélectionnée."
      },
      "distractorExplanations": {
        "en": [
          "",
          "The role hierarchy shows position and record access, not the source of a specific system permission.",
          "OWD controls record visibility, not who granted a permission.",
          "Login History shows authentication activity, not permission grants."
        ],
        "fr": [
          "",
          "La hiérarchie montre les rôles et l’accès aux enregistrements, pas la source d’une permission système précise.",
          "OWD contrôle la visibilité des enregistrements, pas la source d’une permission.",
          "Login History montre l’activité de connexion, pas les permissions accordées."
        ]
      }
    },
    {
      "id": "c2-q12",
      "lessonId": "lesson-02",
      "topicId": "security-layers",
      "domain": "config",
      "type": "single",
      "question": {
        "en": "A user can open an Account record but cannot see its confidential Annual_Revenue__c field. Which security layer should the admin inspect first?",
        "fr": "Un utilisateur peut ouvrir un enregistrement Account mais ne voit pas le champ confidentiel Annual_Revenue__c. Quelle couche de sécurité l’admin doit-il examiner en premier ?"
      },
      "options": [
        {
          "en": "Organization-Wide Defaults",
          "fr": "Organization-Wide Defaults"
        },
        {
          "en": "Field-Level Security",
          "fr": "Field-Level Security"
        },
        {
          "en": "Role Hierarchy",
          "fr": "Role Hierarchy"
        },
        {
          "en": "Login Hours",
          "fr": "Login Hours"
        }
      ],
      "answer": 1,
      "explanation": {
        "en": "Field-Level Security controls whether a user can read or edit a particular field.",
        "fr": "Field-Level Security contrôle si un utilisateur peut lire ou modifier un champ donné."
      },
      "distractorExplanations": {
        "en": [
          "OWD controls record access; the user already opens the record.",
          "",
          "Role hierarchy grants record access, not visibility of one field.",
          "Login Hours restrict sign-in times, not field access."
        ],
        "fr": [
          "OWD contrôle l’accès à l’enregistrement, auquel l’utilisateur accède déjà.",
          "",
          "La hiérarchie des rôles accorde un accès aux enregistrements, pas la visibilité d’un champ.",
          "Login Hours limitent les horaires de connexion, pas l’accès au champ."
        ]
      }
    },
    {
      "id": "c2-q13",
      "lessonId": "lesson-02",
      "topicId": "security-layers",
      "domain": "config",
      "type": "single",
      "question": {
        "en": "A user has Read permission on an object but cannot see records owned by another team. What should the admin investigate?",
        "fr": "Un utilisateur possède Read sur un objet mais ne voit pas les enregistrements appartenant à une autre équipe. Que doit examiner l’admin ?"
      },
      "options": [
        {
          "en": "Object Manager field type",
          "fr": "Le type de champ dans Object Manager"
        },
        {
          "en": "Record-level sharing: OWD, hierarchy, sharing rules or teams",
          "fr": "Le partage au niveau enregistrement : OWD, hiérarchie, Sharing Rules ou équipes"
        },
        {
          "en": "The org default language",
          "fr": "La langue par défaut de l’org"
        },
        {
          "en": "The user’s page layout only",
          "fr": "Uniquement le Page Layout"
        }
      ],
      "answer": 1,
      "explanation": {
        "en": "Object permissions do not automatically grant access to every record. Record-level sharing determines which records are accessible.",
        "fr": "Les permissions objet ne donnent pas automatiquement accès à tous les enregistrements. Le partage au niveau enregistrement détermine quels enregistrements sont accessibles."
      },
      "distractorExplanations": {
        "en": [
          "Object Manager is a Setup tool, not the control for record visibility.",
          "",
          "The org language affects interface text, not which records are shared.",
          "A Page Layout changes record-page presentation; it does not grant record access."
        ],
        "fr": [
          "Object Manager est un outil de configuration, pas le contrôle de visibilité des enregistrements.",
          "",
          "La langue de l’org change les textes de l’interface, pas les enregistrements partagés.",
          "Un Page Layout modifie la présentation de la page, pas l’accès aux enregistrements."
        ]
      }
    },
    {
      "id": "c2-q14",
      "lessonId": "lesson-02",
      "topicId": "org-wide-defaults",
      "domain": "config",
      "type": "single",
      "question": {
        "en": "A company wants users to see only records they own by default, then selectively open access to managers and another department. Which approach is best?",
        "fr": "Une entreprise veut que les utilisateurs ne voient par défaut que leurs propres enregistrements, puis ouvrir sélectivement l’accès aux managers et à un autre département. Quelle approche est la meilleure ?"
      },
      "options": [
        {
          "en": "Set OWD to Public Read/Write",
          "fr": "Définir OWD sur Public Read/Write"
        },
        {
          "en": "Set OWD to Private, then extend access with hierarchy and sharing rules",
          "fr": "Définir OWD sur Private, puis étendre l’accès avec la hiérarchie et les Sharing Rules"
        },
        {
          "en": "Use page layouts to hide records",
          "fr": "Utiliser les Page Layouts pour masquer les enregistrements"
        },
        {
          "en": "Give everyone Modify All Data",
          "fr": "Donner Modify All Data à tout le monde"
        }
      ],
      "answer": 1,
      "explanation": {
        "en": "Salesforce recommends a restrictive OWD baseline, then widening access for users who need it.",
        "fr": "Salesforce recommande un OWD restrictif, puis l’élargissement de l’accès aux utilisateurs qui en ont besoin."
      },
      "distractorExplanations": {
        "en": [
          "Public Read/Write makes records broadly editable, which is not a restrictive baseline.",
          "",
          "Page Layouts arrange record pages and do not hide records as a security control.",
          "Modify All Data is a broad system permission, not selective record sharing."
        ],
        "fr": [
          "Public Read/Write rend les enregistrements largement modifiables ; ce n’est pas une base restrictive.",
          "",
          "Les Page Layouts organisent les pages et ne masquent pas les enregistrements comme contrôle de sécurité.",
          "Modify All Data est une permission système très large, pas un partage ciblé."
        ]
      }
    },
    {
      "id": "c2-q15",
      "lessonId": "lesson-02",
      "topicId": "role-hierarchy-sharing",
      "domain": "config",
      "type": "single",
      "question": {
        "en": "Marketing must automatically receive Read access to all Leads where Lead Source equals Webinar, regardless of record owner. Which feature is the best fit?",
        "fr": "Marketing doit recevoir automatiquement Read sur tous les Leads dont Lead Source = Webinar, quel que soit le propriétaire. Quelle fonctionnalité convient le mieux ?"
      },
      "options": [
        {
          "en": "Role Hierarchy",
          "fr": "Role Hierarchy"
        },
        {
          "en": "Criteria-Based Sharing Rule",
          "fr": "Criteria-Based Sharing Rule"
        },
        {
          "en": "Manual Sharing on every lead",
          "fr": "Manual Sharing sur chaque Lead"
        },
        {
          "en": "Profile",
          "fr": "Profile"
        }
      ],
      "answer": 1,
      "explanation": {
        "en": "A criteria-based sharing rule grants access based on field values, independently of record ownership.",
        "fr": "Une Criteria-Based Sharing Rule accorde l’accès selon les valeurs des champs, indépendamment du propriétaire de l’enregistrement."
      },
      "distractorExplanations": {
        "en": [
          "Role Hierarchy grants access based on role relationships, not a field-value criterion.",
          "",
          "Manual Sharing is record-by-record rather than an automatic rule for matching Leads.",
          "A Profile grants baseline permissions; it does not share records by a field criterion."
        ],
        "fr": [
          "Role Hierarchy accorde l’accès selon les rôles, pas selon une valeur de champ.",
          "",
          "Manual Sharing se fait enregistrement par enregistrement, pas automatiquement selon les Leads correspondants.",
          "Un Profile accorde des permissions de base ; il ne partage pas les enregistrements selon un critère de champ."
        ]
      }
    },
    {
      "id": "c2-q16",
      "lessonId": "lesson-02",
      "topicId": "role-hierarchy-sharing",
      "domain": "config",
      "type": "single",
      "question": {
        "en": "A sales manager needs visibility into records owned by users below them in the role hierarchy. Which feature provides this behavior?",
        "fr": "Un Sales Manager doit voir les enregistrements détenus par les utilisateurs situés sous lui dans la hiérarchie des rôles. Quelle fonctionnalité fournit ce comportement ?"
      },
      "options": [
        {
          "en": "Role Hierarchy",
          "fr": "Role Hierarchy"
        },
        {
          "en": "Field-Level Security",
          "fr": "Field-Level Security"
        },
        {
          "en": "Permission Set License",
          "fr": "Permission Set License"
        },
        {
          "en": "Login IP Range",
          "fr": "Login IP Range"
        }
      ],
      "answer": 0,
      "explanation": {
        "en": "The role hierarchy generally grants users higher in the hierarchy access to records owned by or shared with their subordinates.",
        "fr": "La Role Hierarchy accorde généralement aux utilisateurs situés plus haut un accès aux enregistrements détenus ou partagés avec leurs subordonnés."
      },
      "distractorExplanations": {
        "en": [
          "",
          "Field-Level Security controls fields, not records owned below a manager.",
          "A Permission Set License provides feature entitlement, not hierarchy-based record visibility.",
          "Login IP ranges restrict sign-in locations, not record access by role."
        ],
        "fr": [
          "",
          "Field-Level Security contrôle les champs, pas les enregistrements des subordonnés.",
          "Une Permission Set License donne un droit à une fonctionnalité, pas la visibilité liée à la hiérarchie.",
          "Les plages IP de connexion limitent les lieux de connexion, pas l’accès aux enregistrements selon le rôle."
        ]
      }
    },
    {
      "id": "c2-q17",
      "lessonId": "lesson-02",
      "topicId": "sandboxes",
      "domain": "config",
      "type": "single",
      "question": {
        "en": "A project needs a full copy of production data for final UAT. Which sandbox type should the admin choose?",
        "fr": "Un projet a besoin d’une copie complète des données Production pour l’UAT final. Quel type de sandbox l’admin doit-il choisir ?"
      },
      "options": [
        {
          "en": "Developer",
          "fr": "Developer"
        },
        {
          "en": "Developer Pro",
          "fr": "Developer Pro"
        },
        {
          "en": "Partial Copy",
          "fr": "Partial Copy"
        },
        {
          "en": "Full",
          "fr": "Full"
        }
      ],
      "answer": 3,
      "explanation": {
        "en": "A Full sandbox copies all production data and is suitable for full-fidelity QA/UAT.",
        "fr": "Une Full sandbox copie toutes les données de Production et convient aux tests QA/UAT nécessitant une fidélité maximale."
      },
      "distractorExplanations": {
        "en": [
          "Developer sandboxes contain metadata but are not the choice for a production-data copy.",
          "Developer Pro provides more sandbox storage than Developer but still does not copy production data.",
          "Partial Copy contains a selected sample, not a full copy of production data.",
          ""
        ],
        "fr": [
          "Les sandboxes Developer contiennent les métadonnées, mais ne copient pas les données de production.",
          "Developer Pro offre plus de stockage que Developer, mais ne copie toujours pas les données de production.",
          "Partial Copy contient un échantillon choisi, pas une copie complète des données de production.",
          ""
        ]
      }
    },
    {
      "id": "c2-q18",
      "lessonId": "lesson-02",
      "topicId": "sandboxes",
      "domain": "config",
      "type": "single",
      "question": {
        "en": "Which current refresh interval is correct for a Partial Copy sandbox?",
        "fr": "Quel est l’intervalle d’actualisation actuellement correct pour une sandbox Partial Copy ?"
      },
      "options": [
        {
          "en": "1 day",
          "fr": "1 jour"
        },
        {
          "en": "5 days",
          "fr": "5 jours"
        },
        {
          "en": "15 days",
          "fr": "15 jours"
        },
        {
          "en": "29 days",
          "fr": "29 jours"
        }
      ],
      "answer": 1,
      "explanation": {
        "en": "Salesforce currently documents a 5-day minimum refresh interval for Partial Copy sandboxes.",
        "fr": "Salesforce documente actuellement un intervalle minimum de 5 jours pour les Partial Copy sandboxes."
      },
      "distractorExplanations": {
        "en": [
          "One day is the documented minimum for Developer and Developer Pro, not Partial Copy.",
          "",
          "Fifteen days is not the current documented Partial Copy interval.",
          "Twenty-nine days is the documented Full sandbox refresh interval, not Partial Copy."
        ],
        "fr": [
          "Un jour est l’intervalle minimal documenté pour Developer et Developer Pro, pas Partial Copy.",
          "",
          "Quinze jours n’est pas l’intervalle Partial Copy actuellement documenté.",
          "Vingt-neuf jours est l’intervalle Full documenté, pas celui de Partial Copy."
        ]
      }
    },
    {
      "id": "c2-q19",
      "lessonId": "lesson-02",
      "topicId": "login-security",
      "domain": "config",
      "type": "single",
      "question": {
        "en": "An organization wants to deny logins from IP addresses outside a specific corporate range. Which setting should the admin use?",
        "fr": "Une organisation veut refuser les connexions provenant d’adresses IP hors d’une plage d’entreprise précise. Quel paramètre doit utiliser l’admin ?"
      },
      "options": [
        {
          "en": "Network Access trusted IP ranges",
          "fr": "Network Access trusted IP ranges"
        },
        {
          "en": "Profile IP Ranges",
          "fr": "Profile IP Ranges"
        },
        {
          "en": "Default Locale",
          "fr": "Default Locale"
        },
        {
          "en": "Login History",
          "fr": "Login History"
        }
      ],
      "answer": 1,
      "explanation": {
        "en": "Profile IP ranges restrict logins to the listed ranges. Network Access trusted IP ranges reduce verification prompts but do not block all unlisted IPs.",
        "fr": "Les Profile IP Ranges limitent les connexions aux plages indiquées. Les Network Access Trusted IP Ranges réduisent les demandes de vérification, mais ne bloquent pas toutes les IP non listées."
      },
      "distractorExplanations": {
        "en": [
          "Trusted Network Access IPs reduce verification prompts; they do not block every unlisted IP.",
          "",
          "Locale controls regional display formats, not login network restrictions.",
          "Login History reports past sign-ins; it does not enforce an IP restriction."
        ],
        "fr": [
          "Les Trusted IPs réduisent les demandes de vérification ; elles ne bloquent pas toutes les IP non répertoriées.",
          "",
          "Locale contrôle les formats régionaux, pas les restrictions réseau de connexion.",
          "Login History affiche les connexions passées ; il n’impose pas une restriction IP."
        ]
      }
    },
    {
      "id": "c2-q20",
      "lessonId": "lesson-02",
      "topicId": "login-security",
      "domain": "config",
      "type": "single",
      "question": {
        "en": "A user should be allowed to log in only on weekdays from 08:00 to 18:00. Where should the admin configure this?",
        "fr": "Un utilisateur ne doit pouvoir se connecter que du lundi au vendredi, de 8 h à 18 h. Où l’admin doit-il configurer cela ?"
      },
      "options": [
        {
          "en": "Login Hours on the user’s Profile",
          "fr": "Login Hours sur le Profile de l’utilisateur"
        },
        {
          "en": "Organization-Wide Defaults",
          "fr": "Organization-Wide Defaults"
        },
        {
          "en": "A Sharing Rule",
          "fr": "Une Sharing Rule"
        },
        {
          "en": "The user’s locale",
          "fr": "Le Locale de l’utilisateur"
        }
      ],
      "answer": 0,
      "explanation": {
        "en": "Login Hours are configured on Profiles and restrict when users assigned to that profile can log in.",
        "fr": "Les Login Hours se configurent sur les Profiles et limitent les horaires de connexion des utilisateurs affectés à ce Profile."
      },
      "distractorExplanations": {
        "en": [
          "",
          "OWD controls record visibility, not permitted login hours.",
          "Sharing Rules grant record access, not sign-in schedules.",
          "Locale affects regional formats, not login time restrictions."
        ],
        "fr": [
          "",
          "OWD contrôle la visibilité des enregistrements, pas les horaires de connexion autorisés.",
          "Les Sharing Rules accordent l’accès aux enregistrements, pas les horaires de connexion.",
          "Locale règle les formats régionaux, pas les restrictions horaires de connexion."
        ]
      }
    },
    {
      "id": "q2",
      "lessonId": "lesson-03",
      "topicId": "object-relationships",
      "domain": "objects",
      "type": "single",
      "question": {
        "en": "Which relationship supports roll-up summary fields on the parent object?",
        "fr": "Quelle relation permet de créer des champs Roll-Up Summary sur l’objet parent ?"
      },
      "options": [
        {
          "en": "Lookup",
          "fr": "Lookup"
        },
        {
          "en": "External Lookup",
          "fr": "External Lookup"
        },
        {
          "en": "Master-Detail",
          "fr": "Master-Detail"
        },
        {
          "en": "Indirect Lookup",
          "fr": "Indirect Lookup"
        }
      ],
      "answer": 2,
      "explanation": {
        "en": "Roll-up summary fields summarize values from related detail records in a master-detail relationship.",
        "fr": "Les champs Roll-Up Summary agrègent les valeurs des enregistrements enfants dans une relation Master-Detail."
      },
      "distractorExplanations": {
        "en": [
          "Lookup does not provide the standard Master-Detail roll-up behavior in this scenario.",
          "External Lookup links external-object data; it is not the relationship used for this roll-up.",
          "",
          "Indirect Lookup matches external records to a parent; it does not enable this roll-up summary."
        ],
        "fr": [
          "Lookup ne fournit pas le comportement Roll-Up Master-Detail attendu dans ce cas.",
          "External Lookup relie des données d’objet externe ; ce n’est pas la relation utilisée pour ce roll-up.",
          "",
          "Indirect Lookup associe des données externes à un parent ; il ne permet pas ce Roll-Up Summary."
        ]
      }
    },
    {
      "id": "c2-q22",
      "lessonId": "lesson-02",
      "topicId": "security-controls-audit",
      "domain": "config",
      "type": "single",
      "question": {
        "en": "A security lead wants to know which administrator changed a Profile permission yesterday. Which tool should the admin use?",
        "fr": "Le responsable sécurité veut savoir quel administrateur a modifié une permission de Profile hier. Quel outil faut-il utiliser ?"
      },
      "options": [
        {
          "en": "Login History",
          "fr": "Login History"
        },
        {
          "en": "Setup Audit Trail",
          "fr": "Setup Audit Trail"
        },
        {
          "en": "Field History Tracking",
          "fr": "Field History Tracking"
        },
        {
          "en": "Identity Verification History",
          "fr": "Identity Verification History"
        }
      ],
      "answer": 1,
      "explanation": {
        "en": "Setup Audit Trail records configuration changes made in Setup and shows the date, user, and action. Login History tracks sign-ins; Field History Tracking tracks selected business-record field changes.",
        "fr": "Setup Audit Trail enregistre les changements de configuration effectués dans Setup et affiche la date, l’utilisateur et l’action. Login History suit les connexions ; Field History Tracking suit les changements de champs métier sélectionnés."
      },
      "distractorExplanations": {
        "en": [
          "Login History tracks sign-in attempts, not Setup configuration changes.",
          "",
          "Field History Tracking records selected changes to business-record fields.",
          "Identity Verification History records identity checks, not Profile edits."
        ],
        "fr": [
          "Login History suit les tentatives de connexion, pas les changements de configuration Setup.",
          "",
          "Field History Tracking enregistre certains changements de champs métier.",
          "Identity Verification History enregistre les vérifications d’identité, pas les modifications de Profile."
        ]
      }
    },
    {
      "id": "c2-q23",
      "lessonId": "lesson-02",
      "topicId": "security-controls-audit",
      "domain": "config",
      "type": "single",
      "question": {
        "en": "Only five employees should be able to use a specific Agentforce Employee agent. What is the most targeted declarative approach?",
        "fr": "Seuls cinq employés doivent pouvoir utiliser un Agentforce Employee agent précis. Quelle approche déclarative permet le ciblage le plus précis ?"
      },
      "options": [
        {
          "en": "Add the agent to a Permission Set and assign it only to those employees",
          "fr": "Activer l’agent dans un Permission Set et attribuer ce Permission Set uniquement à ces employés"
        },
        {
          "en": "Give every employee the System Administrator profile",
          "fr": "Attribuer le Profile System Administrator à tous les employés"
        },
        {
          "en": "Change the organization-wide defaults",
          "fr": "Modifier les Organization-Wide Defaults"
        },
        {
          "en": "Add all employees to the same role",
          "fr": "Placer tous les employés dans le même rôle"
        }
      ],
      "answer": 0,
      "explanation": {
        "en": "Agent access for Employee agents can be enabled through a Profile or Permission Set. A dedicated Permission Set can be assigned only to the five intended users.",
        "fr": "L’accès à un Employee agent peut être activé via un Profile ou un Permission Set. Un Permission Set dédié peut être attribué uniquement aux cinq utilisateurs visés."
      },
      "distractorExplanations": {
        "en": [
          "",
          "Giving everyone System Administrator access is far broader than granting access to five employees.",
          "OWD controls record-level defaults, not who can launch an agent.",
          "A role groups users for record access; it is not the targeted agent entitlement."
        ],
        "fr": [
          "",
          "Donner l’accès System Administrator à tous est bien plus large que d’autoriser cinq employés.",
          "OWD règle l’accès par défaut aux enregistrements, pas qui peut lancer un agent.",
          "Un rôle organise l’accès aux enregistrements ; ce n’est pas l’entitlement ciblé de l’agent."
        ]
      }
    },
    {
      "id": "c2-q24",
      "lessonId": "lesson-02",
      "topicId": "security-controls-audit",
      "domain": "config",
      "type": "single",
      "question": {
        "en": "Which statement correctly distinguishes the employee’s access to an agent from the agent user’s data access?",
        "fr": "Quelle affirmation distingue correctement l’accès de l’employé à un agent de l’accès de l’agent user aux données ?"
      },
      "options": [
        {
          "en": "They are the same permission and are configured in OWD",
          "fr": "C’est la même permission, configurée dans les OWD"
        },
        {
          "en": "Employee Agent Access controls who can use the agent; the agent user’s permissions control which data the agent can access",
          "fr": "Employee Agent Access contrôle qui peut utiliser l’agent ; les permissions de l’agent user contrôlent les données auxquelles l’agent peut accéder"
        },
        {
          "en": "The employee’s role automatically grants the agent access to all records",
          "fr": "Le rôle de l’employé donne automatiquement à l’agent accès à tous les enregistrements"
        },
        {
          "en": "Agent users do not need object or record permissions",
          "fr": "Les agent users n’ont pas besoin de permissions objet ou enregistrement"
        }
      ],
      "answer": 1,
      "explanation": {
        "en": "These are two separate authorization questions. The human user must be allowed to launch the agent, and the agent execution identity must have least-privilege access to the data and actions it needs.",
        "fr": "Ce sont deux questions d’autorisation distinctes. L’utilisateur humain doit être autorisé à lancer l’agent et l’identité d’exécution de l’agent doit disposer des accès minimaux aux données et actions nécessaires."
      },
      "distractorExplanations": {
        "en": [
          "OWD manages record sharing and does not combine employee launch access with agent data access.",
          "",
          "A role does not automatically authorize an employee to launch the agent or grant the agent all records.",
          "The agent execution user still needs appropriate permissions and sharing for its data access."
        ],
        "fr": [
          "OWD gère le partage des enregistrements et ne regroupe pas l’accès de l’employé et celui de l’agent.",
          "",
          "Un rôle n’autorise pas automatiquement l’employé à lancer l’agent ni l’agent à lire tous les enregistrements.",
          "L’utilisateur d’exécution de l’agent a toujours besoin de permissions et de partage adaptés aux données."
        ]
      }
    },
    {
      "id": "c2-q25",
      "lessonId": "lesson-02",
      "topicId": "security-controls-audit",
      "domain": "config",
      "type": "single",
      "question": {
        "en": "Where should an admin look to review identity-verification events such as MFA challenges, rather than ordinary sign-in attempts?",
        "fr": "Où un admin doit-il consulter les événements de vérification d’identité comme les challenges MFA, plutôt que les simples tentatives de connexion ?"
      },
      "options": [
        {
          "en": "Identity Verification History",
          "fr": "Identity Verification History"
        },
        {
          "en": "Setup Audit Trail",
          "fr": "Setup Audit Trail"
        },
        {
          "en": "Login Hours",
          "fr": "Login Hours"
        },
        {
          "en": "Company Information",
          "fr": "Company Information"
        }
      ],
      "answer": 0,
      "explanation": {
        "en": "Identity Verification History records identity-verification events. Login History records sign-in attempts, while Setup Audit Trail records admin configuration changes.",
        "fr": "Identity Verification History enregistre les événements de vérification d’identité. Login History enregistre les tentatives de connexion, tandis que Setup Audit Trail enregistre les changements de configuration effectués par les admins."
      },
      "distractorExplanations": {
        "en": [
          "",
          "Setup Audit Trail records Setup changes rather than identity-verification events.",
          "Login Hours restrict when users can sign in; they do not report MFA challenges.",
          "Company Information summarizes org details, not authentication events."
        ],
        "fr": [
          "",
          "Setup Audit Trail enregistre les changements Setup, pas les vérifications d’identité.",
          "Login Hours limitent les horaires de connexion ; elles ne recensent pas les défis MFA.",
          "Company Information résume les détails de l’org, pas les événements d’authentification."
        ]
      }
    },
    {
      "id": "c2-q28",
      "lessonId": "lesson-02",
      "topicId": "company-settings",
      "domain": "config",
      "type": "single",
      "question": {
        "en": "Where should an admin check the org edition and available user licenses?",
        "fr": "Où l’admin doit-il vérifier l’édition de l’org et les licences utilisateur disponibles ?"
      },
      "options": [
        {
          "en": "Setup → Company Information",
          "fr": "Setup → Company Information"
        },
        {
          "en": "Setup → Sharing Settings",
          "fr": "Setup → Sharing Settings"
        },
        {
          "en": "The user’s personal settings",
          "fr": "Les paramètres personnels de l’utilisateur"
        },
        {
          "en": "Setup Audit Trail",
          "fr": "Setup Audit Trail"
        }
      ],
      "answer": 0,
      "explanation": {
        "en": "Company Information summarizes key org properties and license counts.",
        "fr": "Company Information récapitule les principales propriétés de l’org et les licences."
      },
      "distractorExplanations": {
        "en": [
          "",
          "Sharing Settings configures sharing behavior rather than license inventory.",
          "Personal settings apply to an individual user and do not show org license counts.",
          "Setup Audit Trail lists Setup changes, not current license capacity."
        ],
        "fr": [
          "",
          "Sharing Settings configure le partage, pas l’inventaire des licences.",
          "Les paramètres personnels concernent un utilisateur et n’affichent pas les licences de l’org.",
          "Setup Audit Trail liste les changements Setup, pas la capacité de licence actuelle."
        ]
      }
    },
    {
      "id": "c2-q29",
      "lessonId": "lesson-02",
      "topicId": "company-settings",
      "domain": "config",
      "type": "single",
      "question": {
        "en": "An admin changes the org’s default locale. What should they expect for users who already have a personal locale preference?",
        "fr": "L’admin modifie le locale par défaut de l’org. Que faut-il prévoir pour les utilisateurs qui ont déjà leur propre préférence ?"
      },
      "options": [
        {
          "en": "Their personal setting is not necessarily overwritten",
          "fr": "Leur paramètre personnel n’est pas nécessairement remplacé"
        },
        {
          "en": "All existing records are reformatted permanently",
          "fr": "Tous les enregistrements existants sont reformattés définitivement"
        },
        {
          "en": "Their Profile is automatically replaced",
          "fr": "Leur Profile est automatiquement remplacé"
        },
        {
          "en": "Their user license is changed",
          "fr": "Leur User License est modifiée"
        }
      ],
      "answer": 0,
      "explanation": {
        "en": "Org defaults are starting values; users can retain or select supported personal preferences.",
        "fr": "Les valeurs par défaut de l’org servent de point de départ ; les utilisateurs peuvent conserver ou choisir des préférences personnelles prises en charge."
      },
      "distractorExplanations": {
        "en": [
          "",
          "Changing a locale default does not permanently rewrite stored records.",
          "Locale changes do not replace a user’s Profile.",
          "Locale settings do not change the assigned user license."
        ],
        "fr": [
          "",
          "Changer le Locale par défaut ne reformate pas définitivement les enregistrements stockés.",
          "Changer le Locale ne remplace pas le Profile de l’utilisateur.",
          "Les paramètres Locale ne changent pas la licence utilisateur."
        ]
      }
    },
    {
      "id": "c2-q30",
      "lessonId": "lesson-02",
      "topicId": "locale-currency-fiscal",
      "domain": "config",
      "type": "single",
      "question": {
        "en": "Users need dates displayed as DD/MM/YYYY. Which setting controls that regional format?",
        "fr": "Les utilisateurs veulent afficher les dates au format JJ/MM/AAAA. Quel paramètre contrôle ce format régional ?"
      },
      "options": [
        {
          "en": "Locale",
          "fr": "Locale"
        },
        {
          "en": "Time Zone",
          "fr": "Time Zone"
        },
        {
          "en": "Corporate Currency",
          "fr": "Corporate Currency"
        },
        {
          "en": "Language",
          "fr": "Language"
        }
      ],
      "answer": 0,
      "explanation": {
        "en": "Locale controls regional formats such as dates and numbers; Time Zone controls displayed time.",
        "fr": "Locale contrôle les formats régionaux comme les dates et les nombres ; Time Zone contrôle l’heure affichée."
      },
      "distractorExplanations": {
        "en": [
          "",
          "Time Zone affects time display, not regional date order.",
          "Corporate Currency controls the org’s currency configuration, not date formatting.",
          "Language changes interface text; Locale controls regional formats."
        ],
        "fr": [
          "",
          "Time Zone affecte l’affichage de l’heure, pas l’ordre régional de la date.",
          "Corporate Currency règle la devise de l’org, pas le format des dates.",
          "Language change les textes de l’interface ; Locale contrôle les formats régionaux."
        ]
      }
    },
    {
      "id": "c2-q31",
      "lessonId": "lesson-02",
      "topicId": "ui-defaults",
      "domain": "config",
      "type": "single",
      "question": {
        "en": "Sales and Service need different default Home pages by app. What should the admin configure?",
        "fr": "Sales et Service ont besoin de Home pages différentes selon l’app. Que doit configurer l’admin ?"
      },
      "options": [
        {
          "en": "Build and activate Home pages in Lightning App Builder",
          "fr": "Créer et activer les Home pages dans Lightning App Builder"
        },
        {
          "en": "Create a Sharing Rule for each team",
          "fr": "Créer une Sharing Rule pour chaque équipe"
        },
        {
          "en": "Change the org-wide defaults",
          "fr": "Modifier les Organization-Wide Defaults"
        },
        {
          "en": "Create a report folder",
          "fr": "Créer un dossier de rapports"
        }
      ],
      "answer": 0,
      "explanation": {
        "en": "Lightning Home pages are built in Lightning App Builder and activated for the intended audience.",
        "fr": "Les Home pages Lightning se créent dans Lightning App Builder et s’activent pour l’audience voulue."
      },
      "distractorExplanations": {
        "en": [
          "",
          "Sharing Rules control record access, not Home page assignment.",
          "OWD establishes record-sharing defaults, not app-specific Home pages.",
          "Report folders control report visibility, not which Home page opens."
        ],
        "fr": [
          "",
          "Les Sharing Rules contrôlent l’accès aux enregistrements, pas l’affectation de Home Page.",
          "OWD définit le partage par défaut, pas les Home Pages par app.",
          "Les dossiers de rapports contrôlent leur visibilité, pas la Home Page affichée."
        ]
      }
    },
    {
      "id": "c2-q32",
      "lessonId": "lesson-02",
      "topicId": "ui-defaults",
      "domain": "config",
      "type": "single",
      "question": {
        "en": "A user can open a public List View but cannot open some records in it. What is the best explanation?",
        "fr": "Un utilisateur voit une List View publique, mais ne peut pas ouvrir certains enregistrements de la liste. Quelle est la meilleure explication ?"
      },
      "options": [
        {
          "en": "The List View does not grant access to the records",
          "fr": "La List View n’accorde pas l’accès aux enregistrements"
        },
        {
          "en": "Public List Views grant Modify All",
          "fr": "Les List Views publiques accordent Modify All"
        },
        {
          "en": "The user must have a different Home page",
          "fr": "L’utilisateur doit avoir une autre Home page"
        },
        {
          "en": "A List View replaces object permissions",
          "fr": "Une List View remplace les permissions objet"
        }
      ],
      "answer": 0,
      "explanation": {
        "en": "List View visibility controls the view definition, not record-level access.",
        "fr": "La visibilité de la List View concerne la définition de la vue, pas l’accès aux enregistrements."
      },
      "distractorExplanations": {
        "en": [
          "",
          "Public List View means users can see the view definition, not modify every listed record.",
          "A different Home page does not grant access to records in the list.",
          "List Views filter and display records; object and record permissions still apply."
        ],
        "fr": [
          "",
          "Une List View publique rend visible la vue, pas modifiables tous les enregistrements listés.",
          "Une autre Home Page n’accorde pas l’accès aux enregistrements de la liste.",
          "Les List Views filtrent et affichent les enregistrements ; les permissions objet et partage restent applicables."
        ]
      }
    },
    {
      "id": "c2-q33",
      "lessonId": "lesson-02",
      "topicId": "licenses",
      "domain": "config",
      "type": "single",
      "question": {
        "en": "A feature requires an additional licensed entitlement. A Permission Set alone cannot grant it. What should the admin check?",
        "fr": "Une fonctionnalité nécessite un droit sous licence supplémentaire. Un Permission Set seul ne suffit pas. Que doit vérifier l’admin ?"
      },
      "options": [
        {
          "en": "The required Permission Set License or Feature License",
          "fr": "La Permission Set License ou Feature License requise"
        },
        {
          "en": "The user’s Role Hierarchy position",
          "fr": "La position de l’utilisateur dans la Role Hierarchy"
        },
        {
          "en": "The object’s OWD value",
          "fr": "La valeur OWD de l’objet"
        },
        {
          "en": "The user’s default Home page",
          "fr": "La Home page par défaut de l’utilisateur"
        }
      ],
      "answer": 0,
      "explanation": {
        "en": "A Permission Set grants permissions but cannot bypass product or license entitlement requirements.",
        "fr": "Un Permission Set accorde des permissions, mais ne contourne pas les droits produits ou licences requis."
      },
      "distractorExplanations": {
        "en": [
          "",
          "Role position affects record access, not product entitlement.",
          "OWD controls record visibility, not whether a licensed feature is available.",
          "Home page configuration does not grant a licensed feature."
        ],
        "fr": [
          "",
          "La position dans les rôles affecte l’accès aux enregistrements, pas l’entitlement produit.",
          "OWD règle la visibilité des enregistrements, pas la disponibilité d’une fonctionnalité sous licence.",
          "La configuration de Home Page n’accorde pas une fonctionnalité sous licence."
        ]
      }
    },
    {
      "id": "c2-q34",
      "lessonId": "lesson-02",
      "topicId": "security-layers",
      "domain": "config",
      "type": "single",
      "question": {
        "en": "A user has Read access to an object and the field is visible, but records owned by another team are missing. Which layer should be reviewed?",
        "fr": "L’utilisateur a Read sur l’objet et le champ est visible, mais les enregistrements d’une autre équipe n’apparaissent pas. Quelle couche faut-il vérifier ?"
      },
      "options": [
        {
          "en": "Record-level sharing",
          "fr": "Le partage au niveau des enregistrements"
        },
        {
          "en": "Field-Level Security",
          "fr": "Field-Level Security"
        },
        {
          "en": "The user’s interface language",
          "fr": "La langue de l’interface utilisateur"
        },
        {
          "en": "The record page layout",
          "fr": "Le Page Layout de l’enregistrement"
        }
      ],
      "answer": 0,
      "explanation": {
        "en": "Object and field access are present; visibility of particular records is controlled by ownership and sharing.",
        "fr": "Les accès objet et champ sont présents ; la visibilité de certains enregistrements dépend de la propriété et du partage."
      },
      "distractorExplanations": {
        "en": [
          "",
          "Field-Level Security is already satisfied because the field is visible.",
          "Interface language does not control record sharing.",
          "A record page layout cannot grant access to records owned by another team."
        ],
        "fr": [
          "",
          "Field-Level Security est déjà satisfaite puisque le champ est visible.",
          "La langue de l’interface ne contrôle pas le partage des enregistrements.",
          "Un Page Layout ne peut pas accorder l’accès aux enregistrements d’une autre équipe."
        ]
      }
    },
    {
      "id": "c2-q35",
      "lessonId": "lesson-02",
      "topicId": "org-wide-defaults",
      "domain": "config",
      "type": "single",
      "question": {
        "en": "Users should see only records they own unless access is explicitly opened later. Which OWD is the best starting point?",
        "fr": "Les utilisateurs ne doivent voir que leurs propres enregistrements, sauf ouverture explicite ensuite. Quel OWD choisir comme point de départ ?"
      },
      "options": [
        {
          "en": "Private",
          "fr": "Private"
        },
        {
          "en": "Public Read/Write",
          "fr": "Public Read/Write"
        },
        {
          "en": "Public Read Only",
          "fr": "Public Read Only"
        },
        {
          "en": "Modify All",
          "fr": "Modify All"
        }
      ],
      "answer": 0,
      "explanation": {
        "en": "Private is the restrictive baseline; use sharing features to extend access when needed.",
        "fr": "Private est la base restrictive ; utilise les outils de partage pour élargir l’accès si nécessaire."
      },
      "distractorExplanations": {
        "en": [
          "",
          "Public Read/Write gives users broader access than the requested owner-only baseline.",
          "Public Read Only still exposes records to other users by default.",
          "Modify All is a broad permission, not a restrictive OWD setting."
        ],
        "fr": [
          "",
          "Public Read/Write donne un accès plus large que la base limitée au propriétaire.",
          "Public Read Only expose quand même les enregistrements aux autres utilisateurs par défaut.",
          "Modify All est une permission large, pas un réglage OWD restrictif."
        ]
      }
    },
    {
      "id": "c2-q36",
      "lessonId": "lesson-02",
      "topicId": "org-wide-defaults",
      "domain": "config",
      "type": "single",
      "question": {
        "en": "A supported child record should inherit access from its parent record. Which OWD option fits?",
        "fr": "Un enregistrement enfant compatible doit hériter de l’accès de son parent. Quelle option OWD convient ?"
      },
      "options": [
        {
          "en": "Controlled by Parent",
          "fr": "Controlled by Parent"
        },
        {
          "en": "Public Read/Write",
          "fr": "Public Read/Write"
        },
        {
          "en": "Private",
          "fr": "Private"
        },
        {
          "en": "Login Hours",
          "fr": "Login Hours"
        }
      ],
      "answer": 0,
      "explanation": {
        "en": "Controlled by Parent makes the child record follow its parent’s access, where the relationship supports it.",
        "fr": "Controlled by Parent fait suivre à l’enregistrement enfant l’accès du parent, lorsque la relation le permet."
      },
      "distractorExplanations": {
        "en": [
          "",
          "Public Read/Write grants broad independent record access rather than inheriting parent access.",
          "Private does not make the child follow its parent’s access.",
          "Login Hours restrict sign-in time, not related-record access."
        ],
        "fr": [
          "",
          "Public Read/Write accorde un accès large indépendant au lieu d’hériter du parent.",
          "Private ne fait pas hériter l’accès de l’enfant depuis son parent.",
          "Login Hours limitent les heures de connexion, pas l’accès aux enregistrements liés."
        ]
      }
    },
    {
      "id": "c2-q37",
      "lessonId": "lesson-02",
      "topicId": "role-hierarchy-sharing",
      "domain": "config",
      "type": "single",
      "question": {
        "en": "Marketing needs Read access to Leads where Source = Webinar, regardless of owner. Which sharing tool fits?",
        "fr": "Marketing doit lire les Leads dont Source = Webinar, quel que soit leur propriétaire. Quel outil de partage convient ?"
      },
      "options": [
        {
          "en": "Criteria-based Sharing Rule",
          "fr": "Criteria-Based Sharing Rule"
        },
        {
          "en": "Role Hierarchy",
          "fr": "Role Hierarchy"
        },
        {
          "en": "Manual Sharing on every record",
          "fr": "Manual Sharing sur chaque enregistrement"
        },
        {
          "en": "Permission Set Group",
          "fr": "Permission Set Group"
        }
      ],
      "answer": 0,
      "explanation": {
        "en": "A criteria-based Sharing Rule grants access automatically based on record field values.",
        "fr": "Une Criteria-Based Sharing Rule accorde automatiquement l’accès selon les valeurs des champs de l’enregistrement."
      },
      "distractorExplanations": {
        "en": [
          "",
          "Role Hierarchy grants access by role relationships, not matching a Lead field value.",
          "Manual Sharing requires individual record sharing instead of an automatic criteria rule.",
          "A Permission Set Group bundles permissions; it does not share records by criteria."
        ],
        "fr": [
          "",
          "Role Hierarchy accorde l’accès selon les rôles, pas selon une valeur de champ Lead.",
          "Manual Sharing exige un partage manuel de chaque enregistrement, pas une règle automatique.",
          "Un Permission Set Group regroupe des permissions ; il ne partage pas les enregistrements selon des critères."
        ]
      }
    },
    {
      "id": "c2-q38",
      "lessonId": "lesson-02",
      "topicId": "sandboxes",
      "domain": "config",
      "type": "single",
      "question": {
        "en": "A test team needs metadata and a selected sample of production records. Which sandbox type should they use?",
        "fr": "Une équipe de test a besoin des métadonnées et d’un échantillon choisi des données de production. Quel type de sandbox choisir ?"
      },
      "options": [
        {
          "en": "Partial Copy",
          "fr": "Partial Copy"
        },
        {
          "en": "Developer",
          "fr": "Developer"
        },
        {
          "en": "Developer Pro",
          "fr": "Developer Pro"
        },
        {
          "en": "Full",
          "fr": "Full"
        }
      ],
      "answer": 0,
      "explanation": {
        "en": "Partial Copy includes metadata and selected sample data defined by a Sandbox Template.",
        "fr": "Partial Copy inclut les métadonnées et un échantillon de données défini par un Sandbox Template."
      },
      "distractorExplanations": {
        "en": [
          "",
          "Developer sandboxes copy metadata but not a selected production-data sample.",
          "Developer Pro adds sandbox storage but still does not copy a production-data sample.",
          "Full copies all production data rather than a selected sample."
        ],
        "fr": [
          "",
          "Developer copie les métadonnées, pas un échantillon de données de production.",
          "Developer Pro offre plus de stockage, mais ne copie toujours pas un échantillon de production.",
          "Full copie toutes les données de production, pas un échantillon choisi."
        ]
      }
    },
    {
      "id": "c2-q39",
      "lessonId": "lesson-02",
      "topicId": "login-security",
      "domain": "config",
      "type": "single",
      "question": {
        "en": "Users assigned to a Profile must be blocked from logging in outside specified weekdays and hours. What should the admin configure?",
        "fr": "Les utilisateurs d’un Profile ne doivent pas se connecter en dehors de certains jours et horaires. Que doit configurer l’admin ?"
      },
      "options": [
        {
          "en": "Login Hours on the Profile",
          "fr": "Login Hours sur le Profile"
        },
        {
          "en": "Network Access trusted IPs",
          "fr": "Network Access Trusted IPs"
        },
        {
          "en": "A Sharing Rule",
          "fr": "Une Sharing Rule"
        },
        {
          "en": "A Permission Set Group",
          "fr": "Un Permission Set Group"
        }
      ],
      "answer": 0,
      "explanation": {
        "en": "Login Hours are configured on Profiles and restrict when assigned users can log in.",
        "fr": "Login Hours se configurent sur les Profiles et limitent les horaires de connexion des utilisateurs concernés."
      },
      "distractorExplanations": {
        "en": [
          "",
          "Trusted IPs reduce verification prompts; they are not the Profile login-hours control.",
          "Sharing Rules govern record access, not permitted login times.",
          "Permission Set Groups bundle permissions and do not schedule sign-ins."
        ],
        "fr": [
          "",
          "Les Trusted IPs réduisent les vérifications ; elles ne règlent pas les horaires du Profile.",
          "Les Sharing Rules règlent l’accès aux enregistrements, pas les horaires de connexion.",
          "Les Permission Set Groups regroupent des permissions et ne planifient pas les connexions."
        ]
      }
    },
    {
      "id": "c3-q01",
      "lessonId": "lesson-03",
      "topicId": "standard-custom-objects",
      "domain": "objects",
      "type": "single",
      "question": {
        "en": "A company tracks equipment rentals as records separate from Accounts and Opportunities. What should the admin create?",
        "fr": "L’entreprise suit des locations de matériel séparément des Accounts et Opportunities. Que doit créer l’admin ?"
      },
      "options": [
        {
          "en": "A new standard object",
          "fr": "Un nouvel objet standard"
        },
        {
          "en": "A custom object",
          "fr": "Un objet personnalisé"
        },
        {
          "en": "A new user profile",
          "fr": "Un nouveau Profile utilisateur"
        },
        {
          "en": "A record type on Account",
          "fr": "Un Record Type sur Account"
        }
      ],
      "answer": 1,
      "explanation": {
        "en": "A custom object is appropriate for a distinct business entity that is not represented by a suitable standard object.",
        "fr": "Un objet personnalisé convient à une entité métier distincte qui ne correspond pas à un objet standard adapté."
      },
      "distractorExplanations": {
        "en": [
          "Admins cannot create new standard objects; Salesforce provides them.",
          "",
          "A Profile represents user permissions and settings, not rental records.",
          "A Record Type separates processes or choices on an existing object; it does not create a new entity."
        ],
        "fr": [
          "Les admins ne créent pas de nouveaux objets standards ; Salesforce les fournit.",
          "",
          "Un Profile représente des permissions et réglages utilisateur, pas les locations.",
          "Un Record Type sépare les processus ou choix d’un objet existant ; il ne crée pas une nouvelle entité."
        ]
      }
    },
    {
      "id": "c3-q02",
      "lessonId": "lesson-03",
      "topicId": "standard-custom-objects",
      "domain": "objects",
      "type": "single",
      "question": {
        "en": "Which object is provided as a standard Salesforce object?",
        "fr": "Quel objet est fourni comme objet standard Salesforce ?"
      },
      "options": [
        {
          "en": "Equipment Rental",
          "fr": "Equipment Rental"
        },
        {
          "en": "Property Listing",
          "fr": "Property Listing"
        },
        {
          "en": "Opportunity",
          "fr": "Opportunity"
        },
        {
          "en": "Enrollment",
          "fr": "Enrollment"
        }
      ],
      "answer": 2,
      "explanation": {
        "en": "Opportunity is a standard object. The other examples would typically be custom objects if an org needs them.",
        "fr": "Opportunity est un objet standard. Les autres exemples seraient généralement des objets personnalisés si l’org en a besoin."
      },
      "distractorExplanations": {
        "en": [
          "Equipment Rental would be org-specific, so it would usually be custom.",
          "Property Listing is not one of the standard core objects named in the scenario.",
          "",
          "Enrollment is typically an org-specific junction entity, not a standard core object."
        ],
        "fr": [
          "Equipment Rental serait propre à l’org et serait généralement personnalisé.",
          "Property Listing ne fait pas partie des objets standards principaux du scénario.",
          "",
          "Enrollment est généralement une entité junction propre à l’org, pas un objet standard principal."
        ]
      }
    },
    {
      "id": "c3-q03",
      "lessonId": "lesson-03",
      "topicId": "standard-custom-objects",
      "domain": "objects",
      "type": "single",
      "question": {
        "en": "An admin sees the API name Invoice__c. What does the suffix usually indicate?",
        "fr": "Un admin voit l’API Name Invoice__c. Que signale généralement le suffixe ?"
      },
      "options": [
        {
          "en": "A custom object or field",
          "fr": "Un objet ou champ personnalisé"
        },
        {
          "en": "A read-only system field",
          "fr": "Un champ système en lecture seule"
        },
        {
          "en": "A standard Salesforce object",
          "fr": "Un objet standard Salesforce"
        },
        {
          "en": "A record type",
          "fr": "Un Record Type"
        }
      ],
      "answer": 0,
      "explanation": {
        "en": "Custom object and custom field API names typically use the __c suffix.",
        "fr": "Les API Names des objets et champs personnalisés utilisent généralement le suffixe __c."
      },
      "distractorExplanations": {
        "en": [
          "",
          "The suffix does not identify a read-only system field.",
          "Standard object API names do not typically use the custom __c suffix.",
          "A Record Type is object configuration, not an API name ending in __c."
        ],
        "fr": [
          "",
          "Ce suffixe ne désigne pas un champ système en lecture seule.",
          "Les API Names des objets standards n’utilisent généralement pas le suffixe personnalisé __c.",
          "Un Record Type est un réglage d’objet, pas un API Name terminé par __c."
        ]
      }
    },
    {
      "id": "c3-q04",
      "lessonId": "lesson-03",
      "topicId": "fields-data-types",
      "domain": "objects",
      "type": "single",
      "question": {
        "en": "A team needs a field with a simple Yes/No value. Which field type fits best?",
        "fr": "Une équipe a besoin d’un champ Oui/Non. Quel type convient le mieux ?"
      },
      "options": [
        {
          "en": "Text",
          "fr": "Text"
        },
        {
          "en": "Checkbox",
          "fr": "Checkbox"
        },
        {
          "en": "Date",
          "fr": "Date"
        },
        {
          "en": "Currency",
          "fr": "Currency"
        }
      ],
      "answer": 1,
      "explanation": {
        "en": "A Checkbox stores a true/false choice.",
        "fr": "Un Checkbox stocke un choix vrai/faux."
      },
      "distractorExplanations": {
        "en": [
          "Text stores characters and does not enforce a Boolean Yes/No value.",
          "",
          "Date stores a calendar date, not a true/false value.",
          "Currency stores a monetary amount, not a Yes/No choice."
        ],
        "fr": [
          "Text stocke des caractères et n’impose pas une valeur booléenne Oui/Non.",
          "",
          "Date stocke une date calendaire, pas une valeur vrai/faux.",
          "Currency stocke un montant, pas un choix Oui/Non."
        ]
      }
    },
    {
      "id": "c3-q05",
      "lessonId": "lesson-03",
      "topicId": "fields-data-types",
      "domain": "objects",
      "type": "single",
      "question": {
        "en": "Users need a margin value calculated from revenue and cost on the same record. Which field should the admin consider?",
        "fr": "Les utilisateurs veulent calculer la marge à partir du revenu et du coût du même enregistrement. Quel champ l’admin doit-il envisager ?"
      },
      "options": [
        {
          "en": "Formula",
          "fr": "Formula"
        },
        {
          "en": "Roll-Up Summary",
          "fr": "Roll-Up Summary"
        },
        {
          "en": "Multi-Select Picklist",
          "fr": "Multi-Select Picklist"
        },
        {
          "en": "Lookup",
          "fr": "Lookup"
        }
      ],
      "answer": 0,
      "explanation": {
        "en": "A Formula field calculates a value from other available fields without manual entry.",
        "fr": "Un champ Formula calcule une valeur à partir d’autres champs disponibles, sans saisie manuelle."
      },
      "distractorExplanations": {
        "en": [
          "",
          "Roll-Up Summary aggregates related detail records; the inputs here are fields on the same record.",
          "A Multi-Select Picklist stores selected labels, not a calculation.",
          "Lookup links records; it does not calculate margin."
        ],
        "fr": [
          "",
          "Roll-Up Summary agrège des enregistrements détail liés ; ici les valeurs viennent du même record.",
          "Une Multi-Select Picklist stocke des choix, pas un calcul.",
          "Lookup relie des enregistrements ; il ne calcule pas une marge."
        ]
      }
    },
    {
      "id": "c3-q06",
      "lessonId": "lesson-03",
      "topicId": "fields-data-types",
      "domain": "objects",
      "type": "single",
      "question": {
        "en": "A parent record needs the sum of Amount on its related custom detail records. Which field is designed for this?",
        "fr": "Un enregistrement parent doit afficher la somme des Amount de ses enregistrements détail personnalisés. Quel champ est prévu pour cela ?"
      },
      "options": [
        {
          "en": "Long Text Area",
          "fr": "Long Text Area"
        },
        {
          "en": "Formula",
          "fr": "Formula"
        },
        {
          "en": "Roll-Up Summary",
          "fr": "Roll-Up Summary"
        },
        {
          "en": "Picklist",
          "fr": "Picklist"
        }
      ],
      "answer": 2,
      "explanation": {
        "en": "A Roll-Up Summary can aggregate detail records in a supported Master-Detail relationship.",
        "fr": "Un Roll-Up Summary peut agréger des enregistrements détail dans une relation Master-Detail compatible."
      },
      "distractorExplanations": {
        "en": [
          "Long Text Area stores entered text, not a sum of related values.",
          "A Formula field calculates from fields available to it; a parent aggregate over child records calls for a Roll-Up Summary in a supported relationship.",
          "",
          "Picklist stores a selected value rather than aggregating detail amounts."
        ],
        "fr": [
          "Long Text Area stocke du texte saisi, pas la somme de valeurs liées.",
          "Formula calcule à partir de champs accessibles ; un agrégat parent sur les enfants demande un Roll-Up Summary dans une relation compatible.",
          "",
          "Picklist stocke une valeur choisie au lieu d’agréger les montants détail."
        ]
      }
    },
    {
      "id": "c3-q07",
      "lessonId": "lesson-03",
      "topicId": "object-relationships",
      "domain": "objects",
      "type": "single",
      "question": {
        "en": "A child record should be able to exist independently and keep its own ownership. Which relationship is the better fit?",
        "fr": "Un enregistrement enfant doit pouvoir exister seul et garder son propre propriétaire. Quelle relation convient ?"
      },
      "options": [
        {
          "en": "Master-Detail",
          "fr": "Master-Detail"
        },
        {
          "en": "Lookup",
          "fr": "Lookup"
        },
        {
          "en": "Roll-Up Summary",
          "fr": "Roll-Up Summary"
        },
        {
          "en": "Record Type",
          "fr": "Record Type"
        }
      ],
      "answer": 1,
      "explanation": {
        "en": "Lookup relationships keep the related records more independent; a Master-Detail child inherits ownership and sharing.",
        "fr": "Lookup garde les enregistrements plus indépendants ; un enfant Master-Detail hérite de la propriété et du partage."
      },
      "distractorExplanations": {
        "en": [
          "Master-Detail makes the detail dependent on its master and inherit sharing and ownership.",
          "",
          "Roll-Up Summary is a field type, not a relationship between records.",
          "Record Type changes process and picklist choices; it does not link records."
        ],
        "fr": [
          "Master-Detail rend le détail dépendant du maître et lui fait hériter propriété et partage.",
          "",
          "Roll-Up Summary est un type de champ, pas une relation entre enregistrements.",
          "Record Type modifie les choix de processus et picklist ; il ne relie pas les enregistrements."
        ]
      }
    },
    {
      "id": "c3-q08",
      "lessonId": "lesson-03",
      "topicId": "object-relationships",
      "domain": "objects",
      "type": "single",
      "question": {
        "en": "Students can enroll in many courses, and each course has many students. What data model pattern fits?",
        "fr": "Les élèves peuvent suivre plusieurs cours et chaque cours accueille plusieurs élèves. Quel modèle convient ?"
      },
      "options": [
        {
          "en": "A single lookup from Student to Course",
          "fr": "Un seul Lookup de Student vers Course"
        },
        {
          "en": "A junction object related to both objects",
          "fr": "Un objet junction relié aux deux objets"
        },
        {
          "en": "A new picklist on Student",
          "fr": "Une nouvelle picklist sur Student"
        },
        {
          "en": "A Record Type for each student",
          "fr": "Un Record Type par élève"
        }
      ],
      "answer": 1,
      "explanation": {
        "en": "A junction object represents the association between records on both sides of a many-to-many model.",
        "fr": "Un objet junction représente l’association entre les enregistrements des deux côtés d’un modèle many-to-many."
      },
      "distractorExplanations": {
        "en": [
          "One lookup from Student to Course cannot represent multiple enrollments on both sides by itself.",
          "",
          "A picklist cannot link each student record to multiple course records as related records.",
          "Record Types classify record choices; they do not create many-to-many relationships."
        ],
        "fr": [
          "Un seul Lookup de Student vers Course ne représente pas à lui seul plusieurs inscriptions des deux côtés.",
          "",
          "Une picklist ne relie pas chaque élève à plusieurs enregistrements Course.",
          "Les Record Types classent des choix d’enregistrements ; ils ne créent pas une relation many-to-many."
        ]
      }
    },
    {
      "id": "c3-q09",
      "lessonId": "lesson-03",
      "topicId": "record-types-processes",
      "domain": "objects",
      "type": "single",
      "question": {
        "en": "Two Opportunity teams need different Stage values. What should the admin configure?",
        "fr": "Deux équipes Opportunity ont besoin de valeurs Stage différentes. Que doit configurer l’admin ?"
      },
      "options": [
        {
          "en": "Separate Sales Processes linked to Record Types",
          "fr": "Des Sales Processes distincts liés à des Record Types"
        },
        {
          "en": "Separate page layouts only",
          "fr": "Des Page Layouts différents uniquement"
        },
        {
          "en": "A sharing rule for each stage",
          "fr": "Une Sharing Rule par étape"
        },
        {
          "en": "A custom object for each team",
          "fr": "Un objet personnalisé par équipe"
        }
      ],
      "answer": 0,
      "explanation": {
        "en": "Sales Processes define available Opportunity stages; Record Types make the appropriate process available to users.",
        "fr": "Les Sales Processes définissent les étapes Opportunity ; les Record Types rendent le processus adapté disponible aux utilisateurs."
      },
      "distractorExplanations": {
        "en": [
          "",
          "Page Layouts control record-page details, not which Opportunity stages are available.",
          "Sharing Rules grant record access; they do not define sales stages.",
          "Separate custom objects would duplicate the data model instead of configuring different Opportunity processes."
        ],
        "fr": [
          "",
          "Les Page Layouts contrôlent les détails de page, pas les étapes Opportunity disponibles.",
          "Les Sharing Rules accordent l’accès aux enregistrements ; elles ne définissent pas les étapes de vente.",
          "Des objets personnalisés distincts dupliqueraient le modèle au lieu de régler les processus Opportunity."
        ]
      }
    },
    {
      "id": "c3-q10",
      "lessonId": "lesson-03",
      "topicId": "record-types-processes",
      "domain": "objects",
      "type": "single",
      "question": {
        "en": "What does a Support Process define for Case records?",
        "fr": "Que définit un Support Process pour les enregistrements Case ?"
      },
      "options": [
        {
          "en": "The available Case Status values",
          "fr": "Les valeurs Case Status disponibles"
        },
        {
          "en": "Field-level security",
          "fr": "Field-Level Security"
        },
        {
          "en": "The record owner",
          "fr": "Le propriétaire de l’enregistrement"
        },
        {
          "en": "The Lightning page activation",
          "fr": "L’activation de la Lightning page"
        }
      ],
      "answer": 0,
      "explanation": {
        "en": "A Support Process controls the Case status values available to a record type.",
        "fr": "Un Support Process contrôle les valeurs Case Status disponibles pour un Record Type."
      },
      "distractorExplanations": {
        "en": [
          "",
          "Field-Level Security controls access to fields, not Case lifecycle statuses.",
          "The Case owner is assigned separately; a Support Process defines available statuses.",
          "Lightning page activation selects a page audience, not Case status values."
        ],
        "fr": [
          "",
          "Field-Level Security contrôle l’accès aux champs, pas les statuts du cycle Case.",
          "Le propriétaire du Case est réglé séparément ; le Support Process définit les statuts disponibles.",
          "L’activation Lightning sélectionne une audience de page, pas les valeurs Case Status."
        ]
      }
    },
    {
      "id": "c3-q11",
      "lessonId": "lesson-03",
      "topicId": "record-types-processes",
      "domain": "objects",
      "type": "single",
      "question": {
        "en": "A team wants different picklist choices for two types of Account records. Which feature provides that choice set?",
        "fr": "Une équipe veut des choix de picklist différents pour deux types d’Accounts. Quelle fonction fournit ces choix ?"
      },
      "options": [
        {
          "en": "Record Types",
          "fr": "Record Types"
        },
        {
          "en": "Role Hierarchy",
          "fr": "Role Hierarchy"
        },
        {
          "en": "Field-Level Security",
          "fr": "Field-Level Security"
        },
        {
          "en": "Schema Builder",
          "fr": "Schema Builder"
        }
      ],
      "answer": 0,
      "explanation": {
        "en": "Record Types can expose different picklist values and can be associated with page layouts.",
        "fr": "Les Record Types peuvent proposer différentes valeurs de picklist et être associés à des Page Layouts."
      },
      "distractorExplanations": {
        "en": [
          "",
          "Role Hierarchy affects record access, not the picklist choices offered by record type.",
          "Field-Level Security hides or makes fields read-only; it does not filter picklist values by process.",
          "Schema Builder visualizes and edits supported metadata; it does not assign different record choices to users."
        ],
        "fr": [
          "",
          "Role Hierarchy agit sur l’accès aux records, pas sur les choix picklist proposés par Record Type.",
          "Field-Level Security masque ou verrouille des champs ; elle ne filtre pas les valeurs selon un processus.",
          "Schema Builder visualise et modifie les métadonnées compatibles ; il n’affecte pas des choix différents aux utilisateurs."
        ]
      }
    },
    {
      "id": "c3-q12",
      "lessonId": "lesson-03",
      "topicId": "page-layouts",
      "domain": "objects",
      "type": "single",
      "question": {
        "en": "An admin needs different related lists and buttons for two user groups on the same object. What should they configure?",
        "fr": "Un admin veut des related lists et boutons différents pour deux groupes sur le même objet. Que doit-il configurer ?"
      },
      "options": [
        {
          "en": "Page Layouts assigned to the users",
          "fr": "Des Page Layouts affectés aux utilisateurs"
        },
        {
          "en": "A formula field",
          "fr": "Un champ Formula"
        },
        {
          "en": "A junction object",
          "fr": "Un objet junction"
        },
        {
          "en": "A business process",
          "fr": "Un Business Process"
        }
      ],
      "answer": 0,
      "explanation": {
        "en": "Page Layouts control record details such as fields, related lists, buttons, and actions.",
        "fr": "Les Page Layouts contrôlent les détails, dont champs, related lists, boutons et actions."
      },
      "distractorExplanations": {
        "en": [
          "",
          "A Formula field calculates a value; it does not control related lists or buttons.",
          "A junction object models a many-to-many relationship, not alternate record-page details.",
          "A Business Process defines lifecycle values, not related lists and buttons."
        ],
        "fr": [
          "",
          "Un champ Formula calcule une valeur ; il ne contrôle pas les related lists ou boutons.",
          "Un objet junction modélise un many-to-many, pas des détails de page différents.",
          "Un Business Process définit des valeurs de cycle, pas les related lists et boutons."
        ]
      }
    },
    {
      "id": "c3-q13",
      "lessonId": "lesson-03",
      "topicId": "page-layouts",
      "domain": "objects",
      "type": "single",
      "question": {
        "en": "A record page uses the Record Detail component. Where should an admin reorder its fields?",
        "fr": "Une Record Page utilise le composant Record Detail. Où l’admin doit-il réordonner les champs ?"
      },
      "options": [
        {
          "en": "In the Page Layout Editor",
          "fr": "Dans Page Layout Editor"
        },
        {
          "en": "In a Sales Process",
          "fr": "Dans un Sales Process"
        },
        {
          "en": "In Schema Builder",
          "fr": "Dans Schema Builder"
        },
        {
          "en": "In a permission set",
          "fr": "Dans un Permission Set"
        }
      ],
      "answer": 0,
      "explanation": {
        "en": "Record Detail displays fields from the assigned Page Layout, so field order is edited there.",
        "fr": "Record Detail affiche les champs du Page Layout affecté ; leur ordre se modifie donc dans ce layout."
      },
      "distractorExplanations": {
        "en": [
          "",
          "A Sales Process controls available Opportunity stages, not field placement.",
          "Schema Builder models objects and fields but does not set their order in a Record Detail page.",
          "A Permission Set grants permissions; it does not reorder fields on the page."
        ],
        "fr": [
          "",
          "Un Sales Process contrôle les étapes Opportunity, pas le placement des champs.",
          "Schema Builder modélise objets et champs, mais ne règle pas leur ordre dans Record Detail.",
          "Un Permission Set accorde des permissions ; il ne réordonne pas les champs de la page."
        ]
      }
    },
    {
      "id": "c3-q14",
      "lessonId": "lesson-03",
      "topicId": "page-layouts",
      "domain": "objects",
      "type": "single",
      "question": {
        "en": "A field appears on the Page Layout but a user cannot see it. What should the admin also check?",
        "fr": "Un champ apparaît sur le Page Layout mais reste invisible pour un utilisateur. Que doit aussi vérifier l’admin ?"
      },
      "options": [
        {
          "en": "Field-Level Security",
          "fr": "Field-Level Security"
        },
        {
          "en": "The Account owner",
          "fr": "Le propriétaire de l’Account"
        },
        {
          "en": "The Sales Process",
          "fr": "Le Sales Process"
        },
        {
          "en": "The tab style",
          "fr": "Le style d’onglet"
        }
      ],
      "answer": 0,
      "explanation": {
        "en": "Page Layout placement does not override Field-Level Security.",
        "fr": "La présence sur le Page Layout ne remplace pas Field-Level Security."
      },
      "distractorExplanations": {
        "en": [
          "",
          "The Account owner does not determine whether a user can read a specific field.",
          "A Sales Process controls stages, not field visibility.",
          "Tab style changes an icon or tab appearance, not field access."
        ],
        "fr": [
          "",
          "Le propriétaire de l’Account ne détermine pas si l’utilisateur peut lire un champ précis.",
          "Un Sales Process contrôle les étapes, pas la visibilité des champs.",
          "Le style d’onglet change son apparence, pas l’accès au champ."
        ]
      }
    },
    {
      "id": "c3-q15",
      "lessonId": "lesson-03",
      "topicId": "lightning-app-builder",
      "domain": "objects",
      "type": "single",
      "question": {
        "en": "A team wants a custom workspace accessible from an app’s navigation menu. Which Lightning page type fits?",
        "fr": "Une équipe veut un espace personnalisé accessible depuis le menu d’une app. Quel type de Lightning page convient ?"
      },
      "options": [
        {
          "en": "App Page",
          "fr": "App Page"
        },
        {
          "en": "Record Page",
          "fr": "Record Page"
        },
        {
          "en": "Page Layout",
          "fr": "Page Layout"
        },
        {
          "en": "Schema Page",
          "fr": "Schema Page"
        }
      ],
      "answer": 0,
      "explanation": {
        "en": "An App Page can be added to Lightning Experience or Salesforce mobile app navigation.",
        "fr": "Une App Page peut être ajoutée à la navigation de Lightning Experience ou de l’application mobile Salesforce."
      },
      "distractorExplanations": {
        "en": [
          "",
          "A Record Page is tied to records of an object, not a workspace in app navigation.",
          "A Page Layout controls record details and is not a Lightning page type.",
          "Schema Page is not one of the Lightning App Builder page types."
        ],
        "fr": [
          "",
          "Une Record Page concerne les enregistrements d’un objet, pas un espace dans la navigation d’app.",
          "Un Page Layout contrôle les détails d’un record et n’est pas un type de Lightning Page.",
          "Schema Page ne fait pas partie des types de page Lightning App Builder."
        ]
      }
    },
    {
      "id": "c3-q16",
      "lessonId": "lesson-03",
      "topicId": "lightning-app-builder",
      "domain": "objects",
      "type": "single",
      "question": {
        "en": "An admin wants a component to appear only when a record’s Status is Closed. What should they use?",
        "fr": "Un admin veut afficher un composant seulement quand le Status de l’enregistrement est Closed. Que doit-il utiliser ?"
      },
      "options": [
        {
          "en": "Component visibility filters",
          "fr": "Les filtres de visibilité des composants"
        },
        {
          "en": "A sharing rule",
          "fr": "Une Sharing Rule"
        },
        {
          "en": "A page layout assignment",
          "fr": "Une affectation de Page Layout"
        },
        {
          "en": "A roll-up summary",
          "fr": "Un Roll-Up Summary"
        }
      ],
      "answer": 0,
      "explanation": {
        "en": "Lightning page component visibility rules can show a component when criteria are met.",
        "fr": "Les règles de visibilité des composants Lightning affichent un composant quand les critères sont remplis."
      },
      "distractorExplanations": {
        "en": [
          "",
          "A Sharing Rule grants record access; it does not show or hide a page component.",
          "Page Layout assignments select record details, not conditional component visibility by Status.",
          "Roll-Up Summary calculates a parent value; it does not control component display."
        ],
        "fr": [
          "",
          "Une Sharing Rule accorde l’accès aux records ; elle n’affiche ni ne masque un composant.",
          "Les affectations de Page Layout choisissent les détails, pas la visibilité conditionnelle selon Status.",
          "Roll-Up Summary calcule une valeur parent ; il ne contrôle pas l’affichage du composant."
        ]
      }
    },
    {
      "id": "c3-q17",
      "lessonId": "lesson-03",
      "topicId": "lightning-app-builder",
      "domain": "objects",
      "type": "single",
      "question": {
        "en": "A field is hidden by a Lightning page visibility rule. Does this rule secure the field data?",
        "fr": "Un champ est masqué par une règle de visibilité Lightning. Cette règle sécurise-t-elle sa donnée ?"
      },
      "options": [
        {
          "en": "Yes, it replaces field permissions",
          "fr": "Oui, elle remplace les permissions du champ"
        },
        {
          "en": "No, use Field-Level Security for data access",
          "fr": "Non, utilise Field-Level Security pour contrôler l’accès"
        },
        {
          "en": "Yes, if the user has a Record Type",
          "fr": "Oui, si l’utilisateur a un Record Type"
        },
        {
          "en": "No, use a page layout only",
          "fr": "Non, utilise uniquement un Page Layout"
        }
      ],
      "answer": 1,
      "explanation": {
        "en": "Visibility rules control what appears on the page, not whether the user is authorized to access the field.",
        "fr": "Les règles de visibilité contrôlent l’affichage, pas l’autorisation d’accéder au champ."
      },
      "distractorExplanations": {
        "en": [
          "A visibility filter only controls the page display; it cannot replace field permissions.",
          "",
          "Record Types control processes and choices, not authorization to read a field.",
          "A Page Layout also does not replace Field-Level Security."
        ],
        "fr": [
          "Un filtre de visibilité contrôle seulement l’affichage ; il ne remplace pas les permissions du champ.",
          "",
          "Les Record Types contrôlent processus et choix, pas l’autorisation de lire un champ.",
          "Un Page Layout ne remplace pas non plus Field-Level Security."
        ]
      }
    },
    {
      "id": "c3-q18",
      "lessonId": "lesson-03",
      "topicId": "schema-builder",
      "domain": "objects",
      "type": "single",
      "question": {
        "en": "An admin needs a visual overview of objects and how they are related. Which tool should they open?",
        "fr": "Un admin veut une vue visuelle des objets et de leurs relations. Quel outil doit-il ouvrir ?"
      },
      "options": [
        {
          "en": "Schema Builder",
          "fr": "Schema Builder"
        },
        {
          "en": "Lightning App Builder",
          "fr": "Lightning App Builder"
        },
        {
          "en": "Report Builder",
          "fr": "Report Builder"
        },
        {
          "en": "User Access Summary",
          "fr": "User Access Summary"
        }
      ],
      "answer": 0,
      "explanation": {
        "en": "Schema Builder displays objects, fields, and relationships in a visual data model.",
        "fr": "Schema Builder affiche objets, champs et relations dans un modèle visuel."
      },
      "distractorExplanations": {
        "en": [
          "",
          "Lightning App Builder arranges user-facing pages, not the org’s object schema.",
          "Report Builder creates report definitions; it does not map object relationships.",
          "User Access Summary explains an individual’s permissions, not the data model."
        ],
        "fr": [
          "",
          "Lightning App Builder organise les pages utilisateur, pas le schéma d’objets de l’org.",
          "Report Builder crée des rapports ; il ne cartographie pas les relations d’objets.",
          "User Access Summary explique les permissions d’une personne, pas le modèle de données."
        ]
      }
    },
    {
      "id": "c3-q19",
      "lessonId": "lesson-03",
      "topicId": "schema-builder",
      "domain": "objects",
      "type": "single",
      "question": {
        "en": "What kind of work can Schema Builder perform?",
        "fr": "Quel type d’action Schema Builder peut-il effectuer ?"
      },
      "options": [
        {
          "en": "Create supported custom objects, fields, and relationships",
          "fr": "Créer des objets personnalisés, champs et relations compatibles"
        },
        {
          "en": "Edit individual Account records",
          "fr": "Modifier des enregistrements Account individuels"
        },
        {
          "en": "Assign user licenses",
          "fr": "Affecter des licences utilisateur"
        },
        {
          "en": "Set a user’s login hours",
          "fr": "Définir les heures de connexion d’un utilisateur"
        }
      ],
      "answer": 0,
      "explanation": {
        "en": "Schema Builder can make supported metadata changes to the org’s data model.",
        "fr": "Schema Builder peut effectuer des changements de métadonnées compatibles sur le modèle de données de l’org."
      },
      "distractorExplanations": {
        "en": [
          "",
          "Schema Builder changes metadata, not individual Account record values.",
          "User licenses are managed in user setup, not in the schema canvas.",
          "Login hours are a Profile setting, not a data-model element."
        ],
        "fr": [
          "",
          "Schema Builder modifie les métadonnées, pas les valeurs des Accounts individuels.",
          "Les licences utilisateur se gèrent dans les paramètres utilisateur, pas sur le canevas du schéma.",
          "Les horaires de connexion se règlent sur un Profile, pas dans le modèle de données."
        ]
      }
    },
    {
      "id": "c3-q20",
      "lessonId": "lesson-03",
      "topicId": "schema-builder",
      "domain": "objects",
      "type": "single",
      "question": {
        "en": "An admin needs to create a custom Geolocation field. Which statement about Schema Builder is correct?",
        "fr": "Un admin doit créer un champ Geolocation personnalisé. Quelle affirmation sur Schema Builder est correcte ?"
      },
      "options": [
        {
          "en": "Use Schema Builder; it supports all field types",
          "fr": "Utilise Schema Builder : il accepte tous les types"
        },
        {
          "en": "Use the appropriate field setup; Geolocation is not supported for canvas creation",
          "fr": "Utilise le réglage de champ adapté : Geolocation n’est pas pris en charge pour la création sur le canevas"
        },
        {
          "en": "Create a Record Type instead",
          "fr": "Crée plutôt un Record Type"
        },
        {
          "en": "Create a Lightning App Page",
          "fr": "Crée une Lightning App Page"
        }
      ],
      "answer": 1,
      "explanation": {
        "en": "Salesforce Help lists Geolocation among the custom field types not supported for creation in Schema Builder.",
        "fr": "Salesforce Help indique que Geolocation fait partie des types de champ personnalisés non pris en charge pour la création dans Schema Builder."
      },
      "distractorExplanations": {
        "en": [
          "Salesforce Help lists Geolocation among custom field types not supported for creation in Schema Builder.",
          "",
          "A Record Type controls business process and picklist choices, not field creation.",
          "An App Page is a user-interface page, not a field-setup tool."
        ],
        "fr": [
          "Salesforce Help indique que Geolocation n’est pas pris en charge pour la création de champ dans Schema Builder.",
          "",
          "Un Record Type contrôle le processus métier et les picklists, pas la création d’un champ.",
          "Une App Page est une page d’interface, pas un outil de configuration de champ."
        ]
      }
    },
    {
      "id": "c4-q01",
      "lessonId": "lesson-04",
      "topicId": "lead-management",
      "domain": "sales",
      "type": "single",
      "question": {
        "en": "A prospect is qualified and should become part of the account-based sales process. What should the rep do?",
        "fr": "Un prospect est qualifié et doit entrer dans le suivi commercial par compte. Que doit faire le commercial ?"
      },
      "options": [
        {
          "en": "Convert the Lead",
          "fr": "Convertir le Lead"
        },
        {
          "en": "Create a Campaign Member only",
          "fr": "Créer uniquement un Campaign Member"
        },
        {
          "en": "Close the Lead as unqualified",
          "fr": "Fermer le Lead comme non qualifié"
        },
        {
          "en": "Create a Case",
          "fr": "Créer un Case"
        }
      ],
      "answer": 0,
      "explanation": {
        "en": "Lead conversion can create or match an Account and Contact, and can optionally create an Opportunity.",
        "fr": "La conversion peut créer ou associer un Account et un Contact, et créer éventuellement une Opportunity."
      },
      "distractorExplanations": {
        "en": [
          "",
          "A Campaign Member tracks marketing participation, not sales conversion.",
          "Closing as unqualified contradicts the scenario.",
          "A Case is for a customer support issue."
        ],
        "fr": [
          "",
          "Un Campaign Member suit la participation marketing, pas la conversion commerciale.",
          "Le fermer comme non qualifié contredit le scénario.",
          "Un Case sert aux demandes de support client."
        ]
      }
    },
    {
      "id": "c4-q02",
      "lessonId": "lesson-04",
      "topicId": "lead-management",
      "domain": "sales",
      "type": "single",
      "question": {
        "en": "New leads matching regional criteria should be routed to the right team. Which feature should the admin configure?",
        "fr": "Les nouveaux leads correspondant à des critères régionaux doivent être attribués à la bonne équipe. Quelle fonction configurer ?"
      },
      "options": [
        {
          "en": "Lead Assignment Rule",
          "fr": "Lead Assignment Rule"
        },
        {
          "en": "Opportunity Sales Process",
          "fr": "Opportunity Sales Process"
        },
        {
          "en": "Campaign Influence",
          "fr": "Campaign Influence"
        },
        {
          "en": "Case Escalation Rule",
          "fr": "Case Escalation Rule"
        }
      ],
      "answer": 0,
      "explanation": {
        "en": "Lead Assignment Rules route matching Leads to a user or queue.",
        "fr": "Les Lead Assignment Rules dirigent les Leads correspondants vers un utilisateur ou une queue."
      },
      "distractorExplanations": {
        "en": [
          "",
          "A Sales Process controls the available Opportunity stages.",
          "Campaign Influence analyzes campaign and opportunity relationships.",
          "Escalation Rules apply to Cases, not Leads."
        ],
        "fr": [
          "",
          "Un Sales Process contrôle les étapes disponibles des Opportunities.",
          "Campaign Influence analyse le lien entre campagnes et opportunités.",
          "Les Escalation Rules concernent les Cases, pas les Leads."
        ]
      }
    },
    {
      "id": "c4-q03",
      "lessonId": "lesson-04",
      "topicId": "lead-management",
      "domain": "sales",
      "type": "single",
      "question": {
        "en": "During conversion, the prospect already belongs to an existing customer account. What should the rep do?",
        "fr": "Lors de la conversion, le prospect appartient déjà à un compte client existant. Que doit faire le commercial ?"
      },
      "options": [
        {
          "en": "Select the existing Account and Contact when available",
          "fr": "Sélectionner l’Account et le Contact existants s’ils sont disponibles"
        },
        {
          "en": "Create a duplicate Account every time",
          "fr": "Créer un Account en doublon à chaque fois"
        },
        {
          "en": "Convert only into a Campaign",
          "fr": "Convertir uniquement en Campaign"
        },
        {
          "en": "Change the Lead owner to a queue and stop",
          "fr": "Attribuer le Lead à une queue et s’arrêter"
        }
      ],
      "answer": 0,
      "explanation": {
        "en": "Lead conversion supports matching the prospect to an existing Account and Contact.",
        "fr": "La conversion permet d’associer le prospect à un Account et un Contact existants."
      },
      "distractorExplanations": {
        "en": [
          "",
          "The conversion flow can match the prospect to existing records.",
          "A Campaign is not a conversion target.",
          "Queue assignment does not convert a qualified Lead."
        ],
        "fr": [
          "",
          "La conversion peut associer le prospect à des enregistrements existants.",
          "Une Campaign n’est pas une cible de conversion.",
          "L’attribution à une queue ne convertit pas un Lead qualifié."
        ]
      }
    },
    {
      "id": "c4-q04",
      "lessonId": "lesson-04",
      "topicId": "campaign-management",
      "domain": "sales",
      "type": "single",
      "question": {
        "en": "Marketing wants to track which invitees attended an event. Where should attendance be recorded?",
        "fr": "Le marketing veut suivre les invités présents à un événement. Où enregistrer leur présence ?"
      },
      "options": [
        {
          "en": "Campaign Member Status",
          "fr": "Campaign Member Status"
        },
        {
          "en": "Opportunity Stage",
          "fr": "Opportunity Stage"
        },
        {
          "en": "Lead Rating",
          "fr": "Lead Rating"
        },
        {
          "en": "Case Origin",
          "fr": "Case Origin"
        }
      ],
      "answer": 0,
      "explanation": {
        "en": "Member statuses record a person’s response or progress in a campaign.",
        "fr": "Les statuts de membre enregistrent la réponse ou la progression d’une personne dans une campagne."
      },
      "distractorExplanations": {
        "en": [
          "",
          "Opportunity Stage tracks a potential sale.",
          "Lead Rating is not the campaign response status.",
          "Case Origin records how a support Case arrived."
        ],
        "fr": [
          "",
          "Opportunity Stage suit une vente potentielle.",
          "Lead Rating n’est pas le statut de réponse à une campagne.",
          "Case Origin indique comment une demande de support est arrivée."
        ]
      }
    },
    {
      "id": "c4-q05",
      "lessonId": "lesson-04",
      "topicId": "campaign-management",
      "domain": "sales",
      "type": "single",
      "question": {
        "en": "Which record represents the marketing initiative itself, such as a webinar?",
        "fr": "Quel enregistrement représente l’action marketing elle-même, par exemple un webinaire ?"
      },
      "options": [
        {
          "en": "Campaign",
          "fr": "Campaign"
        },
        {
          "en": "Campaign Member",
          "fr": "Campaign Member"
        },
        {
          "en": "Contact Role",
          "fr": "Contact Role"
        },
        {
          "en": "Forecast",
          "fr": "Forecast"
        }
      ],
      "answer": 0,
      "explanation": {
        "en": "The Campaign represents the initiative; members are people included in it.",
        "fr": "La Campaign représente l’action ; les membres sont les personnes qui y participent."
      },
      "distractorExplanations": {
        "en": [
          "",
          "A Campaign Member represents a person’s participation.",
          "A Contact Role links a contact to an Opportunity.",
          "A Forecast estimates sales results."
        ],
        "fr": [
          "",
          "Un Campaign Member représente la participation d’une personne.",
          "Un Contact Role relie un contact à une Opportunity.",
          "Une Forecast estime les résultats commerciaux."
        ]
      }
    },
    {
      "id": "c4-q06",
      "lessonId": "lesson-04",
      "topicId": "campaign-management",
      "domain": "sales",
      "type": "single",
      "question": {
        "en": "A team wants to analyze how marketing campaigns relate to generated sales opportunities. Which concept fits?",
        "fr": "Une équipe veut analyser le lien entre les campagnes marketing et les opportunités commerciales générées. Quel concept convient ?"
      },
      "options": [
        {
          "en": "Campaign Influence",
          "fr": "Campaign Influence"
        },
        {
          "en": "Case Assignment",
          "fr": "Case Assignment"
        },
        {
          "en": "Lead Conversion Status",
          "fr": "Lead Conversion Status"
        },
        {
          "en": "Support Process",
          "fr": "Support Process"
        }
      ],
      "answer": 0,
      "explanation": {
        "en": "Campaign Influence supports analysis of the relationship between campaigns and opportunities, subject to configuration.",
        "fr": "Campaign Influence permet d’analyser le lien entre campagnes et opportunités, selon la configuration."
      },
      "distractorExplanations": {
        "en": [
          "",
          "Case Assignment routes support Cases.",
          "Lead conversion does not analyze campaign influence.",
          "Support Processes define available Case statuses."
        ],
        "fr": [
          "",
          "Case Assignment attribue les demandes de support.",
          "La conversion d’un Lead n’analyse pas l’influence d’une campagne.",
          "Les Support Processes définissent les statuts disponibles des Cases."
        ]
      }
    },
    {
      "id": "c4-q07",
      "lessonId": "lesson-04",
      "topicId": "opportunity-management",
      "domain": "sales",
      "type": "single",
      "question": {
        "en": "A sales rep must track a potential deal for an existing customer. Which record should represent the deal?",
        "fr": "Un commercial doit suivre une vente potentielle pour un client existant. Quel enregistrement représente cette vente ?"
      },
      "options": [
        {
          "en": "Opportunity",
          "fr": "Opportunity"
        },
        {
          "en": "Campaign",
          "fr": "Campaign"
        },
        {
          "en": "Lead",
          "fr": "Lead"
        },
        {
          "en": "Case",
          "fr": "Case"
        }
      ],
      "answer": 0,
      "explanation": {
        "en": "An Opportunity represents a potential sale related to an Account.",
        "fr": "Une Opportunity représente une vente potentielle associée à un Account."
      },
      "distractorExplanations": {
        "en": [
          "",
          "A Campaign is a marketing initiative.",
          "A Lead is an unqualified prospect.",
          "A Case is a support issue."
        ],
        "fr": [
          "",
          "Une Campaign est une action marketing.",
          "Un Lead est un prospect non qualifié.",
          "Un Case est une demande de support."
        ]
      }
    },
    {
      "id": "c4-q08",
      "lessonId": "lesson-04",
      "topicId": "opportunity-management",
      "domain": "sales",
      "type": "single",
      "question": {
        "en": "A rep cannot see the stages needed for a specific sales process. What controls which stages are available?",
        "fr": "Un commercial ne voit pas les étapes nécessaires pour un processus de vente donné. Qu’est-ce qui contrôle les étapes disponibles ?"
      },
      "options": [
        {
          "en": "Sales Process",
          "fr": "Sales Process"
        },
        {
          "en": "Campaign Member Status",
          "fr": "Campaign Member Status"
        },
        {
          "en": "Support Process",
          "fr": "Support Process"
        },
        {
          "en": "Case Assignment Rule",
          "fr": "Case Assignment Rule"
        }
      ],
      "answer": 0,
      "explanation": {
        "en": "A Sales Process defines the set of stages available for Opportunities using that process.",
        "fr": "Un Sales Process définit l’ensemble des étapes disponibles pour les Opportunities qui l’utilisent."
      },
      "distractorExplanations": {
        "en": [
          "",
          "Campaign Member Status tracks campaign engagement.",
          "Support Process controls available Case statuses.",
          "Case Assignment Rules route Cases."
        ],
        "fr": [
          "",
          "Campaign Member Status suit l’engagement dans une campagne.",
          "Support Process contrôle les statuts disponibles des Cases.",
          "Les Case Assignment Rules attribuent les Cases."
        ]
      }
    },
    {
      "id": "c4-q09",
      "lessonId": "lesson-04",
      "topicId": "opportunity-management",
      "domain": "sales",
      "type": "single",
      "question": {
        "en": "A deal includes specific products and negotiated prices. What should the rep add to the Opportunity?",
        "fr": "Une vente comprend des produits précis et des prix négociés. Que doit ajouter le commercial à l’Opportunity ?"
      },
      "options": [
        {
          "en": "Opportunity Products using Price Book entries",
          "fr": "Opportunity Products utilisant des entrées du Price Book"
        },
        {
          "en": "Campaign Members",
          "fr": "Campaign Members"
        },
        {
          "en": "Case Milestones",
          "fr": "Case Milestones"
        },
        {
          "en": "Lead Status values",
          "fr": "Valeurs Lead Status"
        }
      ],
      "answer": 0,
      "explanation": {
        "en": "Opportunity Products represent the products and prices included in the deal.",
        "fr": "Les Opportunity Products représentent les produits et prix inclus dans la vente."
      },
      "distractorExplanations": {
        "en": [
          "",
          "Campaign Members track people in a marketing campaign.",
          "Case Milestones track service steps.",
          "Lead Status values describe prospect qualification progress."
        ],
        "fr": [
          "",
          "Les Campaign Members suivent les personnes d’une campagne marketing.",
          "Les Case Milestones suivent les étapes de service.",
          "Lead Status indique la progression de qualification d’un prospect."
        ]
      }
    },
    {
      "id": "c4-q10",
      "lessonId": "lesson-04",
      "topicId": "sales-productivity",
      "domain": "sales",
      "type": "single",
      "question": {
        "en": "A manager needs a view of every open deal, including deals unlikely to close this quarter. Which should they inspect?",
        "fr": "Un manager veut voir toutes les ventes ouvertes, y compris celles qui ne devraient probablement pas être conclues ce trimestre. Que doit-il consulter ?"
      },
      "options": [
        {
          "en": "Pipeline",
          "fr": "Pipeline"
        },
        {
          "en": "Forecast",
          "fr": "Forecast"
        },
        {
          "en": "Campaign response report",
          "fr": "Rapport des réponses de campagne"
        },
        {
          "en": "Case queue",
          "fr": "Queue de cases"
        }
      ],
      "answer": 0,
      "explanation": {
        "en": "Pipeline is the broad view of open Opportunities.",
        "fr": "Le pipeline donne une vue large des Opportunities ouvertes."
      },
      "distractorExplanations": {
        "en": [
          "",
          "A Forecast estimates expected results for a defined period.",
          "A campaign response report measures marketing engagement.",
          "A Case queue holds shared support work."
        ],
        "fr": [
          "",
          "Une Forecast estime les résultats attendus sur une période donnée.",
          "Un rapport de réponses de campagne mesure l’engagement marketing.",
          "Une queue de Cases regroupe le travail de support."
        ]
      }
    },
    {
      "id": "c4-q11",
      "lessonId": "lesson-04",
      "topicId": "sales-productivity",
      "domain": "sales",
      "type": "single",
      "question": {
        "en": "A rep needs a reminder to call a prospect tomorrow. Which activity should they create?",
        "fr": "Un commercial doit recevoir un rappel pour appeler un prospect demain. Quelle activité créer ?"
      },
      "options": [
        {
          "en": "Task",
          "fr": "Task"
        },
        {
          "en": "Event",
          "fr": "Event"
        },
        {
          "en": "Campaign",
          "fr": "Campaign"
        },
        {
          "en": "Milestone",
          "fr": "Milestone"
        }
      ],
      "answer": 0,
      "explanation": {
        "en": "A Task records follow-up work to do.",
        "fr": "Une Task enregistre une action de suivi à effectuer."
      },
      "distractorExplanations": {
        "en": [
          "",
          "An Event is a scheduled calendar activity, such as a meeting.",
          "A Campaign is a marketing initiative.",
          "A Milestone tracks a service-level step."
        ],
        "fr": [
          "",
          "Un Event est une activité planifiée au calendrier, comme une réunion.",
          "Une Campaign est une action marketing.",
          "Un Milestone suit une étape de service."
        ]
      }
    },
    {
      "id": "c4-q12",
      "lessonId": "lesson-04",
      "topicId": "sales-productivity",
      "domain": "sales",
      "type": "single",
      "question": {
        "en": "Which statement best distinguishes a forecast from pipeline?",
        "fr": "Quelle affirmation distingue le mieux une forecast du pipeline ?"
      },
      "options": [
        {
          "en": "Pipeline includes open deals; forecast estimates expected results for a period",
          "fr": "Le pipeline inclut les ventes ouvertes ; la forecast estime les résultats attendus sur une période"
        },
        {
          "en": "Forecast includes every open deal; pipeline includes only likely deals",
          "fr": "La forecast inclut toutes les ventes ouvertes ; le pipeline ne contient que les ventes probables"
        },
        {
          "en": "They are the same view with different names",
          "fr": "Ce sont deux noms pour la même vue"
        },
        {
          "en": "Pipeline tracks support cases; forecast tracks campaigns",
          "fr": "Le pipeline suit les demandes de support ; la forecast suit les campagnes"
        }
      ],
      "answer": 0,
      "explanation": {
        "en": "Forecast is a subset/estimate based on open deal data for a period; pipeline is broader.",
        "fr": "La forecast est une estimation issue des ventes pour une période ; le pipeline est plus large."
      },
      "distractorExplanations": {
        "en": [
          "",
          "This reverses the distinction: pipeline is broader.",
          "They answer different questions and are not the same view.",
          "Neither view tracks Cases or campaigns."
        ],
        "fr": [
          "",
          "Cette réponse inverse la distinction : le pipeline est plus large.",
          "Ces outils répondent à des besoins différents.",
          "Aucune de ces vues ne suit les Cases ou les campagnes."
        ]
      }
    },
    {
      "id": "c4-q13",
      "lessonId": "lesson-04",
      "topicId": "case-management",
      "domain": "service",
      "type": "single",
      "question": {
        "en": "New cases about a particular product should be handled by a specialist team. What should the admin set up?",
        "fr": "Les nouveaux cases concernant un produit précis doivent être traités par une équipe spécialisée. Que doit configurer l’admin ?"
      },
      "options": [
        {
          "en": "A queue and a Case Assignment Rule",
          "fr": "Une queue et une Case Assignment Rule"
        },
        {
          "en": "A Campaign and member status",
          "fr": "Une Campaign et un statut de membre"
        },
        {
          "en": "A Sales Process",
          "fr": "Un Sales Process"
        },
        {
          "en": "An Opportunity forecast",
          "fr": "Une forecast d’Opportunity"
        }
      ],
      "answer": 0,
      "explanation": {
        "en": "The rule routes matching cases to the queue where the team can work them.",
        "fr": "La règle attribue les cases correspondants à la queue où l’équipe peut les traiter."
      },
      "distractorExplanations": {
        "en": [
          "",
          "Campaigns organize marketing work.",
          "A Sales Process controls Opportunity stages.",
          "Forecasts estimate sales results."
        ],
        "fr": [
          "",
          "Les Campaigns organisent les actions marketing.",
          "Un Sales Process contrôle les étapes des Opportunities.",
          "Les Forecasts estiment les résultats commerciaux."
        ]
      }
    },
    {
      "id": "c4-q14",
      "lessonId": "lesson-04",
      "topicId": "case-management",
      "domain": "service",
      "type": "single",
      "question": {
        "en": "What is the main purpose of a Case Assignment Rule?",
        "fr": "Quel est le rôle principal d’une Case Assignment Rule ?"
      },
      "options": [
        {
          "en": "Route cases to users or queues based on criteria",
          "fr": "Attribuer les cases aux utilisateurs ou queues selon des critères"
        },
        {
          "en": "Send a customer acknowledgement email",
          "fr": "Envoyer un email de confirmation au client"
        },
        {
          "en": "Track a first-response service target",
          "fr": "Suivre un délai de première réponse"
        },
        {
          "en": "Define campaign response statuses",
          "fr": "Définir les statuts de réponse d’une campagne"
        }
      ],
      "answer": 0,
      "explanation": {
        "en": "Assignment Rules determine who should own matching cases.",
        "fr": "Les Assignment Rules déterminent qui doit recevoir les cases correspondants."
      },
      "distractorExplanations": {
        "en": [
          "",
          "Auto-Response Rules send customer acknowledgement emails.",
          "Entitlement Milestones track service targets.",
          "Campaign Member Status tracks campaign response."
        ],
        "fr": [
          "",
          "Les Auto-Response Rules envoient des emails de confirmation.",
          "Les Entitlement Milestones suivent les objectifs de service.",
          "Campaign Member Status suit les réponses à une campagne."
        ]
      }
    },
    {
      "id": "c4-q15",
      "lessonId": "lesson-04",
      "topicId": "case-management",
      "domain": "service",
      "type": "single",
      "question": {
        "en": "A queue contains cases awaiting pickup by members of a support team. What does the queue provide?",
        "fr": "Une queue contient des cases que les membres d’une équipe support doivent prendre en charge. Que fournit-elle ?"
      },
      "options": [
        {
          "en": "A shared work list for eligible members",
          "fr": "Une liste de travail partagée entre les membres autorisés"
        },
        {
          "en": "An automatic customer reply",
          "fr": "Une réponse automatique au client"
        },
        {
          "en": "A service-level deadline",
          "fr": "Une échéance de niveau de service"
        },
        {
          "en": "A set of Opportunity stages",
          "fr": "Un ensemble d’étapes d’Opportunity"
        }
      ],
      "answer": 0,
      "explanation": {
        "en": "A queue lets a group share ownership and pick up work.",
        "fr": "Une queue permet à une équipe de partager le travail et de le prendre en charge."
      },
      "distractorExplanations": {
        "en": [
          "",
          "Auto-Response Rules send the reply.",
          "A Milestone can represent a service target.",
          "A Sales Process defines Opportunity stages."
        ],
        "fr": [
          "",
          "Les Auto-Response Rules envoient le message.",
          "Un Milestone peut représenter un objectif de service.",
          "Un Sales Process définit les étapes des Opportunities."
        ]
      }
    },
    {
      "id": "c4-q16",
      "lessonId": "lesson-04",
      "topicId": "service-automation",
      "domain": "service",
      "type": "single",
      "question": {
        "en": "A customer should receive an email as soon as a matching case is submitted. Which feature is designed for this?",
        "fr": "Un client doit recevoir un email dès qu’un case correspondant est soumis. Quelle fonction est prévue pour cela ?"
      },
      "options": [
        {
          "en": "Case Auto-Response Rule",
          "fr": "Case Auto-Response Rule"
        },
        {
          "en": "Case Escalation Rule",
          "fr": "Case Escalation Rule"
        },
        {
          "en": "Entitlement Milestone",
          "fr": "Entitlement Milestone"
        },
        {
          "en": "Campaign Influence",
          "fr": "Campaign Influence"
        }
      ],
      "answer": 0,
      "explanation": {
        "en": "Auto-Response Rules send an automatic customer response based on case criteria.",
        "fr": "Les Auto-Response Rules envoient une réponse automatique selon des critères du case."
      },
      "distractorExplanations": {
        "en": [
          "",
          "Escalation Rules act after criteria and time conditions are met.",
          "Milestones track required service steps, not the initial acknowledgement.",
          "Campaign Influence analyzes campaign and Opportunity relationships."
        ],
        "fr": [
          "",
          "Les Escalation Rules agissent après satisfaction de critères et d’un délai.",
          "Les Milestones suivent des étapes de service, pas la confirmation initiale.",
          "Campaign Influence analyse le lien entre campagnes et Opportunities."
        ]
      }
    },
    {
      "id": "c4-q17",
      "lessonId": "lesson-04",
      "topicId": "service-automation",
      "domain": "service",
      "type": "single",
      "question": {
        "en": "A support team must track a contractual first-response target on eligible cases. What should it use?",
        "fr": "Une équipe support doit suivre un délai contractuel de première réponse pour certains cases. Que doit-elle utiliser ?"
      },
      "options": [
        {
          "en": "An Entitlement Process with a Milestone",
          "fr": "Un Entitlement Process avec un Milestone"
        },
        {
          "en": "A Campaign Member Status",
          "fr": "Un Campaign Member Status"
        },
        {
          "en": "A Lead Assignment Rule",
          "fr": "Une Lead Assignment Rule"
        },
        {
          "en": "A Sales Process",
          "fr": "Un Sales Process"
        }
      ],
      "answer": 0,
      "explanation": {
        "en": "Entitlement Processes apply Milestones that measure service steps such as first response.",
        "fr": "Les Entitlement Processes appliquent des Milestones qui mesurent des étapes comme la première réponse."
      },
      "distractorExplanations": {
        "en": [
          "",
          "Campaign Member Status tracks marketing response.",
          "Lead Assignment Rules route Leads, not service targets.",
          "A Sales Process defines Opportunity stages."
        ],
        "fr": [
          "",
          "Campaign Member Status suit les réponses marketing.",
          "Les Lead Assignment Rules attribuent les Leads, pas les objectifs de service.",
          "Un Sales Process définit les étapes des Opportunities."
        ]
      }
    },
    {
      "id": "c4-q18",
      "lessonId": "lesson-04",
      "topicId": "service-automation",
      "domain": "service",
      "type": "single",
      "question": {
        "en": "A case remains unresolved past its configured time condition and must be reassigned or notified. Which feature fits?",
        "fr": "Un case reste non résolu après le délai configuré et doit être réattribué ou faire l’objet d’une notification. Quelle fonction convient ?"
      },
      "options": [
        {
          "en": "Case Escalation Rule",
          "fr": "Case Escalation Rule"
        },
        {
          "en": "Auto-Response Rule",
          "fr": "Auto-Response Rule"
        },
        {
          "en": "Campaign Influence",
          "fr": "Campaign Influence"
        },
        {
          "en": "Lead Conversion",
          "fr": "Lead Conversion"
        }
      ],
      "answer": 0,
      "explanation": {
        "en": "Escalation Rules take action on matching cases after a time condition.",
        "fr": "Les Escalation Rules agissent sur les cases correspondants après un délai."
      },
      "distractorExplanations": {
        "en": [
          "",
          "Auto-Response Rules acknowledge customers when a Case meets criteria.",
          "Campaign Influence analyzes campaign relationships to Opportunities.",
          "Lead conversion transforms a qualified prospect into account-based records."
        ],
        "fr": [
          "",
          "Les Auto-Response Rules confirment la réception quand un Case correspond aux critères.",
          "Campaign Influence analyse le lien entre campagnes et Opportunities.",
          "La conversion transforme un prospect qualifié en enregistrements rattachés à un compte."
        ]
      }
    },
    {
      "id": "c4-q19",
      "lessonId": "lesson-04",
      "topicId": "opportunity-management",
      "domain": "sales",
      "type": "single",
      "question": {
        "en": "A customer receives product deliveries in installments, while payments are made on a separate schedule. Which schedule tracks the delivery installments?",
        "fr": "Un client reçoit les livraisons en plusieurs fois et paie selon un échéancier distinct. Quel schedule suit les livraisons ?"
      },
      "options": [
        {
          "en": "Quantity Schedule",
          "fr": "Quantity Schedule"
        },
        {
          "en": "Revenue Schedule",
          "fr": "Revenue Schedule"
        },
        {
          "en": "Campaign Member Status",
          "fr": "Campaign Member Status"
        },
        {
          "en": "Forecast Category",
          "fr": "Forecast Category"
        }
      ],
      "answer": 0,
      "explanation": {
        "en": "A Quantity Schedule tracks when product quantities are delivered. A Revenue Schedule tracks payment or revenue timing.",
        "fr": "Un Quantity Schedule suit les dates de livraison des quantités. Un Revenue Schedule suit le calendrier des paiements ou revenus."
      },
      "distractorExplanations": {
        "en": [
          "",
          "Revenue schedules track payment/revenue timing, not delivery quantities.",
          "This records campaign participation.",
          "This categorizes an Opportunity forecast."
        ],
        "fr": [
          "",
          "Les Revenue Schedules suivent les paiements/revenus, pas les quantités livrées.",
          "Ce statut enregistre la participation à une campagne.",
          "Cette catégorie classe une prévision d’Opportunity."
        ]
      }
    },
    {
      "id": "c4-q20",
      "lessonId": "lesson-04",
      "topicId": "sales-productivity",
      "domain": "sales",
      "type": "single",
      "question": {
        "en": "A rep wants to present proposed product prices and keep line items aligned with an Opportunity. Which feature should they use?",
        "fr": "Un commercial veut présenter les prix proposés et garder les lignes de produits alignées avec une Opportunity. Quelle fonction utiliser ?"
      },
      "options": [
        {
          "en": "A Quote, synced to the Opportunity",
          "fr": "Un Quote synchronisé avec l’Opportunity"
        },
        {
          "en": "A Campaign Member status",
          "fr": "Un Campaign Member Status"
        },
        {
          "en": "A Case Escalation Rule",
          "fr": "Une Case Escalation Rule"
        },
        {
          "en": "A Task only",
          "fr": "Uniquement une Task"
        }
      ],
      "answer": 0,
      "explanation": {
        "en": "A Quote presents proposed prices. Syncing links it to an Opportunity and synchronizes line-item updates; only one Quote can sync at a time.",
        "fr": "Un Quote présente les prix proposés. La synchronisation le relie à une Opportunity et aligne les lignes de produits ; un seul Quote peut être synchronisé à la fois."
      },
      "distractorExplanations": {
        "en": [
          "",
          "This tracks marketing response.",
          "This handles time-based case escalation.",
          "A Task tracks follow-up work, not a priced offer."
        ],
        "fr": [
          "",
          "Cela suit une réponse marketing.",
          "Cela gère l’escalade de cases selon un délai.",
          "Une Task suit une action, pas une offre chiffrée."
        ]
      }
    },
    {
      "id": "c4-q21",
      "lessonId": "lesson-04",
      "topicId": "case-management",
      "domain": "service",
      "type": "single",
      "question": {
        "en": "A company wants inbound support emails to create Cases automatically. Which feature should it configure?",
        "fr": "Une entreprise veut que les emails de support entrants créent automatiquement des Cases. Quelle fonction configurer ?"
      },
      "options": [
        {
          "en": "Email-to-Case",
          "fr": "Email-to-Case"
        },
        {
          "en": "Campaign Influence",
          "fr": "Campaign Influence"
        },
        {
          "en": "Opportunity Products",
          "fr": "Opportunity Products"
        },
        {
          "en": "Lead Conversion",
          "fr": "Conversion de Lead"
        }
      ],
      "answer": 0,
      "explanation": {
        "en": "Email-to-Case captures customer email requests as Cases.",
        "fr": "Email-to-Case transforme les demandes client reçues par email en Cases."
      },
      "distractorExplanations": {
        "en": [
          "",
          "Campaign Influence relates campaigns to Opportunities.",
          "Opportunity Products record items in a sales deal.",
          "Lead Conversion turns a qualified prospect into account-based records."
        ],
        "fr": [
          "",
          "Campaign Influence relie des campagnes à des Opportunities.",
          "Opportunity Products enregistrent les articles d’une vente.",
          "La conversion transforme un prospect qualifié en enregistrements liés à un compte."
        ]
      }
    },
    {
      "id": "c4-q22",
      "lessonId": "lesson-04",
      "topicId": "case-management",
      "domain": "service",
      "type": "single",
      "question": {
        "en": "Several support reps need to collaborate on one case. Which feature identifies the collaborators on that case?",
        "fr": "Plusieurs agents doivent collaborer sur un même case. Quelle fonction identifie les collaborateurs associés à ce case ?"
      },
      "options": [
        {
          "en": "Case Team",
          "fr": "Case Team"
        },
        {
          "en": "Case Assignment Rule",
          "fr": "Case Assignment Rule"
        },
        {
          "en": "Campaign Member Status",
          "fr": "Campaign Member Status"
        },
        {
          "en": "Sales Process",
          "fr": "Sales Process"
        }
      ],
      "answer": 0,
      "explanation": {
        "en": "A Case Team adds collaborators who help work a case.",
        "fr": "Une Case Team ajoute les collaborateurs qui participent au traitement d’un case."
      },
      "distractorExplanations": {
        "en": [
          "",
          "An Assignment Rule routes a case to its owner or a queue; it does not list all collaborators.",
          "This tracks a person’s campaign response.",
          "A Sales Process defines available Opportunity stages."
        ],
        "fr": [
          "",
          "Une Assignment Rule attribue un case à son propriétaire ou à une queue ; elle ne liste pas tous ses collaborateurs.",
          "Cela suit la réponse d’une personne à une campagne.",
          "Un Sales Process définit les étapes disponibles d’une Opportunity."
        ]
      }
    },
    {
      "id": "c5-q01",
      "lessonId": "lesson-05",
      "topicId": "activities",
      "domain": "productivity",
      "type": "single",
      "question": {
        "en": "A rep must call a prospect tomorrow and track completion. Which activity fits?",
        "fr": "Un commercial doit appeler un prospect demain et suivre la réalisation. Quelle activité convient ?"
      },
      "options": [
        {
          "en": "Task",
          "fr": "Task"
        },
        {
          "en": "Event",
          "fr": "Event"
        },
        {
          "en": "Chatter group",
          "fr": "Groupe Chatter"
        },
        {
          "en": "Compact Layout",
          "fr": "Compact Layout"
        }
      ],
      "answer": 0,
      "explanation": {
        "en": "A Task records a to-do or follow-up with an owner and due date.",
        "fr": "Une Task enregistre une action de suivi avec un responsable et une échéance."
      },
      "distractorExplanations": {
        "en": [
          "",
          "An Event records a scheduled time, such as a meeting.",
          "A Chatter group is for collaboration.",
          "A Compact Layout displays key record fields."
        ],
        "fr": [
          "",
          "Un Event enregistre un créneau planifié, comme une réunion.",
          "Un groupe Chatter sert à collaborer.",
          "Un Compact Layout affiche les champs clés du record."
        ]
      }
    },
    {
      "id": "c5-q02",
      "lessonId": "lesson-05",
      "topicId": "activities",
      "domain": "productivity",
      "type": "single",
      "question": {
        "en": "The rep needs to reserve Friday 10:00–10:30 for a customer meeting. What should they create?",
        "fr": "Le commercial doit réserver vendredi de 10 h à 10 h 30 pour un rendez-vous client. Que doit-il créer ?"
      },
      "options": [
        {
          "en": "A Task",
          "fr": "Une Task"
        },
        {
          "en": "An Event",
          "fr": "Un Event"
        },
        {
          "en": "A Chatter post",
          "fr": "Une publication Chatter"
        },
        {
          "en": "A Salesforce Channel",
          "fr": "Un Salesforce Channel"
        }
      ],
      "answer": 1,
      "explanation": {
        "en": "An Event represents a scheduled meeting with a start and end time.",
        "fr": "Un Event représente un rendez-vous planifié avec une heure de début et de fin."
      },
      "distractorExplanations": {
        "en": [
          "A Task is follow-up work, not a calendar slot.",
          "",
          "A Chatter post is a feed update.",
          "A Salesforce Channel connects Slack collaboration with a record."
        ],
        "fr": [
          "Une Task est une action à réaliser, pas un créneau de calendrier.",
          "",
          "Une publication Chatter est une actualité dans un flux.",
          "Un Salesforce Channel relie la collaboration Slack à un record."
        ]
      }
    },
    {
      "id": "c5-q03",
      "lessonId": "lesson-05",
      "topicId": "activities",
      "domain": "productivity",
      "type": "single",
      "question": {
        "en": "A training workshop runs across two calendar days. Which activity feature is relevant?",
        "fr": "Une formation se déroule sur deux jours calendaires. Quelle fonction d’activité est pertinente ?"
      },
      "options": [
        {
          "en": "A multi-day Event",
          "fr": "Un Event sur plusieurs jours"
        },
        {
          "en": "A Task due on day one",
          "fr": "Une Task due le premier jour"
        },
        {
          "en": "A private Chatter group",
          "fr": "Un groupe Chatter privé"
        },
        {
          "en": "A Compact Layout",
          "fr": "Un Compact Layout"
        }
      ],
      "answer": 0,
      "explanation": {
        "en": "Multi-day Events support activities that span more than one day when enabled in org settings.",
        "fr": "Les événements sur plusieurs jours conviennent aux activités qui dépassent une journée, si la fonction est activée dans l’org."
      },
      "distractorExplanations": {
        "en": [
          "",
          "A Task records work to do; it does not block multiple calendar days.",
          "A Chatter group is a collaboration space.",
          "A Compact Layout summarizes record fields."
        ],
        "fr": [
          "",
          "Une Task enregistre une action, pas une réservation sur plusieurs jours.",
          "Un groupe Chatter est un espace de collaboration.",
          "Un Compact Layout résume les champs d’un record."
        ]
      }
    },
    {
      "id": "c5-q04",
      "lessonId": "lesson-05",
      "topicId": "chatter",
      "domain": "productivity",
      "type": "single",
      "question": {
        "en": "A user mentions a colleague on a record the colleague cannot access. What happens to record access?",
        "fr": "Un utilisateur mentionne un collègue sur un record auquel celui-ci n’a pas accès. Que devient son accès au record ?"
      },
      "options": [
        {
          "en": "The mention grants read access",
          "fr": "La mention donne un accès en lecture"
        },
        {
          "en": "The mention grants edit access",
          "fr": "La mention donne un accès en modification"
        },
        {
          "en": "The mention does not change record access",
          "fr": "La mention ne modifie pas l’accès au record"
        },
        {
          "en": "The record becomes public",
          "fr": "Le record devient public"
        }
      ],
      "answer": 2,
      "explanation": {
        "en": "A mention can notify someone, but record sharing still controls access.",
        "fr": "Une mention peut avertir un collègue, mais le partage du record continue de contrôler l’accès."
      },
      "distractorExplanations": {
        "en": [
          "A mention does not grant record access.",
          "A mention does not grant edit access.",
          "",
          "The record’s sharing settings do not change."
        ],
        "fr": [
          "Une mention n’accorde pas d’accès au record.",
          "Une mention n’accorde pas d’accès en modification.",
          "",
          "Les paramètres de partage du record ne changent pas."
        ]
      }
    },
    {
      "id": "c5-q05",
      "lessonId": "lesson-05",
      "topicId": "chatter",
      "domain": "productivity",
      "type": "single",
      "question": {
        "en": "A project discussion should be limited to selected Chatter members. Which space should the admin create?",
        "fr": "Une discussion de projet doit être limitée à certains membres Chatter. Quel espace créer ?"
      },
      "options": [
        {
          "en": "A private Chatter group",
          "fr": "Un groupe Chatter privé"
        },
        {
          "en": "A public record feed",
          "fr": "Un flux public de record"
        },
        {
          "en": "A public calendar",
          "fr": "Un calendrier public"
        },
        {
          "en": "A Task queue",
          "fr": "Une file de Tasks"
        }
      ],
      "answer": 0,
      "explanation": {
        "en": "A private group limits group discussion to members, subject to Salesforce access controls.",
        "fr": "Un groupe privé limite les échanges à ses membres, sous réserve des contrôles d’accès Salesforce."
      },
      "distractorExplanations": {
        "en": [
          "",
          "A public feed is not limited to selected group members.",
          "A public calendar is for shared scheduling.",
          "A Task queue is not a Chatter collaboration space."
        ],
        "fr": [
          "",
          "Un flux public n’est pas limité aux membres choisis.",
          "Un calendrier public sert à la planification partagée.",
          "Une file de Tasks n’est pas un espace Chatter."
        ]
      }
    },
    {
      "id": "c5-q06",
      "lessonId": "lesson-05",
      "topicId": "chatter",
      "domain": "productivity",
      "type": "single",
      "question": {
        "en": "Which tool is best for a discussion tied directly to one Account record?",
        "fr": "Quel outil convient le mieux à une discussion directement liée à un Account ?"
      },
      "options": [
        {
          "en": "The Account’s Chatter feed",
          "fr": "Le flux Chatter de l’Account"
        },
        {
          "en": "A Salesforce Mobile Compact Layout",
          "fr": "Un Compact Layout Salesforce Mobile"
        },
        {
          "en": "A public calendar",
          "fr": "Un calendrier public"
        },
        {
          "en": "An AppExchange package",
          "fr": "Un package AppExchange"
        }
      ],
      "answer": 0,
      "explanation": {
        "en": "A record feed keeps the discussion in context of the Account.",
        "fr": "Le flux du record garde la discussion dans le contexte de l’Account."
      },
      "distractorExplanations": {
        "en": [
          "",
          "A Compact Layout displays fields, not discussion.",
          "A public calendar coordinates events.",
          "An AppExchange package installs an extension."
        ],
        "fr": [
          "",
          "Un Compact Layout affiche des champs, pas une discussion.",
          "Un calendrier public coordonne des événements.",
          "Un package AppExchange installe une extension."
        ]
      }
    },
    {
      "id": "c5-q07",
      "lessonId": "lesson-05",
      "topicId": "slack",
      "domain": "productivity",
      "type": "single",
      "question": {
        "en": "A team wants a shared Slack conversation connected to an Opportunity. What should the admin configure?",
        "fr": "Une équipe veut un canal Slack partagé relié à une Opportunity. Que doit configurer l’admin ?"
      },
      "options": [
        {
          "en": "Salesforce Channels for the supported object",
          "fr": "Salesforce Channels pour l’objet pris en charge"
        },
        {
          "en": "A Chatter public group only",
          "fr": "Uniquement un groupe Chatter public"
        },
        {
          "en": "A Compact Layout",
          "fr": "Un Compact Layout"
        },
        {
          "en": "A public Calendar",
          "fr": "Un calendrier public"
        }
      ],
      "answer": 0,
      "explanation": {
        "en": "Salesforce Channels can connect a Slack channel to a supported Salesforce record.",
        "fr": "Salesforce Channels peut relier un canal Slack à un record Salesforce pris en charge."
      },
      "distractorExplanations": {
        "en": [
          "",
          "A public Chatter group is not a Slack-to-record integration.",
          "A Compact Layout displays record fields.",
          "A public calendar is for scheduling."
        ],
        "fr": [
          "",
          "Un groupe Chatter public ne relie pas Slack à un record.",
          "Un Compact Layout affiche les champs du record.",
          "Un calendrier public sert à planifier."
        ]
      }
    },
    {
      "id": "c5-q08",
      "lessonId": "lesson-05",
      "topicId": "slack",
      "domain": "productivity",
      "type": "single",
      "question": {
        "en": "What controls whether a user can access an Opportunity record from a Slack collaboration?",
        "fr": "Qu’est-ce qui détermine si un utilisateur peut accéder à une Opportunity depuis une collaboration Slack ?"
      },
      "options": [
        {
          "en": "Salesforce record permissions and sharing",
          "fr": "Les permissions et règles de partage du record Salesforce"
        },
        {
          "en": "Slack channel membership alone",
          "fr": "Uniquement l’appartenance au canal Slack"
        },
        {
          "en": "The record’s Compact Layout",
          "fr": "Le Compact Layout du record"
        },
        {
          "en": "The user’s Chatter notification setting",
          "fr": "Le réglage de notifications Chatter"
        }
      ],
      "answer": 0,
      "explanation": {
        "en": "Slack collaboration does not replace Salesforce record access controls.",
        "fr": "La collaboration Slack ne remplace pas les contrôles d’accès au record Salesforce."
      },
      "distractorExplanations": {
        "en": [
          "",
          "Channel membership alone does not override Salesforce permissions.",
          "A Compact Layout changes displayed fields, not access.",
          "Chatter notifications do not authorize record access."
        ],
        "fr": [
          "",
          "L’appartenance au canal ne remplace pas les permissions Salesforce.",
          "Un Compact Layout modifie les champs affichés, pas les accès.",
          "Les notifications Chatter n’autorisent pas l’accès au record."
        ]
      }
    },
    {
      "id": "c5-q09",
      "lessonId": "lesson-05",
      "topicId": "slack",
      "domain": "productivity",
      "type": "single",
      "question": {
        "en": "A company wants to collaborate on records from Salesforce and Slack but has not connected a workspace or configured channels. What should the admin expect?",
        "fr": "Une entreprise veut collaborer sur des records depuis Salesforce et Slack, mais n’a relié aucun espace de travail ni configuré de canal. À quoi l’admin doit-il s’attendre ?"
      },
      "options": [
        {
          "en": "The integration works automatically in every org",
          "fr": "L’intégration fonctionne automatiquement dans toutes les orgs"
        },
        {
          "en": "The integration must be connected and configured; availability varies",
          "fr": "L’intégration doit être reliée et configurée ; sa disponibilité varie"
        },
        {
          "en": "Chatter mentions create Slack channels automatically",
          "fr": "Les mentions Chatter créent automatiquement des canaux Slack"
        },
        {
          "en": "Users can bypass record permissions in Slack",
          "fr": "Les utilisateurs peuvent contourner les permissions des records dans Slack"
        }
      ],
      "answer": 1,
      "explanation": {
        "en": "Salesforce and Slack capabilities require setup and vary by org configuration and supported features.",
        "fr": "Les fonctions Salesforce et Slack nécessitent une configuration et varient selon l’org et les fonctions disponibles."
      },
      "distractorExplanations": {
        "en": [
          "Salesforce and Slack integrations are not enabled in every org by default.",
          "",
          "Chatter mentions do not provision Slack channels.",
          "Slack does not bypass Salesforce record permissions."
        ],
        "fr": [
          "Les intégrations Salesforce et Slack ne sont pas automatiquement activées partout.",
          "",
          "Les mentions Chatter ne créent pas de canaux Slack.",
          "Slack ne contourne pas les permissions Salesforce."
        ]
      }
    },
    {
      "id": "c5-q10",
      "lessonId": "lesson-05",
      "topicId": "mobile-app",
      "domain": "productivity",
      "type": "single",
      "question": {
        "en": "An admin wants key fields visible at a glance in the Salesforce mobile record highlights area. What should they configure?",
        "fr": "Un admin veut afficher immédiatement des champs clés dans la zone de synthèse du record mobile. Que doit-il configurer ?"
      },
      "options": [
        {
          "en": "Compact Layout",
          "fr": "Compact Layout"
        },
        {
          "en": "Task",
          "fr": "Task"
        },
        {
          "en": "Chatter group",
          "fr": "Groupe Chatter"
        },
        {
          "en": "AppExchange listing",
          "fr": "Fiche AppExchange"
        }
      ],
      "answer": 0,
      "explanation": {
        "en": "Compact Layouts define key fields shown in record highlights and previews.",
        "fr": "Les Compact Layouts définissent les champs clés des zones de synthèse et d’aperçu."
      },
      "distractorExplanations": {
        "en": [
          "",
          "A Task tracks follow-up work.",
          "A Chatter group supports collaboration.",
          "An AppExchange listing describes a solution."
        ],
        "fr": [
          "",
          "Une Task suit une action à réaliser.",
          "Un groupe Chatter facilite les échanges.",
          "Une fiche AppExchange décrit une solution."
        ]
      }
    },
    {
      "id": "c5-q11",
      "lessonId": "lesson-05",
      "topicId": "mobile-app",
      "domain": "productivity",
      "type": "single",
      "question": {
        "en": "Where should the admin reorder navigation items for a Lightning app used on mobile?",
        "fr": "Où l’admin doit-il réorganiser les éléments de navigation d’une Lightning app utilisée sur mobile ?"
      },
      "options": [
        {
          "en": "Edit the Lightning app’s navigation items",
          "fr": "Modifier les éléments de navigation de la Lightning app"
        },
        {
          "en": "Change the user’s Chatter feed",
          "fr": "Modifier le flux Chatter de l’utilisateur"
        },
        {
          "en": "Edit the Activity Timeline",
          "fr": "Modifier l’Activity Timeline"
        },
        {
          "en": "Install a managed package",
          "fr": "Installer un managed package"
        }
      ],
      "answer": 0,
      "explanation": {
        "en": "The active Lightning app determines its mobile navigation items.",
        "fr": "La Lightning app active détermine ses éléments de navigation mobile."
      },
      "distractorExplanations": {
        "en": [
          "",
          "Chatter feeds do not configure app navigation.",
          "The Activity Timeline displays record activities.",
          "A managed package is unrelated to navigation setup."
        ],
        "fr": [
          "",
          "Les flux Chatter ne configurent pas la navigation de l’app.",
          "L’Activity Timeline affiche les activités du record.",
          "Un managed package ne configure pas la navigation."
        ]
      }
    },
    {
      "id": "c5-q12",
      "lessonId": "lesson-05",
      "topicId": "mobile-app",
      "domain": "productivity",
      "type": "single",
      "question": {
        "en": "A user expects all records to be available without a connection. What should the admin explain?",
        "fr": "Un utilisateur pense que tous ses records seront disponibles sans connexion. Que doit expliquer l’admin ?"
      },
      "options": [
        {
          "en": "Offline access depends on cached data and supported actions",
          "fr": "L’accès hors ligne dépend des données en cache et des actions prises en charge"
        },
        {
          "en": "All org data is always available offline",
          "fr": "Toutes les données de l’org sont toujours accessibles hors ligne"
        },
        {
          "en": "Compact Layouts download every field",
          "fr": "Les Compact Layouts téléchargent tous les champs"
        },
        {
          "en": "Chatter groups sync all records",
          "fr": "Les groupes Chatter synchronisent tous les records"
        }
      ],
      "answer": 0,
      "explanation": {
        "en": "Only cached data and supported actions are available offline; availability is not universal.",
        "fr": "Seules les données en cache et actions prises en charge sont disponibles hors ligne ; l’accès n’est pas universel."
      },
      "distractorExplanations": {
        "en": [
          "",
          "Offline data is not the entire org by default.",
          "Compact Layouts affect highlights, not offline caching.",
          "Chatter groups do not synchronize every record."
        ],
        "fr": [
          "",
          "Les données hors ligne ne couvrent pas toute l’org par défaut.",
          "Les Compact Layouts agissent sur les zones de synthèse, pas le cache hors ligne.",
          "Les groupes Chatter ne synchronisent pas tous les records."
        ]
      }
    },
    {
      "id": "c5-q13",
      "lessonId": "lesson-05",
      "topicId": "appexchange",
      "domain": "productivity",
      "type": "single",
      "question": {
        "en": "Before installing a third-party package broadly, what should the admin do?",
        "fr": "Avant de déployer largement un package tiers, que doit faire l’admin ?"
      },
      "options": [
        {
          "en": "Review compatibility, permissions and data access; test in a sandbox",
          "fr": "Vérifier compatibilité, permissions et accès aux données ; tester en sandbox"
        },
        {
          "en": "Install directly in production without reviewing it",
          "fr": "L’installer directement en production sans l’examiner"
        },
        {
          "en": "Assume every listing fits every edition",
          "fr": "Supposer que chaque fiche convient à toutes les éditions"
        },
        {
          "en": "Disable all security settings",
          "fr": "Désactiver tous les paramètres de sécurité"
        }
      ],
      "answer": 0,
      "explanation": {
        "en": "Review package requirements and security implications, then test the solution before rollout.",
        "fr": "Vérifie les exigences et implications de sécurité du package, puis teste la solution avant son déploiement."
      },
      "distractorExplanations": {
        "en": [
          "",
          "Installing directly without a review skips risk and compatibility checks.",
          "Compatibility and requirements vary by package and org.",
          "Security settings should be retained and reviewed."
        ],
        "fr": [
          "",
          "Installer sans vérification néglige les risques et la compatibilité.",
          "Compatibilité et exigences varient selon le package et l’org.",
          "Les paramètres de sécurité doivent être conservés et vérifiés."
        ]
      }
    },
    {
      "id": "c5-q14",
      "lessonId": "lesson-05",
      "topicId": "appexchange",
      "domain": "productivity",
      "type": "single",
      "question": {
        "en": "An admin wants provider-delivered package upgrades and generally protected package components. Which package type is the usual fit?",
        "fr": "Un admin veut recevoir les mises à niveau de l’éditeur et garder les composants du package généralement protégés. Quel type convient ?"
      },
      "options": [
        {
          "en": "Managed package",
          "fr": "Managed package"
        },
        {
          "en": "Unmanaged package",
          "fr": "Unmanaged package"
        },
        {
          "en": "Chatter group",
          "fr": "Groupe Chatter"
        },
        {
          "en": "Mobile app menu",
          "fr": "Menu mobile"
        }
      ],
      "answer": 0,
      "explanation": {
        "en": "Managed packages support provider-controlled upgrades; their components are generally not editable by subscribers.",
        "fr": "Les managed packages permettent les mises à niveau contrôlées par l’éditeur ; leurs composants ne sont généralement pas modifiables par l’abonné."
      },
      "distractorExplanations": {
        "en": [
          "",
          "Unmanaged packages are customizable and don’t have managed provider upgrades.",
          "A Chatter group is for collaboration.",
          "A mobile menu controls navigation."
        ],
        "fr": [
          "",
          "Les unmanaged packages sont personnalisables et n’ont pas de mises à niveau gérées par l’éditeur.",
          "Un groupe Chatter sert à collaborer.",
          "Un menu mobile règle la navigation."
        ]
      }
    },
    {
      "id": "c5-q15",
      "lessonId": "lesson-05",
      "topicId": "appexchange",
      "domain": "productivity",
      "type": "single",
      "question": {
        "en": "The Salesforce certification-prep module asks about AgentExchange applications. What kind of decision is it testing?",
        "fr": "Le module officiel de préparation Salesforce pose des questions sur les applications AgentExchange. Quel type de décision évalue-t-il ?"
      },
      "options": [
        {
          "en": "Selecting a marketplace solution that fits a business need",
          "fr": "Choisir une solution marketplace adaptée au besoin métier"
        },
        {
          "en": "Changing record sharing through a Chatter post",
          "fr": "Modifier le partage par une publication Chatter"
        },
        {
          "en": "Scheduling customer meetings",
          "fr": "Planifier les rendez-vous clients"
        },
        {
          "en": "Editing mobile app navigation",
          "fr": "Modifier la navigation mobile"
        }
      ],
      "answer": 0,
      "explanation": {
        "en": "The objective is to recognize when a marketplace application can meet a business need and evaluate its fit.",
        "fr": "L’objectif est de reconnaître quand une application marketplace répond à un besoin métier et d’évaluer son adéquation."
      },
      "distractorExplanations": {
        "en": [
          "",
          "A Chatter post does not change record sharing.",
          "Events and calendars schedule meetings.",
          "Navigation setup is a mobile configuration task."
        ],
        "fr": [
          "",
          "Une publication Chatter ne change pas le partage des records.",
          "Les Events et calendriers planifient les rendez-vous.",
          "La navigation relève de la configuration mobile."
        ]
      }
    },
    {
      "id": "c6-q01",
      "lessonId": "lesson-06",
      "topicId": "import-wizard",
      "domain": "data-analytics",
      "type": "single",
      "question": {
        "en": "Which tool offers a guided CSV import for supported Salesforce objects?",
        "fr": "Quel outil propose un import CSV guidé pour les objets Salesforce pris en charge ?"
      },
      "options": [
        {
          "en": "Data Import Wizard",
          "fr": "Data Import Wizard"
        },
        {
          "en": "Data Loader Hard Delete",
          "fr": "Data Loader Hard Delete"
        },
        {
          "en": "Mass Transfer Records",
          "fr": "Mass Transfer Records"
        },
        {
          "en": "Storage Usage",
          "fr": "Storage Usage"
        }
      ],
      "answer": 0,
      "explanation": {
        "en": "Data Import Wizard is the guided import tool for supported objects.",
        "fr": "Data Import Wizard est l’outil d’import guidé pour les objets pris en charge."
      },
      "distractorExplanations": {
        "en": [
          "",
          "Data Loader Hard Delete permanently deletes selected records.",
          "Mass Transfer changes ownership.",
          "Storage Usage monitors capacity."
        ],
        "fr": [
          "",
          "Data Loader Hard Delete supprime définitivement les records sélectionnés.",
          "Mass Transfer change le propriétaire.",
          "Storage Usage surveille la capacité."
        ]
      }
    },
    {
      "id": "c6-q02",
      "lessonId": "lesson-06",
      "topicId": "import-wizard",
      "domain": "data-analytics",
      "type": "single",
      "question": {
        "en": "A CSV has existing Leads and their Salesforce IDs. The admin wants to change phone values without creating new Leads. What should they use?",
        "fr": "Un CSV contient des Leads existants et leurs Salesforce IDs. L’admin veut modifier les téléphones sans créer de nouveaux Leads. Que doit-il utiliser ?"
      },
      "options": [
        {
          "en": "Data Import Wizard matching by Salesforce ID",
          "fr": "Data Import Wizard avec rapprochement Salesforce ID"
        },
        {
          "en": "Insert in Data Loader",
          "fr": "Insert dans Data Loader"
        },
        {
          "en": "Mass Delete Records",
          "fr": "Mass Delete Records"
        },
        {
          "en": "Data Export Service",
          "fr": "Data Export Service"
        }
      ],
      "answer": 0,
      "explanation": {
        "en": "Matching by Salesforce ID identifies the existing Leads so mapped fields can be updated.",
        "fr": "Le rapprochement par Salesforce ID retrouve les Leads existants pour mettre à jour les champs associés."
      },
      "distractorExplanations": {
        "en": [
          "",
          "Insert creates new records rather than updating the matching Leads.",
          "Mass Delete removes records.",
          "Data Export creates a data archive."
        ],
        "fr": [
          "",
          "Insert crée des records au lieu de mettre à jour les Leads correspondants.",
          "Mass Delete supprime des records.",
          "Data Export crée une archive de données."
        ]
      }
    },
    {
      "id": "c6-q03",
      "lessonId": "lesson-06",
      "topicId": "import-wizard",
      "domain": "data-analytics",
      "type": "single",
      "question": {
        "en": "What should an admin do before running a large import?",
        "fr": "Que doit faire l’admin avant un import volumineux ?"
      },
      "options": [
        {
          "en": "Test a small file, check mappings and matching, and review errors",
          "fr": "Tester un petit fichier, vérifier associations et rapprochement, puis examiner les erreurs"
        },
        {
          "en": "Disable every validation and duplicate rule",
          "fr": "Désactiver toutes les règles de validation et doublons"
        },
        {
          "en": "Map every column to the Salesforce ID field",
          "fr": "Associer toutes les colonnes au Salesforce ID"
        },
        {
          "en": "Delete the target object",
          "fr": "Supprimer l’objet cible"
        }
      ],
      "answer": 0,
      "explanation": {
        "en": "A small test helps confirm file preparation and field mapping before a larger import.",
        "fr": "Un petit test permet de vérifier le fichier et les associations de champs avant un import plus large."
      },
      "distractorExplanations": {
        "en": [
          "",
          "An ID is used only for matching the record, not for every field.",
          "Deleting the object is not an import preparation step.",
          "Turning off all protections is unnecessary and can reduce data quality."
        ],
        "fr": [
          "",
          "L’ID sert à faire correspondre le record, pas à toutes les colonnes.",
          "Supprimer l’objet ne prépare pas un import.",
          "Désactiver toutes les protections est inutile et peut dégrader la qualité."
        ]
      }
    },
    {
      "id": "c6-q04",
      "lessonId": "lesson-06",
      "topicId": "data-loader",
      "domain": "data-analytics",
      "type": "single",
      "question": {
        "en": "A recurring file contains records that may already exist and includes a unique key from the source system. Which operation is appropriate?",
        "fr": "Un fichier récurrent contient des records qui existent peut-être déjà et une clé unique du système source. Quelle opération convient ?"
      },
      "options": [
        {
          "en": "Upsert using an External ID",
          "fr": "Upsert avec un External ID"
        },
        {
          "en": "Insert without a matching key",
          "fr": "Insert sans clé de rapprochement"
        },
        {
          "en": "Mass Transfer",
          "fr": "Mass Transfer"
        },
        {
          "en": "Report export",
          "fr": "Export de rapport"
        }
      ],
      "answer": 0,
      "explanation": {
        "en": "Upsert updates a matching record or inserts a new one; an External ID can provide the source-system key.",
        "fr": "Upsert met à jour un record correspondant ou en crée un ; un External ID peut servir de clé du système source."
      },
      "distractorExplanations": {
        "en": [
          "",
          "Insert alone doesn’t check whether the source record already exists.",
          "Mass Transfer changes ownership.",
          "A report export only exports report results."
        ],
        "fr": [
          "",
          "Insert seul ne vérifie pas si le record source existe déjà.",
          "Mass Transfer change le propriétaire.",
          "Un export de rapport ne sort que les résultats du rapport."
        ]
      }
    },
    {
      "id": "c6-q05",
      "lessonId": "lesson-06",
      "topicId": "data-loader",
      "domain": "data-analytics",
      "type": "single",
      "question": {
        "en": "Which Data Loader operation skips the Recycle Bin?",
        "fr": "Quelle opération Data Loader contourne la Recycle Bin ?"
      },
      "options": [
        {
          "en": "Hard Delete",
          "fr": "Hard Delete"
        },
        {
          "en": "Delete",
          "fr": "Delete"
        },
        {
          "en": "Update",
          "fr": "Update"
        },
        {
          "en": "Upsert",
          "fr": "Upsert"
        }
      ],
      "answer": 0,
      "explanation": {
        "en": "Hard Delete bypasses the Recycle Bin, so use it only when permanent deletion is intended.",
        "fr": "Hard Delete contourne la Recycle Bin ; utilise-le uniquement pour une suppression définitive voulue."
      },
      "distractorExplanations": {
        "en": [
          "",
          "Delete normally sends records to the Recycle Bin.",
          "Update changes field values.",
          "Upsert updates or inserts records."
        ],
        "fr": [
          "",
          "Delete place normalement les records dans la Recycle Bin.",
          "Update modifie des champs.",
          "Upsert met à jour ou insère des records."
        ]
      }
    },
    {
      "id": "c6-q06",
      "lessonId": "lesson-06",
      "topicId": "data-loader",
      "domain": "data-analytics",
      "type": "single",
      "question": {
        "en": "An import includes a parent and child object from an external system. What helps relate the child to the parent without Salesforce IDs?",
        "fr": "Un import contient un objet parent et enfant venant d’un système externe. Qu’est-ce qui permet de relier l’enfant au parent sans Salesforce IDs ?"
      },
      "options": [
        {
          "en": "Use the parent’s External ID in the child relationship mapping",
          "fr": "Utiliser l’External ID du parent dans l’association du champ relationnel enfant"
        },
        {
          "en": "Use a Validation Rule as the lookup value",
          "fr": "Utiliser une Validation Rule comme valeur de recherche"
        },
        {
          "en": "Use a Duplicate Rule to create the relationship",
          "fr": "Utiliser une Duplicate Rule pour créer la relation"
        },
        {
          "en": "Use the Recycle Bin",
          "fr": "Utiliser Recycle Bin"
        }
      ],
      "answer": 0,
      "explanation": {
        "en": "Data Loader can use an External ID to resolve a related parent record during an upsert.",
        "fr": "Data Loader peut utiliser un External ID pour retrouver le parent associé pendant un upsert."
      },
      "distractorExplanations": {
        "en": [
          "",
          "A Validation Rule checks data; it does not identify the parent.",
          "Duplicate Rules detect possible duplicates, not create relationships.",
          "Recycle Bin stores deleted records."
        ],
        "fr": [
          "",
          "Une Validation Rule contrôle les données ; elle ne retrouve pas le parent.",
          "Duplicate Rules détectent les doublons possibles, pas les relations.",
          "Recycle Bin conserve les records supprimés."
        ]
      }
    },
    {
      "id": "c6-q07",
      "lessonId": "lesson-06",
      "topicId": "data-quality",
      "domain": "data-analytics",
      "type": "single",
      "question": {
        "en": "A record must not save when Close Date is earlier than today. Which feature should enforce this?",
        "fr": "Un record ne doit pas être enregistré si Close Date précède la date du jour. Quelle fonction l’impose ?"
      },
      "options": [
        {
          "en": "Validation Rule",
          "fr": "Validation Rule"
        },
        {
          "en": "Matching Rule",
          "fr": "Matching Rule"
        },
        {
          "en": "Duplicate Rule",
          "fr": "Duplicate Rule"
        },
        {
          "en": "Data Export",
          "fr": "Data Export"
        }
      ],
      "answer": 0,
      "explanation": {
        "en": "A Validation Rule evaluates a condition and blocks saving when the invalid condition is true.",
        "fr": "Une Validation Rule évalue une condition et bloque l’enregistrement si la condition invalide est vraie."
      },
      "distractorExplanations": {
        "en": [
          "",
          "A Matching Rule compares records for duplicate detection.",
          "A Duplicate Rule controls actions after a potential match.",
          "Data Export creates a data archive."
        ],
        "fr": [
          "",
          "Une Matching Rule compare les records pour repérer des doublons.",
          "Une Duplicate Rule définit l’action après une correspondance.",
          "Data Export crée une archive de données."
        ]
      }
    },
    {
      "id": "c6-q08",
      "lessonId": "lesson-06",
      "topicId": "data-quality",
      "domain": "data-analytics",
      "type": "single",
      "question": {
        "en": "Which rule defines how Salesforce compares records to identify possible duplicates?",
        "fr": "Quelle règle définit comment Salesforce compare les records pour identifier des doublons possibles ?"
      },
      "options": [
        {
          "en": "Matching Rule",
          "fr": "Matching Rule"
        },
        {
          "en": "Duplicate Rule",
          "fr": "Duplicate Rule"
        },
        {
          "en": "Validation Rule",
          "fr": "Validation Rule"
        },
        {
          "en": "Sharing Rule",
          "fr": "Sharing Rule"
        }
      ],
      "answer": 0,
      "explanation": {
        "en": "Matching Rules define the comparison criteria; Duplicate Rules use them to decide what happens.",
        "fr": "Les Matching Rules définissent les critères de comparaison ; les Duplicate Rules s’en servent pour choisir l’action."
      },
      "distractorExplanations": {
        "en": [
          "",
          "Duplicate Rules define the action to take when a potential duplicate is found.",
          "Validation Rules enforce data standards.",
          "Sharing Rules grant record access."
        ],
        "fr": [
          "",
          "Les Duplicate Rules définissent l’action quand un doublon potentiel est détecté.",
          "Les Validation Rules imposent des standards de saisie.",
          "Les Sharing Rules accordent l’accès aux records."
        ]
      }
    },
    {
      "id": "c6-q09",
      "lessonId": "lesson-06",
      "topicId": "data-quality",
      "domain": "data-analytics",
      "type": "single",
      "question": {
        "en": "A user should be warned, but allowed to save, when a likely duplicate is found. Where should the admin set that action?",
        "fr": "Un utilisateur doit être averti, mais pouvoir enregistrer, lorsqu’un doublon probable est détecté. Où l’admin configure-t-il cette action ?"
      },
      "options": [
        {
          "en": "Duplicate Rule",
          "fr": "Duplicate Rule"
        },
        {
          "en": "Matching Rule",
          "fr": "Matching Rule"
        },
        {
          "en": "Validation Rule",
          "fr": "Validation Rule"
        },
        {
          "en": "External ID field",
          "fr": "Champ External ID"
        }
      ],
      "answer": 0,
      "explanation": {
        "en": "The Duplicate Rule determines whether to allow, alert, report or block a suspected duplicate.",
        "fr": "La Duplicate Rule détermine s’il faut autoriser, avertir, signaler ou bloquer un doublon suspecté."
      },
      "distractorExplanations": {
        "en": [
          "",
          "A Matching Rule only specifies how records are compared.",
          "A Validation Rule blocks invalid field combinations.",
          "An External ID supports matching to records from an external system."
        ],
        "fr": [
          "",
          "Une Matching Rule définit uniquement comment comparer les records.",
          "Une Validation Rule bloque des combinaisons de champs invalides.",
          "Un External ID permet le rapprochement avec le système externe."
        ]
      }
    },
    {
      "id": "c6-q10",
      "lessonId": "lesson-06",
      "topicId": "mass-transfer-delete",
      "domain": "data-analytics",
      "type": "single",
      "question": {
        "en": "A team member leaves and supported Accounts must be reassigned to a successor. Which Setup tool fits?",
        "fr": "Un membre de l’équipe part et des Accounts pris en charge doivent être attribués à son successeur. Quel outil Setup convient ?"
      },
      "options": [
        {
          "en": "Mass Transfer Records",
          "fr": "Mass Transfer Records"
        },
        {
          "en": "Mass Delete Records",
          "fr": "Mass Delete Records"
        },
        {
          "en": "Validation Rules",
          "fr": "Validation Rules"
        },
        {
          "en": "Data Export",
          "fr": "Data Export"
        }
      ],
      "answer": 0,
      "explanation": {
        "en": "Mass Transfer Records changes ownership for supported records that meet selected criteria.",
        "fr": "Mass Transfer Records modifie le propriétaire des records pris en charge selon des critères choisis."
      },
      "distractorExplanations": {
        "en": [
          "",
          "Mass Delete removes selected records.",
          "Validation Rules enforce data quality.",
          "Data Export creates an archive."
        ],
        "fr": [
          "",
          "Mass Delete supprime les records sélectionnés.",
          "Les Validation Rules contrôlent la qualité.",
          "Data Export crée une archive."
        ]
      }
    },
    {
      "id": "c6-q11",
      "lessonId": "lesson-06",
      "topicId": "mass-transfer-delete",
      "domain": "data-analytics",
      "type": "single",
      "question": {
        "en": "Which tool deletes selected records by criteria?",
        "fr": "Quel outil supprime des records sélectionnés selon des critères ?"
      },
      "options": [
        {
          "en": "Mass Delete Records",
          "fr": "Mass Delete Records"
        },
        {
          "en": "Mass Transfer Records",
          "fr": "Mass Transfer Records"
        },
        {
          "en": "Data Import Wizard",
          "fr": "Data Import Wizard"
        },
        {
          "en": "Storage Usage",
          "fr": "Storage Usage"
        }
      ],
      "answer": 0,
      "explanation": {
        "en": "Mass Delete filters supported records and deletes selected results.",
        "fr": "Mass Delete filtre les records pris en charge et supprime les résultats sélectionnés."
      },
      "distractorExplanations": {
        "en": [
          "",
          "Changes ownership.",
          "Updates or imports records.",
          "Monitors storage."
        ],
        "fr": [
          "",
          "Change le propriétaire.",
          "Met à jour ou importe des records.",
          "Surveille le stockage."
        ]
      }
    },
    {
      "id": "c6-q12",
      "lessonId": "lesson-06",
      "topicId": "mass-transfer-delete",
      "domain": "data-analytics",
      "type": "single",
      "question": {
        "en": "A bulk field update is needed. Which operation should be used?",
        "fr": "Une mise à jour en masse de champ est nécessaire. Quelle opération choisir ?"
      },
      "options": [
        {
          "en": "Data Loader Update",
          "fr": "Data Loader Update"
        },
        {
          "en": "Mass Transfer Records",
          "fr": "Mass Transfer Records"
        },
        {
          "en": "Mass Delete Records",
          "fr": "Mass Delete Records"
        },
        {
          "en": "Data Export Service",
          "fr": "Data Export Service"
        }
      ],
      "answer": 0,
      "explanation": {
        "en": "Data Loader Update changes mapped fields on records identified by an ID.",
        "fr": "Data Loader Update modifie les champs associés sur des records identifiés par un ID."
      },
      "distractorExplanations": {
        "en": [
          "",
          "Changes record ownership.",
          "Deletes records.",
          "Exports data only."
        ],
        "fr": [
          "",
          "Change le propriétaire des records.",
          "Supprime des records.",
          "Exporte uniquement les données."
        ]
      }
    },
    {
      "id": "c6-q13",
      "lessonId": "lesson-06",
      "topicId": "export-backup",
      "domain": "data-analytics",
      "type": "single",
      "question": {
        "en": "Which feature creates an archive of org data for a backup plan?",
        "fr": "Quelle fonction crée une archive des données de l’org pour un plan de sauvegarde ?"
      },
      "options": [
        {
          "en": "Data Export Service",
          "fr": "Data Export Service"
        },
        {
          "en": "Mass Delete",
          "fr": "Mass Delete"
        },
        {
          "en": "Duplicate Rules",
          "fr": "Duplicate Rules"
        },
        {
          "en": "Recycle Bin",
          "fr": "Recycle Bin"
        }
      ],
      "answer": 0,
      "explanation": {
        "en": "Data Export Service creates archive files for org data.",
        "fr": "Data Export Service crée des fichiers d’archive des données de l’org."
      },
      "distractorExplanations": {
        "en": [
          "",
          "Removes selected records.",
          "Controls duplicate behavior.",
          "Holds soft-deleted records temporarily."
        ],
        "fr": [
          "",
          "Supprime les records sélectionnés.",
          "Contrôle les doublons.",
          "Conserve temporairement les records supprimés normalement."
        ]
      }
    },
    {
      "id": "c6-q14",
      "lessonId": "lesson-06",
      "topicId": "export-backup",
      "domain": "data-analytics",
      "type": "single",
      "question": {
        "en": "When restoring parent Accounts and child Contacts, what should be restored first?",
        "fr": "Lors de la restauration des Accounts parents et des Contacts enfants, que faut-il restaurer en premier ?"
      },
      "options": [
        {
          "en": "Accounts, then Contacts with the restored Account IDs",
          "fr": "Accounts, puis Contacts avec les IDs des Accounts restaurés"
        },
        {
          "en": "Contacts, then Accounts",
          "fr": "Contacts, puis Accounts"
        },
        {
          "en": "Only Contacts",
          "fr": "Uniquement les Contacts"
        },
        {
          "en": "Recycle Bin contents",
          "fr": "Le contenu de Recycle Bin"
        }
      ],
      "answer": 0,
      "explanation": {
        "en": "Restore parent records first, then reference their current IDs from child records.",
        "fr": "Restaure d’abord les parents, puis référence leurs IDs actuels dans les records enfants."
      },
      "distractorExplanations": {
        "en": [
          "",
          "Child records need an existing parent to link to.",
          "This leaves out the parent relationship.",
          "Recycle Bin is not the export restore sequence."
        ],
        "fr": [
          "",
          "Les records enfants ont besoin d’un parent existant.",
          "La relation avec le parent serait absente.",
          "Recycle Bin ne définit pas l’ordre de restauration d’un export."
        ]
      }
    },
    {
      "id": "c6-q15",
      "lessonId": "lesson-06",
      "topicId": "export-backup",
      "domain": "data-analytics",
      "type": "single",
      "question": {
        "en": "Is exporting report rows a complete org backup?",
        "fr": "Exporter des lignes de rapport constitue-t-il une sauvegarde complète de l’org ?"
      },
      "options": [
        {
          "en": "No, it only exports report results",
          "fr": "Non, cela exporte uniquement les résultats du rapport"
        },
        {
          "en": "Yes, all org records are included",
          "fr": "Oui, tous les records de l’org sont inclus"
        },
        {
          "en": "Yes, all files and metadata are included",
          "fr": "Oui, tous les fichiers et métadonnées sont inclus"
        },
        {
          "en": "No, report exports contain no record data",
          "fr": "Non, un export de rapport ne contient aucune donnée"
        }
      ],
      "answer": 0,
      "explanation": {
        "en": "A report export is limited to its results and is not an org-wide recovery plan.",
        "fr": "Un export de rapport se limite à ses résultats et ne constitue pas un plan de reprise de toute l’org."
      },
      "distractorExplanations": {
        "en": [
          "",
          "Report output is not every org record.",
          "Files and metadata are not automatically included.",
          "Report results can contain record data."
        ],
        "fr": [
          "",
          "Les résultats du rapport ne contiennent pas tous les records de l’org.",
          "Les fichiers et métadonnées ne sont pas inclus automatiquement.",
          "Les résultats d’un rapport peuvent contenir des données de records."
        ]
      }
    },
    {
      "id": "c6-q16",
      "lessonId": "lesson-06",
      "topicId": "data-management-tools",
      "domain": "data-analytics",
      "type": "single",
      "question": {
        "en": "Where can an admin compare data storage and file storage usage?",
        "fr": "Où un admin peut-il comparer l’usage du stockage des données et des fichiers ?"
      },
      "options": [
        {
          "en": "Storage Usage in Setup",
          "fr": "Storage Usage dans Setup"
        },
        {
          "en": "Recycle Bin",
          "fr": "Recycle Bin"
        },
        {
          "en": "Duplicate Rules",
          "fr": "Duplicate Rules"
        },
        {
          "en": "Data Import Wizard",
          "fr": "Data Import Wizard"
        }
      ],
      "answer": 0,
      "explanation": {
        "en": "Storage Usage reports data and file storage separately.",
        "fr": "Storage Usage affiche séparément le stockage des données et des fichiers."
      },
      "distractorExplanations": {
        "en": [
          "",
          "Contains deleted records.",
          "Manages suspected duplicates.",
          "Imports supported records."
        ],
        "fr": [
          "",
          "Contient des records supprimés.",
          "Gère les doublons suspectés.",
          "Importe les records pris en charge."
        ]
      }
    },
    {
      "id": "c6-q17",
      "lessonId": "lesson-06",
      "topicId": "data-management-tools",
      "domain": "data-analytics",
      "type": "single",
      "question": {
        "en": "A user used the normal Delete action. Where should the admin look for an eligible record?",
        "fr": "Un utilisateur a utilisé Delete classique. Où l’admin doit-il chercher un record éligible ?"
      },
      "options": [
        {
          "en": "Recycle Bin",
          "fr": "Recycle Bin"
        },
        {
          "en": "Storage Usage",
          "fr": "Storage Usage"
        },
        {
          "en": "Mass Transfer",
          "fr": "Mass Transfer"
        },
        {
          "en": "Matching Rules",
          "fr": "Matching Rules"
        }
      ],
      "answer": 0,
      "explanation": {
        "en": "Normal Delete is a soft delete, so eligible records can be recovered from the Recycle Bin.",
        "fr": "Delete classique est une suppression réversible ; les records éligibles peuvent être récupérés dans Recycle Bin."
      },
      "distractorExplanations": {
        "en": [
          "",
          "Monitors storage capacity.",
          "Changes ownership.",
          "Defines how records are compared."
        ],
        "fr": [
          "",
          "Surveille la capacité de stockage.",
          "Change le propriétaire.",
          "Définit comment comparer les records."
        ]
      }
    },
    {
      "id": "c6-q18",
      "lessonId": "lesson-06",
      "topicId": "data-management-tools",
      "domain": "data-analytics",
      "type": "single",
      "question": {
        "en": "What happens when a record is removed with Hard Delete?",
        "fr": "Que se passe-t-il lorsqu’un record est supprimé avec Hard Delete ?"
      },
      "options": [
        {
          "en": "It bypasses the Recycle Bin",
          "fr": "Il contourne Recycle Bin"
        },
        {
          "en": "It enters the Recycle Bin for normal recovery",
          "fr": "Il entre dans Recycle Bin pour une récupération normale"
        },
        {
          "en": "It is hidden from list views only",
          "fr": "Il est seulement masqué des listes"
        },
        {
          "en": "It becomes a duplicate record",
          "fr": "Il devient un doublon"
        }
      ],
      "answer": 0,
      "explanation": {
        "en": "Hard Delete bypasses the Recycle Bin, so recovery requires another backup.",
        "fr": "Hard Delete contourne Recycle Bin ; la récupération exige une autre sauvegarde."
      },
      "distractorExplanations": {
        "en": [
          "",
          "That is the behavior of normal Delete.",
          "Hard Delete removes the record rather than hiding it.",
          "Duplicate handling is unrelated."
        ],
        "fr": [
          "",
          "C’est le comportement de Delete classique.",
          "Hard Delete supprime le record au lieu de le masquer.",
          "La gestion des doublons n’est pas concernée."
        ]
      }
    },
    {
      "id": "c7-q01",
      "lessonId": "lesson-07",
      "topicId": "report-types",
      "domain": "data-analytics",
      "type": "single",
      "question": {
        "en": "Which report format groups records by rows and shows subtotals?",
        "fr": "Quel format de rapport regroupe les records par lignes et affiche des sous-totaux ?"
      },
      "options": [
        {
          "en": "Tabular",
          "fr": "Tabular"
        },
        {
          "en": "Joined",
          "fr": "Joined"
        },
        {
          "en": "Matrix",
          "fr": "Matrix"
        },
        {
          "en": "Summary",
          "fr": "Summary"
        }
      ],
      "answer": 3,
      "explanation": {
        "en": "Summary reports group rows and can show subtotals.",
        "fr": "Les rapports Summary regroupent les lignes et peuvent afficher des sous-totaux."
      },
      "distractorExplanations": {
        "en": [
          "Tabular lists rows without grouping.",
          "Joined combines report blocks.",
          "Matrix groups by both rows and columns.",
          ""
        ],
        "fr": [
          "Tabular liste les lignes sans regroupement.",
          "Joined combine des blocs de rapports.",
          "Matrix regroupe par lignes et colonnes.",
          ""
        ]
      }
    },
    {
      "id": "c7-q02",
      "lessonId": "lesson-07",
      "topicId": "report-types",
      "domain": "data-analytics",
      "type": "single",
      "question": {
        "en": "A report must include every Account, including those without Contacts. What should the admin choose?",
        "fr": "Le rapport doit inclure tous les Accounts, même ceux sans Contact. Que choisir ?"
      },
      "options": [
        {
          "en": "A tabular format only",
          "fr": "Format Tabular uniquement"
        },
        {
          "en": "A dashboard filter",
          "fr": "Un filtre de dashboard"
        },
        {
          "en": "Accounts with or without Contacts report type",
          "fr": "Report type Accounts with or without Contacts"
        },
        {
          "en": "Accounts with Contacts report type",
          "fr": "Report type Accounts with Contacts"
        }
      ],
      "answer": 2,
      "explanation": {
        "en": "The with-or-without relationship keeps parent Accounts that have no child Contact.",
        "fr": "La relation with-or-without conserve les Accounts parents sans Contact enfant."
      },
      "distractorExplanations": {
        "en": [
          "Format does not change which related records are included.",
          "A dashboard filter cannot add records excluded by the report type.",
          "",
          "This excludes Accounts that have no Contact."
        ],
        "fr": [
          "Le format ne change pas les records associés inclus.",
          "Un filtre de dashboard ne réintègre pas les records exclus par le report type.",
          "",
          "Cela exclut les Accounts sans Contact."
        ]
      }
    },
    {
      "id": "c7-q03",
      "lessonId": "lesson-07",
      "topicId": "report-types",
      "domain": "data-analytics",
      "type": "single",
      "question": {
        "en": "What does a custom report type primarily define?",
        "fr": "Que définit principalement un custom report type ?"
      },
      "options": [
        {
          "en": "The colors used by charts",
          "fr": "Les couleurs des graphiques"
        },
        {
          "en": "The records and fields available from selected object relationships",
          "fr": "Les records et champs disponibles selon les relations d’objets choisies"
        },
        {
          "en": "The dashboard running user",
          "fr": "Le running user du dashboard"
        },
        {
          "en": "The report folder permissions",
          "fr": "Les permissions du dossier de rapport"
        }
      ],
      "answer": 1,
      "explanation": {
        "en": "A report type defines the records and fields a report can use based on object relationships.",
        "fr": "Un report type définit les records et champs accessibles selon les relations entre objets."
      },
      "distractorExplanations": {
        "en": [
          "Chart appearance is not set by report type.",
          "",
          "That is a dashboard setting.",
          "Folder permissions are configured separately."
        ],
        "fr": [
          "Le report type ne définit pas l’apparence du graphique.",
          "",
          "C’est un réglage du dashboard.",
          "Les permissions de dossier se règlent séparément."
        ]
      }
    },
    {
      "id": "c7-q04",
      "lessonId": "lesson-07",
      "topicId": "report-filters",
      "domain": "data-analytics",
      "type": "single",
      "question": {
        "en": "Which filter finds Accounts that have no related Cases?",
        "fr": "Quel filtre trouve les Accounts sans Case associée ?"
      },
      "options": [
        {
          "en": "Cross filter: Accounts without Cases",
          "fr": "Cross filter : Accounts without Cases"
        },
        {
          "en": "Field filter: Account Name equals blank",
          "fr": "Field filter : Account Name égal à vide"
        },
        {
          "en": "Dashboard filter: Case Owner",
          "fr": "Dashboard filter : Case Owner"
        },
        {
          "en": "Row limit",
          "fr": "Row limit"
        }
      ],
      "answer": 0,
      "explanation": {
        "en": "A cross filter can include parent records with or without related child records.",
        "fr": "Un cross filter peut inclure les parents avec ou sans record enfant associé."
      },
      "distractorExplanations": {
        "en": [
          "",
          "Account name does not determine whether a Case exists.",
          "A dashboard filter changes a displayed dashboard view.",
          "A row limit caps displayed rows; it does not test child relationships."
        ],
        "fr": [
          "",
          "Le nom de l’Account ne détermine pas si une Case existe.",
          "Un filtre de dashboard modifie la vue affichée.",
          "Row limit limite les lignes ; il ne teste pas la relation enfant."
        ]
      }
    },
    {
      "id": "c7-q05",
      "lessonId": "lesson-07",
      "topicId": "report-filters",
      "domain": "data-analytics",
      "type": "single",
      "question": {
        "en": "What does filter logic control?",
        "fr": "Que contrôle la filter logic ?"
      },
      "options": [
        {
          "en": "Which users can open the report folder",
          "fr": "Quels utilisateurs ouvrent le dossier"
        },
        {
          "en": "Which user runs a dashboard",
          "fr": "Quel utilisateur exécute le dashboard"
        },
        {
          "en": "The report format",
          "fr": "Le format du rapport"
        },
        {
          "en": "How numbered field filters combine with AND and OR",
          "fr": "Comment combiner les filtres de champs numérotés avec AND et OR"
        }
      ],
      "answer": 3,
      "explanation": {
        "en": "Filter logic sets how field filters are combined.",
        "fr": "La filter logic définit comment combiner les filtres de champs."
      },
      "distractorExplanations": {
        "en": [
          "Folder access is controlled by folder sharing and permissions.",
          "That is the dashboard running-user setting.",
          "Format controls how results are arranged.",
          ""
        ],
        "fr": [
          "Le partage et les permissions contrôlent l’accès au dossier.",
          "C’est le réglage du running user du dashboard.",
          "Le format organise les résultats.",
          ""
        ]
      }
    },
    {
      "id": "c7-q06",
      "lessonId": "lesson-07",
      "topicId": "report-filters",
      "domain": "data-analytics",
      "type": "single",
      "question": {
        "en": "A viewer needs to switch a dashboard between regions without editing the source report. Which feature fits?",
        "fr": "Un viewer doit basculer le dashboard entre régions sans modifier le rapport source. Quelle fonction convient ?"
      },
      "options": [
        {
          "en": "Report type",
          "fr": "Report type"
        },
        {
          "en": "Folder access",
          "fr": "Accès au dossier"
        },
        {
          "en": "Dashboard filter",
          "fr": "Dashboard filter"
        },
        {
          "en": "Cross filter",
          "fr": "Cross filter"
        }
      ],
      "answer": 2,
      "explanation": {
        "en": "A dashboard filter lets viewers change a dashboard view across compatible components.",
        "fr": "Un dashboard filter permet de modifier la vue sur des composants compatibles."
      },
      "distractorExplanations": {
        "en": [
          "A report type defines available records and fields.",
          "Folder access controls access to analytics assets.",
          "",
          "A cross filter filters parent rows by related child records in a report."
        ],
        "fr": [
          "Un report type définit records et champs disponibles.",
          "L’accès au dossier contrôle l’accès aux éléments analytiques.",
          "",
          "Un cross filter filtre les parents selon leurs records enfants dans un rapport."
        ]
      }
    },
    {
      "id": "c7-q07",
      "lessonId": "lesson-07",
      "topicId": "dashboards",
      "domain": "data-analytics",
      "type": "single",
      "question": {
        "en": "A dashboard should show each logged-in rep only data they can access. Which option is appropriate?",
        "fr": "Le dashboard doit montrer à chaque commercial connecté les données qu’il peut consulter. Quelle option convient ?"
      },
      "options": [
        {
          "en": "Add a chart component",
          "fr": "Ajouter un composant graphique"
        },
        {
          "en": "Run the dashboard as the logged-in viewer",
          "fr": "Exécuter le dashboard comme le viewer connecté"
        },
        {
          "en": "Run it as a system administrator",
          "fr": "L’exécuter comme administrateur système"
        },
        {
          "en": "Use a shared report folder only",
          "fr": "Partager uniquement le dossier du rapport"
        }
      ],
      "answer": 1,
      "explanation": {
        "en": "A dynamic dashboard uses the logged-in viewer’s data access.",
        "fr": "Un dashboard dynamique utilise les accès aux données du viewer connecté."
      },
      "distractorExplanations": {
        "en": [
          "A chart changes presentation, not data visibility.",
          "",
          "An admin running user can expose a broader data perspective.",
          "Folder sharing grants access to the asset, not the viewer-specific data perspective."
        ],
        "fr": [
          "Un graphique change la présentation, pas la visibilité des données.",
          "",
          "Un running user admin peut donner une perspective d’accès plus large.",
          "Le partage du dossier donne accès à l’élément, pas à la perspective propre au viewer."
        ]
      }
    },
    {
      "id": "c7-q08",
      "lessonId": "lesson-07",
      "topicId": "dashboards",
      "domain": "data-analytics",
      "type": "single",
      "question": {
        "en": "What is a key difference between static and dynamic dashboards?",
        "fr": "Quelle différence distingue un dashboard statique d’un dashboard dynamique ?"
      },
      "options": [
        {
          "en": "A dynamic dashboard runs as the logged-in viewer",
          "fr": "Un dashboard dynamique s’exécute comme le viewer connecté"
        },
        {
          "en": "A static dashboard always ignores record access",
          "fr": "Un dashboard statique ignore toujours l’accès aux records"
        },
        {
          "en": "A dynamic dashboard has no source reports",
          "fr": "Un dashboard dynamique n’a pas de rapports sources"
        },
        {
          "en": "A static dashboard cannot be refreshed",
          "fr": "Un dashboard statique ne peut pas être actualisé"
        }
      ],
      "answer": 0,
      "explanation": {
        "en": "A dynamic dashboard shows data from the logged-in user’s perspective.",
        "fr": "Un dashboard dynamique affiche les données selon la perspective du viewer connecté."
      },
      "distractorExplanations": {
        "en": [
          "",
          "The configured running user’s access still affects its data.",
          "Dashboard components use source reports.",
          "Static dashboards can be refreshed."
        ],
        "fr": [
          "",
          "L’accès du running user configuré influe toujours sur les données.",
          "Les composants utilisent des rapports sources.",
          "Un dashboard statique peut être actualisé."
        ]
      }
    },
    {
      "id": "c7-q09",
      "lessonId": "lesson-07",
      "topicId": "dashboards",
      "domain": "data-analytics",
      "type": "single",
      "question": {
        "en": "Which statement about dynamic dashboards is correct?",
        "fr": "Quelle affirmation sur les dashboards dynamiques est correcte ?"
      },
      "options": [
        {
          "en": "They always show all org records",
          "fr": "Ils affichent toujours tous les records de l’org"
        },
        {
          "en": "They don’t use report data",
          "fr": "Ils n’utilisent pas les données de rapports"
        },
        {
          "en": "They grant access to records in their folder",
          "fr": "Ils accordent l’accès aux records de leur dossier"
        },
        {
          "en": "They can’t be scheduled for refresh or subscribed to",
          "fr": "Ils ne peuvent pas être actualisés selon un horaire ni faire l’objet d’une subscription"
        }
      ],
      "answer": 3,
      "explanation": {
        "en": "Salesforce Help states that dynamic dashboards must be refreshed manually and cannot be subscribed to.",
        "fr": "Salesforce Help précise que les dashboards dynamiques s’actualisent manuellement et ne peuvent pas recevoir de subscription."
      },
      "distractorExplanations": {
        "en": [
          "They show only data the viewer can access.",
          "Dashboard components use source reports.",
          "Folder access does not grant record access.",
          ""
        ],
        "fr": [
          "Ils affichent uniquement les données accessibles au viewer.",
          "Les composants utilisent des rapports sources.",
          "L’accès au dossier ne donne pas accès aux records.",
          ""
        ]
      }
    },
    {
      "id": "c7-q10",
      "lessonId": "lesson-07",
      "topicId": "folder-sharing",
      "domain": "data-analytics",
      "type": "single",
      "question": {
        "en": "How do admins share a report or dashboard with a team?",
        "fr": "Comment un admin partage-t-il un rapport ou dashboard avec une équipe ?"
      },
      "options": [
        {
          "en": "Add the team to the source object",
          "fr": "Ajouter l’équipe à l’objet source"
        },
        {
          "en": "Make the records public",
          "fr": "Rendre les records publics"
        },
        {
          "en": "Share the folder that contains it",
          "fr": "Partager le dossier qui le contient"
        },
        {
          "en": "Change the report type",
          "fr": "Modifier le report type"
        }
      ],
      "answer": 2,
      "explanation": {
        "en": "Salesforce sharing for reports and dashboards is managed through their folders.",
        "fr": "Le partage Salesforce des rapports et dashboards se gère via leurs dossiers."
      },
      "distractorExplanations": {
        "en": [
          "Object access is not the same as report-folder access.",
          "Making records public is not required to share a report asset.",
          "",
          "Report type changes available data, not who can open the asset."
        ],
        "fr": [
          "L’accès à l’objet diffère de l’accès au dossier de rapport.",
          "Rendre les records publics n’est pas requis pour partager le rapport.",
          "",
          "Le report type modifie les données disponibles, pas l’accès à l’élément."
        ]
      }
    },
    {
      "id": "c7-q11",
      "lessonId": "lesson-07",
      "topicId": "folder-sharing",
      "domain": "data-analytics",
      "type": "single",
      "question": {
        "en": "A user can open a report folder but sees fewer records than their manager. What should be checked?",
        "fr": "Un utilisateur ouvre le dossier du rapport mais voit moins de records que son manager. Que vérifier ?"
      },
      "options": [
        {
          "en": "The report subscription schedule",
          "fr": "L’horaire de subscription"
        },
        {
          "en": "Their record access and the report filters",
          "fr": "Son accès aux records et les filtres du rapport"
        },
        {
          "en": "Only the folder name",
          "fr": "Uniquement le nom du dossier"
        },
        {
          "en": "The dashboard colors",
          "fr": "Les couleurs du dashboard"
        }
      ],
      "answer": 1,
      "explanation": {
        "en": "Folder access does not grant access to every underlying record.",
        "fr": "L’accès au dossier ne donne pas accès à tous les records sous-jacents."
      },
      "distractorExplanations": {
        "en": [
          "A subscription schedule does not grant record access.",
          "",
          "Folder naming does not determine row-level visibility.",
          "Colors do not affect report results."
        ],
        "fr": [
          "L’horaire ne donne pas accès aux records.",
          "",
          "Le nom du dossier ne détermine pas la visibilité des lignes.",
          "Les couleurs ne changent pas les résultats."
        ]
      }
    },
    {
      "id": "c7-q12",
      "lessonId": "lesson-07",
      "topicId": "folder-sharing",
      "domain": "data-analytics",
      "type": "single",
      "question": {
        "en": "What is needed to run a report saved in a shared folder?",
        "fr": "Que faut-il pour exécuter un rapport dans un dossier partagé ?"
      },
      "options": [
        {
          "en": "Access to the folder, Run Reports permission, and access to the records",
          "fr": "Accès au dossier, permission Run Reports et accès aux records"
        },
        {
          "en": "Folder access alone in every case",
          "fr": "Uniquement l’accès au dossier dans tous les cas"
        },
        {
          "en": "Manage Dashboards permission only",
          "fr": "La permission Manage Dashboards uniquement"
        },
        {
          "en": "A dynamic dashboard",
          "fr": "Un dashboard dynamique"
        }
      ],
      "answer": 0,
      "explanation": {
        "en": "Folder access, user permissions, and record access all contribute to using a report.",
        "fr": "L’accès au dossier, les permissions et l’accès aux records sont nécessaires pour utiliser un rapport."
      },
      "distractorExplanations": {
        "en": [
          "",
          "Salesforce Help also requires the relevant user permission and data access.",
          "That permission relates to dashboards, not running reports.",
          "A dynamic dashboard is not required to run a report."
        ],
        "fr": [
          "",
          "Salesforce Help exige aussi les permissions et accès aux données nécessaires.",
          "Cette permission concerne les dashboards, pas l’exécution des rapports.",
          "Un dashboard dynamique n’est pas nécessaire pour exécuter un rapport."
        ]
      }
    },
    {
      "id": "c7-q13",
      "lessonId": "lesson-07",
      "topicId": "subscriptions",
      "domain": "data-analytics",
      "type": "single",
      "question": {
        "en": "A manager wants a report emailed every week. What should they configure?",
        "fr": "Un manager veut recevoir un rapport par email chaque semaine. Que configurer ?"
      },
      "options": [
        {
          "en": "A cross filter",
          "fr": "Un cross filter"
        },
        {
          "en": "A report type",
          "fr": "Un report type"
        },
        {
          "en": "A dashboard running user",
          "fr": "Un running user de dashboard"
        },
        {
          "en": "A report subscription with a schedule and recipients",
          "fr": "Une subscription de rapport avec horaire et destinataires"
        }
      ],
      "answer": 3,
      "explanation": {
        "en": "Report subscriptions can deliver refreshed report results to selected recipients on a schedule.",
        "fr": "Les subscriptions de rapport peuvent envoyer les résultats actualisés aux destinataires selon un horaire."
      },
      "distractorExplanations": {
        "en": [
          "A cross filter changes which report rows qualify.",
          "A report type defines records and fields.",
          "A running user is a dashboard setting.",
          ""
        ],
        "fr": [
          "Un cross filter modifie les lignes correspondant au rapport.",
          "Un report type définit records et champs.",
          "Le running user est un réglage de dashboard.",
          ""
        ]
      }
    },
    {
      "id": "c7-q14",
      "lessonId": "lesson-07",
      "topicId": "subscriptions",
      "domain": "data-analytics",
      "type": "single",
      "question": {
        "en": "When can a report subscription condition be useful?",
        "fr": "Quand une condition de subscription de rapport est-elle utile ?"
      },
      "options": [
        {
          "en": "Grant access to the report folder",
          "fr": "Donner accès au dossier du rapport"
        },
        {
          "en": "Make a dashboard dynamic",
          "fr": "Rendre un dashboard dynamique"
        },
        {
          "en": "Notify recipients when a report metric reaches a chosen threshold",
          "fr": "Avertir les destinataires quand un indicateur atteint un seuil choisi"
        },
        {
          "en": "Choose which object the report uses",
          "fr": "Choisir l’objet utilisé par le rapport"
        }
      ],
      "answer": 2,
      "explanation": {
        "en": "A supported report condition can trigger notification when a metric meets a threshold.",
        "fr": "Une condition prise en charge peut déclencher une notification quand un indicateur atteint un seuil."
      },
      "distractorExplanations": {
        "en": [
          "Folder sharing controls access.",
          "Dynamic behavior is a dashboard setting.",
          "",
          "The report type determines its object scope."
        ],
        "fr": [
          "Le partage du dossier contrôle l’accès.",
          "Le mode dynamique est un réglage de dashboard.",
          "",
          "Le report type détermine son périmètre d’objets."
        ]
      }
    },
    {
      "id": "c7-q15",
      "lessonId": "lesson-07",
      "topicId": "subscriptions",
      "domain": "data-analytics",
      "type": "single",
      "question": {
        "en": "Can a dynamic dashboard use a Salesforce dashboard subscription?",
        "fr": "Un dashboard dynamique peut-il utiliser une subscription Salesforce de dashboard ?"
      },
      "options": [
        {
          "en": "No, dashboards can never be subscribed to",
          "fr": "Non, aucun dashboard ne peut recevoir de subscription"
        },
        {
          "en": "No, dynamic dashboards aren’t supported for subscriptions",
          "fr": "Non, les subscriptions ne sont pas prises en charge pour les dashboards dynamiques"
        },
        {
          "en": "Yes, every dashboard can be subscribed to",
          "fr": "Oui, tous les dashboards peuvent recevoir une subscription"
        },
        {
          "en": "Yes, if the report folder is private",
          "fr": "Oui, si le dossier du rapport est privé"
        }
      ],
      "answer": 1,
      "explanation": {
        "en": "Salesforce Help says subscriptions are not supported for dynamic dashboards.",
        "fr": "Salesforce Help indique que les dashboards dynamiques ne prennent pas en charge les subscriptions."
      },
      "distractorExplanations": {
        "en": [
          "Static dashboards can support subscriptions.",
          "",
          "Static dashboards can support subscriptions where enabled.",
          "Folder privacy does not enable dynamic dashboard subscriptions."
        ],
        "fr": [
          "Les dashboards statiques peuvent prendre en charge les subscriptions.",
          "",
          "Les dashboards statiques peuvent prendre en charge les subscriptions selon les réglages.",
          "Un dossier privé n’active pas les subscriptions dynamiques."
        ]
      }
    },
    {
      "id": "c7-q16",
      "lessonId": "lesson-07",
      "topicId": "analytics-limits",
      "domain": "data-analytics",
      "type": "single",
      "question": {
        "en": "A dashboard shows stale results. What should the admin check first?",
        "fr": "Un dashboard affiche des résultats anciens. Que vérifier en premier ?"
      },
      "options": [
        {
          "en": "Last Refreshed and the refresh settings",
          "fr": "Last Refreshed et les réglages d’actualisation"
        },
        {
          "en": "The color palette",
          "fr": "La palette de couleurs"
        },
        {
          "en": "The report folder label only",
          "fr": "Uniquement le libellé du dossier"
        },
        {
          "en": "The component title",
          "fr": "Le titre du composant"
        }
      ],
      "answer": 0,
      "explanation": {
        "en": "Dashboard results update when refreshed; Last Refreshed shows the freshness timestamp.",
        "fr": "Les résultats du dashboard sont actualisés lors du refresh ; Last Refreshed indique l’heure de la dernière actualisation."
      },
      "distractorExplanations": {
        "en": [
          "",
          "Appearance does not refresh report data.",
          "Folder label alone does not determine data freshness.",
          "A component title does not refresh the source."
        ],
        "fr": [
          "",
          "L’apparence n’actualise pas les données des rapports.",
          "Le libellé seul ne détermine pas la fraîcheur.",
          "Le titre n’actualise pas la source."
        ]
      }
    },
    {
      "id": "c7-q17",
      "lessonId": "lesson-07",
      "topicId": "analytics-limits",
      "domain": "data-analytics",
      "type": "single",
      "question": {
        "en": "A dashboard component is missing expected records. Which check is most relevant?",
        "fr": "Un composant de dashboard n’affiche pas les records attendus. Quelle vérification est la plus pertinente ?"
      },
      "options": [
        {
          "en": "Change the component color",
          "fr": "Changer la couleur du composant"
        },
        {
          "en": "Rename the dashboard folder",
          "fr": "Renommer le dossier du dashboard"
        },
        {
          "en": "Change the subscription schedule",
          "fr": "Modifier l’horaire de subscription"
        },
        {
          "en": "Inspect the source report, filters, and running-user access",
          "fr": "Inspecter le rapport source, les filtres et l’accès du running user"
        }
      ],
      "answer": 3,
      "explanation": {
        "en": "Dashboard output depends on source reports and the running user’s access.",
        "fr": "Le résultat dépend des rapports sources et de l’accès du running user."
      },
      "distractorExplanations": {
        "en": [
          "Color does not add records.",
          "Renaming a folder does not change source rows.",
          "Subscription schedule does not correct report scope or data access.",
          ""
        ],
        "fr": [
          "La couleur n’ajoute pas de records.",
          "Renommer le dossier ne change pas les lignes sources.",
          "L’horaire ne corrige ni le périmètre ni l’accès aux données.",
          ""
        ]
      }
    },
    {
      "id": "c7-q18",
      "lessonId": "lesson-07",
      "topicId": "analytics-limits",
      "domain": "data-analytics",
      "type": "single",
      "question": {
        "en": "Why might two users see different dashboard data?",
        "fr": "Pourquoi deux utilisateurs peuvent-ils voir des données différentes dans un dashboard ?"
      },
      "options": [
        {
          "en": "The folder title changes report filters",
          "fr": "Le titre du dossier modifie les filtres"
        },
        {
          "en": "A subscription changes object permissions",
          "fr": "Une subscription modifie les permissions d’objet"
        },
        {
          "en": "The dashboard’s running-user mode and each user’s record access affect visibility",
          "fr": "Le mode du running user et les accès aux records déterminent la visibilité"
        },
        {
          "en": "Dashboard colors determine record visibility",
          "fr": "Les couleurs du dashboard déterminent la visibilité"
        }
      ],
      "answer": 2,
      "explanation": {
        "en": "Static dashboards use the configured user perspective; dynamic dashboards use the logged-in viewer’s access.",
        "fr": "Les dashboards statiques utilisent la perspective de l’utilisateur configuré ; les dynamiques utilisent les accès du viewer connecté."
      },
      "distractorExplanations": {
        "en": [
          "A folder title does not change filters.",
          "Subscriptions deliver results; they do not change object permissions.",
          "",
          "Presentation does not control data access."
        ],
        "fr": [
          "Le titre d’un dossier ne modifie pas les filtres.",
          "Les subscriptions distribuent les résultats sans modifier les permissions d’objet.",
          "",
          "La présentation ne contrôle pas l’accès aux données."
        ]
      }
    },
    {
      "id": "c8-q01",
      "lessonId": "lesson-08",
      "topicId": "flow-builder",
      "domain": "automation",
      "type": "single",
      "question": {
        "en": "Which element branches the flow based on conditions?",
        "fr": "Quel élément crée des branches selon des conditions ?"
      },
      "options": [
        {
          "en": "Assignment",
          "fr": "Assignment"
        },
        {
          "en": "Get Records",
          "fr": "Get Records"
        },
        {
          "en": "Start",
          "fr": "Start"
        },
        {
          "en": "Decision",
          "fr": "Decision"
        }
      ],
      "answer": 3,
      "explanation": {
        "en": "Decision evaluates conditions and routes to the matching outcome.",
        "fr": "Decision évalue des conditions et oriente vers le résultat correspondant."
      },
      "distractorExplanations": {
        "en": [
          "Sets variable or record values.",
          "Finds records that meet criteria.",
          "Defines how the flow begins.",
          ""
        ],
        "fr": [
          "Définit des valeurs de variable ou de record.",
          "Recherche les records selon des critères.",
          "Définit le déclenchement du Flow.",
          ""
        ]
      }
    },
    {
      "id": "c8-q02",
      "lessonId": "lesson-08",
      "topicId": "flow-builder",
      "domain": "automation",
      "type": "single",
      "question": {
        "en": "An admin needs to retrieve Accounts matching criteria. Which element should they use?",
        "fr": "Un admin doit récupérer les Accounts correspondant à des critères. Quel élément utiliser ?"
      },
      "options": [
        {
          "en": "Decision",
          "fr": "Decision"
        },
        {
          "en": "Screen",
          "fr": "Screen"
        },
        {
          "en": "Get Records",
          "fr": "Get Records"
        },
        {
          "en": "Assignment",
          "fr": "Assignment"
        }
      ],
      "answer": 2,
      "explanation": {
        "en": "Get Records queries Salesforce records that meet specified conditions.",
        "fr": "Get Records recherche des records Salesforce selon des conditions définies."
      },
      "distractorExplanations": {
        "en": [
          "Branches based on conditions.",
          "Collects user input; it does not query by itself.",
          "",
          "Sets values but does not query records."
        ],
        "fr": [
          "Crée des branches selon des conditions.",
          "Recueille une saisie, sans effectuer la recherche lui-même.",
          "",
          "Définit des valeurs mais ne recherche pas de records."
        ]
      }
    },
    {
      "id": "c8-q03",
      "lessonId": "lesson-08",
      "topicId": "flow-builder",
      "domain": "automation",
      "type": "single",
      "question": {
        "en": "What is a Flow resource?",
        "fr": "Qu’est-ce qu’une ressource de Flow ?"
      },
      "options": [
        {
          "en": "A dashboard component",
          "fr": "Un composant de dashboard"
        },
        {
          "en": "A value or data reference the flow stores or uses",
          "fr": "Une valeur ou référence de données utilisée ou stockée par le Flow"
        },
        {
          "en": "A record-trigger event only",
          "fr": "Uniquement un événement déclencheur de record"
        },
        {
          "en": "A user permission",
          "fr": "Une permission utilisateur"
        }
      ],
      "answer": 1,
      "explanation": {
        "en": "Resources include variables and formulas used to hold or calculate values in a flow.",
        "fr": "Les ressources incluent variables et formules utilisées pour stocker ou calculer des valeurs."
      },
      "distractorExplanations": {
        "en": [
          "Permissions are configured separately.",
          "",
          "Elements are actions/control steps, not resources.",
          "A trigger is configured in Start for supported flow types."
        ],
        "fr": [
          "Les permissions se configurent séparément.",
          "",
          "Les éléments sont des actions/étapes, pas des ressources.",
          "Un déclencheur se configure dans Start pour les types concernés."
        ]
      }
    },
    {
      "id": "c8-q04",
      "lessonId": "lesson-08",
      "topicId": "record-triggered-flow",
      "domain": "automation",
      "type": "single",
      "question": {
        "en": "A flow only changes a field on the record being saved. Which option is optimized for this?",
        "fr": "Un Flow modifie seulement un champ du record en cours de sauvegarde. Quelle option est optimisée ?"
      },
      "options": [
        {
          "en": "Before-save Fast Field Updates",
          "fr": "Before-save Fast Field Updates"
        },
        {
          "en": "After-save Actions and Related Records",
          "fr": "After-save Actions and Related Records"
        },
        {
          "en": "Screen Flow",
          "fr": "Screen Flow"
        },
        {
          "en": "Schedule-Triggered Flow",
          "fr": "Schedule-Triggered Flow"
        }
      ],
      "answer": 0,
      "explanation": {
        "en": "Before-save is optimized for updating the triggering record without an extra save.",
        "fr": "Before-save est optimisé pour modifier le record déclencheur sans nouvelle sauvegarde."
      },
      "distractorExplanations": {
        "en": [
          "",
          "After-save is suited to related records and other actions.",
          "Screen Flow requires user interaction.",
          "Schedule-Triggered runs on a schedule for matching records."
        ],
        "fr": [
          "",
          "After-save convient aux records liés et autres actions.",
          "Screen Flow nécessite une interaction utilisateur.",
          "Schedule-Triggered traite les records correspondants à un horaire défini."
        ]
      }
    },
    {
      "id": "c8-q05",
      "lessonId": "lesson-08",
      "topicId": "record-triggered-flow",
      "domain": "automation",
      "type": "single",
      "question": {
        "en": "A flow must create a related Task using the new record ID. Which option fits?",
        "fr": "Un Flow doit créer une Task liée à l’aide du nouvel ID du record. Quelle option convient ?"
      },
      "options": [
        {
          "en": "Before-save record-triggered flow",
          "fr": "Record-Triggered Flow before-save"
        },
        {
          "en": "Screen flow only",
          "fr": "Uniquement un Screen Flow"
        },
        {
          "en": "Assignment element only",
          "fr": "Uniquement un élément Assignment"
        },
        {
          "en": "After-save record-triggered flow",
          "fr": "Record-Triggered Flow after-save"
        }
      ],
      "answer": 3,
      "explanation": {
        "en": "After-save runs once the record is saved and its ID is available for related-record actions.",
        "fr": "After-save s’exécute après sauvegarde ; l’ID est disponible pour agir sur des records liés."
      },
      "distractorExplanations": {
        "en": [
          "Before-save cannot use the new record ID or create related records.",
          "Screen Flow is user-facing and is not required for this background action.",
          "Assignment sets values but does not create a related record on its own.",
          ""
        ],
        "fr": [
          "Before-save ne dispose pas du nouvel ID et ne crée pas de record lié.",
          "Screen Flow est destiné à l’interaction, inutile pour cette action d’arrière-plan.",
          "Assignment définit des valeurs mais ne crée pas seul un record lié.",
          ""
        ]
      }
    },
    {
      "id": "c8-q06",
      "lessonId": "lesson-08",
      "topicId": "record-triggered-flow",
      "domain": "automation",
      "type": "single",
      "question": {
        "en": "When does a before-save record-triggered flow run relative to an Apex before trigger?",
        "fr": "Quand un Record-Triggered Flow before-save s’exécute-t-il par rapport à un Apex before trigger ?"
      },
      "options": [
        {
          "en": "After an after-save flow",
          "fr": "Après un Flow after-save"
        },
        {
          "en": "Only after a user clicks a screen",
          "fr": "Seulement après clic dans un écran"
        },
        {
          "en": "Before the Apex before trigger",
          "fr": "Avant l’Apex before trigger"
        },
        {
          "en": "After the record commits",
          "fr": "Après le commit du record"
        }
      ],
      "answer": 2,
      "explanation": {
        "en": "Salesforce runs before-save record-triggered flows immediately before Apex before triggers.",
        "fr": "Salesforce exécute les Record-Triggered Flows before-save juste avant les Apex before triggers."
      },
      "distractorExplanations": {
        "en": [
          "After-save flows run later in the sequence.",
          "Screen interaction is not the trigger for record-triggered flows.",
          "",
          "That is later in the save transaction."
        ],
        "fr": [
          "Les Flows after-save arrivent plus tard.",
          "Une interaction écran ne déclenche pas un Record-Triggered Flow.",
          "",
          "Cela arrive plus tard dans la transaction."
        ]
      }
    },
    {
      "id": "c8-q07",
      "lessonId": "lesson-08",
      "topicId": "screen-scheduled-flow",
      "domain": "automation",
      "type": "single",
      "question": {
        "en": "A user must answer questions during an on-screen process. Which flow type should be used?",
        "fr": "Un utilisateur doit répondre à des questions dans un processus à l’écran. Quel type de Flow utiliser ?"
      },
      "options": [
        {
          "en": "Before-save record-triggered flow",
          "fr": "Record-Triggered Flow before-save"
        },
        {
          "en": "Screen Flow",
          "fr": "Screen Flow"
        },
        {
          "en": "Autolaunched Flow",
          "fr": "Autolaunched Flow"
        },
        {
          "en": "Schedule-Triggered Flow",
          "fr": "Schedule-Triggered Flow"
        }
      ],
      "answer": 1,
      "explanation": {
        "en": "Screen Flows guide users through screens and require interaction.",
        "fr": "Screen Flow guide l’utilisateur par des écrans et nécessite une interaction."
      },
      "distractorExplanations": {
        "en": [
          "Before-save flows run during a record save and don’t show screens.",
          "",
          "Autolaunched flows run in the background without screens.",
          "Schedule-triggered flows run in the background at a configured time."
        ],
        "fr": [
          "Before-save s’exécute pendant la sauvegarde, sans écran.",
          "",
          "Autolaunched s’exécute en arrière-plan, sans écran.",
          "Schedule-triggered s’exécute en arrière-plan selon un horaire."
        ]
      }
    },
    {
      "id": "c8-q08",
      "lessonId": "lesson-08",
      "topicId": "screen-scheduled-flow",
      "domain": "automation",
      "type": "single",
      "question": {
        "en": "Which flow type runs in the background when another process invokes it?",
        "fr": "Quel type de Flow s’exécute en arrière-plan quand un autre processus l’appelle ?"
      },
      "options": [
        {
          "en": "Autolaunched Flow",
          "fr": "Autolaunched Flow"
        },
        {
          "en": "Screen Flow",
          "fr": "Screen Flow"
        },
        {
          "en": "Schedule-Triggered Flow",
          "fr": "Schedule-Triggered Flow"
        },
        {
          "en": "Dashboard Flow",
          "fr": "Dashboard Flow"
        }
      ],
      "answer": 0,
      "explanation": {
        "en": "An autolaunched flow has no built-in trigger and runs when called by a supported source.",
        "fr": "Un Autolaunched Flow n’a pas de déclencheur intégré et s’exécute quand une source prise en charge l’appelle."
      },
      "distractorExplanations": {
        "en": [
          "",
          "Screen Flow interacts with a user.",
          "Schedule-triggered starts according to its schedule.",
          "Dashboard is not a standard flow type."
        ],
        "fr": [
          "",
          "Screen Flow interagit avec un utilisateur.",
          "Schedule-triggered démarre selon son horaire.",
          "Dashboard n’est pas un type standard de Flow."
        ]
      }
    },
    {
      "id": "c8-q09",
      "lessonId": "lesson-08",
      "topicId": "screen-scheduled-flow",
      "domain": "automation",
      "type": "single",
      "question": {
        "en": "A weekly background process must evaluate records matching criteria. Which flow type fits?",
        "fr": "Un processus hebdomadaire en arrière-plan doit évaluer les records correspondant à des critères. Quel type convient ?"
      },
      "options": [
        {
          "en": "Screen Flow",
          "fr": "Screen Flow"
        },
        {
          "en": "Before-save record-triggered flow",
          "fr": "Record-Triggered Flow before-save"
        },
        {
          "en": "Approval Process",
          "fr": "Approval Process"
        },
        {
          "en": "Schedule-Triggered Flow",
          "fr": "Schedule-Triggered Flow"
        }
      ],
      "answer": 3,
      "explanation": {
        "en": "A schedule-triggered flow processes records matching criteria at a chosen time and frequency.",
        "fr": "Un Schedule-Triggered Flow traite les records correspondant aux critères selon un horaire et une fréquence choisis."
      },
      "distractorExplanations": {
        "en": [
          "Screen Flow requires user interaction.",
          "Before-save runs during a record save, not on a weekly schedule.",
          "An approval process routes records for human approval.",
          ""
        ],
        "fr": [
          "Screen Flow nécessite une interaction utilisateur.",
          "Before-save s’exécute lors d’une sauvegarde, pas selon un horaire hebdomadaire.",
          "Approval Process route des records vers une approbation humaine.",
          ""
        ]
      }
    },
    {
      "id": "c8-q10",
      "lessonId": "lesson-08",
      "topicId": "approvals",
      "domain": "automation",
      "type": "single",
      "question": {
        "en": "Which feature is designed to route a record through named approval steps?",
        "fr": "Quelle fonction route un record à travers des étapes d’approbation désignées ?"
      },
      "options": [
        {
          "en": "Assignment Rule",
          "fr": "Assignment Rule"
        },
        {
          "en": "Schedule-Triggered Flow",
          "fr": "Schedule-Triggered Flow"
        },
        {
          "en": "Approval Process",
          "fr": "Approval Process"
        },
        {
          "en": "Decision element alone",
          "fr": "Uniquement un élément Decision"
        }
      ],
      "answer": 2,
      "explanation": {
        "en": "An approval process defines entry criteria, approvers, approval steps, and outcome actions.",
        "fr": "Un Approval Process définit critères d’entrée, approbateurs, étapes et actions de résultat."
      },
      "distractorExplanations": {
        "en": [
          "Assignment Rules route leads or cases to owners.",
          "Schedule-triggered flows automate batches on a schedule.",
          "",
          "Decision routes flow paths but does not manage approval submissions and steps by itself."
        ],
        "fr": [
          "Assignment Rules attribuent Leads ou Cases à des propriétaires.",
          "Schedule-triggered automatise des lots selon un horaire.",
          "",
          "Decision oriente des chemins, sans gérer seul les soumissions et étapes d’approbation."
        ]
      }
    },
    {
      "id": "c8-q11",
      "lessonId": "lesson-08",
      "topicId": "approvals",
      "domain": "automation",
      "type": "single",
      "question": {
        "en": "What happens when a record is submitted to a standard approval process?",
        "fr": "Que se passe-t-il quand un record est soumis à un Approval Process standard ?"
      },
      "options": [
        {
          "en": "A dashboard subscription is created",
          "fr": "Une subscription de dashboard est créée"
        },
        {
          "en": "Initial submission actions run and the record is typically locked",
          "fr": "Les actions de soumission initiale s’exécutent et le record est généralement verrouillé"
        },
        {
          "en": "Final approval actions run immediately",
          "fr": "Les actions finales d’approbation s’exécutent immédiatement"
        },
        {
          "en": "The record is deleted",
          "fr": "Le record est supprimé"
        }
      ],
      "answer": 1,
      "explanation": {
        "en": "Initial submission actions run at submission; records are typically locked while pending.",
        "fr": "Les actions initiales s’exécutent à la soumission ; le record est généralement verrouillé pendant l’attente."
      },
      "distractorExplanations": {
        "en": [
          "Dashboard subscriptions are unrelated.",
          "",
          "Final approval actions run after all approval steps are approved.",
          "Submission does not delete the record."
        ],
        "fr": [
          "Les subscriptions de dashboard ne sont pas liées.",
          "",
          "Les actions finales arrivent après l’approbation des étapes.",
          "La soumission ne supprime pas le record."
        ]
      }
    },
    {
      "id": "c8-q12",
      "lessonId": "lesson-08",
      "topicId": "approvals",
      "domain": "automation",
      "type": "single",
      "question": {
        "en": "A process requires approval from a manager and then Finance. What configures this sequence?",
        "fr": "Un processus exige l’approbation du manager puis de Finance. Quel élément configure cette séquence ?"
      },
      "options": [
        {
          "en": "Approval steps and their assigned approvers",
          "fr": "Étapes d’approbation et approbateurs désignés"
        },
        {
          "en": "A dashboard filter",
          "fr": "Un filtre de dashboard"
        },
        {
          "en": "A before-save flow only",
          "fr": "Uniquement un Flow before-save"
        },
        {
          "en": "An assignment rule",
          "fr": "Une assignment rule"
        }
      ],
      "answer": 0,
      "explanation": {
        "en": "Approval steps define who approves and the order of the approval chain.",
        "fr": "Les étapes définissent qui approuve et l’ordre de la chaîne d’approbation."
      },
      "distractorExplanations": {
        "en": [
          "",
          "Dashboard filters change displayed information.",
          "A before-save flow updates the triggering record, not multi-step approval routing.",
          "Assignment rules assign records to owners."
        ],
        "fr": [
          "",
          "Les filtres de dashboard modifient l’affichage.",
          "Un Flow before-save modifie le record, sans router seul plusieurs approbations.",
          "Assignment Rules attribuent des records à des propriétaires."
        ]
      }
    },
    {
      "id": "c8-q13",
      "lessonId": "lesson-08",
      "topicId": "order-execution",
      "domain": "automation",
      "type": "single",
      "question": {
        "en": "Which statement about Flow Trigger Order is correct?",
        "fr": "Quelle affirmation sur Flow Trigger Order est correcte ?"
      },
      "options": [
        {
          "en": "It can make after-save run before before-save",
          "fr": "Il peut faire passer after-save avant before-save"
        },
        {
          "en": "It controls the full platform save sequence",
          "fr": "Il contrôle toute la séquence de sauvegarde de la plateforme"
        },
        {
          "en": "It changes the order of screen-flow steps",
          "fr": "Il change l’ordre des écrans"
        },
        {
          "en": "It orders supported before-save flows among themselves and after-save flows among themselves",
          "fr": "Il ordonne entre eux les before-save et, séparément, les after-save pris en charge"
        }
      ],
      "answer": 3,
      "explanation": {
        "en": "Flow Trigger Order applies within supported flows of the same trigger type on the same object.",
        "fr": "Flow Trigger Order s’applique aux Flows du même type de déclenchement sur le même objet."
      },
      "distractorExplanations": {
        "en": [
          "Platform order still places before-save before after-save.",
          "It only orders certain flows; it cannot replace the platform sequence.",
          "Screen-flow steps follow their connectors and logic.",
          ""
        ],
        "fr": [
          "L’ordre de plateforme place toujours before-save avant after-save.",
          "Cela ordonne certains Flows, sans remplacer la séquence plateforme.",
          "Les étapes de Screen Flow suivent leurs connecteurs et leur logique.",
          ""
        ]
      }
    },
    {
      "id": "c8-q14",
      "lessonId": "lesson-08",
      "topicId": "order-execution",
      "domain": "automation",
      "type": "single",
      "question": {
        "en": "An after-save flow needs to create a child record linked to the saved parent. Why must it run after save?",
        "fr": "Un Flow after-save doit créer un enfant lié au parent sauvegardé. Pourquoi doit-il s’exécuter après sauvegarde ?"
      },
      "options": [
        {
          "en": "After-save flows run before validation",
          "fr": "After-save s’exécute avant validation"
        },
        {
          "en": "The child record needs a dashboard",
          "fr": "Le record enfant nécessite un dashboard"
        },
        {
          "en": "The parent record ID is available after save",
          "fr": "L’ID du record parent est disponible après la sauvegarde"
        },
        {
          "en": "Before-save flows cannot use Decisions",
          "fr": "Before-save ne peut pas utiliser Decision"
        }
      ],
      "answer": 2,
      "explanation": {
        "en": "The saved parent ID is available to reference when creating a related record.",
        "fr": "L’ID du parent sauvegardé est disponible pour créer un record lié."
      },
      "distractorExplanations": {
        "en": [
          "After-save occurs later in the save sequence, not before validation.",
          "Dashboards are unrelated to record creation.",
          "",
          "Before-save flows can use Decision elements."
        ],
        "fr": [
          "After-save arrive plus tard, pas avant validation.",
          "Les dashboards ne sont pas concernés par la création du record.",
          "",
          "Before-save peut utiliser Decision."
        ]
      }
    },
    {
      "id": "c8-q15",
      "lessonId": "lesson-08",
      "topicId": "order-execution",
      "domain": "automation",
      "type": "single",
      "question": {
        "en": "A record update made by automation may trigger more automation. What should the admin review?",
        "fr": "Une mise à jour par automatisation peut relancer d’autres automatisations. Que doit vérifier l’admin ?"
      },
      "options": [
        {
          "en": "The user’s language",
          "fr": "La langue de l’utilisateur"
        },
        {
          "en": "Entry conditions and whether updates cause recursion",
          "fr": "Les critères d’entrée et les risques de récursion"
        },
        {
          "en": "Only the flow label color",
          "fr": "Uniquement la couleur du label"
        },
        {
          "en": "Dashboard folder access",
          "fr": "L’accès au dossier du dashboard"
        }
      ],
      "answer": 1,
      "explanation": {
        "en": "Entry conditions help control when automation runs again and prevent unwanted recursion.",
        "fr": "Les critères d’entrée contrôlent les nouveaux déclenchements et évitent les récursions involontaires."
      },
      "distractorExplanations": {
        "en": [
          "Language does not control record-triggered behavior.",
          "",
          "Appearance does not control execution.",
          "Dashboard folders do not control flow recursion."
        ],
        "fr": [
          "La langue ne contrôle pas le déclenchement du Flow.",
          "",
          "L’apparence ne contrôle pas l’exécution.",
          "Les dossiers de dashboard ne contrôlent pas les récursions."
        ]
      }
    },
    {
      "id": "c8-q16",
      "lessonId": "lesson-08",
      "topicId": "automation-governance",
      "domain": "automation",
      "type": "single",
      "question": {
        "en": "An admin must inspect the path and values a flow used. Which tool is the best starting point?",
        "fr": "Un admin doit inspecter le chemin suivi et les valeurs utilisées par un Flow. Quel outil choisir ?"
      },
      "options": [
        {
          "en": "Flow Builder Debug",
          "fr": "Flow Builder Debug"
        },
        {
          "en": "Approval step",
          "fr": "Étape d’approbation"
        },
        {
          "en": "Assignment Rule",
          "fr": "Assignment Rule"
        },
        {
          "en": "Data Export",
          "fr": "Data Export"
        }
      ],
      "answer": 0,
      "explanation": {
        "en": "Flow Builder Debug shows step-by-step details of a run and the path taken.",
        "fr": "Flow Builder Debug montre les détails de l’exécution et le chemin suivi."
      },
      "distractorExplanations": {
        "en": [
          "",
          "Approval steps manage human review.",
          "Assignment rules route lead or case ownership.",
          "Data Export exports org data."
        ],
        "fr": [
          "",
          "Les étapes d’approbation gèrent une revue humaine.",
          "Assignment Rules attribuent les Leads ou Cases.",
          "Data Export exporte les données de l’org."
        ]
      }
    },
    {
      "id": "c8-q17",
      "lessonId": "lesson-08",
      "topicId": "automation-governance",
      "domain": "automation",
      "type": "single",
      "question": {
        "en": "What is recommended for a new declarative automation instead of creating a new Workflow Rule?",
        "fr": "Que recommande-t-on pour une nouvelle automatisation déclarative au lieu de créer une Workflow Rule ?"
      },
      "options": [
        {
          "en": "Use Process Builder for every new rule",
          "fr": "Utiliser Process Builder pour toute nouvelle règle"
        },
        {
          "en": "Add it to a dashboard",
          "fr": "L’ajouter à un dashboard"
        },
        {
          "en": "Use a validation rule to send emails",
          "fr": "Utiliser une Validation Rule pour envoyer des emails"
        },
        {
          "en": "Build it in Flow Builder",
          "fr": "La créer dans Flow Builder"
        }
      ],
      "answer": 3,
      "explanation": {
        "en": "Salesforce recommends Flow Builder for new automation; Workflow Rules support ended in 2025.",
        "fr": "Salesforce recommande Flow Builder pour les nouvelles automatisations ; le support de Workflow Rules a pris fin en 2025."
      },
      "distractorExplanations": {
        "en": [
          "Process Builder is also a legacy automation tool.",
          "Dashboards display analytics and do not automate records.",
          "Validation rules check data and block saves; they do not send emails.",
          ""
        ],
        "fr": [
          "Process Builder est également un outil historique.",
          "Les dashboards affichent des analyses, sans automatiser les records.",
          "Les Validation Rules contrôlent les données et bloquent l’enregistrement ; elles n’envoient pas d’emails.",
          ""
        ]
      }
    },
    {
      "id": "c8-q18",
      "lessonId": "lesson-08",
      "topicId": "automation-governance",
      "domain": "automation",
      "type": "single",
      "question": {
        "en": "What should be done before activating a flow with data-changing actions?",
        "fr": "Que faire avant d’activer un Flow qui modifie des données ?"
      },
      "options": [
        {
          "en": "Skip entry criteria",
          "fr": "Ignorer les critères d’entrée"
        },
        {
          "en": "Debug without rollback on production records",
          "fr": "Déboguer sans rollback sur les records de production"
        },
        {
          "en": "Test its paths and fault handling with suitable test data",
          "fr": "Tester les chemins et erreurs avec des données adaptées"
        },
        {
          "en": "Assume every path works if the canvas saves",
          "fr": "Supposer que chaque chemin marche si le canvas s’enregistre"
        }
      ],
      "answer": 2,
      "explanation": {
        "en": "Test each relevant outcome and error path; use rollback mode when appropriate.",
        "fr": "Teste chaque résultat et chemin d’erreur pertinent ; utilise rollback mode si adapté."
      },
      "distractorExplanations": {
        "en": [
          "Entry criteria help control when the flow runs.",
          "Debug actions may change records; avoid uncontrolled production changes.",
          "",
          "Saving only checks that the flow can be saved, not every runtime outcome."
        ],
        "fr": [
          "Les critères déterminent quand le Flow se lance.",
          "Le debug peut modifier les records ; évite les changements non contrôlés en production.",
          "",
          "L’enregistrement vérifie la sauvegarde du Flow, pas tous les résultats à l’exécution."
        ]
      }
    },
    {
      "id": "c9-q01",
      "lessonId": "lesson-09",
      "topicId": "agentforce-overview",
      "domain": "agentforce",
      "type": "single",
      "question": {
        "en": "What best distinguishes an Agentforce agent from a single Flow?",
        "fr": "Qu’est-ce qui distingue le mieux un agent Agentforce d’un seul Flow ?"
      },
      "options": [
        {
          "en": "Runs only on a schedule",
          "fr": "Ne s’exécute qu’à horaire fixe"
        },
        {
          "en": "Replaces Salesforce permissions",
          "fr": "Remplace les permissions Salesforce"
        },
        {
          "en": "Guarantees correct answers",
          "fr": "Garantit des réponses exactes"
        },
        {
          "en": "Interprets a request and selects configured actions",
          "fr": "Interprète une demande et sélectionne des actions configurées"
        }
      ],
      "answer": 3,
      "explanation": {
        "en": "The correct choice is Interprets a request and selects configured actions because it directly meets the stated requirement.",
        "fr": "La bonne réponse est Interprète une demande et sélectionne des actions configurées, car elle répond directement au besoin."
      },
      "distractorExplanations": {
        "en": [
          "A Flow can start in multiple ways.",
          "An agent must respect access controls.",
          "Generated output can be wrong.",
          ""
        ],
        "fr": [
          "Un Flow peut démarrer de plusieurs façons.",
          "Un agent doit respecter les accès.",
          "Une réponse générée peut être erronée.",
          ""
        ]
      }
    },
    {
      "id": "c9-q02",
      "lessonId": "lesson-09",
      "topicId": "agentforce-overview",
      "domain": "agentforce",
      "type": "single",
      "question": {
        "en": "A support agent must hand unusual cases to a person. What is essential?",
        "fr": "Un agent de service doit transférer les cas atypiques à un humain. Que faut-il ?"
      },
      "options": [
        {
          "en": "Grant admin access",
          "fr": "Accorder un accès admin"
        },
        {
          "en": "A report subscription",
          "fr": "Une subscription de rapport"
        },
        {
          "en": "A clear scope and escalation path",
          "fr": "Un périmètre clair et un transfert humain"
        },
        {
          "en": "Remove guardrails",
          "fr": "Supprimer les garde-fous"
        }
      ],
      "answer": 2,
      "explanation": {
        "en": "The correct choice is A clear scope and escalation path because it directly meets the stated requirement.",
        "fr": "La bonne réponse est Un périmètre clair et un transfert humain, car elle répond directement au besoin."
      },
      "distractorExplanations": {
        "en": [
          "Removing guardrails increases risk.",
          "Broad admin access violates least privilege.",
          "",
          "Escalation defines what the agent cannot handle."
        ],
        "fr": [
          "Supprimer les garde-fous augmente le risque.",
          "Un accès admin large viole le moindre privilège.",
          "",
          "Le transfert définit ce que l’agent ne traite pas."
        ]
      }
    },
    {
      "id": "c9-q03",
      "lessonId": "lesson-09",
      "topicId": "agentforce-overview",
      "domain": "agentforce",
      "type": "single",
      "question": {
        "en": "Which component is an operation an agent can invoke?",
        "fr": "Quel composant est une opération que l’agent peut appeler ?"
      },
      "options": [
        {
          "en": "Topic label",
          "fr": "Libellé du topic"
        },
        {
          "en": "Action",
          "fr": "Action"
        },
        {
          "en": "Channel",
          "fr": "Canal"
        },
        {
          "en": "Guardrail",
          "fr": "Guardrail"
        }
      ],
      "answer": 1,
      "explanation": {
        "en": "The correct choice is Action because it directly meets the stated requirement.",
        "fr": "La bonne réponse est Action, car elle répond directement au besoin."
      },
      "distractorExplanations": {
        "en": [
          "A guardrail limits behavior.",
          "",
          "An action performs supported work.",
          "A channel is where the agent is used."
        ],
        "fr": [
          "Un guardrail limite le comportement.",
          "",
          "Une action effectue une tâche prise en charge.",
          "Un canal est le lieu d’utilisation de l’agent."
        ]
      }
    },
    {
      "id": "c9-q04",
      "lessonId": "lesson-09",
      "topicId": "agent-builder",
      "domain": "agentforce",
      "type": "single",
      "question": {
        "en": "What should be tested before activating an agent?",
        "fr": "Que tester avant d’activer un agent ?"
      },
      "options": [
        {
          "en": "Expected, ambiguous, out-of-scope, and escalation requests",
          "fr": "Demandes prévues, ambiguës, hors périmètre et transférées"
        },
        {
          "en": "Only the greeting",
          "fr": "Uniquement le message d’accueil"
        },
        {
          "en": "Only one successful request",
          "fr": "Un seul cas réussi"
        },
        {
          "en": "Whether it can bypass permissions",
          "fr": "S’il peut contourner les permissions"
        }
      ],
      "answer": 0,
      "explanation": {
        "en": "The correct choice is Expected, ambiguous, out-of-scope, and escalation requests because it directly meets the stated requirement.",
        "fr": "La bonne réponse est Demandes prévues, ambiguës, hors périmètre et transférées, car elle répond directement au besoin."
      },
      "distractorExplanations": {
        "en": [
          "",
          "Boundary tests reveal failure and handoff behavior.",
          "A greeting does not test agent behavior.",
          "One success misses edge cases."
        ],
        "fr": [
          "",
          "Les tests limites révèlent échecs et transferts.",
          "Un message d’accueil ne teste pas le comportement.",
          "Un succès ignore les cas limites."
        ]
      }
    },
    {
      "id": "c9-q05",
      "lessonId": "lesson-09",
      "topicId": "agent-builder",
      "domain": "agentforce",
      "type": "single",
      "question": {
        "en": "What defines the behavior and boundaries an agent should follow?",
        "fr": "Qu’est-ce qui définit comportement et limites de l’agent ?"
      },
      "options": [
        {
          "en": "Dashboard filters",
          "fr": "Filtres de dashboard"
        },
        {
          "en": "Record types",
          "fr": "Record Types"
        },
        {
          "en": "Welcome message only",
          "fr": "Uniquement le message d’accueil"
        },
        {
          "en": "Instructions and guardrails",
          "fr": "Instructions et garde-fous"
        }
      ],
      "answer": 3,
      "explanation": {
        "en": "The correct choice is Instructions and guardrails because it directly meets the stated requirement.",
        "fr": "La bonne réponse est Instructions et garde-fous, car elle répond directement au besoin."
      },
      "distractorExplanations": {
        "en": [
          "Instructions guide responses and guardrails constrain actions.",
          "Filters change displayed data.",
          "Record Types configure record processes.",
          ""
        ],
        "fr": [
          "Les instructions guident les réponses, les garde-fous limitent les actions.",
          "Les filtres modifient l’affichage.",
          "Les Record Types configurent les processus.",
          ""
        ]
      }
    },
    {
      "id": "c9-q06",
      "lessonId": "lesson-09",
      "topicId": "agent-builder",
      "domain": "agentforce",
      "type": "single",
      "question": {
        "en": "What primarily governs CRM data retrieved for grounding?",
        "fr": "Qu’est-ce qui gouverne principalement les données CRM récupérées pour le grounding ?"
      },
      "options": [
        {
          "en": "Welcome text",
          "fr": "Texte d’accueil"
        },
        {
          "en": "Channel icon",
          "fr": "Icône du canal"
        },
        {
          "en": "Executing user permissions and configured access",
          "fr": "Permissions de l’utilisateur exécutant et accès configurés"
        },
        {
          "en": "Agent name",
          "fr": "Nom de l’agent"
        }
      ],
      "answer": 2,
      "explanation": {
        "en": "The correct choice is Executing user permissions and configured access because it directly meets the stated requirement.",
        "fr": "La bonne réponse est Permissions de l’utilisateur exécutant et accès configurés, car elle répond directement au besoin."
      },
      "distractorExplanations": {
        "en": [
          "Labels do not grant data access.",
          "Channel appearance does not grant permissions.",
          "",
          "Secure retrieval follows Salesforce access controls."
        ],
        "fr": [
          "Les libellés ne donnent pas accès aux données.",
          "L’apparence du canal n’accorde pas de droits.",
          "",
          "La récupération sécurisée suit les accès Salesforce."
        ]
      }
    },
    {
      "id": "c9-q07",
      "lessonId": "lesson-09",
      "topicId": "prompt-builder",
      "domain": "agentforce",
      "type": "single",
      "question": {
        "en": "A user wants generated content placed in a record field. Which template is the direct fit?",
        "fr": "Un utilisateur veut placer le texte généré dans un champ de record. Quel template choisir ?"
      },
      "options": [
        {
          "en": "Schedule-Triggered Flow",
          "fr": "Schedule-Triggered Flow"
        },
        {
          "en": "Field Generation",
          "fr": "Field Generation"
        },
        {
          "en": "Flex only",
          "fr": "Uniquement Flex"
        },
        {
          "en": "Approval Process",
          "fr": "Approval Process"
        }
      ],
      "answer": 1,
      "explanation": {
        "en": "The correct choice is Field Generation because it directly meets the stated requirement.",
        "fr": "La bonne réponse est Field Generation, car elle répond directement au besoin."
      },
      "distractorExplanations": {
        "en": [
          "Approval Processes route human decisions.",
          "",
          "Field Generation targets a record field.",
          "Flex is broader, not the direct field type."
        ],
        "fr": [
          "Approval Process route une décision humaine.",
          "",
          "Field Generation cible un champ de record.",
          "Flex est plus général."
        ]
      }
    },
    {
      "id": "c9-q08",
      "lessonId": "lesson-09",
      "topicId": "prompt-builder",
      "domain": "agentforce",
      "type": "single",
      "question": {
        "en": "What does grounding add to a prompt?",
        "fr": "Qu’ajoute le grounding à un prompt ?"
      },
      "options": [
        {
          "en": "Relevant permitted context",
          "fr": "Un contexte pertinent et autorisé"
        },
        {
          "en": "A truth guarantee",
          "fr": "Une garantie de vérité"
        },
        {
          "en": "New user permissions",
          "fr": "De nouvelles permissions"
        },
        {
          "en": "An approval chain",
          "fr": "Une chaîne d’approbation"
        }
      ],
      "answer": 0,
      "explanation": {
        "en": "The correct choice is Relevant permitted context because it directly meets the stated requirement.",
        "fr": "La bonne réponse est Un contexte pertinent et autorisé, car elle répond directement au besoin."
      },
      "distractorExplanations": {
        "en": [
          "",
          "Grounding adds context but cannot guarantee truth.",
          "It does not grant access.",
          "Approval routing is separate."
        ],
        "fr": [
          "",
          "Le grounding ajoute du contexte sans garantir la vérité.",
          "Il n’accorde pas d’accès.",
          "Le routage d’approbation est distinct."
        ]
      }
    },
    {
      "id": "c9-q09",
      "lessonId": "lesson-09",
      "topicId": "prompt-builder",
      "domain": "agentforce",
      "type": "single",
      "question": {
        "en": "Which template type is designed for flexible custom resources and inputs?",
        "fr": "Quel template est conçu pour des ressources et entrées personnalisées flexibles ?"
      },
      "options": [
        {
          "en": "Field Generation only",
          "fr": "Uniquement Field Generation"
        },
        {
          "en": "Record Type",
          "fr": "Record Type"
        },
        {
          "en": "Approval Step",
          "fr": "Étape d’approbation"
        },
        {
          "en": "Flex",
          "fr": "Flex"
        }
      ],
      "answer": 3,
      "explanation": {
        "en": "The correct choice is Flex because it directly meets the stated requirement.",
        "fr": "La bonne réponse est Flex, car elle répond directement au besoin."
      },
      "distractorExplanations": {
        "en": [
          "Flex supports adaptable prompt use cases.",
          "Field Generation targets a field.",
          "Record Types do not define prompt inputs.",
          ""
        ],
        "fr": [
          "Flex permet des cas de prompt adaptables.",
          "Field Generation cible un champ.",
          "Les Record Types ne définissent pas les entrées du prompt.",
          ""
        ]
      }
    },
    {
      "id": "c9-q10",
      "lessonId": "lesson-09",
      "topicId": "trust-layer",
      "domain": "agentforce",
      "type": "single",
      "question": {
        "en": "Whose access should govern CRM retrieval for grounding?",
        "fr": "Quels accès doivent gouverner la récupération CRM pour le grounding ?"
      },
      "options": [
        {
          "en": "The prompt author in every case",
          "fr": "Toujours ceux de l’auteur du prompt"
        },
        {
          "en": "No access checks",
          "fr": "Aucun contrôle"
        },
        {
          "en": "The executing user’s Salesforce access",
          "fr": "Les accès Salesforce de l’utilisateur exécutant"
        },
        {
          "en": "The agent label",
          "fr": "Le libellé de l’agent"
        }
      ],
      "answer": 2,
      "explanation": {
        "en": "The correct choice is The executing user’s Salesforce access because it directly meets the stated requirement.",
        "fr": "La bonne réponse est Les accès Salesforce de l’utilisateur exécutant, car elle répond directement au besoin."
      },
      "distractorExplanations": {
        "en": [
          "A label does not set access.",
          "The runtime context matters.",
          "",
          "Secure grounding respects the executing user permissions."
        ],
        "fr": [
          "Un libellé ne définit pas les accès.",
          "Le contexte d’exécution compte.",
          "",
          "Le grounding respecte les permissions de l’utilisateur exécutant."
        ]
      }
    },
    {
      "id": "c9-q11",
      "lessonId": "lesson-09",
      "topicId": "trust-layer",
      "domain": "agentforce",
      "type": "single",
      "question": {
        "en": "What does supported sensitive-data masking do when enabled?",
        "fr": "Que fait le masquage pris en charge quand il est activé ?"
      },
      "options": [
        {
          "en": "Grants hidden-field access",
          "fr": "Accorde l’accès aux champs masqués"
        },
        {
          "en": "Replaces sensitive values with placeholders before model submission",
          "fr": "Remplace les valeurs sensibles par des placeholders avant envoi au modèle"
        },
        {
          "en": "Deletes the source record",
          "fr": "Supprime le record source"
        },
        {
          "en": "Guarantees factual output",
          "fr": "Garantit une réponse exacte"
        }
      ],
      "answer": 1,
      "explanation": {
        "en": "The correct choice is Replaces sensitive values with placeholders before model submission because it directly meets the stated requirement.",
        "fr": "La bonne réponse est Remplace les valeurs sensibles par des placeholders avant envoi au modèle, car elle répond directement au besoin."
      },
      "distractorExplanations": {
        "en": [
          "Masking does not grant permissions.",
          "",
          "Masking protects supported values; behavior depends on setup.",
          "Masking does not delete CRM data."
        ],
        "fr": [
          "Il n’accorde pas de permissions.",
          "",
          "Le masquage protège certaines valeurs selon les réglages.",
          "Il ne supprime pas les données CRM."
        ]
      }
    },
    {
      "id": "c9-q12",
      "lessonId": "lesson-09",
      "topicId": "trust-layer",
      "domain": "agentforce",
      "type": "single",
      "question": {
        "en": "What is a reasonable expectation of the Einstein Trust Layer?",
        "fr": "Quelle attente est raisonnable concernant Einstein Trust Layer ?"
      },
      "options": [
        {
          "en": "It adds safeguards but output still needs review",
          "fr": "Il ajoute des protections, mais le résultat doit être relu"
        },
        {
          "en": "It eliminates all errors",
          "fr": "Il élimine toute erreur"
        },
        {
          "en": "It grants agents full org access",
          "fr": "Il donne accès à toute l’org"
        },
        {
          "en": "It replaces sharing",
          "fr": "Il remplace le partage"
        }
      ],
      "answer": 0,
      "explanation": {
        "en": "The correct choice is It adds safeguards but output still needs review because it directly meets the stated requirement.",
        "fr": "La bonne réponse est Il ajoute des protections, mais le résultat doit être relu, car elle répond directement au besoin."
      },
      "distractorExplanations": {
        "en": [
          "",
          "Trust controls reduce risk, not all errors.",
          "Generative output still needs review.",
          "Access must remain permission-based."
        ],
        "fr": [
          "",
          "Les contrôles réduisent le risque sans éliminer toute erreur.",
          "Le résultat généré doit être relu.",
          "L’accès reste gouverné par les permissions."
        ]
      }
    },
    {
      "id": "c9-q13",
      "lessonId": "lesson-09",
      "topicId": "agentforce-governance",
      "domain": "agentforce",
      "type": "single",
      "question": {
        "en": "Which practice follows least privilege for an agent?",
        "fr": "Quelle pratique suit le moindre privilège pour un agent ?"
      },
      "options": [
        {
          "en": "Give System Administrator access",
          "fr": "Donner System Administrator"
        },
        {
          "en": "Allow all actions without checks",
          "fr": "Autoriser toutes les actions sans contrôle"
        },
        {
          "en": "Disable monitoring",
          "fr": "Désactiver le suivi"
        },
        {
          "en": "Grant only data and actions required for its job",
          "fr": "Accorder seulement les données et actions nécessaires"
        }
      ],
      "answer": 3,
      "explanation": {
        "en": "The correct choice is Grant only data and actions required for its job because it directly meets the stated requirement.",
        "fr": "La bonne réponse est Accorder seulement les données et actions nécessaires, car elle répond directement au besoin."
      },
      "distractorExplanations": {
        "en": [
          "Limit access to the minimum needed.",
          "Broad admin access is risky.",
          "Consequential actions may need checks.",
          ""
        ],
        "fr": [
          "Limite l’accès au strict nécessaire.",
          "Un accès admin étendu est risqué.",
          "Les actions importantes peuvent nécessiter des contrôles.",
          ""
        ]
      }
    },
    {
      "id": "c9-q14",
      "lessonId": "lesson-09",
      "topicId": "agentforce-governance",
      "domain": "agentforce",
      "type": "single",
      "question": {
        "en": "How should an agent handle a request outside its approved scope?",
        "fr": "Comment un agent doit-il gérer une demande hors périmètre ?"
      },
      "options": [
        {
          "en": "Call an unrelated action",
          "fr": "Appeler une action sans rapport"
        },
        {
          "en": "Request broader permissions",
          "fr": "Demander plus de permissions"
        },
        {
          "en": "Refuse or hand off according to instructions",
          "fr": "Refuser ou transférer selon les instructions"
        },
        {
          "en": "Invent an answer",
          "fr": "Inventer une réponse"
        }
      ],
      "answer": 2,
      "explanation": {
        "en": "The correct choice is Refuse or hand off according to instructions because it directly meets the stated requirement.",
        "fr": "La bonne réponse est Refuser ou transférer selon les instructions, car elle répond directement au besoin."
      },
      "distractorExplanations": {
        "en": [
          "Invented answers can mislead.",
          "Unrelated actions do not solve the request.",
          "",
          "A defined refusal or handoff is safer."
        ],
        "fr": [
          "Une réponse inventée peut induire en erreur.",
          "Une action sans rapport ne résout pas la demande.",
          "",
          "Un refus ou transfert prévu est plus sûr."
        ]
      }
    },
    {
      "id": "c9-q15",
      "lessonId": "lesson-09",
      "topicId": "agentforce-governance",
      "domain": "agentforce",
      "type": "single",
      "question": {
        "en": "Why test out-of-scope requests?",
        "fr": "Pourquoi tester les demandes hors périmètre ?"
      },
      "options": [
        {
          "en": "Replace exam objectives",
          "fr": "Remplacer les objectifs d’examen"
        },
        {
          "en": "Verify safe refusal and escalation",
          "fr": "Vérifier refus et transfert sûrs"
        },
        {
          "en": "Increase permissions",
          "fr": "Augmenter les permissions"
        },
        {
          "en": "Make answers longer",
          "fr": "Allonger les réponses"
        }
      ],
      "answer": 1,
      "explanation": {
        "en": "The correct choice is Verify safe refusal and escalation because it directly meets the stated requirement.",
        "fr": "La bonne réponse est Vérifier refus et transfert sûrs, car elle répond directement au besoin."
      },
      "distractorExplanations": {
        "en": [
          "Length does not establish safety.",
          "",
          "Boundary tests check the guardrails.",
          "Testing should not expand permissions."
        ],
        "fr": [
          "La longueur ne garantit pas la sécurité.",
          "",
          "Les tests limites vérifient les garde-fous.",
          "Tester ne doit pas élargir les permissions."
        ]
      }
    },
    {
      "id": "c10-q01",
      "lessonId": "lesson-10",
      "topicId": "weak-spots",
      "domain": "config",
      "type": "single",
      "question": {
        "en": "You repeatedly miss questions about record visibility. What is the next useful step?",
        "fr": "Tu rates souvent des questions sur la visibilité des records. Que faire ensuite ?"
      },
      "options": [
        {
          "en": "Repeat guesses without review",
          "fr": "Répéter les réponses au hasard"
        },
        {
          "en": "Ignore the gap",
          "fr": "Ignorer la lacune"
        },
        {
          "en": "Mark the topic mastered",
          "fr": "Marquer la notion maîtrisée"
        },
        {
          "en": "Review security and sharing, then retest a new scenario",
          "fr": "Revoir sécurité et partage, puis tester un nouveau scénario"
        }
      ],
      "answer": 3,
      "explanation": {
        "en": "The correct choice is Review security and sharing, then retest a new scenario because it directly meets the stated requirement.",
        "fr": "La bonne réponse est Revoir sécurité et partage, puis tester un nouveau scénario, car elle répond directement au besoin."
      },
      "distractorExplanations": {
        "en": [
          "Review the underlying distinction and test recall again.",
          "Repeating guesses may reinforce errors.",
          "Other strong scores do not remove this gap.",
          ""
        ],
        "fr": [
          "Revois la distinction et teste à nouveau le rappel.",
          "Répéter au hasard peut renforcer les erreurs.",
          "Les autres scores ne comblent pas cette lacune.",
          ""
        ]
      }
    },
    {
      "id": "c10-q02",
      "lessonId": "lesson-10",
      "topicId": "weak-spots",
      "domain": "data-analytics",
      "type": "single",
      "question": {
        "en": "How should final review be prioritized?",
        "fr": "Comment prioriser la révision finale ?"
      },
      "options": [
        {
          "en": "Mastered topics only",
          "fr": "Seulement les notions maîtrisées"
        },
        {
          "en": "Random order",
          "fr": "Ordre aléatoire"
        },
        {
          "en": "Repeated gaps and official domain weights",
          "fr": "Lacunes répétées et poids officiels"
        },
        {
          "en": "Longest chapter only",
          "fr": "Seulement le chapitre le plus long"
        }
      ],
      "answer": 2,
      "explanation": {
        "en": "The correct choice is Repeated gaps and official domain weights because it directly meets the stated requirement.",
        "fr": "La bonne réponse est Lacunes répétées et poids officiels, car elle répond directement au besoin."
      },
      "distractorExplanations": {
        "en": [
          "Length does not set exam weighting.",
          "Mastered topics need less immediate review.",
          "",
          "Use missed-question evidence and current official weights."
        ],
        "fr": [
          "La longueur ne définit pas la pondération.",
          "Les notions maîtrisées demandent moins de révision immédiate.",
          "",
          "Utilise les erreurs et les poids officiels actuels."
        ]
      }
    },
    {
      "id": "c10-q03",
      "lessonId": "lesson-10",
      "topicId": "weak-spots",
      "domain": "automation",
      "type": "single",
      "question": {
        "en": "What should you learn from a wrong answer?",
        "fr": "Que faut-il comprendre après une mauvaise réponse ?"
      },
      "options": [
        {
          "en": "That similar features are interchangeable",
          "fr": "Que les fonctions proches sont interchangeables"
        },
        {
          "en": "Why the right option fits and the alternatives do not",
          "fr": "Pourquoi la bonne option convient et les autres non"
        },
        {
          "en": "Only the answer letter",
          "fr": "Uniquement la lettre"
        },
        {
          "en": "Question wording by memory",
          "fr": "La formulation par cœur"
        }
      ],
      "answer": 1,
      "explanation": {
        "en": "The correct choice is Why the right option fits and the alternatives do not because it directly meets the stated requirement.",
        "fr": "La bonne réponse est Pourquoi la bonne option convient et les autres non, car elle répond directement au besoin."
      },
      "distractorExplanations": {
        "en": [
          "Similar features often have different purposes.",
          "",
          "Understanding distinctions transfers to new scenarios.",
          "A letter does not teach the concept."
        ],
        "fr": [
          "Des fonctions proches ont souvent des rôles différents.",
          "",
          "Comprendre les distinctions aide sur de nouveaux scénarios.",
          "Une lettre n’enseigne pas le concept."
        ]
      }
    },
    {
      "id": "c10-q04",
      "lessonId": "lesson-10",
      "topicId": "mock-exam",
      "domain": "objects",
      "type": "single",
      "question": {
        "en": "What does the current AdminPrep mixed quiz bank provide?",
        "fr": "Que fournit la banque de quiz mélangés AdminPrep actuelle ?"
      },
      "options": [
        {
          "en": "Practice across topics, not a full timed certification exam",
          "fr": "Un entraînement multi-notions, pas un examen complet chronométré"
        },
        {
          "en": "The official Salesforce exam",
          "fr": "L’examen officiel Salesforce"
        },
        {
          "en": "Guaranteed exam questions",
          "fr": "Des questions garanties"
        },
        {
          "en": "An official readiness score",
          "fr": "Un score officiel de préparation"
        }
      ],
      "answer": 0,
      "explanation": {
        "en": "The correct choice is Practice across topics, not a full timed certification exam because it directly meets the stated requirement.",
        "fr": "La bonne réponse est Un entraînement multi-notions, pas un examen complet chronométré, car elle répond directement au besoin."
      },
      "distractorExplanations": {
        "en": [
          "",
          "The bank supports practice and review only.",
          "AdminPrep is not the official exam.",
          "No practice set guarantees real exam content."
        ],
        "fr": [
          "",
          "La banque sert à s’entraîner et réviser.",
          "AdminPrep n’est pas l’examen officiel.",
          "Aucun quiz ne garantit le contenu réel."
        ]
      }
    },
    {
      "id": "c10-q05",
      "lessonId": "lesson-10",
      "topicId": "mock-exam",
      "domain": "sales",
      "type": "single",
      "question": {
        "en": "How should uncertain answers be treated during practice?",
        "fr": "Comment traiter les réponses incertaines pendant l’entraînement ?"
      },
      "options": [
        {
          "en": "Ignore them if the score is high",
          "fr": "Les ignorer si le score est élevé"
        },
        {
          "en": "Mark them mastered",
          "fr": "Les déclarer maîtrisées"
        },
        {
          "en": "Change all to one option",
          "fr": "Toutes choisir la même option"
        },
        {
          "en": "Flag them even when correct",
          "fr": "Les noter même si elles sont justes"
        }
      ],
      "answer": 3,
      "explanation": {
        "en": "The correct choice is Flag them even when correct because it directly meets the stated requirement.",
        "fr": "La bonne réponse est Les noter même si elles sont justes, car elle répond directement au besoin."
      },
      "distractorExplanations": {
        "en": [
          "Uncertainty can reveal weak recall hidden by score.",
          "High scores can include guessing.",
          "A lucky answer does not prove mastery.",
          ""
        ],
        "fr": [
          "Le doute révèle un rappel fragile que le score peut cacher.",
          "Un score élevé peut inclure du hasard.",
          "Une réponse chanceuse ne prouve pas la maîtrise.",
          ""
        ]
      }
    },
    {
      "id": "c10-q06",
      "lessonId": "lesson-10",
      "topicId": "mock-exam",
      "domain": "agentforce",
      "type": "single",
      "question": {
        "en": "Which source defines current exam scope and weighting?",
        "fr": "Quelle source définit le périmètre et les poids actuels ?"
      },
      "options": [
        {
          "en": "Practice score",
          "fr": "Score de quiz"
        },
        {
          "en": "Third-party prediction list",
          "fr": "Liste de prédictions tierce"
        },
        {
          "en": "Current official Salesforce exam guide",
          "fr": "Guide officiel Salesforce actuel"
        },
        {
          "en": "Old personal checklist",
          "fr": "Ancienne checklist personnelle"
        }
      ],
      "answer": 2,
      "explanation": {
        "en": "The correct choice is Current official Salesforce exam guide because it directly meets the stated requirement.",
        "fr": "La bonne réponse est Guide officiel Salesforce actuel, car elle répond directement au besoin."
      },
      "distractorExplanations": {
        "en": [
          "Old notes can be stale.",
          "A score does not define the blueprint.",
          "",
          "Use Salesforce materials for current scope and weights."
        ],
        "fr": [
          "Les anciennes notes peuvent être périmées.",
          "Un score ne définit pas le blueprint.",
          "",
          "Utilise les ressources Salesforce actuelles."
        ]
      }
    },
    {
      "id": "c10-q07",
      "lessonId": "lesson-10",
      "topicId": "exam-day",
      "domain": "service",
      "type": "single",
      "question": {
        "en": "Where should you verify appointment-specific exam requirements?",
        "fr": "Où vérifier les exigences liées au rendez-vous ?"
      },
      "options": [
        {
          "en": "Uncited social posts",
          "fr": "Publications sans source"
        },
        {
          "en": "Current Salesforce credential info and exam-provider instructions",
          "fr": "Informations Salesforce actuelles et consignes du prestataire"
        },
        {
          "en": "Saved notes from an older release",
          "fr": "Anciennes notes"
        },
        {
          "en": "Quiz results",
          "fr": "Résultats de quiz"
        }
      ],
      "answer": 1,
      "explanation": {
        "en": "The correct choice is Current Salesforce credential info and exam-provider instructions because it directly meets the stated requirement.",
        "fr": "La bonne réponse est Informations Salesforce actuelles et consignes du prestataire, car elle répond directement au besoin."
      },
      "distractorExplanations": {
        "en": [
          "Quiz results do not cover logistics.",
          "",
          "Official credential and provider instructions are current sources.",
          "Old notes may be outdated."
        ],
        "fr": [
          "Les résultats ne couvrent pas la logistique.",
          "",
          "Les informations officielles et consignes du prestataire sont adaptées.",
          "Les notes peuvent être périmées."
        ]
      }
    },
    {
      "id": "c10-q08",
      "lessonId": "lesson-10",
      "topicId": "exam-day",
      "domain": "productivity",
      "type": "single",
      "question": {
        "en": "What is a useful first step for a scenario question?",
        "fr": "Quel est le premier réflexe utile face à un scénario ?"
      },
      "options": [
        {
          "en": "Identify the requirement and constraints",
          "fr": "Repérer le besoin et ses contraintes"
        },
        {
          "en": "Choose the most familiar feature",
          "fr": "Choisir la fonction la plus familière"
        },
        {
          "en": "Focus on one keyword only",
          "fr": "Se fixer sur un mot-clé"
        },
        {
          "en": "Assume the broadest tool is best",
          "fr": "Supposer que l’outil le plus large est le meilleur"
        }
      ],
      "answer": 0,
      "explanation": {
        "en": "The correct choice is Identify the requirement and constraints because it directly meets the stated requirement.",
        "fr": "La bonne réponse est Repérer le besoin et ses contraintes, car elle répond directement au besoin."
      },
      "distractorExplanations": {
        "en": [
          "",
          "Requirements and constraints determine fit.",
          "Familiarity does not prove suitability.",
          "One keyword may distract from the scenario."
        ],
        "fr": [
          "",
          "Le besoin et les contraintes déterminent l’adéquation.",
          "La familiarité ne prouve pas que la fonction convient.",
          "Un mot-clé peut détourner du scénario."
        ]
      }
    },
    {
      "id": "c10-q09",
      "lessonId": "lesson-10",
      "topicId": "exam-day",
      "domain": "config",
      "type": "single",
      "question": {
        "en": "If two options seem plausible, what should decide?",
        "fr": "Si deux options semblent plausibles, que doit-on comparer ?"
      },
      "options": [
        {
          "en": "Which has more settings",
          "fr": "Celle qui a plus de réglages"
        },
        {
          "en": "Which sounds newer",
          "fr": "Celle qui semble plus récente"
        },
        {
          "en": "Which appears first",
          "fr": "Celle qui apparaît en premier"
        },
        {
          "en": "Which meets the stated need with fewer assumptions",
          "fr": "Celle qui répond au besoin avec moins d’hypothèses"
        }
      ],
      "answer": 3,
      "explanation": {
        "en": "The correct choice is Which meets the stated need with fewer assumptions because it directly meets the stated requirement.",
        "fr": "La bonne réponse est Celle qui répond au besoin avec moins d’hypothèses, car elle répond directement au besoin."
      },
      "distractorExplanations": {
        "en": [
          "Choose based on the need and documented behavior.",
          "More settings are not automatically better.",
          "Newness and list order are irrelevant.",
          ""
        ],
        "fr": [
          "Choisis selon le besoin et le comportement documenté.",
          "Plus de réglages ne signifie pas meilleur.",
          "Nouveauté et ordre de liste sont sans effet.",
          ""
        ]
      }
    },
    {
      "id": "c4-q23",
      "lessonId": "lesson-04",
      "topicId": "case-management",
      "domain": "service",
      "type": "single",
      "question": {
        "en": "Cases for the Hardware product family should go automatically to a specialist queue when they are created. Which setup fits?",
        "fr": "À leur création, les Cases de la gamme Hardware doivent être automatiquement envoyés à une file spécialiste. Quel paramétrage convient ?"
      },
      "options": [
        {
          "en": "A Case Assignment Rule with an entry that assigns matching Cases to the Hardware Queue",
          "fr": "Une Case Assignment Rule avec une entrée qui affecte les Cases correspondants à la Hardware Queue"
        },
        {
          "en": "A Case Auto-Response Rule that changes Case ownership",
          "fr": "Une Case Auto-Response Rule qui change le propriétaire du Case"
        },
        {
          "en": "A Support Process that assigns Cases to queues",
          "fr": "Un Support Process qui affecte les Cases aux queues"
        },
        {
          "en": "A Case Escalation Rule that runs as soon as a Case is created",
          "fr": "Une Case Escalation Rule qui s’exécute dès la création du Case"
        }
      ],
      "answer": 0,
      "explanation": {
        "en": "Case Assignment Rules route Cases to users or queues using criteria such as product family.",
        "fr": "Les Case Assignment Rules dirigent les Cases vers des utilisateurs ou des queues selon des critères comme la gamme produit."
      },
      "distractorExplanations": {
        "en": [
          "",
          "Auto-Response Rules send configured emails; they do not assign ownership.",
          "Support Processes define available Case Status values for a workflow.",
          "Escalation Rules act on Cases that meet time-based criteria."
        ],
        "fr": [
          "",
          "Les Auto-Response Rules envoient des emails configurés ; elles n’affectent pas le propriétaire.",
          "Les Support Processes définissent les valeurs de statut Case disponibles pour un workflow.",
          "Les Escalation Rules agissent sur les Cases répondant à des critères temporels."
        ]
      }
    },
    {
      "id": "c4-q24",
      "lessonId": "lesson-04",
      "topicId": "case-management",
      "domain": "service",
      "type": "single",
      "question": {
        "en": "A Case from a strategic customer must keep its current owner but automatically include the same three specialists as collaborators. What should the admin configure?",
        "fr": "Un Case d’un client stratégique doit conserver son propriétaire actuel, mais inclure automatiquement les trois mêmes spécialistes comme collaborateurs. Que configurer ?"
      },
      "options": [
        {
          "en": "Assign the Case to a Queue containing the three specialists",
          "fr": "Affecter le Case à une Queue contenant les trois spécialistes"
        },
        {
          "en": "Create a predefined Case Team and add it through a matching Case Assignment Rule",
          "fr": "Créer une équipe Case prédéfinie et l’ajouter via une Case Assignment Rule correspondante"
        },
        {
          "en": "Use an Auto-Response Rule to add the specialists",
          "fr": "Utiliser une Auto-Response Rule pour ajouter les spécialistes"
        },
        {
          "en": "Create a separate Support Process for each specialist",
          "fr": "Créer un Support Process distinct pour chaque spécialiste"
        }
      ],
      "answer": 1,
      "explanation": {
        "en": "A predefined Case Team adds recurring collaborators while Case ownership remains with its owner; an assignment rule can add the team to matching Cases.",
        "fr": "Une équipe Case prédéfinie ajoute des collaborateurs habituels sans changer le propriétaire ; une règle d’affectation peut ajouter cette équipe aux Cases correspondants."
      },
      "distractorExplanations": {
        "en": [
          "A Queue changes shared ownership and pickup workflow; it is not a collaborator list on an individually owned Case.",
          "",
          "Auto-Response Rules send emails to Case contacts or owners.",
          "Support Processes define Case Status values, not collaborator membership."
        ],
        "fr": [
          "Une Queue change le modèle de propriété et de prise en charge ; ce n’est pas une liste de collaborateurs sur un Case détenu individuellement.",
          "",
          "Les Auto-Response Rules envoient des emails aux contacts ou propriétaires des Cases.",
          "Les Support Processes définissent les statuts Case, pas les membres d’une équipe de collaborateurs."
        ]
      }
    },
    {
      "id": "c4-q25",
      "lessonId": "lesson-04",
      "topicId": "service-automation",
      "domain": "service",
      "type": "single",
      "question": {
        "en": "Two support workflows need different available Case Status values, while each workflow should be selectable when creating a Case. Which configuration meets both needs?",
        "fr": "Deux workflows support nécessitent des statuts Case différents, et chaque workflow doit pouvoir être choisi à la création du Case. Quel paramétrage répond aux deux besoins ?"
      },
      "options": [
        {
          "en": "Two Case Queues with different members",
          "fr": "Deux Case Queues avec des membres différents"
        },
        {
          "en": "Two Case Assignment Rules with different criteria",
          "fr": "Deux Case Assignment Rules avec des critères différents"
        },
        {
          "en": "Two Support Processes assigned through distinct Case Record Types",
          "fr": "Deux Support Processes affectés via des Case Record Types distincts"
        },
        {
          "en": "Two Case Auto-Response Rules with different email templates",
          "fr": "Deux Case Auto-Response Rules avec des modèles d’email différents"
        }
      ],
      "answer": 2,
      "explanation": {
        "en": "Support Processes define the available Case Status values, and Case Record Types associate the right process with each workflow.",
        "fr": "Les Support Processes définissent les statuts Case disponibles, et les Case Record Types associent le bon processus à chaque workflow."
      },
      "distractorExplanations": {
        "en": [
          "Queues control ownership and work pickup, not available status values.",
          "Assignment Rules route Cases to users or queues; they do not define the Case Status picklist.",
          "",
          "Auto-Response Rules select notification emails; they do not define workflow statuses."
        ],
        "fr": [
          "Les Queues gèrent la propriété et la prise en charge, pas les statuts disponibles.",
          "Les Assignment Rules dirigent les Cases vers des utilisateurs ou des queues ; elles ne définissent pas les statuts du Case.",
          "",
          "Les Auto-Response Rules choisissent les emails de notification ; elles ne définissent pas les statuts du workflow."
        ]
      }
    }
  ],
  "mockQuestions": [
    {
      "id": "mock2-q01",
      "lessonId": "lesson-02",
      "topicId": "login-security",
      "domain": "config",
      "type": "single",
      "question": {
        "en": "A user can sign in during the day but is blocked after 6 p.m. The org must keep its existing session timeout. Which setting should the admin review?",
        "fr": "Un utilisateur se connecte le jour, mais son accès est bloqué après 18 h. L’organisation doit conserver son délai d’expiration de session actuel. Quel réglage vérifier ?"
      },
      "options": [
        {
          "en": "Login Hours on the assigned profile",
          "fr": "Login Hours du Profile attribué"
        },
        {
          "en": "Session Settings timeout",
          "fr": "Le délai dans Session Settings"
        },
        {
          "en": "The user’s locale",
          "fr": "Le locale de l’utilisateur"
        },
        {
          "en": "The org-wide default for the user object",
          "fr": "L’OWD de l’objet User"
        }
      ],
      "answer": 0,
      "explanation": {
        "en": "Login Hours control when users may log in; the timeout setting controls session duration.",
        "fr": "Login Hours définit les plages de connexion ; le délai d’expiration règle la durée de session."
      },
      "distractorExplanations": {
        "en": [
          "",
          "Session Settings timeout addresses a different admin need; this scenario requires allowed login time.",
          "The user’s locale addresses a different admin need; this scenario requires allowed login time.",
          "The org-wide default for the user object addresses a different admin need; this scenario requires allowed login time."
        ],
        "fr": [
          "",
          "Le délai dans Session Settings répond à un autre besoin ; ici, il faut les plages de connexion autorisées.",
          "Le locale de l’utilisateur répond à un autre besoin ; ici, il faut les plages de connexion autorisées.",
          "L’OWD de l’objet User répond à un autre besoin ; ici, il faut les plages de connexion autorisées."
        ]
      }
    },
    {
      "id": "mock2-q02",
      "lessonId": "lesson-02",
      "topicId": "profiles-permissions",
      "domain": "config",
      "type": "single",
      "question": {
        "en": "A regional manager needs a permission to export reports. Other users on the same profile must not gain it. What is the best fit?",
        "fr": "Un responsable régional doit pouvoir exporter des rapports. Les autres utilisateurs du même Profile ne doivent pas obtenir ce droit. Quelle solution convient ?"
      },
      "options": [
        {
          "en": "Edit the shared Profile",
          "fr": "Modifier le Profile partagé"
        },
        {
          "en": "Assign a Permission Set to the manager",
          "fr": "Attribuer un Permission Set au responsable"
        },
        {
          "en": "Change the manager’s role",
          "fr": "Modifier le rôle du responsable"
        },
        {
          "en": "Change report folder sharing",
          "fr": "Modifier le partage du dossier de rapports"
        }
      ],
      "answer": 1,
      "explanation": {
        "en": "A Permission Set adds the needed permission to selected users without changing everyone’s baseline.",
        "fr": "Un Permission Set ajoute le droit aux utilisateurs choisis sans modifier les accès de base des autres."
      },
      "distractorExplanations": {
        "en": [
          "Edit the shared Profile addresses a different admin need; this scenario requires a permission granted only to selected users.",
          "",
          "Change the manager’s role addresses a different admin need; this scenario requires a permission granted only to selected users.",
          "Change report folder sharing addresses a different admin need; this scenario requires a permission granted only to selected users."
        ],
        "fr": [
          "Modifier le Profile partagé répond à un autre besoin ; ici, il faut un droit accordé uniquement aux utilisateurs choisis.",
          "",
          "Modifier le rôle du responsable répond à un autre besoin ; ici, il faut un droit accordé uniquement aux utilisateurs choisis.",
          "Modifier le partage du dossier de rapports répond à un autre besoin ; ici, il faut un droit accordé uniquement aux utilisateurs choisis."
        ]
      }
    },
    {
      "id": "mock2-q03",
      "lessonId": "lesson-02",
      "topicId": "role-hierarchy-sharing",
      "domain": "config",
      "type": "single",
      "question": {
        "en": "Records are Private. A manager needs access to records owned by several users in the same region, including peers outside the manager’s role branch. What should the admin configure?",
        "fr": "Les enregistrements sont Private. Un responsable doit accéder aux enregistrements de plusieurs utilisateurs de sa région, y compris des pairs hors de sa branche de rôles. Que configurer ?"
      },
      "options": [
        {
          "en": "A higher role for the manager",
          "fr": "Un rôle supérieur pour le responsable"
        },
        {
          "en": "Read access on the object only",
          "fr": "Read sur l’objet uniquement"
        },
        {
          "en": "A criteria-based sharing rule to a regional public group",
          "fr": "Une Sharing Rule basée sur des critères vers un Public Group régional"
        },
        {
          "en": "A page layout assignment",
          "fr": "Une affectation de Page Layout"
        }
      ],
      "answer": 2,
      "explanation": {
        "en": "A criteria-based sharing rule can extend record access to a group based on record values, regardless of ownership.",
        "fr": "Une Sharing Rule basée sur des critères peut étendre l’accès à un groupe selon les valeurs du record, sans dépendre du propriétaire."
      },
      "distractorExplanations": {
        "en": [
          "A higher role for the manager addresses a different admin need; this scenario requires record access for a defined group across owners.",
          "Read access on the object only addresses a different admin need; this scenario requires record access for a defined group across owners.",
          "",
          "A page layout assignment addresses a different admin need; this scenario requires record access for a defined group across owners."
        ],
        "fr": [
          "Un rôle supérieur pour le responsable répond à un autre besoin ; ici, il faut l’accès aux records d’un groupe défini, quel que soit leur propriétaire.",
          "Read sur l’objet uniquement répond à un autre besoin ; ici, il faut l’accès aux records d’un groupe défini, quel que soit leur propriétaire.",
          "",
          "Une affectation de Page Layout répond à un autre besoin ; ici, il faut l’accès aux records d’un groupe défini, quel que soit leur propriétaire."
        ]
      }
    },
    {
      "id": "mock2-q04",
      "lessonId": "lesson-02",
      "topicId": "user-management",
      "domain": "config",
      "type": "single",
      "question": {
        "en": "An employee leaves. Their records and ownership history must remain available, and the account must no longer be usable. What should the admin do?",
        "fr": "Un salarié part. Ses enregistrements et leur historique de propriété doivent rester disponibles, mais son compte ne doit plus être utilisable. Que faire ?"
      },
      "options": [
        {
          "en": "Delete the user",
          "fr": "Supprimer l’utilisateur"
        },
        {
          "en": "Change the user’s role",
          "fr": "Modifier le rôle de l’utilisateur"
        },
        {
          "en": "Freeze the user and leave the account active indefinitely",
          "fr": "Geler l’utilisateur et laisser le compte actif indéfiniment"
        },
        {
          "en": "Deactivate the user",
          "fr": "Désactiver l’utilisateur"
        }
      ],
      "answer": 3,
      "explanation": {
        "en": "Deactivation prevents future login while preserving the user’s historical references and owned records.",
        "fr": "La désactivation empêche les futures connexions tout en conservant les références historiques et les records détenus."
      },
      "distractorExplanations": {
        "en": [
          "Delete the user addresses a different admin need; this scenario requires disable future access while preserving history.",
          "Change the user’s role addresses a different admin need; this scenario requires disable future access while preserving history.",
          "Freeze the user and leave the account active indefinitely addresses a different admin need; this scenario requires disable future access while preserving history.",
          ""
        ],
        "fr": [
          "Supprimer l’utilisateur répond à un autre besoin ; ici, il faut bloquer les accès futurs en conservant l’historique.",
          "Modifier le rôle de l’utilisateur répond à un autre besoin ; ici, il faut bloquer les accès futurs en conservant l’historique.",
          "Geler l’utilisateur et laisser le compte actif indéfiniment répond à un autre besoin ; ici, il faut bloquer les accès futurs en conservant l’historique.",
          ""
        ]
      }
    },
    {
      "id": "mock2-q05",
      "lessonId": "lesson-02",
      "topicId": "user-management",
      "domain": "config",
      "type": "single",
      "question": {
        "en": "A user’s date, number, and address formats should differ from the org defaults. Other users should keep their formats. Which change is appropriate?",
        "fr": "Les formats de date, de nombre et d’adresse d’un utilisateur doivent différer des valeurs par défaut de l’org. Les autres utilisateurs gardent leurs formats. Quel réglage modifier ?"
      },
      "options": [
        {
          "en": "Set the user’s Locale",
          "fr": "Définir le Locale de l’utilisateur"
        },
        {
          "en": "Change the org-wide Locale",
          "fr": "Modifier le Locale de l’org"
        },
        {
          "en": "Change Corporate Currency",
          "fr": "Modifier la Corporate Currency"
        },
        {
          "en": "Change the user’s Role",
          "fr": "Modifier le rôle de l’utilisateur"
        }
      ],
      "answer": 0,
      "explanation": {
        "en": "A user’s Locale controls regional display formats without changing other users’ preferences.",
        "fr": "Le Locale d’un utilisateur règle ses formats régionaux sans changer les préférences des autres."
      },
      "distractorExplanations": {
        "en": [
          "",
          "Change the org-wide Locale addresses a different admin need; this scenario requires regional formats for one user.",
          "Change Corporate Currency addresses a different admin need; this scenario requires regional formats for one user.",
          "Change the user’s Role addresses a different admin need; this scenario requires regional formats for one user."
        ],
        "fr": [
          "",
          "Modifier le Locale de l’org répond à un autre besoin ; ici, il faut les formats régionaux d’un seul utilisateur.",
          "Modifier la Corporate Currency répond à un autre besoin ; ici, il faut les formats régionaux d’un seul utilisateur.",
          "Modifier le rôle de l’utilisateur répond à un autre besoin ; ici, il faut les formats régionaux d’un seul utilisateur."
        ]
      }
    },
    {
      "id": "mock2-q06",
      "lessonId": "lesson-02",
      "topicId": "sandboxes",
      "domain": "config",
      "type": "single",
      "question": {
        "en": "A project team needs a separate test org with production metadata and a selected sample of production records. Which sandbox type fits?",
        "fr": "Une équipe projet a besoin d’un org de test séparé, avec les métadonnées de production et un échantillon choisi de records de production. Quel type de sandbox choisir ?"
      },
      "options": [
        {
          "en": "Developer",
          "fr": "Developer"
        },
        {
          "en": "Partial Copy",
          "fr": "Partial Copy"
        },
        {
          "en": "Developer Pro",
          "fr": "Developer Pro"
        },
        {
          "en": "Full",
          "fr": "Full"
        }
      ],
      "answer": 1,
      "explanation": {
        "en": "Partial Copy includes metadata and a sample of data defined by a Sandbox Template.",
        "fr": "Partial Copy inclut les métadonnées et un échantillon de données défini par un Sandbox Template."
      },
      "distractorExplanations": {
        "en": [
          "Developer addresses a different admin need; this scenario requires metadata plus template-selected sample data.",
          "",
          "Developer Pro addresses a different admin need; this scenario requires metadata plus template-selected sample data.",
          "Full addresses a different admin need; this scenario requires metadata plus template-selected sample data."
        ],
        "fr": [
          "Developer répond à un autre besoin ; ici, il faut les métadonnées et un échantillon défini par un template.",
          "",
          "Developer Pro répond à un autre besoin ; ici, il faut les métadonnées et un échantillon défini par un template.",
          "Full répond à un autre besoin ; ici, il faut les métadonnées et un échantillon défini par un template."
        ]
      }
    },
    {
      "id": "mock2-q07",
      "lessonId": "lesson-02",
      "topicId": "security-controls-audit",
      "domain": "config",
      "type": "single",
      "question": {
        "en": "An auditor asks who changed a setup setting last week and when. Which org feature should the admin consult?",
        "fr": "Un auditeur demande qui a modifié un paramètre Setup la semaine dernière et à quelle date. Quelle fonctionnalité consulter ?"
      },
      "options": [
        {
          "en": "Login History",
          "fr": "Login History"
        },
        {
          "en": "Field History Tracking",
          "fr": "Field History Tracking"
        },
        {
          "en": "Setup Audit Trail",
          "fr": "Setup Audit Trail"
        },
        {
          "en": "A report subscription",
          "fr": "Une subscription de rapport"
        }
      ],
      "answer": 2,
      "explanation": {
        "en": "Setup Audit Trail records setup changes and the user who made them.",
        "fr": "Setup Audit Trail enregistre les modifications de configuration et l’utilisateur qui les a effectuées."
      },
      "distractorExplanations": {
        "en": [
          "Login History addresses a different admin need; this scenario requires the actor and time of a setup change.",
          "Field History Tracking addresses a different admin need; this scenario requires the actor and time of a setup change.",
          "",
          "A report subscription addresses a different admin need; this scenario requires the actor and time of a setup change."
        ],
        "fr": [
          "Login History répond à un autre besoin ; ici, il faut l’auteur et la date d’une modification Setup.",
          "Field History Tracking répond à un autre besoin ; ici, il faut l’auteur et la date d’une modification Setup.",
          "",
          "Une subscription de rapport répond à un autre besoin ; ici, il faut l’auteur et la date d’une modification Setup."
        ]
      }
    },
    {
      "id": "mock2-q08",
      "lessonId": "lesson-02",
      "topicId": "profiles-permissions",
      "domain": "config",
      "type": "single",
      "question": {
        "en": "A job function needs four Permission Sets together. One permission in that bundle is not appropriate for this group, and is not granted elsewhere. What should the admin use?",
        "fr": "Une fonction métier nécessite quatre Permission Sets regroupés. Un droit du groupe ne convient pas à ces utilisateurs et n’est accordé nulle part ailleurs. Que configurer ?"
      },
      "options": [
        {
          "en": "A new Profile for each user",
          "fr": "Un nouveau Profile pour chaque utilisateur"
        },
        {
          "en": "A Sharing Rule",
          "fr": "Une Sharing Rule"
        },
        {
          "en": "A different role hierarchy",
          "fr": "Une autre hiérarchie de rôles"
        },
        {
          "en": "A muting Permission Set in the Permission Set Group",
          "fr": "Un Muting Permission Set dans le Permission Set Group"
        }
      ],
      "answer": 3,
      "explanation": {
        "en": "A muting Permission Set can mute a permission contributed by a Permission Set Group for users assigned that group.",
        "fr": "Un Muting Permission Set peut neutraliser un droit apporté par un Permission Set Group pour les utilisateurs de ce groupe."
      },
      "distractorExplanations": {
        "en": [
          "A new Profile for each user addresses a different admin need; this scenario requires remove one bundled permission for that group.",
          "A Sharing Rule addresses a different admin need; this scenario requires remove one bundled permission for that group.",
          "A different role hierarchy addresses a different admin need; this scenario requires remove one bundled permission for that group.",
          ""
        ],
        "fr": [
          "Un nouveau Profile pour chaque utilisateur répond à un autre besoin ; ici, il faut retirer un droit du bundle pour ce groupe.",
          "Une Sharing Rule répond à un autre besoin ; ici, il faut retirer un droit du bundle pour ce groupe.",
          "Une autre hiérarchie de rôles répond à un autre besoin ; ici, il faut retirer un droit du bundle pour ce groupe.",
          ""
        ]
      }
    },
    {
      "id": "mock2-q09",
      "lessonId": "lesson-02",
      "topicId": "login-security",
      "domain": "config",
      "type": "single",
      "question": {
        "en": "Employees authenticate through the company identity provider. Salesforce should accept that authentication instead of maintaining separate Salesforce passwords. Which approach should the admin evaluate?",
        "fr": "Les employés s’authentifient auprès du fournisseur d’identité de l’entreprise. Salesforce doit accepter cette authentification au lieu de gérer des mots de passe Salesforce distincts. Quelle solution évaluer ?"
      },
      "options": [
        {
          "en": "Single Sign-On",
          "fr": "Single Sign-On"
        },
        {
          "en": "A sharing rule",
          "fr": "Une Sharing Rule"
        },
        {
          "en": "A login flow that changes record access",
          "fr": "Un Login Flow qui change l’accès aux records"
        },
        {
          "en": "A permission set group",
          "fr": "Un Permission Set Group"
        }
      ],
      "answer": 0,
      "explanation": {
        "en": "Single Sign-On delegates authentication to the configured identity provider.",
        "fr": "Single Sign-On délègue l’authentification au fournisseur d’identité configuré."
      },
      "distractorExplanations": {
        "en": [
          "",
          "A sharing rule addresses a different admin need; this scenario requires authentication delegated to the company identity provider.",
          "A login flow that changes record access addresses a different admin need; this scenario requires authentication delegated to the company identity provider.",
          "A permission set group addresses a different admin need; this scenario requires authentication delegated to the company identity provider."
        ],
        "fr": [
          "",
          "Une Sharing Rule répond à un autre besoin ; ici, il faut l’authentification déléguée au fournisseur d’identité de l’entreprise.",
          "Un Login Flow qui change l’accès aux records répond à un autre besoin ; ici, il faut l’authentification déléguée au fournisseur d’identité de l’entreprise.",
          "Un Permission Set Group répond à un autre besoin ; ici, il faut l’authentification déléguée au fournisseur d’identité de l’entreprise."
        ]
      }
    },
    {
      "id": "mock2-q10",
      "lessonId": "lesson-03",
      "topicId": "object-relationships",
      "domain": "objects",
      "type": "single",
      "question": {
        "en": "A custom Invoice Line must always belong to one Invoice, and the Invoice total should summarize its child line amounts. Which relationship is the strongest fit?",
        "fr": "Une Invoice Line personnalisée doit toujours appartenir à une Invoice, dont le total doit récapituler les montants des lignes enfants. Quelle relation convient ?"
      },
      "options": [
        {
          "en": "Lookup",
          "fr": "Lookup"
        },
        {
          "en": "Master-Detail",
          "fr": "Master-Detail"
        },
        {
          "en": "External Lookup",
          "fr": "External Lookup"
        },
        {
          "en": "Hierarchical",
          "fr": "Hierarchical"
        }
      ],
      "answer": 1,
      "explanation": {
        "en": "Master-Detail creates a dependent child relationship and supports a roll-up summary on the master.",
        "fr": "Master-Detail crée une relation enfant dépendante et permet un roll-up summary sur le parent."
      },
      "distractorExplanations": {
        "en": [
          "Lookup addresses a different admin need; this scenario requires a dependent child relationship with a parent roll-up.",
          "",
          "External Lookup addresses a different admin need; this scenario requires a dependent child relationship with a parent roll-up.",
          "Hierarchical addresses a different admin need; this scenario requires a dependent child relationship with a parent roll-up."
        ],
        "fr": [
          "Lookup répond à un autre besoin ; ici, il faut une relation enfant dépendante avec un récapitulatif sur le parent.",
          "",
          "External Lookup répond à un autre besoin ; ici, il faut une relation enfant dépendante avec un récapitulatif sur le parent.",
          "Hierarchical répond à un autre besoin ; ici, il faut une relation enfant dépendante avec un récapitulatif sur le parent."
        ]
      }
    },
    {
      "id": "mock2-q11",
      "lessonId": "lesson-03",
      "topicId": "object-relationships",
      "domain": "objects",
      "type": "single",
      "question": {
        "en": "A service request can exist before a customer is identified. Later, an agent may link it to an Account. Which relationship should the admin consider?",
        "fr": "Une demande de service peut exister avant l’identification du client. Un agent pourra ensuite la relier à un Account. Quelle relation envisager ?"
      },
      "options": [
        {
          "en": "Master-Detail",
          "fr": "Master-Detail"
        },
        {
          "en": "Junction object",
          "fr": "Junction Object"
        },
        {
          "en": "Lookup",
          "fr": "Lookup"
        },
        {
          "en": "Roll-up summary",
          "fr": "Roll-Up Summary"
        }
      ],
      "answer": 2,
      "explanation": {
        "en": "A Lookup can be optional, allowing the child record to exist without a related Account.",
        "fr": "Un Lookup peut être facultatif : le record enfant peut exister sans Account associé."
      },
      "distractorExplanations": {
        "en": [
          "Master-Detail addresses a different admin need; this scenario requires an optional relationship to the Account.",
          "Junction object addresses a different admin need; this scenario requires an optional relationship to the Account.",
          "",
          "Roll-up summary addresses a different admin need; this scenario requires an optional relationship to the Account."
        ],
        "fr": [
          "Master-Detail répond à un autre besoin ; ici, il faut une relation facultative vers l’Account.",
          "Junction Object répond à un autre besoin ; ici, il faut une relation facultative vers l’Account.",
          "",
          "Roll-Up Summary répond à un autre besoin ; ici, il faut une relation facultative vers l’Account."
        ]
      }
    },
    {
      "id": "mock2-q12",
      "lessonId": "lesson-03",
      "topicId": "record-types-processes",
      "domain": "objects",
      "type": "single",
      "question": {
        "en": "Two sales teams use different Opportunity stages and picklist values, while remaining on the same object. What should the admin configure?",
        "fr": "Deux équipes commerciales utilisent des étapes Opportunity et des valeurs de picklist différentes, sur le même objet. Que configurer ?"
      },
      "options": [
        {
          "en": "Two Opportunity objects",
          "fr": "Deux objets Opportunity"
        },
        {
          "en": "Two Profiles with different object permissions",
          "fr": "Deux Profiles avec des permissions objet différentes"
        },
        {
          "en": "A Lightning page visibility rule only",
          "fr": "Une règle de visibilité de Lightning Page uniquement"
        },
        {
          "en": "Sales Processes and Record Types",
          "fr": "Sales Processes et Record Types"
        }
      ],
      "answer": 3,
      "explanation": {
        "en": "Sales Processes define available stages; Record Types expose the appropriate process and picklist choices to users.",
        "fr": "Les Sales Processes définissent les étapes disponibles ; les Record Types présentent le processus et les valeurs adaptés aux utilisateurs."
      },
      "distractorExplanations": {
        "en": [
          "Two Opportunity objects addresses a different admin need; this scenario requires different Opportunity lifecycle choices on one object.",
          "Two Profiles with different object permissions addresses a different admin need; this scenario requires different Opportunity lifecycle choices on one object.",
          "A Lightning page visibility rule only addresses a different admin need; this scenario requires different Opportunity lifecycle choices on one object.",
          ""
        ],
        "fr": [
          "Deux objets Opportunity répond à un autre besoin ; ici, il faut des choix de cycle de vie différents sur un même objet.",
          "Deux Profiles avec des permissions objet différentes répond à un autre besoin ; ici, il faut des choix de cycle de vie différents sur un même objet.",
          "Une règle de visibilité de Lightning Page uniquement répond à un autre besoin ; ici, il faut des choix de cycle de vie différents sur un même objet.",
          ""
        ]
      }
    },
    {
      "id": "mock2-q13",
      "lessonId": "lesson-03",
      "topicId": "page-layouts",
      "domain": "objects",
      "type": "single",
      "question": {
        "en": "A support team wants a different set of fields and related lists when viewing a Case, based on Profile and Record Type. Which configuration controls those record details?",
        "fr": "Une équipe support veut des champs et related lists différents sur Case selon le Profile et le Record Type. Quel réglage contrôle ces détails ?"
      },
      "options": [
        {
          "en": "Page Layout assignment",
          "fr": "L’affectation de Page Layout"
        },
        {
          "en": "Org-Wide Defaults",
          "fr": "Les Org-Wide Defaults"
        },
        {
          "en": "A custom report type",
          "fr": "Un Custom Report Type"
        },
        {
          "en": "A matching rule",
          "fr": "Une Matching Rule"
        }
      ],
      "answer": 0,
      "explanation": {
        "en": "Page Layout assignments determine which record-detail layout users see for a Profile and Record Type combination.",
        "fr": "L’affectation de Page Layout détermine le détail affiché selon la combinaison Profile et Record Type."
      },
      "distractorExplanations": {
        "en": [
          "",
          "Org-Wide Defaults addresses a different admin need; this scenario requires record fields and related lists for that user/type combination.",
          "A custom report type addresses a different admin need; this scenario requires record fields and related lists for that user/type combination.",
          "A matching rule addresses a different admin need; this scenario requires record fields and related lists for that user/type combination."
        ],
        "fr": [
          "",
          "Les Org-Wide Defaults répond à un autre besoin ; ici, il faut les champs et related lists selon le profil et le type.",
          "Un Custom Report Type répond à un autre besoin ; ici, il faut les champs et related lists selon le profil et le type.",
          "Une Matching Rule répond à un autre besoin ; ici, il faut les champs et related lists selon le profil et le type."
        ]
      }
    },
    {
      "id": "mock2-q14",
      "lessonId": "lesson-03",
      "topicId": "lightning-app-builder",
      "domain": "objects",
      "type": "single",
      "question": {
        "en": "A component should appear only when a Case is Escalated. The field must remain readable by users on other cases. Which feature controls this display condition?",
        "fr": "Un composant doit apparaître uniquement quand un Case est Escalated. Le champ doit rester lisible pour les utilisateurs sur les autres cases. Quelle fonctionnalité règle l’affichage ?"
      },
      "options": [
        {
          "en": "Field-Level Security",
          "fr": "Field-Level Security"
        },
        {
          "en": "Component visibility filters on the Lightning Record Page",
          "fr": "Les filtres de visibilité du composant sur la Lightning Record Page"
        },
        {
          "en": "A sharing rule",
          "fr": "Une Sharing Rule"
        },
        {
          "en": "A validation rule",
          "fr": "Une Validation Rule"
        }
      ],
      "answer": 1,
      "explanation": {
        "en": "Component visibility controls when a page component is displayed; it does not remove the user’s field permission.",
        "fr": "La visibilité du composant règle son affichage sur la page ; elle ne retire pas la permission sur le champ."
      },
      "distractorExplanations": {
        "en": [
          "Field-Level Security addresses a different admin need; this scenario requires conditional display of a page component.",
          "",
          "A sharing rule addresses a different admin need; this scenario requires conditional display of a page component.",
          "A validation rule addresses a different admin need; this scenario requires conditional display of a page component."
        ],
        "fr": [
          "Field-Level Security répond à un autre besoin ; ici, il faut l’affichage conditionnel d’un composant de page.",
          "",
          "Une Sharing Rule répond à un autre besoin ; ici, il faut l’affichage conditionnel d’un composant de page.",
          "Une Validation Rule répond à un autre besoin ; ici, il faut l’affichage conditionnel d’un composant de page."
        ]
      }
    },
    {
      "id": "mock2-q15",
      "lessonId": "lesson-03",
      "topicId": "fields-data-types",
      "domain": "objects",
      "type": "single",
      "question": {
        "en": "An admin needs to calculate Renewal Date from Contract Start Date and Term, and users must not edit the calculated value directly. Which field type fits?",
        "fr": "Un admin doit calculer Renewal Date à partir de Contract Start Date et Term. Les utilisateurs ne doivent pas modifier directement le résultat. Quel type de champ convient ?"
      },
      "options": [
        {
          "en": "Text field",
          "fr": "Text Field"
        },
        {
          "en": "Long Text Area",
          "fr": "Long Text Area"
        },
        {
          "en": "Formula field",
          "fr": "Formula Field"
        },
        {
          "en": "Checkbox",
          "fr": "Checkbox"
        }
      ],
      "answer": 2,
      "explanation": {
        "en": "A Formula field calculates a value from other fields and is not edited directly by users.",
        "fr": "Un Formula Field calcule une valeur à partir d’autres champs et ne se modifie pas directement."
      },
      "distractorExplanations": {
        "en": [
          "Text field addresses a different admin need; this scenario requires a calculated, read-only value.",
          "Long Text Area addresses a different admin need; this scenario requires a calculated, read-only value.",
          "",
          "Checkbox addresses a different admin need; this scenario requires a calculated, read-only value."
        ],
        "fr": [
          "Text Field répond à un autre besoin ; ici, il faut une valeur calculée et non modifiable.",
          "Long Text Area répond à un autre besoin ; ici, il faut une valeur calculée et non modifiable.",
          "",
          "Checkbox répond à un autre besoin ; ici, il faut une valeur calculée et non modifiable."
        ]
      }
    },
    {
      "id": "mock2-q16",
      "lessonId": "lesson-03",
      "topicId": "fields-data-types",
      "domain": "objects",
      "type": "single",
      "question": {
        "en": "A custom field must reject duplicate external reference numbers at save time. Which field setting best enforces uniqueness?",
        "fr": "Un champ personnalisé doit refuser les numéros de référence externes dupliqués à l’enregistrement. Quel réglage du champ impose l’unicité ?"
      },
      "options": [
        {
          "en": "Add the field to a Page Layout",
          "fr": "Ajouter le champ à un Page Layout"
        },
        {
          "en": "Create a Roll-Up Summary",
          "fr": "Créer un Roll-Up Summary"
        },
        {
          "en": "Set the field as Required only",
          "fr": "Rendre le champ obligatoire uniquement"
        },
        {
          "en": "Mark the field Unique",
          "fr": "Cocher Unique sur le champ"
        }
      ],
      "answer": 3,
      "explanation": {
        "en": "The Unique field setting prevents duplicate values in that field; Required only checks that a value is present.",
        "fr": "Le réglage Unique empêche les doublons dans ce champ ; Required vérifie seulement qu’une valeur est présente."
      },
      "distractorExplanations": {
        "en": [
          "Add the field to a Page Layout addresses a different admin need; this scenario requires uniqueness of the external reference value.",
          "Create a Roll-Up Summary addresses a different admin need; this scenario requires uniqueness of the external reference value.",
          "Set the field as Required only addresses a different admin need; this scenario requires uniqueness of the external reference value.",
          ""
        ],
        "fr": [
          "Ajouter le champ à un Page Layout répond à un autre besoin ; ici, il faut l’unicité de la référence externe.",
          "Créer un Roll-Up Summary répond à un autre besoin ; ici, il faut l’unicité de la référence externe.",
          "Rendre le champ obligatoire uniquement répond à un autre besoin ; ici, il faut l’unicité de la référence externe.",
          ""
        ]
      }
    },
    {
      "id": "mock2-q17",
      "lessonId": "lesson-03",
      "topicId": "schema-builder",
      "domain": "objects",
      "type": "single",
      "question": {
        "en": "An admin wants to inspect how Accounts, Contacts, and custom objects relate before proposing a data-model change. Which tool gives a visual schema view?",
        "fr": "Un admin veut examiner les relations entre Accounts, Contacts et objets personnalisés avant de proposer une évolution du modèle. Quel outil fournit une vue visuelle du schéma ?"
      },
      "options": [
        {
          "en": "Schema Builder",
          "fr": "Schema Builder"
        },
        {
          "en": "Report Builder",
          "fr": "Report Builder"
        },
        {
          "en": "Flow Builder",
          "fr": "Flow Builder"
        },
        {
          "en": "Data Import Wizard",
          "fr": "Data Import Wizard"
        }
      ],
      "answer": 0,
      "explanation": {
        "en": "Schema Builder visualizes objects, fields, and relationships in the org schema.",
        "fr": "Schema Builder représente visuellement les objets, champs et relations du schéma de l’org."
      },
      "distractorExplanations": {
        "en": [
          "",
          "Report Builder addresses a different admin need; this scenario requires a visual view of object relationships.",
          "Flow Builder addresses a different admin need; this scenario requires a visual view of object relationships.",
          "Data Import Wizard addresses a different admin need; this scenario requires a visual view of object relationships."
        ],
        "fr": [
          "",
          "Report Builder répond à un autre besoin ; ici, il faut une vue visuelle des relations entre objets.",
          "Flow Builder répond à un autre besoin ; ici, il faut une vue visuelle des relations entre objets.",
          "Data Import Wizard répond à un autre besoin ; ici, il faut une vue visuelle des relations entre objets."
        ]
      }
    },
    {
      "id": "mock2-q18",
      "lessonId": "lesson-03",
      "topicId": "page-layouts",
      "domain": "objects",
      "type": "single",
      "question": {
        "en": "A field is placed on the Page Layout, but users still cannot see its value. What should the admin check next?",
        "fr": "Un champ figure sur le Page Layout, mais les utilisateurs ne voient toujours pas sa valeur. Que vérifier ensuite ?"
      },
      "options": [
        {
          "en": "The report folder",
          "fr": "Le dossier de rapport"
        },
        {
          "en": "Field-Level Security",
          "fr": "Field-Level Security"
        },
        {
          "en": "The object’s campaign influence",
          "fr": "L’influence de campagne de l’objet"
        },
        {
          "en": "The user’s Chatter settings",
          "fr": "Les paramètres Chatter de l’utilisateur"
        }
      ],
      "answer": 1,
      "explanation": {
        "en": "A Page Layout cannot override Field-Level Security; the user needs field read access as well.",
        "fr": "Un Page Layout ne contourne pas la Field-Level Security ; l’utilisateur doit aussi avoir Read sur le champ."
      },
      "distractorExplanations": {
        "en": [
          "The report folder addresses a different admin need; this scenario requires field read permission.",
          "",
          "The object’s campaign influence addresses a different admin need; this scenario requires field read permission.",
          "The user’s Chatter settings addresses a different admin need; this scenario requires field read permission."
        ],
        "fr": [
          "Le dossier de rapport répond à un autre besoin ; ici, il faut la permission de lecture du champ.",
          "",
          "L’influence de campagne de l’objet répond à un autre besoin ; ici, il faut la permission de lecture du champ.",
          "Les paramètres Chatter de l’utilisateur répond à un autre besoin ; ici, il faut la permission de lecture du champ."
        ]
      }
    },
    {
      "id": "mock2-q19",
      "lessonId": "lesson-04",
      "topicId": "lead-management",
      "domain": "sales",
      "type": "single",
      "question": {
        "en": "A qualified Lead belongs to an existing customer. The rep must create a Contact under that Account and preserve mapped information. What should the rep do?",
        "fr": "Un Lead qualifié appartient à un client existant. Le commercial doit créer un Contact sous cet Account et conserver les champs mappés. Que faire ?"
      },
      "options": [
        {
          "en": "Create a Campaign Member",
          "fr": "Créer un Campaign Member"
        },
        {
          "en": "Change the Lead Status only",
          "fr": "Modifier uniquement le Lead Status"
        },
        {
          "en": "Convert the Lead and select the existing Account",
          "fr": "Convertir le Lead et choisir l’Account existant"
        },
        {
          "en": "Create a new Account manually and leave the Lead open",
          "fr": "Créer un nouvel Account manuellement et laisser le Lead ouvert"
        }
      ],
      "answer": 2,
      "explanation": {
        "en": "Lead conversion can associate the Lead with an existing Account and create the related Contact using mapped fields.",
        "fr": "La conversion peut associer le Lead à un Account existant et créer le Contact lié avec les champs mappés."
      },
      "distractorExplanations": {
        "en": [
          "Create a Campaign Member addresses a different admin need; this scenario requires convert the qualified Lead into account-based records.",
          "Change the Lead Status only addresses a different admin need; this scenario requires convert the qualified Lead into account-based records.",
          "",
          "Create a new Account manually and leave the Lead open addresses a different admin need; this scenario requires convert the qualified Lead into account-based records."
        ],
        "fr": [
          "Créer un Campaign Member répond à un autre besoin ; ici, il faut convertir le Lead qualifié en records liés à un Account.",
          "Modifier uniquement le Lead Status répond à un autre besoin ; ici, il faut convertir le Lead qualifié en records liés à un Account.",
          "",
          "Créer un nouvel Account manuellement et laisser le Lead ouvert répond à un autre besoin ; ici, il faut convertir le Lead qualifié en records liés à un Account."
        ]
      }
    },
    {
      "id": "mock2-q20",
      "lessonId": "lesson-04",
      "topicId": "campaign-management",
      "domain": "sales",
      "type": "single",
      "question": {
        "en": "Marketing needs to compare responses from webinar attendees who are Leads and existing Contacts. What should it use to track each person’s participation?",
        "fr": "Le marketing doit comparer les réponses de participants au webinar, parmi les Leads et les Contacts existants. Que faut-il utiliser pour suivre leur participation ?"
      },
      "options": [
        {
          "en": "Opportunity Contact Roles",
          "fr": "Les Opportunity Contact Roles"
        },
        {
          "en": "Lead Assignment Rules",
          "fr": "Les Lead Assignment Rules"
        },
        {
          "en": "Case Teams",
          "fr": "Les Case Teams"
        },
        {
          "en": "Campaign Members and their statuses",
          "fr": "Les Campaign Members et leurs statuts"
        }
      ],
      "answer": 3,
      "explanation": {
        "en": "Campaign Members associate Leads or Contacts with a Campaign and track their response status.",
        "fr": "Les Campaign Members associent Leads ou Contacts à une Campaign et suivent leur statut de réponse."
      },
      "distractorExplanations": {
        "en": [
          "Opportunity Contact Roles addresses a different admin need; this scenario requires participation and response status for both Leads and Contacts.",
          "Lead Assignment Rules addresses a different admin need; this scenario requires participation and response status for both Leads and Contacts.",
          "Case Teams addresses a different admin need; this scenario requires participation and response status for both Leads and Contacts.",
          ""
        ],
        "fr": [
          "Les Opportunity Contact Roles répond à un autre besoin ; ici, il faut la participation et le statut des Leads comme des Contacts.",
          "Les Lead Assignment Rules répond à un autre besoin ; ici, il faut la participation et le statut des Leads comme des Contacts.",
          "Les Case Teams répond à un autre besoin ; ici, il faut la participation et le statut des Leads comme des Contacts.",
          ""
        ]
      }
    },
    {
      "id": "mock2-q21",
      "lessonId": "lesson-04",
      "topicId": "lead-management",
      "domain": "sales",
      "type": "single",
      "question": {
        "en": "New Leads from each state must route to the matching regional queue based on Lead field values. Which tool is designed for this routing?",
        "fr": "Les nouveaux Leads doivent être dirigés vers la file de leur région selon les champs du Lead. Quel outil est conçu pour ce routage ?"
      },
      "options": [
        {
          "en": "Lead Assignment Rules",
          "fr": "Lead Assignment Rules"
        },
        {
          "en": "Case Escalation Rules",
          "fr": "Case Escalation Rules"
        },
        {
          "en": "Opportunity Splits",
          "fr": "Opportunity Splits"
        },
        {
          "en": "Campaign Influence",
          "fr": "Campaign Influence"
        }
      ],
      "answer": 0,
      "explanation": {
        "en": "Lead Assignment Rules route qualifying Leads to users or queues based on rule criteria.",
        "fr": "Les Lead Assignment Rules dirigent les Leads vers des utilisateurs ou files selon les critères configurés."
      },
      "distractorExplanations": {
        "en": [
          "",
          "Case Escalation Rules addresses a different admin need; this scenario requires routing new Leads by their field criteria.",
          "Opportunity Splits addresses a different admin need; this scenario requires routing new Leads by their field criteria.",
          "Campaign Influence addresses a different admin need; this scenario requires routing new Leads by their field criteria."
        ],
        "fr": [
          "",
          "Case Escalation Rules répond à un autre besoin ; ici, il faut le routage des nouveaux Leads selon leurs critères.",
          "Opportunity Splits répond à un autre besoin ; ici, il faut le routage des nouveaux Leads selon leurs critères.",
          "Campaign Influence répond à un autre besoin ; ici, il faut le routage des nouveaux Leads selon leurs critères."
        ]
      }
    },
    {
      "id": "mock2-q22",
      "lessonId": "lesson-04",
      "topicId": "opportunity-management",
      "domain": "sales",
      "type": "single",
      "question": {
        "en": "An organization has two valid Opportunity sales pipelines with different stage choices. Which setup should govern the available stages?",
        "fr": "Une organisation utilise deux pipelines Opportunity valides avec des étapes différentes. Quel réglage doit gérer les étapes disponibles ?"
      },
      "options": [
        {
          "en": "Support Processes",
          "fr": "Des Support Processes"
        },
        {
          "en": "Sales Processes assigned through Record Types",
          "fr": "Des Sales Processes attribués via des Record Types"
        },
        {
          "en": "Case Assignment Rules",
          "fr": "Des Case Assignment Rules"
        },
        {
          "en": "Different Account page layouts only",
          "fr": "Uniquement des Page Layouts Account différents"
        }
      ],
      "answer": 1,
      "explanation": {
        "en": "Sales Processes define the available Opportunity stages and can be associated with Record Types.",
        "fr": "Les Sales Processes définissent les étapes Opportunity disponibles et peuvent être associés aux Record Types."
      },
      "distractorExplanations": {
        "en": [
          "Support Processes addresses a different admin need; this scenario requires the stage set available for Opportunities.",
          "",
          "Case Assignment Rules addresses a different admin need; this scenario requires the stage set available for Opportunities.",
          "Different Account page layouts only addresses a different admin need; this scenario requires the stage set available for Opportunities."
        ],
        "fr": [
          "Des Support Processes répond à un autre besoin ; ici, il faut les étapes disponibles pour les Opportunities.",
          "",
          "Des Case Assignment Rules répond à un autre besoin ; ici, il faut les étapes disponibles pour les Opportunities.",
          "Uniquement des Page Layouts Account différents répond à un autre besoin ; ici, il faut les étapes disponibles pour les Opportunities."
        ]
      }
    },
    {
      "id": "mock2-q23",
      "lessonId": "lesson-04",
      "topicId": "sales-productivity",
      "domain": "sales",
      "type": "single",
      "question": {
        "en": "A manager wants forecast rollups based on reps’ Opportunity amounts and forecast categories, and needs to inspect team projections. Which feature should they use?",
        "fr": "Un responsable veut consolider les prévisions à partir des montants et catégories de prévision des Opportunities des commerciaux. Quelle fonctionnalité utiliser ?"
      },
      "options": [
        {
          "en": "Campaign Hierarchy",
          "fr": "Campaign Hierarchy"
        },
        {
          "en": "Case Milestones",
          "fr": "Case Milestones"
        },
        {
          "en": "Collaborative Forecasts",
          "fr": "Collaborative Forecasts"
        },
        {
          "en": "Lead Conversion",
          "fr": "Lead Conversion"
        }
      ],
      "answer": 2,
      "explanation": {
        "en": "Collaborative Forecasts roll up eligible Opportunities into forecast views for managers and reps.",
        "fr": "Collaborative Forecasts consolide les Opportunities admissibles dans les vues de prévision des commerciaux et responsables."
      },
      "distractorExplanations": {
        "en": [
          "Campaign Hierarchy addresses a different admin need; this scenario requires team sales forecasts.",
          "Case Milestones addresses a different admin need; this scenario requires team sales forecasts.",
          "",
          "Lead Conversion addresses a different admin need; this scenario requires team sales forecasts."
        ],
        "fr": [
          "Campaign Hierarchy répond à un autre besoin ; ici, il faut les prévisions commerciales de l’équipe.",
          "Case Milestones répond à un autre besoin ; ici, il faut les prévisions commerciales de l’équipe.",
          "",
          "Lead Conversion répond à un autre besoin ; ici, il faut les prévisions commerciales de l’équipe."
        ]
      }
    },
    {
      "id": "mock2-q24",
      "lessonId": "lesson-04",
      "topicId": "opportunity-management",
      "domain": "sales",
      "type": "single",
      "question": {
        "en": "Several reps must collaborate on one Opportunity and be listed as members of its sales team. What should the admin enable?",
        "fr": "Plusieurs commerciaux doivent collaborer sur une Opportunity et apparaître dans son équipe commerciale. Que faut-il activer ?"
      },
      "options": [
        {
          "en": "Campaign Members",
          "fr": "Campaign Members"
        },
        {
          "en": "Case Teams",
          "fr": "Case Teams"
        },
        {
          "en": "Public Calendars",
          "fr": "Public Calendars"
        },
        {
          "en": "Opportunity Teams",
          "fr": "Opportunity Teams"
        }
      ],
      "answer": 3,
      "explanation": {
        "en": "Opportunity Teams associate collaborators and their roles with a specific Opportunity.",
        "fr": "Opportunity Teams associe des collaborateurs et leurs rôles à une Opportunity précise."
      },
      "distractorExplanations": {
        "en": [
          "Campaign Members addresses a different admin need; this scenario requires collaboration and team roles on one Opportunity.",
          "Case Teams addresses a different admin need; this scenario requires collaboration and team roles on one Opportunity.",
          "Public Calendars addresses a different admin need; this scenario requires collaboration and team roles on one Opportunity.",
          ""
        ],
        "fr": [
          "Campaign Members répond à un autre besoin ; ici, il faut la collaboration et les rôles d’équipe sur une Opportunity.",
          "Case Teams répond à un autre besoin ; ici, il faut la collaboration et les rôles d’équipe sur une Opportunity.",
          "Public Calendars répond à un autre besoin ; ici, il faut la collaboration et les rôles d’équipe sur une Opportunity.",
          ""
        ]
      }
    },
    {
      "id": "mock2-q25",
      "lessonId": "lesson-04",
      "topicId": "case-management",
      "domain": "service",
      "type": "single",
      "question": {
        "en": "New Cases for product warranty claims should be owned by a specialist group until an agent accepts one. Which ownership mechanism fits?",
        "fr": "Les nouveaux Cases de garantie produit doivent appartenir à un groupe spécialiste jusqu’à leur prise en charge. Quel mécanisme convient ?"
      },
      "options": [
        {
          "en": "A Case Queue",
          "fr": "Une Case Queue"
        },
        {
          "en": "A Campaign",
          "fr": "Une Campaign"
        },
        {
          "en": "An Opportunity Team",
          "fr": "Une Opportunity Team"
        },
        {
          "en": "A dashboard subscription",
          "fr": "Une subscription de dashboard"
        }
      ],
      "answer": 0,
      "explanation": {
        "en": "A Queue can own Cases and make them available for members of the specialist group to accept.",
        "fr": "Une Queue peut posséder des Cases et les proposer aux membres du groupe spécialiste."
      },
      "distractorExplanations": {
        "en": [
          "",
          "A Campaign addresses a different admin need; this scenario requires shared Case ownership for a specialist group.",
          "An Opportunity Team addresses a different admin need; this scenario requires shared Case ownership for a specialist group.",
          "A dashboard subscription addresses a different admin need; this scenario requires shared Case ownership for a specialist group."
        ],
        "fr": [
          "",
          "Une Campaign répond à un autre besoin ; ici, il faut la propriété partagée des Cases par l’équipe spécialiste.",
          "Une Opportunity Team répond à un autre besoin ; ici, il faut la propriété partagée des Cases par l’équipe spécialiste.",
          "Une subscription de dashboard répond à un autre besoin ; ici, il faut la propriété partagée des Cases par l’équipe spécialiste."
        ]
      }
    },
    {
      "id": "mock2-q26",
      "lessonId": "lesson-04",
      "topicId": "service-automation",
      "domain": "service",
      "type": "single",
      "question": {
        "en": "Customers should receive an acknowledgement email immediately after submitting a web Case. Which feature is the direct fit?",
        "fr": "Les clients doivent recevoir un accusé de réception juste après l’envoi d’un Case web. Quelle fonctionnalité convient ?"
      },
      "options": [
        {
          "en": "Case Escalation Rule",
          "fr": "Case Escalation Rule"
        },
        {
          "en": "Case Auto-Response Rule",
          "fr": "Case Auto-Response Rule"
        },
        {
          "en": "Assignment Rule only",
          "fr": "Une Assignment Rule uniquement"
        },
        {
          "en": "Approval Process",
          "fr": "Un Approval Process"
        }
      ],
      "answer": 1,
      "explanation": {
        "en": "Auto-Response Rules send configured acknowledgement emails when Cases meet criteria.",
        "fr": "Les Auto-Response Rules envoient un accusé de réception configuré lorsque les Cases répondent aux critères."
      },
      "distractorExplanations": {
        "en": [
          "Case Escalation Rule addresses a different admin need; this scenario requires an immediate acknowledgement to the customer.",
          "",
          "Assignment Rule only addresses a different admin need; this scenario requires an immediate acknowledgement to the customer.",
          "Approval Process addresses a different admin need; this scenario requires an immediate acknowledgement to the customer."
        ],
        "fr": [
          "Case Escalation Rule répond à un autre besoin ; ici, il faut un accusé de réception immédiat au client.",
          "",
          "Une Assignment Rule uniquement répond à un autre besoin ; ici, il faut un accusé de réception immédiat au client.",
          "Un Approval Process répond à un autre besoin ; ici, il faut un accusé de réception immédiat au client."
        ]
      }
    },
    {
      "id": "mock2-q27",
      "lessonId": "lesson-04",
      "topicId": "service-automation",
      "domain": "service",
      "type": "single",
      "question": {
        "en": "A high-priority Case remains unresolved beyond its time threshold. The support lead wants it reassigned and notified. Which automation is intended for this?",
        "fr": "Un Case prioritaire reste non résolu au-delà du délai prévu. Le responsable support veut le réaffecter et recevoir une notification. Quelle automatisation est prévue ?"
      },
      "options": [
        {
          "en": "Case Auto-Response Rule",
          "fr": "Case Auto-Response Rule"
        },
        {
          "en": "Lead Assignment Rule",
          "fr": "Lead Assignment Rule"
        },
        {
          "en": "Case Escalation Rule",
          "fr": "Case Escalation Rule"
        },
        {
          "en": "Campaign Response Rule",
          "fr": "Campaign Response Rule"
        }
      ],
      "answer": 2,
      "explanation": {
        "en": "Escalation Rules evaluate Cases against time-based criteria and can reassign or notify.",
        "fr": "Les Escalation Rules évaluent les Cases selon des critères temporels et peuvent réaffecter ou notifier."
      },
      "distractorExplanations": {
        "en": [
          "Case Auto-Response Rule addresses a different admin need; this scenario requires time-based escalation of unresolved Cases.",
          "Lead Assignment Rule addresses a different admin need; this scenario requires time-based escalation of unresolved Cases.",
          "",
          "Campaign Response Rule addresses a different admin need; this scenario requires time-based escalation of unresolved Cases."
        ],
        "fr": [
          "Case Auto-Response Rule répond à un autre besoin ; ici, il faut l’escalade temporelle des Cases non résolus.",
          "Lead Assignment Rule répond à un autre besoin ; ici, il faut l’escalade temporelle des Cases non résolus.",
          "",
          "Campaign Response Rule répond à un autre besoin ; ici, il faut l’escalade temporelle des Cases non résolus."
        ]
      }
    },
    {
      "id": "mock2-q28",
      "lessonId": "lesson-04",
      "topicId": "case-management",
      "domain": "service",
      "type": "single",
      "question": {
        "en": "Customers email the support address and each message must create or update the corresponding Salesforce Case. Which channel should the admin configure?",
        "fr": "Les clients écrivent à l’adresse support et chaque message doit créer ou mettre à jour le Case Salesforce correspondant. Quel canal configurer ?"
      },
      "options": [
        {
          "en": "Web-to-Lead",
          "fr": "Web-to-Lead"
        },
        {
          "en": "Campaign Email",
          "fr": "Campaign Email"
        },
        {
          "en": "Chatter Answers",
          "fr": "Chatter Answers"
        },
        {
          "en": "Email-to-Case",
          "fr": "Email-to-Case"
        }
      ],
      "answer": 3,
      "explanation": {
        "en": "Email-to-Case converts incoming support emails into Cases and can relate replies to existing Cases.",
        "fr": "Email-to-Case transforme les emails support entrants en Cases et peut rattacher les réponses aux Cases existants."
      },
      "distractorExplanations": {
        "en": [
          "Web-to-Lead addresses a different admin need; this scenario requires creating and relating Cases from support emails.",
          "Campaign Email addresses a different admin need; this scenario requires creating and relating Cases from support emails.",
          "Chatter Answers addresses a different admin need; this scenario requires creating and relating Cases from support emails.",
          ""
        ],
        "fr": [
          "Web-to-Lead répond à un autre besoin ; ici, il faut créer et rattacher des Cases à partir des emails support.",
          "Campaign Email répond à un autre besoin ; ici, il faut créer et rattacher des Cases à partir des emails support.",
          "Chatter Answers répond à un autre besoin ; ici, il faut créer et rattacher des Cases à partir des emails support.",
          ""
        ]
      }
    },
    {
      "id": "mock2-q29",
      "lessonId": "lesson-04",
      "topicId": "service-automation",
      "domain": "service",
      "type": "single",
      "question": {
        "en": "Two support teams use different Case status choices for their workflows. What configuration should provide the appropriate status list for each type of Case?",
        "fr": "Deux équipes support utilisent des statuts Case différents selon leur workflow. Quel paramétrage doit fournir la liste adaptée à chaque type de Case ?"
      },
      "options": [
        {
          "en": "Support Processes associated with Case Record Types",
          "fr": "Des Support Processes associés aux Record Types de Case"
        },
        {
          "en": "Sales Processes",
          "fr": "Des Sales Processes"
        },
        {
          "en": "Opportunity stages",
          "fr": "Les stages Opportunity"
        },
        {
          "en": "A dashboard filter",
          "fr": "Un filtre de dashboard"
        }
      ],
      "answer": 0,
      "explanation": {
        "en": "Support Processes define available Case Status values and are selected through Case Record Types.",
        "fr": "Les Support Processes définissent les statuts Case disponibles et sont sélectionnés via les Record Types de Case."
      },
      "distractorExplanations": {
        "en": [
          "",
          "Sales Processes addresses a different admin need; this scenario requires the Case status choices for each support workflow.",
          "Opportunity stages addresses a different admin need; this scenario requires the Case status choices for each support workflow.",
          "A dashboard filter addresses a different admin need; this scenario requires the Case status choices for each support workflow."
        ],
        "fr": [
          "",
          "Des Sales Processes répond à un autre besoin ; ici, il faut les statuts Case adaptés à chaque workflow support.",
          "Les stages Opportunity répond à un autre besoin ; ici, il faut les statuts Case adaptés à chaque workflow support.",
          "Un filtre de dashboard répond à un autre besoin ; ici, il faut les statuts Case adaptés à chaque workflow support."
        ]
      }
    },
    {
      "id": "mock2-q30",
      "lessonId": "lesson-04",
      "topicId": "case-management",
      "domain": "service",
      "type": "single",
      "question": {
        "en": "Agents repeatedly answer the same product setup questions. The company wants searchable approved answers that agents can attach to Cases. Which feature should it use?",
        "fr": "Les agents répondent souvent aux mêmes questions de configuration produit. L’entreprise veut des réponses approuvées, consultables et associables aux Cases. Quelle fonctionnalité utiliser ?"
      },
      "options": [
        {
          "en": "Case Escalation Rules",
          "fr": "Case Escalation Rules"
        },
        {
          "en": "Salesforce Knowledge",
          "fr": "Salesforce Knowledge"
        },
        {
          "en": "Opportunity Products",
          "fr": "Opportunity Products"
        },
        {
          "en": "Lead Queues",
          "fr": "Lead Queues"
        }
      ],
      "answer": 1,
      "explanation": {
        "en": "Salesforce Knowledge stores searchable articles that agents can use while handling Cases.",
        "fr": "Salesforce Knowledge stocke des articles consultables que les agents peuvent utiliser pour traiter les Cases."
      },
      "distractorExplanations": {
        "en": [
          "Case Escalation Rules addresses a different admin need; this scenario requires approved searchable support articles.",
          "",
          "Opportunity Products addresses a different admin need; this scenario requires approved searchable support articles.",
          "Lead Queues addresses a different admin need; this scenario requires approved searchable support articles."
        ],
        "fr": [
          "Case Escalation Rules répond à un autre besoin ; ici, il faut des articles support approuvés et consultables.",
          "",
          "Opportunity Products répond à un autre besoin ; ici, il faut des articles support approuvés et consultables.",
          "Lead Queues répond à un autre besoin ; ici, il faut des articles support approuvés et consultables."
        ]
      }
    },
    {
      "id": "mock2-q31",
      "lessonId": "lesson-05",
      "topicId": "activities",
      "domain": "productivity",
      "type": "single",
      "question": {
        "en": "A rep plans a customer call tomorrow and must mark whether the follow-up was completed. Which activity should the rep create?",
        "fr": "Un commercial prévoit un appel client demain et doit noter si le suivi a été réalisé. Quelle activité créer ?"
      },
      "options": [
        {
          "en": "An Event",
          "fr": "Un Event"
        },
        {
          "en": "A Chatter Group",
          "fr": "Un Chatter Group"
        },
        {
          "en": "A Task",
          "fr": "Une Task"
        },
        {
          "en": "A Campaign",
          "fr": "Une Campaign"
        }
      ],
      "answer": 2,
      "explanation": {
        "en": "Tasks track to-do work and its completion status; Events reserve a time on the calendar.",
        "fr": "Les Tasks suivent une action à faire et son état ; les Events réservent une plage dans le calendrier."
      },
      "distractorExplanations": {
        "en": [
          "An Event addresses a different admin need; this scenario requires a follow-up action with completion tracking.",
          "A Chatter Group addresses a different admin need; this scenario requires a follow-up action with completion tracking.",
          "",
          "A Campaign addresses a different admin need; this scenario requires a follow-up action with completion tracking."
        ],
        "fr": [
          "Un Event répond à un autre besoin ; ici, il faut une action de suivi à marquer comme terminée.",
          "Un Chatter Group répond à un autre besoin ; ici, il faut une action de suivi à marquer comme terminée.",
          "",
          "Une Campaign répond à un autre besoin ; ici, il faut une action de suivi à marquer comme terminée."
        ]
      }
    },
    {
      "id": "mock2-q32",
      "lessonId": "lesson-05",
      "topicId": "activities",
      "domain": "productivity",
      "type": "single",
      "question": {
        "en": "A rep and a customer agree to meet Friday from 10:00 to 10:30. The time must appear on the rep’s calendar. Which activity fits?",
        "fr": "Un commercial et un client fixent un rendez-vous vendredi de 10 h à 10 h 30. L’horaire doit apparaître dans son calendrier. Quelle activité convient ?"
      },
      "options": [
        {
          "en": "A Task",
          "fr": "Une Task"
        },
        {
          "en": "A Chatter post",
          "fr": "Un post Chatter"
        },
        {
          "en": "A Campaign Member",
          "fr": "Un Campaign Member"
        },
        {
          "en": "An Event",
          "fr": "Un Event"
        }
      ],
      "answer": 3,
      "explanation": {
        "en": "An Event represents a scheduled time-based meeting and appears on the calendar.",
        "fr": "Un Event représente un rendez-vous planifié à une heure précise et apparaît dans le calendrier."
      },
      "distractorExplanations": {
        "en": [
          "A Task addresses a different admin need; this scenario requires a scheduled meeting time.",
          "A Chatter post addresses a different admin need; this scenario requires a scheduled meeting time.",
          "A Campaign Member addresses a different admin need; this scenario requires a scheduled meeting time.",
          ""
        ],
        "fr": [
          "Une Task répond à un autre besoin ; ici, il faut un rendez-vous planifié dans le calendrier.",
          "Un post Chatter répond à un autre besoin ; ici, il faut un rendez-vous planifié dans le calendrier.",
          "Un Campaign Member répond à un autre besoin ; ici, il faut un rendez-vous planifié dans le calendrier.",
          ""
        ]
      }
    },
    {
      "id": "mock2-q33",
      "lessonId": "lesson-05",
      "topicId": "chatter",
      "domain": "productivity",
      "type": "single",
      "question": {
        "en": "A project team wants an internal discussion feed where members can post updates and collaborate on shared files. Which Salesforce feature is designed for this?",
        "fr": "Une équipe projet veut un fil de discussion interne où les membres publient des nouvelles et collaborent sur des fichiers partagés. Quelle fonctionnalité Salesforce convient ?"
      },
      "options": [
        {
          "en": "A Chatter Group",
          "fr": "Un Chatter Group"
        },
        {
          "en": "A Report Folder",
          "fr": "Un Report Folder"
        },
        {
          "en": "A Lead Queue",
          "fr": "Une Lead Queue"
        },
        {
          "en": "A Salesforce Event",
          "fr": "Un Event Salesforce"
        }
      ],
      "answer": 0,
      "explanation": {
        "en": "Chatter Groups provide a shared collaboration space for posts and group files.",
        "fr": "Les Chatter Groups fournissent un espace partagé pour les posts et fichiers du groupe."
      },
      "distractorExplanations": {
        "en": [
          "",
          "A Report Folder addresses a different admin need; this scenario requires a shared discussion space for the team.",
          "A Lead Queue addresses a different admin need; this scenario requires a shared discussion space for the team.",
          "A Salesforce Event addresses a different admin need; this scenario requires a shared discussion space for the team."
        ],
        "fr": [
          "",
          "Un Report Folder répond à un autre besoin ; ici, il faut un espace de discussion partagé pour l’équipe.",
          "Une Lead Queue répond à un autre besoin ; ici, il faut un espace de discussion partagé pour l’équipe.",
          "Un Event Salesforce répond à un autre besoin ; ici, il faut un espace de discussion partagé pour l’équipe."
        ]
      }
    },
    {
      "id": "mock2-q34",
      "lessonId": "lesson-05",
      "topicId": "mobile-app",
      "domain": "productivity",
      "type": "single",
      "question": {
        "en": "Field reps need a mobile navigation item that opens a custom object list and a record page adapted for mobile use. What should the admin review?",
        "fr": "Les commerciaux terrain veulent un élément de navigation mobile vers une liste d’objet personnalisé et une page record adaptée au mobile. Que vérifier ?"
      },
      "options": [
        {
          "en": "The org’s fiscal year",
          "fr": "L’exercice fiscal de l’org"
        },
        {
          "en": "Salesforce mobile app navigation and mobile-compatible Lightning pages",
          "fr": "La navigation de l’application mobile Salesforce et les Lightning Pages compatibles"
        },
        {
          "en": "Case escalation settings",
          "fr": "Les paramètres d’escalade Case"
        },
        {
          "en": "A report subscription",
          "fr": "Une subscription de rapport"
        }
      ],
      "answer": 1,
      "explanation": {
        "en": "The Salesforce mobile app uses configured navigation and supported Lightning pages/components for mobile users.",
        "fr": "L’application mobile Salesforce utilise la navigation configurée et les pages/composants pris en charge sur mobile."
      },
      "distractorExplanations": {
        "en": [
          "The org’s fiscal year addresses a different admin need; this scenario requires mobile navigation and page configuration.",
          "",
          "Case escalation settings addresses a different admin need; this scenario requires mobile navigation and page configuration.",
          "A report subscription addresses a different admin need; this scenario requires mobile navigation and page configuration."
        ],
        "fr": [
          "L’exercice fiscal de l’org répond à un autre besoin ; ici, il faut la navigation mobile et la configuration des pages.",
          "",
          "Les paramètres d’escalade Case répond à un autre besoin ; ici, il faut la navigation mobile et la configuration des pages.",
          "Une subscription de rapport répond à un autre besoin ; ici, il faut la navigation mobile et la configuration des pages."
        ]
      }
    },
    {
      "id": "mock2-q35",
      "lessonId": "lesson-05",
      "topicId": "appexchange",
      "domain": "productivity",
      "type": "single",
      "question": {
        "en": "A company installs a vendor package that should receive publisher updates, and the company should not edit the vendor’s source components. Which package type is intended?",
        "fr": "Une entreprise installe un package fournisseur qui doit recevoir les mises à jour du publisher. L’entreprise ne doit pas modifier ses composants sources. Quel type de package convient ?"
      },
      "options": [
        {
          "en": "Unmanaged Package",
          "fr": "Unmanaged Package"
        },
        {
          "en": "Change Set",
          "fr": "Change Set"
        },
        {
          "en": "Managed Package",
          "fr": "Managed Package"
        },
        {
          "en": "Sandbox Template",
          "fr": "Sandbox Template"
        }
      ],
      "answer": 2,
      "explanation": {
        "en": "Managed Packages are distributed and updated by their publisher; their components are generally protected from direct editing.",
        "fr": "Les Managed Packages sont distribués et mis à jour par leur publisher ; leurs composants sont généralement protégés contre la modification directe."
      },
      "distractorExplanations": {
        "en": [
          "Unmanaged Package addresses a different admin need; this scenario requires publisher-managed distribution and updates.",
          "Change Set addresses a different admin need; this scenario requires publisher-managed distribution and updates.",
          "",
          "Sandbox Template addresses a different admin need; this scenario requires publisher-managed distribution and updates."
        ],
        "fr": [
          "Unmanaged Package répond à un autre besoin ; ici, il faut la distribution et les mises à jour gérées par le publisher.",
          "Change Set répond à un autre besoin ; ici, il faut la distribution et les mises à jour gérées par le publisher.",
          "",
          "Sandbox Template répond à un autre besoin ; ici, il faut la distribution et les mises à jour gérées par le publisher."
        ]
      }
    },
    {
      "id": "mock2-q36",
      "lessonId": "lesson-05",
      "topicId": "appexchange",
      "domain": "productivity",
      "type": "single",
      "question": {
        "en": "An admin wants a third-party app but must review its permissions and behavior before production installation. What is the safest first step?",
        "fr": "Un admin souhaite une application tierce, mais doit examiner ses permissions et son fonctionnement avant l’installation en production. Quelle première étape est la plus prudente ?"
      },
      "options": [
        {
          "en": "Install it directly in production and inspect later",
          "fr": "L’installer directement en production et vérifier ensuite"
        },
        {
          "en": "Grant Modify All Data to every user first",
          "fr": "Accorder d’abord Modify All Data à tous les utilisateurs"
        },
        {
          "en": "Disable audit history",
          "fr": "Désactiver l’historique d’audit"
        },
        {
          "en": "Review the listing and test the package in a sandbox",
          "fr": "Examiner la fiche et tester le package dans une sandbox"
        }
      ],
      "answer": 3,
      "explanation": {
        "en": "Reviewing the package and testing in a sandbox helps evaluate impact before production deployment.",
        "fr": "Examiner le package et le tester dans une sandbox aide à évaluer son impact avant la production."
      },
      "distractorExplanations": {
        "en": [
          "Install it directly in production and inspect later addresses a different admin need; this scenario requires evaluate package behavior before production.",
          "Grant Modify All Data to every user first addresses a different admin need; this scenario requires evaluate package behavior before production.",
          "Disable audit history addresses a different admin need; this scenario requires evaluate package behavior before production.",
          ""
        ],
        "fr": [
          "L’installer directement en production et vérifier ensuite répond à un autre besoin ; ici, il faut évaluer le package avant la production.",
          "Accorder d’abord Modify All Data à tous les utilisateurs répond à un autre besoin ; ici, il faut évaluer le package avant la production.",
          "Désactiver l’historique d’audit répond à un autre besoin ; ici, il faut évaluer le package avant la production.",
          ""
        ]
      }
    },
    {
      "id": "mock2-q37",
      "lessonId": "lesson-06",
      "topicId": "data-loader",
      "domain": "data-analytics",
      "type": "single",
      "question": {
        "en": "A nightly source file contains both new Contacts and updates to existing Contacts. Each source row has a stable External ID. Which operation avoids duplicates on repeat runs?",
        "fr": "Un fichier source quotidien contient de nouveaux Contacts et des mises à jour de Contacts existants. Chaque ligne a un External ID stable. Quelle opération évite les doublons lors des relances ?"
      },
      "options": [
        {
          "en": "Upsert using the External ID",
          "fr": "Upsert avec l’External ID"
        },
        {
          "en": "Insert",
          "fr": "Insert"
        },
        {
          "en": "Update using an unrelated name field",
          "fr": "Update avec un champ Name non fiable"
        },
        {
          "en": "Export",
          "fr": "Export"
        }
      ],
      "answer": 0,
      "explanation": {
        "en": "Upsert matches by the External ID, updates existing records, and inserts records without a match.",
        "fr": "Upsert rapproche via l’External ID, met à jour les records existants et insère ceux sans correspondance."
      },
      "distractorExplanations": {
        "en": [
          "",
          "Insert addresses a different admin need; this scenario requires repeatable insert-or-update using a stable key.",
          "Update using an unrelated name field addresses a different admin need; this scenario requires repeatable insert-or-update using a stable key.",
          "Export addresses a different admin need; this scenario requires repeatable insert-or-update using a stable key."
        ],
        "fr": [
          "",
          "Insert répond à un autre besoin ; ici, il faut un insert-or-update reproductible avec une clé stable.",
          "Update avec un champ Name non fiable répond à un autre besoin ; ici, il faut un insert-or-update reproductible avec une clé stable.",
          "Export répond à un autre besoin ; ici, il faut un insert-or-update reproductible avec une clé stable."
        ]
      }
    },
    {
      "id": "mock2-q38",
      "lessonId": "lesson-06",
      "topicId": "import-wizard",
      "domain": "data-analytics",
      "type": "single",
      "question": {
        "en": "A small team needs to import a supported object from CSV and wants a guided field-mapping interface. Which tool is the best starting point?",
        "fr": "Une petite équipe doit importer un objet pris en charge depuis un CSV et souhaite une interface guidée de mapping des champs. Quel outil choisir ?"
      },
      "options": [
        {
          "en": "Data Loader command line",
          "fr": "Data Loader en ligne de commande"
        },
        {
          "en": "Data Import Wizard",
          "fr": "Data Import Wizard"
        },
        {
          "en": "Schema Builder",
          "fr": "Schema Builder"
        },
        {
          "en": "Report Builder",
          "fr": "Report Builder"
        }
      ],
      "answer": 1,
      "explanation": {
        "en": "Data Import Wizard provides a guided interface for supported object imports and field mapping.",
        "fr": "Data Import Wizard fournit une interface guidée pour les imports d’objets pris en charge et le mapping des champs."
      },
      "distractorExplanations": {
        "en": [
          "Data Loader command line addresses a different admin need; this scenario requires guided CSV import and field mapping.",
          "",
          "Schema Builder addresses a different admin need; this scenario requires guided CSV import and field mapping.",
          "Report Builder addresses a different admin need; this scenario requires guided CSV import and field mapping."
        ],
        "fr": [
          "Data Loader en ligne de commande répond à un autre besoin ; ici, il faut un import CSV guidé avec mapping des champs.",
          "",
          "Schema Builder répond à un autre besoin ; ici, il faut un import CSV guidé avec mapping des champs.",
          "Report Builder répond à un autre besoin ; ici, il faut un import CSV guidé avec mapping des champs."
        ]
      }
    },
    {
      "id": "mock2-q39",
      "lessonId": "lesson-06",
      "topicId": "data-loader",
      "domain": "data-analytics",
      "type": "single",
      "question": {
        "en": "An admin must bulk-update records using Salesforce IDs in a CSV and needs detailed success and error files. Which tool fits best?",
        "fr": "Un admin doit mettre à jour en masse des records avec leurs Salesforce IDs dans un CSV et veut des fichiers détaillés de succès et d’erreurs. Quel outil convient ?"
      },
      "options": [
        {
          "en": "Data Import Wizard only",
          "fr": "Data Import Wizard uniquement"
        },
        {
          "en": "Duplicate Rules",
          "fr": "Duplicate Rules"
        },
        {
          "en": "Data Loader",
          "fr": "Data Loader"
        },
        {
          "en": "A joined report",
          "fr": "Un Joined Report"
        }
      ],
      "answer": 2,
      "explanation": {
        "en": "Data Loader supports bulk operations and produces result files that help identify successful and failed rows.",
        "fr": "Data Loader prend en charge les opérations en masse et produit des fichiers de résultats pour repérer les lignes réussies ou en erreur."
      },
      "distractorExplanations": {
        "en": [
          "Data Import Wizard only addresses a different admin need; this scenario requires bulk updates with row-level result files.",
          "Duplicate Rules addresses a different admin need; this scenario requires bulk updates with row-level result files.",
          "",
          "A joined report addresses a different admin need; this scenario requires bulk updates with row-level result files."
        ],
        "fr": [
          "Data Import Wizard uniquement répond à un autre besoin ; ici, il faut des mises à jour en masse avec fichiers de résultats par ligne.",
          "Duplicate Rules répond à un autre besoin ; ici, il faut des mises à jour en masse avec fichiers de résultats par ligne.",
          "",
          "Un Joined Report répond à un autre besoin ; ici, il faut des mises à jour en masse avec fichiers de résultats par ligne."
        ]
      }
    },
    {
      "id": "mock2-q40",
      "lessonId": "lesson-06",
      "topicId": "data-quality",
      "domain": "data-analytics",
      "type": "single",
      "question": {
        "en": "Users should be warned when saving a Contact that resembles an existing Contact, while admins define how records are compared. Which controls work together?",
        "fr": "Les utilisateurs doivent être avertis à l’enregistrement d’un Contact ressemblant à un Contact existant. Les admins définissent la comparaison. Quels contrôles fonctionnent ensemble ?"
      },
      "options": [
        {
          "en": "Validation Rule and Page Layout",
          "fr": "Validation Rule et Page Layout"
        },
        {
          "en": "Sharing Rule and Role",
          "fr": "Sharing Rule et Role"
        },
        {
          "en": "Assignment Rule and Queue",
          "fr": "Assignment Rule et Queue"
        },
        {
          "en": "Matching Rule and Duplicate Rule",
          "fr": "Matching Rule et Duplicate Rule"
        }
      ],
      "answer": 3,
      "explanation": {
        "en": "Matching Rules identify possible matches; Duplicate Rules decide how Salesforce warns or blocks users.",
        "fr": "Les Matching Rules repèrent les correspondances possibles ; les Duplicate Rules définissent l’avertissement ou le blocage."
      },
      "distractorExplanations": {
        "en": [
          "Validation Rule and Page Layout addresses a different admin need; this scenario requires identify likely duplicates and control the save response.",
          "Sharing Rule and Role addresses a different admin need; this scenario requires identify likely duplicates and control the save response.",
          "Assignment Rule and Queue addresses a different admin need; this scenario requires identify likely duplicates and control the save response.",
          ""
        ],
        "fr": [
          "Validation Rule et Page Layout répond à un autre besoin ; ici, il faut repérer les doublons probables et contrôler la réaction à l’enregistrement.",
          "Sharing Rule et Role répond à un autre besoin ; ici, il faut repérer les doublons probables et contrôler la réaction à l’enregistrement.",
          "Assignment Rule et Queue répond à un autre besoin ; ici, il faut repérer les doublons probables et contrôler la réaction à l’enregistrement.",
          ""
        ]
      }
    },
    {
      "id": "mock2-q41",
      "lessonId": "lesson-06",
      "topicId": "data-quality",
      "domain": "data-analytics",
      "type": "single",
      "question": {
        "en": "An Opportunity must not save when Close Date is earlier than today. The condition should block the save and show a message. What should the admin create?",
        "fr": "Une Opportunity ne doit pas être enregistrée si Close Date est antérieure à aujourd’hui. La condition doit bloquer l’enregistrement et afficher un message. Que créer ?"
      },
      "options": [
        {
          "en": "A Validation Rule",
          "fr": "Une Validation Rule"
        },
        {
          "en": "A Duplicate Rule",
          "fr": "Une Duplicate Rule"
        },
        {
          "en": "A dashboard filter",
          "fr": "Un filtre de dashboard"
        },
        {
          "en": "A sharing rule",
          "fr": "Une Sharing Rule"
        }
      ],
      "answer": 0,
      "explanation": {
        "en": "A Validation Rule evaluates a condition at save time and can prevent invalid data from being saved.",
        "fr": "Une Validation Rule évalue une condition à l’enregistrement et peut empêcher la sauvegarde d’une donnée invalide."
      },
      "distractorExplanations": {
        "en": [
          "",
          "A Duplicate Rule addresses a different admin need; this scenario requires a save-time condition that blocks invalid values.",
          "A dashboard filter addresses a different admin need; this scenario requires a save-time condition that blocks invalid values.",
          "A sharing rule addresses a different admin need; this scenario requires a save-time condition that blocks invalid values."
        ],
        "fr": [
          "",
          "Une Duplicate Rule répond à un autre besoin ; ici, il faut une condition à l’enregistrement qui bloque les valeurs invalides.",
          "Un filtre de dashboard répond à un autre besoin ; ici, il faut une condition à l’enregistrement qui bloque les valeurs invalides.",
          "Une Sharing Rule répond à un autre besoin ; ici, il faut une condition à l’enregistrement qui bloque les valeurs invalides."
        ]
      }
    },
    {
      "id": "mock2-q42",
      "lessonId": "lesson-07",
      "topicId": "report-types",
      "domain": "data-analytics",
      "type": "single",
      "question": {
        "en": "A report should list Accounts even when they have no related Opportunities, and also show Accounts with Opportunities. Which report type behavior is needed?",
        "fr": "Un rapport doit inclure les Accounts sans Opportunity liée et ceux qui en ont. Quel comportement de Report Type faut-il ?"
      },
      "options": [
        {
          "en": "Opportunities with Accounts only",
          "fr": "Opportunities avec Accounts uniquement"
        },
        {
          "en": "Accounts with or without Opportunities",
          "fr": "Accounts avec ou sans Opportunities"
        },
        {
          "en": "Cases with Contacts",
          "fr": "Cases avec Contacts"
        },
        {
          "en": "A joined report with unrelated blocks",
          "fr": "Un Joined Report avec blocs sans lien"
        }
      ],
      "answer": 1,
      "explanation": {
        "en": "The report type must include parent records with or without matching child records.",
        "fr": "Le Report Type doit inclure les parents avec ou sans enregistrements enfants correspondants."
      },
      "distractorExplanations": {
        "en": [
          "Opportunities with Accounts only addresses a different admin need; this scenario requires include Accounts regardless of whether a child Opportunity exists.",
          "",
          "Cases with Contacts addresses a different admin need; this scenario requires include Accounts regardless of whether a child Opportunity exists.",
          "A joined report with unrelated blocks addresses a different admin need; this scenario requires include Accounts regardless of whether a child Opportunity exists."
        ],
        "fr": [
          "Opportunities avec Accounts uniquement répond à un autre besoin ; ici, il faut inclure les Accounts même sans Opportunity enfant.",
          "",
          "Cases avec Contacts répond à un autre besoin ; ici, il faut inclure les Accounts même sans Opportunity enfant.",
          "Un Joined Report avec blocs sans lien répond à un autre besoin ; ici, il faut inclure les Accounts même sans Opportunity enfant."
        ]
      }
    },
    {
      "id": "mock2-q43",
      "lessonId": "lesson-07",
      "topicId": "folder-sharing",
      "domain": "data-analytics",
      "type": "single",
      "question": {
        "en": "A user can open a report but sees fewer rows than a colleague running the same report. The report folder is shared with both. What should the admin check first?",
        "fr": "Un utilisateur ouvre un rapport mais voit moins de lignes qu’un collègue sur le même rapport. Le dossier est partagé avec les deux. Que vérifier en premier ?"
      },
      "options": [
        {
          "en": "The dashboard color palette",
          "fr": "La palette de couleurs du dashboard"
        },
        {
          "en": "The user’s Chatter group",
          "fr": "Le Chatter Group de l’utilisateur"
        },
        {
          "en": "Record-level access to the underlying records",
          "fr": "L’accès aux enregistrements sous-jacents"
        },
        {
          "en": "The report chart title",
          "fr": "Le titre du graphique"
        }
      ],
      "answer": 2,
      "explanation": {
        "en": "Folder access lets users open the report; the sharing model still limits which records each user can see.",
        "fr": "Le partage du dossier permet d’ouvrir le rapport ; le modèle de partage limite toujours les records visibles par chacun."
      },
      "distractorExplanations": {
        "en": [
          "The dashboard color palette addresses a different admin need; this scenario requires record visibility under the sharing model.",
          "The user’s Chatter group addresses a different admin need; this scenario requires record visibility under the sharing model.",
          "",
          "The report chart title addresses a different admin need; this scenario requires record visibility under the sharing model."
        ],
        "fr": [
          "La palette de couleurs du dashboard répond à un autre besoin ; ici, il faut la visibilité des records selon le modèle de partage.",
          "Le Chatter Group de l’utilisateur répond à un autre besoin ; ici, il faut la visibilité des records selon le modèle de partage.",
          "",
          "Le titre du graphique répond à un autre besoin ; ici, il faut la visibilité des records selon le modèle de partage."
        ]
      }
    },
    {
      "id": "mock2-q44",
      "lessonId": "lesson-07",
      "topicId": "dashboards",
      "domain": "data-analytics",
      "type": "single",
      "question": {
        "en": "Executives must see dashboard data according to their own access, not a single creator’s broader record access. Which dashboard option should the admin consider?",
        "fr": "Les dirigeants doivent voir les données du dashboard selon leurs propres accès, et non ceux plus larges de son créateur. Quelle option envisager ?"
      },
      "options": [
        {
          "en": "A dashboard fixed to an admin running user",
          "fr": "Un dashboard exécuté sous un utilisateur admin fixe"
        },
        {
          "en": "A report folder shared publicly",
          "fr": "Un dossier de rapports partagé publiquement"
        },
        {
          "en": "A bucket column",
          "fr": "Une colonne Bucket"
        },
        {
          "en": "A dynamic dashboard that runs as the logged-in user",
          "fr": "Un Dynamic Dashboard exécuté comme l’utilisateur connecté"
        }
      ],
      "answer": 3,
      "explanation": {
        "en": "A dynamic dashboard displays results using the logged-in viewer’s access context.",
        "fr": "Un Dynamic Dashboard affiche les résultats selon le contexte d’accès de la personne connectée."
      },
      "distractorExplanations": {
        "en": [
          "A dashboard fixed to an admin running user addresses a different admin need; this scenario requires viewer-specific data visibility.",
          "A report folder shared publicly addresses a different admin need; this scenario requires viewer-specific data visibility.",
          "A bucket column addresses a different admin need; this scenario requires viewer-specific data visibility.",
          ""
        ],
        "fr": [
          "Un dashboard exécuté sous un utilisateur admin fixe répond à un autre besoin ; ici, il faut la visibilité des données propre à chaque lecteur.",
          "Un dossier de rapports partagé publiquement répond à un autre besoin ; ici, il faut la visibilité des données propre à chaque lecteur.",
          "Une colonne Bucket répond à un autre besoin ; ici, il faut la visibilité des données propre à chaque lecteur.",
          ""
        ]
      }
    },
    {
      "id": "mock2-q45",
      "lessonId": "lesson-07",
      "topicId": "subscriptions",
      "domain": "data-analytics",
      "type": "single",
      "question": {
        "en": "A manager wants a notification when a saved report meets a chosen condition after it is run. Which feature should the manager configure?",
        "fr": "Un responsable veut une notification lorsqu’un rapport enregistré remplit une condition après son exécution. Quelle fonctionnalité configurer ?"
      },
      "options": [
        {
          "en": "Report Subscription",
          "fr": "Report Subscription"
        },
        {
          "en": "Dashboard component filter",
          "fr": "Filtre de composant du dashboard"
        },
        {
          "en": "A data export",
          "fr": "Un export de données"
        },
        {
          "en": "A custom object",
          "fr": "Un objet personnalisé"
        }
      ],
      "answer": 0,
      "explanation": {
        "en": "Report subscriptions can notify users when configured report conditions are met.",
        "fr": "Les subscriptions de rapport peuvent notifier les utilisateurs lorsque les conditions définies sont remplies."
      },
      "distractorExplanations": {
        "en": [
          "",
          "Dashboard component filter addresses a different admin need; this scenario requires a notification based on report results.",
          "A data export addresses a different admin need; this scenario requires a notification based on report results.",
          "A custom object addresses a different admin need; this scenario requires a notification based on report results."
        ],
        "fr": [
          "",
          "Filtre de composant du dashboard répond à un autre besoin ; ici, il faut une notification déclenchée par les résultats du rapport.",
          "Un export de données répond à un autre besoin ; ici, il faut une notification déclenchée par les résultats du rapport.",
          "Un objet personnalisé répond à un autre besoin ; ici, il faut une notification déclenchée par les résultats du rapport."
        ]
      }
    },
    {
      "id": "mock2-q46",
      "lessonId": "lesson-06",
      "topicId": "export-backup",
      "domain": "data-analytics",
      "type": "single",
      "question": {
        "en": "Before a large import, an admin needs a recoverable copy of current records stored outside the org. What should be prepared?",
        "fr": "Avant un import important, un admin veut une copie récupérable des records actuels stockée hors de l’org. Que préparer ?"
      },
      "options": [
        {
          "en": "A dashboard subscription",
          "fr": "Une subscription de dashboard"
        },
        {
          "en": "An export backup and a tested restore plan",
          "fr": "Un export de sauvegarde et un plan de restauration testé"
        },
        {
          "en": "A new Record Type",
          "fr": "Un nouveau Record Type"
        },
        {
          "en": "A validation rule",
          "fr": "Une Validation Rule"
        }
      ],
      "answer": 1,
      "explanation": {
        "en": "An export provides a separate copy; a restore plan defines how to recover data if needed.",
        "fr": "Un export fournit une copie séparée ; un plan de restauration définit comment récupérer les données."
      },
      "distractorExplanations": {
        "en": [
          "A dashboard subscription addresses a different admin need; this scenario requires a separate recoverable copy of current data.",
          "",
          "A new Record Type addresses a different admin need; this scenario requires a separate recoverable copy of current data.",
          "A validation rule addresses a different admin need; this scenario requires a separate recoverable copy of current data."
        ],
        "fr": [
          "Une subscription de dashboard répond à un autre besoin ; ici, il faut une copie récupérable des données actuelles.",
          "",
          "Un nouveau Record Type répond à un autre besoin ; ici, il faut une copie récupérable des données actuelles.",
          "Une Validation Rule répond à un autre besoin ; ici, il faut une copie récupérable des données actuelles."
        ]
      }
    },
    {
      "id": "mock2-q47",
      "lessonId": "lesson-08",
      "topicId": "record-triggered-flow",
      "domain": "automation",
      "type": "single",
      "question": {
        "en": "A record-triggered process must set fields on the same record before it is saved, without creating related records or sending messages. Which Flow path fits?",
        "fr": "Un processus déclenché par un record doit remplir des champs sur ce record avant sa sauvegarde, sans créer d’autres records ni envoyer de messages. Quel type de Flow convient ?"
      },
      "options": [
        {
          "en": "After-save record-triggered Flow",
          "fr": "Un Record-Triggered Flow after-save"
        },
        {
          "en": "Screen Flow",
          "fr": "Un Screen Flow"
        },
        {
          "en": "Before-save record-triggered Flow",
          "fr": "Un Record-Triggered Flow before-save"
        },
        {
          "en": "Scheduled-triggered Flow",
          "fr": "Un Scheduled-Triggered Flow"
        }
      ],
      "answer": 2,
      "explanation": {
        "en": "A before-save record-triggered Flow is designed for fast updates to the triggering record before commit.",
        "fr": "Un Record-Triggered Flow before-save convient aux mises à jour rapides du record déclencheur avant validation."
      },
      "distractorExplanations": {
        "en": [
          "After-save record-triggered Flow addresses a different admin need; this scenario requires update fields on the triggering record before save.",
          "Screen Flow addresses a different admin need; this scenario requires update fields on the triggering record before save.",
          "",
          "Scheduled-triggered Flow addresses a different admin need; this scenario requires update fields on the triggering record before save."
        ],
        "fr": [
          "Un Record-Triggered Flow after-save répond à un autre besoin ; ici, il faut mettre à jour le record déclencheur avant sa sauvegarde.",
          "Un Screen Flow répond à un autre besoin ; ici, il faut mettre à jour le record déclencheur avant sa sauvegarde.",
          "",
          "Un Scheduled-Triggered Flow répond à un autre besoin ; ici, il faut mettre à jour le record déclencheur avant sa sauvegarde."
        ]
      }
    },
    {
      "id": "mock2-q48",
      "lessonId": "lesson-08",
      "topicId": "record-triggered-flow",
      "domain": "automation",
      "type": "single",
      "question": {
        "en": "When an Opportunity closes, the org must create a related onboarding record and notify its owner. Which Flow timing is appropriate?",
        "fr": "À la clôture d’une Opportunity, l’org doit créer un record d’onboarding lié et avertir son propriétaire. Quel moment de Flow convient ?"
      },
      "options": [
        {
          "en": "Before-save record-triggered Flow",
          "fr": "Un Record-Triggered Flow before-save"
        },
        {
          "en": "Screen Flow",
          "fr": "Un Screen Flow"
        },
        {
          "en": "A formula field",
          "fr": "Un Formula Field"
        },
        {
          "en": "After-save record-triggered Flow",
          "fr": "Un Record-Triggered Flow after-save"
        }
      ],
      "answer": 3,
      "explanation": {
        "en": "After-save flows can perform actions involving related records and notifications after the triggering record is saved.",
        "fr": "Les Flows after-save peuvent agir sur des records liés et envoyer des notifications après l’enregistrement du record déclencheur."
      },
      "distractorExplanations": {
        "en": [
          "Before-save record-triggered Flow addresses a different admin need; this scenario requires related-record creation and notification after save.",
          "Screen Flow addresses a different admin need; this scenario requires related-record creation and notification after save.",
          "A formula field addresses a different admin need; this scenario requires related-record creation and notification after save.",
          ""
        ],
        "fr": [
          "Un Record-Triggered Flow before-save répond à un autre besoin ; ici, il faut créer un record lié et notifier après la sauvegarde.",
          "Un Screen Flow répond à un autre besoin ; ici, il faut créer un record lié et notifier après la sauvegarde.",
          "Un Formula Field répond à un autre besoin ; ici, il faut créer un record lié et notifier après la sauvegarde.",
          ""
        ]
      }
    },
    {
      "id": "mock2-q49",
      "lessonId": "lesson-08",
      "topicId": "screen-scheduled-flow",
      "domain": "automation",
      "type": "single",
      "question": {
        "en": "A guided process must ask a service agent for a replacement reason, then show the next question based on the response. Which automation should the admin build?",
        "fr": "Un processus guidé doit demander à un agent support le motif de remplacement, puis afficher la question suivante selon sa réponse. Quelle automatisation créer ?"
      },
      "options": [
        {
          "en": "Screen Flow",
          "fr": "Screen Flow"
        },
        {
          "en": "Autolaunched Flow with no screens",
          "fr": "Autolaunched Flow sans écran"
        },
        {
          "en": "Scheduled-Triggered Flow",
          "fr": "Scheduled-Triggered Flow"
        },
        {
          "en": "Approval Process only",
          "fr": "Un Approval Process uniquement"
        }
      ],
      "answer": 0,
      "explanation": {
        "en": "A Screen Flow presents interactive screens and can branch based on user input.",
        "fr": "Un Screen Flow affiche des écrans interactifs et peut bifurquer selon les réponses saisies."
      },
      "distractorExplanations": {
        "en": [
          "",
          "Autolaunched Flow with no screens addresses a different admin need; this scenario requires interactive guided questions for a user.",
          "Scheduled-Triggered Flow addresses a different admin need; this scenario requires interactive guided questions for a user.",
          "Approval Process only addresses a different admin need; this scenario requires interactive guided questions for a user."
        ],
        "fr": [
          "",
          "Autolaunched Flow sans écran répond à un autre besoin ; ici, il faut des questions guidées interactives pour un utilisateur.",
          "Scheduled-Triggered Flow répond à un autre besoin ; ici, il faut des questions guidées interactives pour un utilisateur.",
          "Un Approval Process uniquement répond à un autre besoin ; ici, il faut des questions guidées interactives pour un utilisateur."
        ]
      }
    },
    {
      "id": "mock2-q50",
      "lessonId": "lesson-08",
      "topicId": "screen-scheduled-flow",
      "domain": "automation",
      "type": "single",
      "question": {
        "en": "Every night, eligible Contracts must be checked and renewal tasks created without a user launching the process. Which Flow type is suited?",
        "fr": "Chaque nuit, les Contracts admissibles doivent être vérifiés et des tâches de renouvellement créées sans lancement par un utilisateur. Quel type de Flow convient ?"
      },
      "options": [
        {
          "en": "Screen Flow",
          "fr": "Screen Flow"
        },
        {
          "en": "Schedule-Triggered Flow",
          "fr": "Schedule-Triggered Flow"
        },
        {
          "en": "Before-save record-triggered Flow",
          "fr": "Record-Triggered Flow before-save"
        },
        {
          "en": "Approval Process",
          "fr": "Approval Process"
        }
      ],
      "answer": 1,
      "explanation": {
        "en": "A Schedule-Triggered Flow runs on a defined schedule and processes records that meet its criteria.",
        "fr": "Un Schedule-Triggered Flow s’exécute selon un calendrier et traite les records répondant à ses critères."
      },
      "distractorExplanations": {
        "en": [
          "Screen Flow addresses a different admin need; this scenario requires scheduled processing of qualifying records.",
          "",
          "Before-save record-triggered Flow addresses a different admin need; this scenario requires scheduled processing of qualifying records.",
          "Approval Process addresses a different admin need; this scenario requires scheduled processing of qualifying records."
        ],
        "fr": [
          "Screen Flow répond à un autre besoin ; ici, il faut le traitement planifié des records admissibles.",
          "",
          "Record-Triggered Flow before-save répond à un autre besoin ; ici, il faut le traitement planifié des records admissibles.",
          "Approval Process répond à un autre besoin ; ici, il faut le traitement planifié des records admissibles."
        ]
      }
    },
    {
      "id": "mock2-q51",
      "lessonId": "lesson-08",
      "topicId": "screen-scheduled-flow",
      "domain": "automation",
      "type": "single",
      "question": {
        "en": "An admin wants reusable automation that another Flow invokes and that does not display screens to a user. What should they create?",
        "fr": "Un admin veut une automatisation réutilisable appelée par un autre Flow et sans écran utilisateur. Que créer ?"
      },
      "options": [
        {
          "en": "Screen Flow",
          "fr": "Screen Flow"
        },
        {
          "en": "Lightning Record Page",
          "fr": "Lightning Record Page"
        },
        {
          "en": "Autolaunched Flow",
          "fr": "Autolaunched Flow"
        },
        {
          "en": "Approval Step",
          "fr": "Approval Step"
        }
      ],
      "answer": 2,
      "explanation": {
        "en": "An Autolaunched Flow runs without a user-facing screen and can be invoked by another automation.",
        "fr": "Un Autolaunched Flow s’exécute sans écran utilisateur et peut être appelé par une autre automatisation."
      },
      "distractorExplanations": {
        "en": [
          "Screen Flow addresses a different admin need; this scenario requires reusable background automation invoked by another process.",
          "Lightning Record Page addresses a different admin need; this scenario requires reusable background automation invoked by another process.",
          "",
          "Approval Step addresses a different admin need; this scenario requires reusable background automation invoked by another process."
        ],
        "fr": [
          "Screen Flow répond à un autre besoin ; ici, il faut une automatisation d’arrière-plan réutilisable appelée par un autre processus.",
          "Lightning Record Page répond à un autre besoin ; ici, il faut une automatisation d’arrière-plan réutilisable appelée par un autre processus.",
          "",
          "Approval Step répond à un autre besoin ; ici, il faut une automatisation d’arrière-plan réutilisable appelée par un autre processus."
        ]
      }
    },
    {
      "id": "mock2-q52",
      "lessonId": "lesson-08",
      "topicId": "approvals",
      "domain": "automation",
      "type": "single",
      "question": {
        "en": "Purchase requests above a threshold require manager approval, then finance approval, with a recorded approve or reject outcome. Which feature is designed for this sequence?",
        "fr": "Les demandes d’achat au-dessus d’un seuil nécessitent l’accord du responsable puis de la finance, avec une décision approuvée ou refusée enregistrée. Quelle fonctionnalité est conçue pour cette séquence ?"
      },
      "options": [
        {
          "en": "A Screen Flow alone",
          "fr": "Un Screen Flow uniquement"
        },
        {
          "en": "A Duplicate Rule",
          "fr": "Une Duplicate Rule"
        },
        {
          "en": "A Dashboard Filter",
          "fr": "Un filtre de dashboard"
        },
        {
          "en": "Approval Process",
          "fr": "Approval Process"
        }
      ],
      "answer": 3,
      "explanation": {
        "en": "Approval Processes route records through configured approval steps and actions.",
        "fr": "Les Approval Processes font passer les records par des étapes d’approbation et des actions configurées."
      },
      "distractorExplanations": {
        "en": [
          "A Screen Flow alone addresses a different admin need; this scenario requires sequential approval routing with recorded decisions.",
          "A Duplicate Rule addresses a different admin need; this scenario requires sequential approval routing with recorded decisions.",
          "A Dashboard Filter addresses a different admin need; this scenario requires sequential approval routing with recorded decisions.",
          ""
        ],
        "fr": [
          "Un Screen Flow uniquement répond à un autre besoin ; ici, il faut un routage d’approbation séquentiel avec décisions enregistrées.",
          "Une Duplicate Rule répond à un autre besoin ; ici, il faut un routage d’approbation séquentiel avec décisions enregistrées.",
          "Un filtre de dashboard répond à un autre besoin ; ici, il faut un routage d’approbation séquentiel avec décisions enregistrées.",
          ""
        ]
      }
    },
    {
      "id": "mock2-q53",
      "lessonId": "lesson-08",
      "topicId": "automation-governance",
      "domain": "automation",
      "type": "single",
      "question": {
        "en": "A Flow updates a record, which causes the same Flow to run repeatedly. What should the admin inspect first?",
        "fr": "Un Flow met à jour un record, ce qui relance sans cesse ce même Flow. Que vérifier en premier ?"
      },
      "options": [
        {
          "en": "Entry conditions and whether its updates re-trigger the flow",
          "fr": "Les critères d’entrée et si ses mises à jour le relancent"
        },
        {
          "en": "The dashboard folder owner",
          "fr": "Le propriétaire du dossier de dashboard"
        },
        {
          "en": "The user’s Locale",
          "fr": "Le Locale de l’utilisateur"
        },
        {
          "en": "The Campaign Member status",
          "fr": "Le statut Campaign Member"
        }
      ],
      "answer": 0,
      "explanation": {
        "en": "Entry criteria and update behavior help prevent unintended repeat execution or recursion.",
        "fr": "Les critères d’entrée et le comportement des mises à jour aident à éviter les relances ou récursions involontaires."
      },
      "distractorExplanations": {
        "en": [
          "",
          "The dashboard folder owner addresses a different admin need; this scenario requires why the automation re-enters after its own update.",
          "The user’s Locale addresses a different admin need; this scenario requires why the automation re-enters after its own update.",
          "The Campaign Member status addresses a different admin need; this scenario requires why the automation re-enters after its own update."
        ],
        "fr": [
          "",
          "Le propriétaire du dossier de dashboard répond à un autre besoin ; ici, il faut pourquoi l’automatisation se relance après sa propre mise à jour.",
          "Le Locale de l’utilisateur répond à un autre besoin ; ici, il faut pourquoi l’automatisation se relance après sa propre mise à jour.",
          "Le statut Campaign Member répond à un autre besoin ; ici, il faut pourquoi l’automatisation se relance après sa propre mise à jour."
        ]
      }
    },
    {
      "id": "mock2-q54",
      "lessonId": "lesson-08",
      "topicId": "order-execution",
      "domain": "automation",
      "type": "single",
      "question": {
        "en": "A save is blocked by a validation rule even though an after-save action appears to correct the field. Which design principle should the admin apply?",
        "fr": "Une sauvegarde est bloquée par une Validation Rule, même si une action after-save semble corriger le champ. Quel principe de conception appliquer ?"
      },
      "options": [
        {
          "en": "Move the correction to a dashboard filter",
          "fr": "Déplacer la correction dans un filtre de dashboard"
        },
        {
          "en": "Set the field before save, before validation evaluates the final value",
          "fr": "Définir le champ avant sauvegarde, avant l’évaluation de la valeur finale par la validation"
        },
        {
          "en": "Use an after-save action to bypass validation",
          "fr": "Utiliser une action after-save pour contourner la validation"
        },
        {
          "en": "Remove all validation rules",
          "fr": "Supprimer toutes les Validation Rules"
        }
      ],
      "answer": 1,
      "explanation": {
        "en": "An after-save action cannot repair a record that never passed save-time validation; set the value earlier in the save process.",
        "fr": "Une action after-save ne peut pas corriger un record refusé par la validation ; il faut définir la valeur plus tôt dans le processus de sauvegarde."
      },
      "distractorExplanations": {
        "en": [
          "Move the correction to a dashboard filter addresses a different admin need; this scenario requires set a valid value before the save-time validation check.",
          "",
          "Use an after-save action to bypass validation addresses a different admin need; this scenario requires set a valid value before the save-time validation check.",
          "Remove all validation rules addresses a different admin need; this scenario requires set a valid value before the save-time validation check."
        ],
        "fr": [
          "Déplacer la correction dans un filtre de dashboard répond à un autre besoin ; ici, il faut définir une valeur valide avant la validation à l’enregistrement.",
          "",
          "Utiliser une action after-save pour contourner la validation répond à un autre besoin ; ici, il faut définir une valeur valide avant la validation à l’enregistrement.",
          "Supprimer toutes les Validation Rules répond à un autre besoin ; ici, il faut définir une valeur valide avant la validation à l’enregistrement."
        ]
      }
    },
    {
      "id": "mock2-q55",
      "lessonId": "lesson-08",
      "topicId": "automation-governance",
      "domain": "automation",
      "type": "single",
      "question": {
        "en": "A Flow action can fail for one record, and the admin wants to capture the error and notify an owner rather than silently lose the failure. What should the admin configure?",
        "fr": "Une action de Flow peut échouer pour un record. L’admin veut enregistrer l’erreur et avertir un responsable au lieu de perdre l’échec sans trace. Que configurer ?"
      },
      "options": [
        {
          "en": "A dashboard filter",
          "fr": "Un filtre de dashboard"
        },
        {
          "en": "A report type",
          "fr": "Un Report Type"
        },
        {
          "en": "A fault path with an error-handling action",
          "fr": "Un fault path avec une action de gestion d’erreur"
        },
        {
          "en": "A login hour restriction",
          "fr": "Une restriction Login Hours"
        }
      ],
      "answer": 2,
      "explanation": {
        "en": "A Flow fault path lets the admin handle an element error, such as logging details or sending a notification.",
        "fr": "Un fault path de Flow permet de gérer l’erreur d’un élément, par exemple en enregistrant le détail ou en envoyant une notification."
      },
      "distractorExplanations": {
        "en": [
          "A dashboard filter addresses a different admin need; this scenario requires an explicit path for element errors and follow-up.",
          "A report type addresses a different admin need; this scenario requires an explicit path for element errors and follow-up.",
          "",
          "A login hour restriction addresses a different admin need; this scenario requires an explicit path for element errors and follow-up."
        ],
        "fr": [
          "Un filtre de dashboard répond à un autre besoin ; ici, il faut un chemin explicite pour les erreurs d’élément et leur suivi.",
          "Un Report Type répond à un autre besoin ; ici, il faut un chemin explicite pour les erreurs d’élément et leur suivi.",
          "",
          "Une restriction Login Hours répond à un autre besoin ; ici, il faut un chemin explicite pour les erreurs d’élément et leur suivi."
        ]
      }
    },
    {
      "id": "mock2-q56",
      "lessonId": "lesson-09",
      "topicId": "agentforce-overview",
      "domain": "agentforce",
      "type": "single",
      "question": {
        "en": "A customer asks an assistant about order status. The assistant must understand natural-language requests and invoke approved operations to retrieve the order. Which capability is the best fit?",
        "fr": "Un client demande à un assistant le statut de sa commande. L’assistant doit comprendre la demande en langage naturel et lancer des opérations approuvées pour retrouver la commande. Quelle capacité convient ?"
      },
      "options": [
        {
          "en": "A static dashboard",
          "fr": "Un dashboard statique"
        },
        {
          "en": "A single validation rule",
          "fr": "Une Validation Rule unique"
        },
        {
          "en": "A Chatter group",
          "fr": "Un Chatter Group"
        },
        {
          "en": "An Agentforce agent with a scoped topic and action",
          "fr": "Un agent Agentforce avec topic et action ciblés"
        }
      ],
      "answer": 3,
      "explanation": {
        "en": "An Agentforce agent can handle conversational requests through configured topics and actions.",
        "fr": "Un agent Agentforce peut traiter des demandes conversationnelles via des topics et actions configurés."
      },
      "distractorExplanations": {
        "en": [
          "A static dashboard addresses a different admin need; this scenario requires conversational handling through approved agent actions.",
          "A single validation rule addresses a different admin need; this scenario requires conversational handling through approved agent actions.",
          "A Chatter group addresses a different admin need; this scenario requires conversational handling through approved agent actions.",
          ""
        ],
        "fr": [
          "Un dashboard statique répond à un autre besoin ; ici, il faut le traitement conversationnel via des actions d’agent approuvées.",
          "Une Validation Rule unique répond à un autre besoin ; ici, il faut le traitement conversationnel via des actions d’agent approuvées.",
          "Un Chatter Group répond à un autre besoin ; ici, il faut le traitement conversationnel via des actions d’agent approuvées.",
          ""
        ]
      }
    },
    {
      "id": "mock2-q57",
      "lessonId": "lesson-09",
      "topicId": "agentforce-governance",
      "domain": "agentforce",
      "type": "single",
      "question": {
        "en": "An agent action reads customer records. The admin wants the agent to respect the user’s access and not expose records the user cannot see. What should be reviewed?",
        "fr": "Une action d’agent lit des records clients. L’admin veut que l’agent respecte les accès de l’utilisateur et n’expose pas les records qu’il ne peut pas voir. Que vérifier ?"
      },
      "options": [
        {
          "en": "The agent’s user context, permissions, and record access",
          "fr": "Le contexte utilisateur de l’agent, ses permissions et son accès aux records"
        },
        {
          "en": "Only the prompt wording",
          "fr": "Uniquement le texte du prompt"
        },
        {
          "en": "The dashboard color settings",
          "fr": "Les couleurs du dashboard"
        },
        {
          "en": "The Case page layout alone",
          "fr": "Uniquement le Page Layout Case"
        }
      ],
      "answer": 0,
      "explanation": {
        "en": "Agent actions must be checked against the permissions and data access of their configured execution context.",
        "fr": "Les actions d’agent doivent être vérifiées selon les permissions et l’accès aux données de leur contexte d’exécution."
      },
      "distractorExplanations": {
        "en": [
          "",
          "Only the prompt wording addresses a different admin need; this scenario requires the execution context and data permissions.",
          "The dashboard color settings addresses a different admin need; this scenario requires the execution context and data permissions.",
          "The Case page layout alone addresses a different admin need; this scenario requires the execution context and data permissions."
        ],
        "fr": [
          "",
          "Uniquement le texte du prompt répond à un autre besoin ; ici, il faut le contexte d’exécution et les permissions sur les données.",
          "Les couleurs du dashboard répond à un autre besoin ; ici, il faut le contexte d’exécution et les permissions sur les données.",
          "Uniquement le Page Layout Case répond à un autre besoin ; ici, il faut le contexte d’exécution et les permissions sur les données."
        ]
      }
    },
    {
      "id": "mock2-q58",
      "lessonId": "lesson-09",
      "topicId": "prompt-builder",
      "domain": "agentforce",
      "type": "single",
      "question": {
        "en": "A team needs a reusable prompt that drafts text for a specific Salesforce field using that record’s context. Which Prompt Builder template type should the admin evaluate?",
        "fr": "Une équipe veut un prompt réutilisable qui rédige le contenu d’un champ Salesforce précis avec le contexte du record. Quel type de template Prompt Builder évaluer ?"
      },
      "options": [
        {
          "en": "Sales Email",
          "fr": "Sales Email"
        },
        {
          "en": "Field Generation",
          "fr": "Field Generation"
        },
        {
          "en": "Flex for an unrelated chat response",
          "fr": "Flex pour une réponse chat sans lien"
        },
        {
          "en": "A Validation Rule",
          "fr": "Une Validation Rule"
        }
      ],
      "answer": 1,
      "explanation": {
        "en": "Field Generation templates are designed to generate content for a record field using the record context.",
        "fr": "Les templates Field Generation sont conçus pour générer le contenu d’un champ à partir du contexte du record."
      },
      "distractorExplanations": {
        "en": [
          "Sales Email addresses a different admin need; this scenario requires drafting content for a specific record field.",
          "",
          "Flex for an unrelated chat response addresses a different admin need; this scenario requires drafting content for a specific record field.",
          "A Validation Rule addresses a different admin need; this scenario requires drafting content for a specific record field."
        ],
        "fr": [
          "Sales Email répond à un autre besoin ; ici, il faut rédiger le contenu d’un champ précis du record.",
          "",
          "Flex pour une réponse chat sans lien répond à un autre besoin ; ici, il faut rédiger le contenu d’un champ précis du record.",
          "Une Validation Rule répond à un autre besoin ; ici, il faut rédiger le contenu d’un champ précis du record."
        ]
      }
    },
    {
      "id": "mock2-q59",
      "lessonId": "lesson-09",
      "topicId": "trust-layer",
      "domain": "agentforce",
      "type": "single",
      "question": {
        "en": "A prompt may contain sensitive customer data. The admin needs to review Salesforce’s protections for masking and controlling data sent to the LLM. Which component should they examine?",
        "fr": "Un prompt peut contenir des données clients sensibles. L’admin veut examiner les protections Salesforce de masquage et de contrôle des données envoyées au LLM. Quel composant vérifier ?"
      },
      "options": [
        {
          "en": "Campaign Influence",
          "fr": "Campaign Influence"
        },
        {
          "en": "A report bucket",
          "fr": "Un Bucket de rapport"
        },
        {
          "en": "Einstein Trust Layer",
          "fr": "Einstein Trust Layer"
        },
        {
          "en": "A public Chatter group",
          "fr": "Un Chatter Group public"
        }
      ],
      "answer": 2,
      "explanation": {
        "en": "Einstein Trust Layer provides protections such as data masking and controls around LLM interactions.",
        "fr": "Einstein Trust Layer fournit notamment le masquage des données et des contrôles autour des échanges avec le LLM."
      },
      "distractorExplanations": {
        "en": [
          "Campaign Influence addresses a different admin need; this scenario requires data protection and controls around LLM requests.",
          "A report bucket addresses a different admin need; this scenario requires data protection and controls around LLM requests.",
          "",
          "A public Chatter group addresses a different admin need; this scenario requires data protection and controls around LLM requests."
        ],
        "fr": [
          "Campaign Influence répond à un autre besoin ; ici, il faut la protection et les contrôles des requêtes au LLM.",
          "Un Bucket de rapport répond à un autre besoin ; ici, il faut la protection et les contrôles des requêtes au LLM.",
          "",
          "Un Chatter Group public répond à un autre besoin ; ici, il faut la protection et les contrôles des requêtes au LLM."
        ]
      }
    },
    {
      "id": "mock2-q60",
      "lessonId": "lesson-09",
      "topicId": "agent-builder",
      "domain": "agentforce",
      "type": "single",
      "question": {
        "en": "An agent gives an unexpected answer. The admin wants to inspect its conversation behavior and test changes before activating them. Which workspace should they use?",
        "fr": "Un agent donne une réponse inattendue. L’admin veut inspecter son comportement conversationnel et tester des changements avant activation. Quel espace utiliser ?"
      },
      "options": [
        {
          "en": "Setup Audit Trail only",
          "fr": "Setup Audit Trail uniquement"
        },
        {
          "en": "A dashboard subscription",
          "fr": "Une subscription de dashboard"
        },
        {
          "en": "Data Import Wizard",
          "fr": "Data Import Wizard"
        },
        {
          "en": "Agent Builder preview and testing tools",
          "fr": "Les outils de prévisualisation et de test d’Agent Builder"
        }
      ],
      "answer": 3,
      "explanation": {
        "en": "Agent Builder provides a preview/testing workflow to inspect conversations and validate configuration changes.",
        "fr": "Agent Builder fournit un aperçu et des outils de test pour examiner les conversations et valider les changements."
      },
      "distractorExplanations": {
        "en": [
          "Setup Audit Trail only addresses a different admin need; this scenario requires preview and test the agent before activation.",
          "A dashboard subscription addresses a different admin need; this scenario requires preview and test the agent before activation.",
          "Data Import Wizard addresses a different admin need; this scenario requires preview and test the agent before activation.",
          ""
        ],
        "fr": [
          "Setup Audit Trail uniquement répond à un autre besoin ; ici, il faut prévisualiser et tester l’agent avant activation.",
          "Une subscription de dashboard répond à un autre besoin ; ici, il faut prévisualiser et tester l’agent avant activation.",
          "Data Import Wizard répond à un autre besoin ; ici, il faut prévisualiser et tester l’agent avant activation.",
          ""
        ]
      }
    }
  ],
  "mockQuestionSets": [
    {
      "seriesNo": 2,
      "questionIds": [
        "c10-q09",
        "c2-q09",
        "c10-q01",
        "c2-q31",
        "c2-q03",
        "c2-q04",
        "c2-q37",
        "c2-q07",
        "c2-q20",
        "c3-q19",
        "c10-q04",
        "q2",
        "c3-q03",
        "c3-q13",
        "c3-q14",
        "c3-q18",
        "c3-q20",
        "c3-q06",
        "c10-q05",
        "c4-q05",
        "c4-q04",
        "c4-q03",
        "c4-q01",
        "c4-q06",
        "c4-q14",
        "c4-q15",
        "c4-q21",
        "c4-q22",
        "c4-q18",
        "c4-q24",
        "c10-q08",
        "c5-q13",
        "c5-q11",
        "c5-q08",
        "c5-q12",
        "c5-q07",
        "c7-q05",
        "c6-q15",
        "c7-q03",
        "c6-q05",
        "c7-q09",
        "c7-q10",
        "c7-q04",
        "c6-q12",
        "c6-q16",
        "c7-q08",
        "c8-q03",
        "c8-q01",
        "c8-q08",
        "c8-q18",
        "c8-q05",
        "c8-q06",
        "c8-q04",
        "c8-q12",
        "c8-q16",
        "c9-q15",
        "c9-q04",
        "c9-q13",
        "c9-q10",
        "c9-q11"
      ]
    },
    {
      "seriesNo": 3,
      "questionIds": [
        "c2-q18",
        "c2-q28",
        "c2-q30",
        "c2-q36",
        "c2-q32",
        "c2-q17",
        "c2-q38",
        "c2-q24",
        "c2-q27",
        "c3-q10",
        "c3-q02",
        "c3-q04",
        "c3-q09",
        "c3-q17",
        "c3-q16",
        "c3-q08",
        "c3-q15",
        "c3-q11",
        "c4-q12",
        "c4-q11",
        "c4-q09",
        "c4-q07",
        "c4-q08",
        "c4-q02",
        "c10-q07",
        "c4-q17",
        "c4-q13",
        "c4-q16",
        "c4-q23",
        "c4-q25",
        "c5-q06",
        "c5-q01",
        "c5-q03",
        "c5-q02",
        "c5-q04",
        "c5-q05",
        "c10-q02",
        "c6-q11",
        "c7-q18",
        "c7-q14",
        "c6-q03",
        "c6-q18",
        "c7-q12",
        "c6-q13",
        "c7-q01",
        "c7-q15",
        "c10-q03",
        "c8-q13",
        "c8-q11",
        "c8-q10",
        "c8-q02",
        "c8-q07",
        "c8-q09",
        "c8-q15",
        "c8-q17",
        "c9-q08",
        "c9-q03",
        "c10-q06",
        "c9-q06",
        "c9-q12"
      ]
    }
  ]
};
