// AdminPrep Hard mock exams: series 10 to 12 (60 original practice questions each, added 2026-12-08).
// Loaded after hard-mock-data.js. Same question schema (see AGENTS.md). Not real exam questions.
// Correct answers are spread across positions A to D because the app does not shuffle options.
window.ADMINPREP_DATA.hardMockQuestions.push(...[
  {
    "id": "hard10-q01",
    "domain": "config",
    "lessonId": "lesson-02",
    "topicId": "login-security",
    "type": "single",
    "question": {
      "en": "Finance users handle payroll data and must be logged out after 15 minutes of inactivity. All other users keep the org-wide 2-hour timeout. What should the admin configure?",
      "fr": "Les utilisateurs Finance manipulent la paie et doivent être déconnectés après 15 minutes d’inactivité. Tous les autres gardent le délai de 2 heures de l’org. Que configurer ?"
    },
    "options": [
      {
        "en": "Lower the Session Settings timeout of the org to 15 minutes",
        "fr": "Baisser le délai des Session Settings de l’org à 15 minutes"
      },
      {
        "en": "Login Hours on the Finance profile",
        "fr": "Des Login Hours sur le Profile Finance"
      },
      {
        "en": "Enable “Lock sessions to the IP address from which they originated”",
        "fr": "Activer « Lock sessions to the IP address from which they originated »"
      },
      {
        "en": "The Session Timeout value in the Finance profile’s session settings",
        "fr": "La valeur Session Timeout dans les paramètres de session du Profile Finance"
      }
    ],
    "answer": 3,
    "explanation": {
      "en": "Profiles have their own session settings. A Session Timeout set on a profile overrides the org-wide value for the users of that profile.",
      "fr": "Les Profiles ont leurs propres paramètres de session. Un Session Timeout défini sur un Profile remplace la valeur de l’org pour ses utilisateurs."
    },
    "distractorExplanations": {
      "en": [
        "This applies to every user. The profile value already overrides the org value for Finance only.",
        "Login Hours define when users may log in, not how long an idle session lasts.",
        "This protects against session hijacking. It does not shorten the inactivity timeout.",
        ""
      ],
      "fr": [
        "Cela s’applique à tous les utilisateurs. La valeur du Profile remplace déjà celle de l’org, pour la Finance seulement.",
        "Les Login Hours définissent quand on peut se connecter, pas la durée d’une session inactive.",
        "Cela protège contre le vol de session. Cela ne raccourcit pas le délai d’inactivité.",
        ""
      ]
    }
  },
  {
    "id": "hard10-q02",
    "domain": "config",
    "lessonId": "lesson-02",
    "topicId": "login-security",
    "type": "multiple",
    "question": {
      "en": "Call center agents may only use Salesforce from 7:00 to 19:00. The admin sets Login Hours on the Agent profile. Which two statements are true? Choose 2.",
      "fr": "Les agents du centre d’appels ne peuvent utiliser Salesforce que de 7 h à 19 h. L’admin définit des Login Hours sur le Profile Agent. Quelles deux affirmations sont vraies ? Choisis 2."
    },
    "options": [
      {
        "en": "An agent who tries to log in at 19:30 is refused",
        "fr": "Un agent qui tente de se connecter à 19 h 30 est refusé"
      },
      {
        "en": "Login Hours replace the login IP ranges of the profile",
        "fr": "Les Login Hours remplacent les plages IP de connexion du Profile"
      },
      {
        "en": "An admin can grant a one-time login outside the hours from the user record",
        "fr": "Un admin peut accorder une connexion ponctuelle hors horaires depuis la fiche utilisateur"
      },
      {
        "en": "An agent still logged in at 19:00 can view the current page but can’t take further actions",
        "fr": "Un agent encore connecté à 19 h peut voir la page en cours mais ne peut plus agir"
      },
      {
        "en": "Login Hours can also be set on each user record to make exceptions",
        "fr": "Les Login Hours peuvent aussi être définies sur chaque fiche utilisateur pour faire des exceptions"
      }
    ],
    "answer": [
      0,
      3
    ],
    "explanation": {
      "en": "Outside Login Hours, login is refused. Users already logged in when the hours end can still view their current page but can’t take any further action.",
      "fr": "Hors Login Hours, la connexion est refusée. Un utilisateur déjà connecté à la fin de la plage voit encore sa page mais ne peut plus rien faire."
    },
    "distractorExplanations": {
      "en": [
        "",
        "Both controls are independent and can apply together: when and from where.",
        "There is no one-time exception. The admin would have to change the profile’s hours.",
        "",
        "Login Hours exist only on the profile. An exception means a different profile."
      ],
      "fr": [
        "",
        "Les deux contrôles sont indépendants et peuvent s’appliquer ensemble : quand et d’où.",
        "Il n’existe pas d’exception ponctuelle. L’admin devrait modifier les horaires du Profile.",
        "",
        "Les Login Hours n’existent que sur le Profile. Une exception passe par un autre Profile."
      ]
    }
  },
  {
    "id": "hard10-q03",
    "domain": "config",
    "lessonId": "lesson-02",
    "topicId": "security-controls-audit",
    "type": "single",
    "question": {
      "en": "Before an audit, the security officer wants a score that compares the org’s password, session and network settings with a Salesforce baseline, and a quick way to fix risky values. What should the admin use?",
      "fr": "Avant un audit, le responsable sécurité veut un score qui compare les paramètres de mot de passe, de session et de réseau à une référence Salesforce, et un moyen rapide de corriger les valeurs à risque. Quel outil utiliser ?"
    },
    "options": [
      {
        "en": "Event Monitoring",
        "fr": "Event Monitoring"
      },
      {
        "en": "Health Check",
        "fr": "Health Check"
      },
      {
        "en": "Setup Audit Trail",
        "fr": "Setup Audit Trail"
      },
      {
        "en": "Login History",
        "fr": "Login History"
      }
    ],
    "answer": 1,
    "explanation": {
      "en": "Health Check scores security settings against the Salesforce Baseline Standard (or a custom baseline) and offers Fix Risks for many settings.",
      "fr": "Health Check note les paramètres de sécurité par rapport à la Salesforce Baseline Standard (ou une référence personnalisée) et propose Fix Risks pour de nombreux paramètres."
    },
    "distractorExplanations": {
      "en": [
        "It provides detailed event logs (paid add-on). It does not score settings or fix them.",
        "",
        "It lists who changed Setup and when. It gives no score against a baseline.",
        "It shows login attempts, not how security settings compare to a baseline."
      ],
      "fr": [
        "Il fournit des journaux d’événements détaillés (option payante). Il ne note pas les paramètres et ne les corrige pas.",
        "",
        "Il liste qui a modifié le Setup et quand. Il ne donne aucun score par rapport à une référence.",
        "Il montre les tentatives de connexion, pas l’écart des paramètres avec une référence."
      ]
    }
  },
  {
    "id": "hard10-q04",
    "domain": "config",
    "lessonId": "lesson-02",
    "topicId": "login-security",
    "type": "single",
    "question": {
      "en": "A user lost the phone that holds Salesforce Authenticator and must work today. Multi-factor authentication must stay required for everyone. What should the admin do?",
      "fr": "Un utilisateur a perdu le téléphone qui contient Salesforce Authenticator et doit travailler aujourd’hui. La MFA doit rester obligatoire pour tous. Que doit faire l’admin ?"
    },
    "options": [
      {
        "en": "Assign the permission that waives MFA for exempt users",
        "fr": "Attribuer la permission qui exempte de MFA"
      },
      {
        "en": "Turn off MFA for the org until the phone is replaced",
        "fr": "Désactiver la MFA pour l’org jusqu’au remplacement du téléphone"
      },
      {
        "en": "Reset the user’s password",
        "fr": "Réinitialiser le mot de passe de l’utilisateur"
      },
      {
        "en": "Generate a temporary verification code from the user’s record",
        "fr": "Générer un code de vérification temporaire depuis la fiche de l’utilisateur"
      }
    ],
    "answer": 3,
    "explanation": {
      "en": "An admin can generate a temporary verification code that expires after a set time (1 to 24 hours), then disconnect the lost authenticator so the user can register a new one.",
      "fr": "L’admin peut générer un code de vérification temporaire qui expire après un délai choisi (1 à 24 heures), puis déconnecter l’authenticator perdu pour que l’utilisateur en enregistre un nouveau."
    },
    "distractorExplanations": {
      "en": [
        "This waiver is meant for real exemptions such as integration users. It removes MFA permanently for this user.",
        "This removes protection for every user to solve one person’s problem.",
        "A new password is still only one factor. The second factor is still required.",
        ""
      ],
      "fr": [
        "Cette exemption vise les vrais cas exemptés comme les utilisateurs d’intégration. Elle retire la MFA durablement pour cet utilisateur.",
        "Cela retire la protection de tous les utilisateurs pour régler le problème d’une seule personne.",
        "Un nouveau mot de passe reste un seul facteur. Le second facteur est toujours exigé.",
        ""
      ]
    }
  },
  {
    "id": "hard10-q05",
    "domain": "config",
    "lessonId": "lesson-02",
    "topicId": "user-management",
    "type": "single",
    "question": {
      "en": "The admin creates a user with the username j.martin@acme.com and gets an error saying the username already exists. No active or inactive user in the org has it. What is the reason?",
      "fr": "L’admin crée un utilisateur avec le username j.martin@acme.com et reçoit une erreur : le username existe déjà. Aucun utilisateur actif ou inactif de l’org ne l’a. Quelle est la raison ?"
    },
    "options": [
      {
        "en": "The email address is already used by another user of the org",
        "fr": "L’adresse email est déjà utilisée par un autre utilisateur de l’org"
      },
      {
        "en": "Usernames must be unique across every Salesforce org",
        "fr": "Un username doit être unique dans toutes les orgs Salesforce"
      },
      {
        "en": "The username must use a verified email domain of the company",
        "fr": "Le username doit utiliser un domaine email vérifié de l’entreprise"
      },
      {
        "en": "The username must end with the org’s My Domain name",
        "fr": "Le username doit se terminer par le My Domain de l’org"
      }
    ],
    "answer": 1,
    "explanation": {
      "en": "A username is global to all Salesforce orgs. Teams often add a suffix (for example .acme or .uat) to avoid collisions.",
      "fr": "Un username est global à toutes les orgs Salesforce. On ajoute souvent un suffixe (par exemple .acme ou .uat) pour éviter les collisions."
    },
    "distractorExplanations": {
      "en": [
        "Several users can share the same email. Only the username must be unique.",
        "",
        "A username only needs an email format. It doesn’t have to be a real or verified address.",
        "No such rule exists. My Domain sets the login URL, not the username format."
      ],
      "fr": [
        "Plusieurs utilisateurs peuvent partager le même email. Seul le username doit être unique.",
        "",
        "Un username doit seulement avoir le format d’un email. Ce n’est pas forcément une adresse réelle ou vérifiée.",
        "Cette règle n’existe pas. My Domain définit l’URL de connexion, pas le format du username."
      ]
    }
  },
  {
    "id": "hard10-q06",
    "domain": "config",
    "lessonId": "lesson-02",
    "topicId": "org-wide-defaults",
    "type": "single",
    "question": {
      "en": "Contacts must be visible to exactly the users who can see their Account, and their access must follow automatically when Account access changes. Which Contact org-wide default fits?",
      "fr": "Les Contacts doivent être visibles exactement par ceux qui voient leur Account, et cet accès doit suivre automatiquement les changements d’accès à l’Account. Quel OWD choisir pour Contact ?"
    },
    "options": [
      {
        "en": "Private, with sharing rules that mirror the Account rules",
        "fr": "Private, avec des sharing rules qui recopient celles de l’Account"
      },
      {
        "en": "Private, with Grant Access Using Hierarchies",
        "fr": "Private, avec Grant Access Using Hierarchies"
      },
      {
        "en": "Public Read Only",
        "fr": "Public Read Only"
      },
      {
        "en": "Controlled by Parent",
        "fr": "Controlled by Parent"
      }
    ],
    "answer": 3,
    "explanation": {
      "en": "With Controlled by Parent, access to a Contact is derived from access to its Account, so it changes automatically with it.",
      "fr": "Avec Controlled by Parent, l’accès à un Contact découle de l’accès à son Account et évolue donc automatiquement avec lui."
    },
    "distractorExplanations": {
      "en": [
        "Rules must be maintained by hand and miss Account access from teams or manual shares.",
        "Only owners and their managers would see Contacts, not everyone who sees the Account.",
        "Every user would read every Contact, even without access to its Account.",
        ""
      ],
      "fr": [
        "Les règles sont à maintenir à la main et ratent les accès Account venant des équipes ou du partage manuel.",
        "Seuls les propriétaires et leurs managers verraient les Contacts, pas tous ceux qui voient l’Account.",
        "Tout le monde lirait tous les Contacts, même sans accès à leur Account.",
        ""
      ]
    }
  },
  {
    "id": "hard10-q07",
    "domain": "config",
    "lessonId": "lesson-02",
    "topicId": "role-hierarchy-sharing",
    "type": "single",
    "question": {
      "en": "Opportunity OWD is Private. Account owners must be able to edit every Opportunity on the Accounts they own, including Opportunities owned by other reps. What should the admin configure?",
      "fr": "L’OWD Opportunity est Private. Les propriétaires d’Account doivent pouvoir modifier toutes les Opportunities de leurs Accounts, y compris celles d’autres commerciaux. Que configurer ?"
    },
    "options": [
      {
        "en": "Change Opportunity OWD to Controlled by Parent",
        "fr": "Passer l’OWD Opportunity en Controlled by Parent"
      },
      {
        "en": "The Opportunity Access option on the account owners’ roles",
        "fr": "L’option Opportunity Access sur les rôles des propriétaires d’Account"
      },
      {
        "en": "An owner-based sharing rule on Opportunity",
        "fr": "Une sharing rule basée sur le propriétaire, sur Opportunity"
      },
      {
        "en": "Opportunity Teams on each Opportunity",
        "fr": "Des Opportunity Teams sur chaque Opportunity"
      }
    ],
    "answer": 1,
    "explanation": {
      "en": "Each role has an Opportunity Access setting (when the OWD is not Public Read/Write): users in the role can view, edit or have no access to Opportunities on Accounts they own.",
      "fr": "Chaque rôle a un paramètre Opportunity Access (si l’OWD n’est pas Public Read/Write) : ses membres peuvent voir, modifier ou ne pas accéder aux Opportunities des Accounts qu’ils possèdent."
    },
    "distractorExplanations": {
      "en": [
        "This value is not available for Opportunity. It exists for Contact and detail objects.",
        "",
        "It shares by the role or group of the Opportunity owner, not by who owns the Account.",
        "Each team is built per Opportunity, by hand. Nothing follows Account ownership."
      ],
      "fr": [
        "Cette valeur n’existe pas pour Opportunity. Elle existe pour Contact et les objets detail.",
        "",
        "Elle partage selon le rôle ou groupe du propriétaire de l’Opportunity, pas selon le propriétaire de l’Account.",
        "Chaque équipe se construit par Opportunity, à la main. Rien ne suit la propriété de l’Account."
      ]
    }
  },
  {
    "id": "hard10-q08",
    "domain": "config",
    "lessonId": "lesson-02",
    "topicId": "org-wide-defaults",
    "type": "single",
    "question": {
      "en": "Account OWD is Public Read Only for employees. Partner users in the Experience Cloud site must see only the Accounts shared with them explicitly. What should the admin do?",
      "fr": "L’OWD Account est Public Read Only pour les employés. Les utilisateurs partenaires du site Experience Cloud ne doivent voir que les Accounts partagés explicitement avec eux. Que faire ?"
    },
    "options": [
      {
        "en": "Remove Read on Account from the partner profile",
        "fr": "Retirer Read sur Account du Profile partenaire"
      },
      {
        "en": "Create a sharing set for partner users",
        "fr": "Créer un sharing set pour les partenaires"
      },
      {
        "en": "Set the external org-wide default for Account to Private",
        "fr": "Mettre l’OWD externe d’Account à Private"
      },
      {
        "en": "Set the internal org-wide default for Account to Private",
        "fr": "Mettre l’OWD interne d’Account à Private"
      }
    ],
    "answer": 2,
    "explanation": {
      "en": "External org-wide defaults apply to external users. They can be more restrictive than the internal default, never more open.",
      "fr": "Les OWD externes s’appliquent aux utilisateurs externes. Ils peuvent être plus restrictifs que l’OWD interne, jamais plus ouverts."
    },
    "distractorExplanations": {
      "en": [
        "Partners would then see no Account at all, even the ones shared with them.",
        "Sharing sets grant access to external users. They don’t remove the broad internal access.",
        "",
        "Employees would lose the read access they need. Only external users must be restricted."
      ],
      "fr": [
        "Les partenaires ne verraient plus aucun Account, même ceux partagés avec eux.",
        "Les sharing sets accordent un accès aux externes. Ils ne retirent pas l’accès large interne.",
        "",
        "Les employés perdraient la lecture dont ils ont besoin. Seuls les externes doivent être restreints."
      ]
    }
  },
  {
    "id": "hard10-q09",
    "domain": "config",
    "lessonId": "lesson-02",
    "topicId": "sandboxes",
    "type": "multiple",
    "question": {
      "en": "The admin deploys a new custom object and its fields from a sandbox to production with a change set, for the first time. Which two statements are true? Choose 2.",
      "fr": "L’admin déploie pour la première fois un nouvel objet custom et ses champs d’une sandbox vers la production avec un change set. Quelles deux affirmations sont vraies ? Choisis 2."
    },
    "options": [
      {
        "en": "The change set can be sent to any org of the company, including another production org",
        "fr": "Le change set peut être envoyé à n’importe quelle org de l’entreprise, y compris une autre production"
      },
      {
        "en": "Records created in the sandbox are deployed with the object",
        "fr": "Les records créés dans la sandbox sont déployés avec l’objet"
      },
      {
        "en": "Production must allow inbound changes from that sandbox in Deployment Settings",
        "fr": "La production doit autoriser les changements entrants de cette sandbox dans Deployment Settings"
      },
      {
        "en": "A change set can’t delete or rename components in the target org",
        "fr": "Un change set ne peut pas supprimer ni renommer des composants dans l’org cible"
      },
      {
        "en": "A profile added to the change set replaces the whole production profile",
        "fr": "Un Profile ajouté au change set remplace tout le Profile en production"
      }
    ],
    "answer": [
      2,
      3
    ],
    "explanation": {
      "en": "The target org must authorize the deployment connection. Change sets add or update metadata between connected orgs; deletions are done manually or with other tools.",
      "fr": "L’org cible doit autoriser la connexion de déploiement. Les change sets ajoutent ou mettent à jour des métadonnées entre orgs connectées ; les suppressions se font à la main ou avec d’autres outils."
    },
    "distractorExplanations": {
      "en": [
        "Change sets only move between related orgs: a production org and its sandboxes.",
        "Change sets move metadata only. Data must be loaded separately.",
        "",
        "",
        "Profile settings in a change set only cover the components included in it."
      ],
      "fr": [
        "Les change sets ne circulent qu’entre orgs liées : une production et ses sandboxes.",
        "Les change sets ne déplacent que des métadonnées. Les données se chargent à part.",
        "",
        "",
        "Les paramètres de Profile d’un change set ne couvrent que les composants qu’il contient."
      ]
    }
  },
  {
    "id": "hard10-q10",
    "domain": "objects",
    "lessonId": "lesson-03",
    "topicId": "object-relationships",
    "type": "single",
    "question": {
      "en": "Students can enroll in many Courses and each Course has many Students. An enrollment must be deleted when its Student or its Course is deleted, and each Course needs a count of enrolled students. What should the admin build?",
      "fr": "Un étudiant peut suivre plusieurs Courses et chaque Course a plusieurs étudiants. Une inscription doit être supprimée avec son étudiant ou son cours, et chaque Course doit afficher le nombre d’inscrits. Que construire ?"
    },
    "options": [
      {
        "en": "An Enrollment object with two lookup relationships",
        "fr": "Un objet Enrollment avec deux relations lookup"
      },
      {
        "en": "An Enrollment object with two master-detail relationships",
        "fr": "Un objet Enrollment avec deux relations master-detail"
      },
      {
        "en": "A multi-select picklist of courses on Student",
        "fr": "Une multi-select picklist de cours sur Student"
      },
      {
        "en": "A lookup from Student to Course",
        "fr": "Un lookup de Student vers Course"
      }
    ],
    "answer": 1,
    "explanation": {
      "en": "A many-to-many relationship uses a junction object with two master-detail fields. Deleting either master deletes the junction records, and both masters can have roll-up summaries.",
      "fr": "Une relation plusieurs-à-plusieurs utilise un objet de jonction avec deux master-detail. Supprimer l’un des masters supprime les records de jonction, et les deux masters peuvent avoir des roll-up summaries."
    },
    "distractorExplanations": {
      "en": [
        "Lookups don’t delete the enrollment with its parent by default and don’t allow roll-up summaries.",
        "",
        "It is not a relationship: no deletion behavior and no count on Course.",
        "A single lookup lets a student have only one course."
      ],
      "fr": [
        "Les lookups ne suppriment pas l’inscription avec son parent par défaut et ne permettent pas de roll-up summary.",
        "",
        "Ce n’est pas une relation : pas de suppression liée et pas de comptage sur Course.",
        "Un seul lookup ne permet qu’un cours par étudiant."
      ]
    }
  },
  {
    "id": "hard10-q11",
    "domain": "objects",
    "lessonId": "lesson-03",
    "topicId": "fields-data-types",
    "type": "single",
    "question": {
      "en": "An integration writes values into the Region__c picklist. Values that are not in the list must be rejected in the UI and through the API, with the least maintenance when the list changes. What should the admin do?",
      "fr": "Une intégration écrit dans la picklist Region__c. Les valeurs absentes de la liste doivent être refusées dans l’interface et par l’API, avec le moins de maintenance quand la liste change. Que faire ?"
    },
    "options": [
      {
        "en": "Limit the values available in each record type",
        "fr": "Limiter les valeurs disponibles par record type"
      },
      {
        "en": "A validation rule that lists every allowed value with ISPICKVAL",
        "fr": "Une validation rule qui liste chaque valeur autorisée avec ISPICKVAL"
      },
      {
        "en": "Make the field required",
        "fr": "Rendre le champ obligatoire"
      },
      {
        "en": "Restrict the picklist to the values defined in its value set",
        "fr": "Restreindre la picklist aux valeurs définies dans son value set"
      }
    ],
    "answer": 3,
    "explanation": {
      "en": "A restricted picklist accepts only the values of its value set, whatever the source of the save.",
      "fr": "Une picklist restreinte n’accepte que les valeurs de son value set, quelle que soit la source de l’enregistrement."
    },
    "distractorExplanations": {
      "en": [
        "This only limits the choices shown in the UI. The API can still write other values.",
        "It works but must be edited each time a value is added, which is the maintenance to avoid.",
        "A required field must have a value, but any value is still accepted.",
        ""
      ],
      "fr": [
        "Cela limite seulement les choix affichés. L’API peut toujours écrire d’autres valeurs.",
        "Cela marche, mais il faut la modifier à chaque nouvelle valeur : c’est la maintenance à éviter.",
        "Un champ obligatoire doit avoir une valeur, mais n’importe quelle valeur reste acceptée.",
        ""
      ]
    }
  },
  {
    "id": "hard10-q12",
    "domain": "objects",
    "lessonId": "lesson-03",
    "topicId": "lightning-app-builder",
    "type": "single",
    "question": {
      "en": "On the Case record page, the “Approve Refund” action must appear only when Status is “Refund Requested” and only for users who have the Refund_Approver custom permission. What should the admin use?",
      "fr": "Sur la page d’un Case, l’action « Approve Refund » ne doit apparaître que si Status vaut « Refund Requested » et seulement pour les utilisateurs qui ont la custom permission Refund_Approver. Que faut-il utiliser ?"
    },
    "options": [
      {
        "en": "A record type per status, each with its own layout",
        "fr": "Un record type par statut, chacun avec son layout"
      },
      {
        "en": "A validation rule that blocks the action for other users",
        "fr": "Une validation rule qui bloque l’action pour les autres"
      },
      {
        "en": "The Mobile & Lightning Actions section of the page layout",
        "fr": "La section Mobile & Lightning Actions du page layout"
      },
      {
        "en": "Dynamic Actions with visibility filters",
        "fr": "Des Dynamic Actions avec filtres de visibilité"
      }
    ],
    "answer": 3,
    "explanation": {
      "en": "Dynamic Actions let the admin show or hide each action on a Lightning record page based on record fields, device or user permissions.",
      "fr": "Les Dynamic Actions permettent d’afficher ou masquer chaque action d’une page Lightning selon les champs du record, l’appareil ou les permissions de l’utilisateur."
    },
    "distractorExplanations": {
      "en": [
        "Record types do not change with Status and would not check the permission.",
        "The button would stay visible. The rule only fails when a record is saved.",
        "The page layout shows the same actions to everyone on that layout, with no conditions.",
        ""
      ],
      "fr": [
        "Les record types ne changent pas avec le Status et ne vérifient pas la permission.",
        "Le bouton resterait visible. La règle n’échoue qu’à l’enregistrement.",
        "Le page layout montre les mêmes actions à tous, sans condition.",
        ""
      ]
    }
  },
  {
    "id": "hard10-q13",
    "domain": "objects",
    "lessonId": "lesson-03",
    "topicId": "page-layouts",
    "type": "single",
    "question": {
      "en": "Reps want to create a Task from anywhere in Salesforce, including the Home page, without first opening a record. What should the admin create?",
      "fr": "Les commerciaux veulent créer une Task depuis n’importe où dans Salesforce, page d’accueil comprise, sans ouvrir de record. Que doit créer l’admin ?"
    },
    "options": [
      {
        "en": "A global action",
        "fr": "Une global action"
      },
      {
        "en": "A custom list view of Tasks",
        "fr": "Une list view personnalisée de Tasks"
      },
      {
        "en": "An object-specific action on Account",
        "fr": "Une action spécifique à l’objet Account"
      },
      {
        "en": "A record type for Task",
        "fr": "Un record type pour Task"
      }
    ],
    "answer": 0,
    "explanation": {
      "en": "Global actions are not tied to an object record. Added to the global publisher layout, they appear in the global actions menu everywhere, and in the mobile app.",
      "fr": "Les global actions ne dépendent d’aucun record. Ajoutées au global publisher layout, elles apparaissent partout dans le menu des actions globales, et dans l’app mobile."
    },
    "distractorExplanations": {
      "en": [
        "",
        "A list view shows existing Tasks; it is not available from every page.",
        "It is only available on Account records and creates Tasks related to that Account.",
        "Record types control picklists and layouts, not where users can create records."
      ],
      "fr": [
        "",
        "Une list view montre des Tasks existantes ; elle n’est pas disponible depuis chaque page.",
        "Elle n’est disponible que sur les Accounts et crée des Tasks liées à cet Account.",
        "Les record types contrôlent picklists et layouts, pas l’endroit où l’on crée des records."
      ]
    }
  },
  {
    "id": "hard10-q14",
    "domain": "objects",
    "lessonId": "lesson-03",
    "topicId": "fields-data-types",
    "type": "single",
    "question": {
      "en": "Each Invoice__c needs a sequential reference such as INV-00001. 5,000 invoices already exist and must also receive a number. What should the admin do?",
      "fr": "Chaque Invoice__c doit avoir une référence séquentielle comme INV-00001. 5 000 factures existent déjà et doivent aussi recevoir un numéro. Que faire ?"
    },
    "options": [
      {
        "en": "Create an Auto Number field with the format INV-{00000} and select the option to generate numbers for existing records",
        "fr": "Créer un champ Auto Number au format INV-{00000} et cocher l’option qui numérote les records existants"
      },
      {
        "en": "An Auto Number field, then a Data Loader update of the old invoices with typed numbers",
        "fr": "Un champ Auto Number, puis une mise à jour Data Loader des anciennes factures avec des numéros saisis"
      },
      {
        "en": "A formula field that counts the records created before",
        "fr": "Un champ formule qui compte les records créés avant"
      },
      {
        "en": "A text field filled by a flow that reads the last number and adds 1",
        "fr": "Un champ texte rempli par un flow qui lit le dernier numéro et ajoute 1"
      }
    ],
    "answer": 0,
    "explanation": {
      "en": "When creating an Auto Number field, the admin can tick “Generate Auto Number for existing records”, so old records also get numbers.",
      "fr": "En créant un champ Auto Number, l’admin peut cocher « Generate Auto Number for existing records » : les anciens records reçoivent aussi un numéro."
    },
    "distractorExplanations": {
      "en": [
        "",
        "Auto Number fields are read-only, so they can’t be updated by Data Loader.",
        "Formulas can’t count other records, and the result would change when records are deleted.",
        "It is complex and can give duplicates when records are saved at the same time."
      ],
      "fr": [
        "",
        "Les champs Auto Number sont en lecture seule : Data Loader ne peut pas les mettre à jour.",
        "Une formule ne peut pas compter d’autres records, et le résultat changerait après une suppression.",
        "C’est complexe et peut créer des doublons quand des records sont enregistrés en même temps."
      ]
    }
  },
  {
    "id": "hard10-q15",
    "domain": "objects",
    "lessonId": "lesson-03",
    "topicId": "object-relationships",
    "type": "single",
    "question": {
      "en": "On Case, users must be offered only the Contacts of the Case’s Account when they search the Contact field, and any other Contact must be rejected. What should the admin configure?",
      "fr": "Sur Case, la recherche du champ Contact doit proposer uniquement les Contacts de l’Account du Case, et tout autre Contact doit être refusé. Que configurer ?"
    },
    "options": [
      {
        "en": "An optional lookup filter on the Contact field",
        "fr": "Un lookup filter facultatif sur le champ Contact"
      },
      {
        "en": "A record type on Contact per Account",
        "fr": "Un record type sur Contact par Account"
      },
      {
        "en": "A required lookup filter on the Contact field",
        "fr": "Un lookup filter obligatoire sur le champ Contact"
      },
      {
        "en": "A validation rule comparing the Contact’s Account with the Case’s Account",
        "fr": "Une validation rule qui compare l’Account du Contact à celui du Case"
      }
    ],
    "answer": 2,
    "explanation": {
      "en": "A required lookup filter limits the records offered in the lookup and blocks saving a value that doesn’t meet its criteria.",
      "fr": "Un lookup filter obligatoire limite les records proposés et bloque l’enregistrement d’une valeur qui ne respecte pas ses critères."
    },
    "distractorExplanations": {
      "en": [
        "Users could remove the filter and pick any Contact.",
        "Record types don’t filter lookup searches and would be impossible to maintain per Account.",
        "",
        "It rejects wrong values on save, but the lookup search still offers every Contact."
      ],
      "fr": [
        "Les utilisateurs pourraient retirer le filtre et choisir n’importe quel Contact.",
        "Les record types ne filtrent pas les recherches de lookup et seraient ingérables par Account.",
        "",
        "Elle refuse les mauvaises valeurs à l’enregistrement, mais la recherche propose toujours tous les Contacts."
      ]
    }
  },
  {
    "id": "hard10-q16",
    "domain": "objects",
    "lessonId": "lesson-03",
    "topicId": "standard-custom-objects",
    "type": "single",
    "question": {
      "en": "Before deleting the custom field Legacy_Score__c, the admin wants to list the formulas, page layouts, flows and reports that reference it. What should the admin use?",
      "fr": "Avant de supprimer le champ Legacy_Score__c, l’admin veut lister les formules, page layouts, flows et rapports qui l’utilisent. Quel outil utiliser ?"
    },
    "options": [
      {
        "en": "Field history tracking on the field",
        "fr": "Le suivi d’historique sur le champ"
      },
      {
        "en": "Schema Builder",
        "fr": "Schema Builder"
      },
      {
        "en": "The “Where is this used?” button on the field",
        "fr": "Le bouton « Where is this used? » du champ"
      },
      {
        "en": "Setup Audit Trail",
        "fr": "Setup Audit Trail"
      }
    ],
    "answer": 2,
    "explanation": {
      "en": "“Where is this used?” lists the components that reference a custom field, so the admin can clean them up before deleting it.",
      "fr": "« Where is this used? » liste les composants qui référencent un champ custom, pour les nettoyer avant de le supprimer."
    },
    "distractorExplanations": {
      "en": [
        "It records value changes on records, not metadata references.",
        "It shows objects and relationships, not the formulas or flows that use a field.",
        "",
        "It shows changes made in Setup, not where a field is referenced."
      ],
      "fr": [
        "Il enregistre les changements de valeur, pas les références dans les métadonnées.",
        "Il montre objets et relations, pas les formules ou flows qui utilisent un champ.",
        "",
        "Il montre les modifications du Setup, pas où un champ est utilisé."
      ]
    }
  },
  {
    "id": "hard10-q17",
    "domain": "objects",
    "lessonId": "lesson-03",
    "topicId": "record-types-processes",
    "type": "multiple",
    "question": {
      "en": "A user’s profile is assigned two Case record types: “Hardware” (default) and “Software”. Which two statements are true? Choose 2.",
      "fr": "Le Profile d’un utilisateur a deux record types de Case : « Hardware » (par défaut) et « Software ». Quelles deux affirmations sont vraies ? Choisis 2."
    },
    "options": [
      {
        "en": "The user can be asked to choose a record type when creating a Case",
        "fr": "L’utilisateur peut devoir choisir un record type en créant un Case"
      },
      {
        "en": "Each record type can have its own field-level security",
        "fr": "Chaque record type peut avoir sa propre field-level security"
      },
      {
        "en": "The user can create only Hardware Cases because it is the default",
        "fr": "L’utilisateur ne peut créer que des Cases Hardware car c’est le défaut"
      },
      {
        "en": "Record types decide who can see the Cases",
        "fr": "Les record types décident qui peut voir les Cases"
      },
      {
        "en": "Each record type can offer different values for the same picklist",
        "fr": "Chaque record type peut proposer des valeurs différentes pour la même picklist"
      }
    ],
    "answer": [
      0,
      4
    ],
    "explanation": {
      "en": "With several record types assigned, users pick one at creation (unless they skip the selection). Record types drive picklist values, page layouts and business processes.",
      "fr": "Avec plusieurs record types attribués, l’utilisateur en choisit un à la création (sauf s’il saute ce choix). Les record types pilotent valeurs de picklist, page layouts et business processes."
    },
    "distractorExplanations": {
      "en": [
        "",
        "Field-level security is set on profiles and permission sets, not on record types.",
        "The default is only preselected. Any assigned record type can be chosen.",
        "Visibility comes from the sharing model. Record types shape the UI and processes.",
        ""
      ],
      "fr": [
        "",
        "La field-level security se règle sur les Profiles et permission sets, pas sur les record types.",
        "Le défaut est seulement présélectionné. Tout record type attribué peut être choisi.",
        "La visibilité vient du modèle de partage. Les record types façonnent l’interface et les processus.",
        ""
      ]
    }
  },
  {
    "id": "hard10-q18",
    "domain": "objects",
    "lessonId": "lesson-03",
    "topicId": "fields-data-types",
    "type": "multiple",
    "question": {
      "en": "The admin enables field history tracking on Opportunity. Which two statements are true? Choose 2.",
      "fr": "L’admin active le suivi d’historique des champs sur Opportunity. Quelles deux affirmations sont vraies ? Choisis 2."
    },
    "options": [
      {
        "en": "Formula fields can be tracked like other fields",
        "fr": "Les champs formule peuvent être suivis comme les autres"
      },
      {
        "en": "A Long Text Area change shows its old and new values",
        "fr": "Un changement de Long Text Area montre l’ancienne et la nouvelle valeur"
      },
      {
        "en": "Up to 20 fields can be tracked on the object without Field Audit Trail",
        "fr": "Jusqu’à 20 champs peuvent être suivis sur l’objet sans Field Audit Trail"
      },
      {
        "en": "History is kept forever and shown in the related list",
        "fr": "L’historique est conservé indéfiniment et affiché dans la related list"
      },
      {
        "en": "Changes made before tracking was enabled don’t appear in the history",
        "fr": "Les changements faits avant l’activation n’apparaissent pas dans l’historique"
      }
    ],
    "answer": [
      2,
      4
    ],
    "explanation": {
      "en": "Field history tracks up to 20 fields per object from the moment it is enabled. Data is kept 18 months in the UI and 24 months through the API.",
      "fr": "Le suivi d’historique couvre jusqu’à 20 champs par objet à partir de son activation. Les données restent 18 mois dans l’interface et 24 mois par API."
    },
    "distractorExplanations": {
      "en": [
        "Formula and roll-up fields are calculated and can’t be tracked.",
        "For long text fields, the history only records that the field was edited.",
        "",
        "Standard history is shown for 18 months (24 months through the API) unless Field Audit Trail is bought.",
        ""
      ],
      "fr": [
        "Les champs formule et roll-up sont calculés et ne peuvent pas être suivis.",
        "Pour les champs texte longs, l’historique note seulement que le champ a été modifié.",
        "",
        "L’historique standard est visible 18 mois (24 mois par API), sauf avec Field Audit Trail.",
        ""
      ]
    }
  },
  {
    "id": "hard10-q19",
    "domain": "sales",
    "lessonId": "lesson-04",
    "topicId": "lead-management",
    "type": "single",
    "question": {
      "en": "Visitors who fill the Web-to-Lead form must immediately receive an email whose content depends on the product they selected in the form. What should the admin configure?",
      "fr": "Les visiteurs qui remplissent le formulaire Web-to-Lead doivent recevoir immédiatement un email dont le contenu dépend du produit choisi. Que configurer ?"
    },
    "options": [
      {
        "en": "A lead auto-response rule with one entry per product",
        "fr": "Une lead auto-response rule avec une entrée par produit"
      },
      {
        "en": "The default response template of Web-to-Lead settings",
        "fr": "Le modèle de réponse par défaut des paramètres Web-to-Lead"
      },
      {
        "en": "A lead assignment rule with one entry per product",
        "fr": "Une lead assignment rule avec une entrée par produit"
      },
      {
        "en": "A campaign member status per product",
        "fr": "Un statut de membre de campagne par produit"
      }
    ],
    "answer": 0,
    "explanation": {
      "en": "Auto-response rules evaluate entries in order and send the template of the first matching entry to the lead who submitted the form.",
      "fr": "Les auto-response rules évaluent les entrées dans l’ordre et envoient au prospect le modèle de la première entrée qui correspond."
    },
    "distractorExplanations": {
      "en": [
        "",
        "It sends one template to everyone. It can’t vary by product.",
        "Assignment rules choose the owner. Their email notifies the owner, not the visitor.",
        "Member statuses track responses. They don’t send emails."
      ],
      "fr": [
        "",
        "Il envoie un seul modèle à tous. Il ne varie pas selon le produit.",
        "Les assignment rules choisissent le propriétaire. Leur email prévient le propriétaire, pas le visiteur.",
        "Les statuts de membre suivent les réponses. Ils n’envoient pas d’email."
      ]
    }
  },
  {
    "id": "hard10-q20",
    "domain": "sales",
    "lessonId": "lesson-04",
    "topicId": "opportunity-management",
    "type": "single",
    "question": {
      "en": "On each Opportunity, reps must record which Contacts are the decision maker and the economic buyer, and reports must list them. What should the admin use?",
      "fr": "Sur chaque Opportunity, les commerciaux doivent indiquer quels Contacts sont le décideur et l’acheteur économique, et les rapports doivent les lister. Que faut-il utiliser ?"
    },
    "options": [
      {
        "en": "Opportunity Contact Roles",
        "fr": "Les Opportunity Contact Roles"
      },
      {
        "en": "The Opportunity Team",
        "fr": "L’Opportunity Team"
      },
      {
        "en": "Two Contact lookup fields on Opportunity",
        "fr": "Deux champs lookup Contact sur Opportunity"
      },
      {
        "en": "Roles on the Account Contact Relationship",
        "fr": "Les rôles de l’Account Contact Relationship"
      }
    ],
    "answer": 0,
    "explanation": {
      "en": "Opportunity Contact Roles link several Contacts to an Opportunity, each with a role and an optional primary flag, and they are reportable.",
      "fr": "Les Opportunity Contact Roles relient plusieurs Contacts à une Opportunity, chacun avec un rôle et un indicateur principal facultatif, et sont utilisables en rapport."
    },
    "distractorExplanations": {
      "en": [
        "",
        "Teams hold internal users, not customer Contacts.",
        "One field per role is rigid and allows only one Contact per role.",
        "They describe the Contact’s role on the Account in general, not on each deal."
      ],
      "fr": [
        "",
        "Les équipes contiennent des utilisateurs internes, pas des Contacts clients.",
        "Un champ par rôle est rigide et n’autorise qu’un Contact par rôle.",
        "Ils décrivent le rôle du Contact sur l’Account en général, pas sur chaque affaire."
      ]
    }
  },
  {
    "id": "hard10-q21",
    "domain": "sales",
    "lessonId": "lesson-04",
    "topicId": "opportunity-management",
    "type": "multiple",
    "question": {
      "en": "A B2B company starts selling to individual consumers and considers Person Accounts. Which two statements are true? Choose 2.",
      "fr": "Une entreprise B2B commence à vendre à des particuliers et envisage les Person Accounts. Quelles deux affirmations sont vraies ? Choisis 2."
    },
    "options": [
      {
        "en": "Person Accounts don’t appear in Account reports",
        "fr": "Les Person Accounts n’apparaissent pas dans les rapports Account"
      },
      {
        "en": "Once enabled, Person Accounts can’t be disabled",
        "fr": "Une fois activés, les Person Accounts ne peuvent plus être désactivés"
      },
      {
        "en": "A Person Account can be linked to a Business Account as its parent Contact",
        "fr": "Un Person Account peut être rattaché à un Business Account comme son Contact parent"
      },
      {
        "en": "A Person Account is an Account that also holds Contact fields",
        "fr": "Un Person Account est un Account qui porte aussi les champs du Contact"
      },
      {
        "en": "Business Accounts and Person Accounts can’t coexist in one org",
        "fr": "Business Accounts et Person Accounts ne peuvent pas coexister dans une org"
      }
    ],
    "answer": [
      1,
      3
    ],
    "explanation": {
      "en": "Enabling Person Accounts is permanent. A Person Account combines Account and Contact fields in one record, alongside Business Accounts.",
      "fr": "L’activation des Person Accounts est définitive. Un Person Account combine champs Account et Contact dans un seul record, à côté des Business Accounts."
    },
    "distractorExplanations": {
      "en": [
        "They appear in Account reports and can also be reported with Contact fields.",
        "",
        "A Person Account has no parent Account in that sense. It can only be related through Contacts to Multiple Accounts.",
        "",
        "Both types coexist, separated by record types."
      ],
      "fr": [
        "Ils apparaissent dans les rapports Account et peuvent aussi être analysés avec les champs Contact.",
        "",
        "Un Person Account n’a pas d’Account parent en ce sens. On peut seulement le relier via Contacts to Multiple Accounts.",
        "",
        "Les deux coexistent, séparés par des record types."
      ]
    }
  },
  {
    "id": "hard10-q22",
    "domain": "sales",
    "lessonId": "lesson-04",
    "topicId": "sales-productivity",
    "type": "single",
    "question": {
      "en": "A 12-month subscription product must spread its revenue over the 12 months on the Opportunity, so monthly revenue can be reported. What should the admin use?",
      "fr": "Un abonnement de 12 mois doit répartir son chiffre d’affaires sur les 12 mois de l’Opportunity, pour analyser le revenu mensuel. Que faut-il utiliser ?"
    },
    "options": [
      {
        "en": "A Quantity of 12 on the Opportunity product",
        "fr": "Une Quantity de 12 sur le produit de l’Opportunity"
      },
      {
        "en": "Revenue schedules on the product",
        "fr": "Des revenue schedules sur le produit"
      },
      {
        "en": "Twelve Opportunities, one per month",
        "fr": "Douze Opportunities, une par mois"
      },
      {
        "en": "Opportunity Splits",
        "fr": "Les Opportunity Splits"
      }
    ],
    "answer": 1,
    "explanation": {
      "en": "Product schedules (quantity or revenue) break an Opportunity product into installments with dates, which reports can group by month.",
      "fr": "Les product schedules (quantité ou revenu) découpent un produit d’Opportunity en échéances datées, que les rapports regroupent par mois."
    },
    "distractorExplanations": {
      "en": [
        "Quantity multiplies the price; it doesn’t place revenue on dates.",
        "",
        "This inflates the pipeline and the number of deals.",
        "Splits share credit between team members, not across months."
      ],
      "fr": [
        "La Quantity multiplie le prix ; elle ne place pas le revenu dans le temps.",
        "",
        "Cela gonfle le pipeline et le nombre d’affaires.",
        "Les splits partagent le crédit entre membres d’équipe, pas entre mois."
      ]
    }
  },
  {
    "id": "hard10-q23",
    "domain": "sales",
    "lessonId": "lesson-04",
    "topicId": "sales-productivity",
    "type": "single",
    "question": {
      "en": "Accounts must be assigned automatically to sales territories by billing postal code. A rep can belong to several territories and must get access to the Accounts in each of them. What should the admin use?",
      "fr": "Les Accounts doivent être affectés automatiquement à des territoires selon leur code postal de facturation. Un commercial peut appartenir à plusieurs territoires et doit accéder aux Accounts de chacun. Que faut-il utiliser ?"
    },
    "options": [
      {
        "en": "Criteria-based sharing rules on postal code",
        "fr": "Des sharing rules sur critères de code postal"
      },
      {
        "en": "Enterprise Territory Management",
        "fr": "Enterprise Territory Management"
      },
      {
        "en": "Account Teams on each Account",
        "fr": "Des Account Teams sur chaque Account"
      },
      {
        "en": "Lead assignment rules",
        "fr": "Des lead assignment rules"
      }
    ],
    "answer": 1,
    "explanation": {
      "en": "Enterprise Territory Management assigns Accounts to territories with rules, lets users belong to several territories and grants access to the Accounts of each.",
      "fr": "Enterprise Territory Management affecte les Accounts aux territoires par règles, permet d’être dans plusieurs territoires et donne accès aux Accounts de chacun."
    },
    "distractorExplanations": {
      "en": [
        "They grant access but build no territory model, and a rule is needed per group of codes.",
        "",
        "Teams are maintained by hand, Account by Account.",
        "They assign Leads, not Accounts, and give no ongoing access model."
      ],
      "fr": [
        "Elles donnent l’accès mais ne créent aucun modèle de territoires, et il faut une règle par groupe de codes.",
        "",
        "Les équipes se gèrent à la main, Account par Account.",
        "Elles affectent des Leads, pas des Accounts, et ne fournissent pas de modèle d’accès durable."
      ]
    }
  },
  {
    "id": "hard10-q24",
    "domain": "sales",
    "lessonId": "lesson-04",
    "topicId": "opportunity-management",
    "type": "multiple",
    "question": {
      "en": "Which two statements about Account Teams are true? Choose 2.",
      "fr": "Quelles deux affirmations sur les Account Teams sont vraies ? Choisis 2."
    },
    "options": [
      {
        "en": "Each member can get Read or Read/Write access to the Account and its related Opportunities and Cases",
        "fr": "Chaque membre peut recevoir un accès Read ou Read/Write à l’Account et à ses Opportunities et Cases"
      },
      {
        "en": "Team members become co-owners of the Account",
        "fr": "Les membres deviennent copropriétaires de l’Account"
      },
      {
        "en": "A user can define a default account team that is added to Accounts they own",
        "fr": "Un utilisateur peut définir une équipe par défaut ajoutée aux Accounts qu’il possède"
      },
      {
        "en": "Account Teams work only when the Account OWD is Public Read/Write",
        "fr": "Les Account Teams ne marchent que si l’OWD Account est Public Read/Write"
      },
      {
        "en": "Contacts of the customer can be added as team members",
        "fr": "Les Contacts du client peuvent être membres de l’équipe"
      }
    ],
    "answer": [
      0,
      2
    ],
    "explanation": {
      "en": "Account Teams give users a role and an access level on an Account and its related records. Default account teams speed up their creation.",
      "fr": "Les Account Teams donnent aux utilisateurs un rôle et un niveau d’accès sur un Account et ses records liés. Les équipes par défaut accélèrent leur création."
    },
    "distractorExplanations": {
      "en": [
        "",
        "An Account has one owner. Members only receive access.",
        "",
        "Teams are useful precisely when the OWD is Private, to open access.",
        "Team members are Salesforce users, not Contacts."
      ],
      "fr": [
        "",
        "Un Account a un seul propriétaire. Les membres reçoivent seulement un accès.",
        "",
        "Les équipes servent justement quand l’OWD est Private, pour ouvrir l’accès.",
        "Les membres sont des utilisateurs Salesforce, pas des Contacts."
      ]
    }
  },
  {
    "id": "hard10-q25",
    "domain": "service",
    "lessonId": "lesson-04",
    "topicId": "case-management",
    "type": "single",
    "question": {
      "en": "For complex Cases, the agent must add an engineer with Read/Write access and a product manager with Read Only access, using predefined combinations. What should the admin configure?",
      "fr": "Pour les Cases complexes, l’agent doit ajouter un ingénieur en Read/Write et un chef produit en Read Only, avec des combinaisons prédéfinies. Que configurer ?"
    },
    "options": [
      {
        "en": "A queue per product",
        "fr": "Une file par produit"
      },
      {
        "en": "Case Teams with predefined teams",
        "fr": "Des Case Teams avec équipes prédéfinies"
      },
      {
        "en": "Omni-Channel skills",
        "fr": "Les skills Omni-Channel"
      },
      {
        "en": "Manual sharing on each Case",
        "fr": "Le partage manuel sur chaque Case"
      }
    ],
    "answer": 1,
    "explanation": {
      "en": "Case team roles define an access level; predefined case teams add several members at once to a Case.",
      "fr": "Les rôles de Case Team définissent un niveau d’accès ; les équipes prédéfinies ajoutent plusieurs membres d’un coup à un Case."
    },
    "distractorExplanations": {
      "en": [
        "Queues hold ownership of Cases. They don’t give extra people access with roles.",
        "",
        "Skills route work to one agent. They don’t share a Case with several people.",
        "It works user by user, with no roles and no predefined combinations."
      ],
      "fr": [
        "Les files portent la propriété des Cases. Elles ne donnent pas d’accès à d’autres personnes avec des rôles.",
        "",
        "Les skills routent le travail vers un agent. Elles ne partagent pas un Case avec plusieurs personnes.",
        "Il fonctionne utilisateur par utilisateur, sans rôle ni combinaison prédéfinie."
      ]
    }
  },
  {
    "id": "hard10-q26",
    "domain": "service",
    "lessonId": "lesson-04",
    "topicId": "case-management",
    "type": "single",
    "question": {
      "en": "A network outage generates 300 Cases from different customers. Agents must manage them together under one master record while keeping each customer’s Case. What should the admin recommend?",
      "fr": "Une panne réseau génère 300 Cases de clients différents. Les agents doivent les gérer ensemble sous un record maître, en gardant le Case de chaque client. Que recommander ?"
    },
    "options": [
      {
        "en": "Link them to a master Case through the Parent Case field",
        "fr": "Les relier à un Case maître avec le champ Parent Case"
      },
      {
        "en": "Attach a Knowledge article to each Case",
        "fr": "Joindre un article Knowledge à chaque Case"
      },
      {
        "en": "Add all agents to a Case Team",
        "fr": "Ajouter tous les agents à une Case Team"
      },
      {
        "en": "Merge the Cases into one",
        "fr": "Fusionner les Cases en un seul"
      }
    ],
    "answer": 0,
    "explanation": {
      "en": "The Parent Case lookup builds a case hierarchy: child Cases stay separate for each customer while agents follow them from the parent.",
      "fr": "Le lookup Parent Case crée une hiérarchie : les Cases enfants restent distincts par client et les agents les suivent depuis le parent."
    },
    "distractorExplanations": {
      "en": [
        "",
        "Articles help solve Cases but don’t create a hierarchy to manage them together.",
        "A team shares one Case. It doesn’t group 300 Cases.",
        "Merging removes the individual Cases (and works on a few at a time)."
      ],
      "fr": [
        "",
        "Les articles aident à résoudre mais ne créent pas de hiérarchie pour gérer ensemble.",
        "Une équipe partage un Case. Elle ne regroupe pas 300 Cases.",
        "La fusion supprime les Cases individuels (et ne traite que quelques Cases à la fois)."
      ]
    }
  },
  {
    "id": "hard10-q27",
    "domain": "service",
    "lessonId": "lesson-04",
    "topicId": "service-automation",
    "type": "multiple",
    "question": {
      "en": "The admin configures case escalation rules. Which two statements are true? Choose 2.",
      "fr": "L’admin configure des escalation rules de Case. Quelles deux affirmations sont vraies ? Choisis 2."
    },
    "options": [
      {
        "en": "A Case can match several entries and the actions of all of them run",
        "fr": "Un Case peut correspondre à plusieurs entrées et toutes leurs actions s’exécutent"
      },
      {
        "en": "Only one escalation rule can be active at a time",
        "fr": "Une seule escalation rule peut être active à la fois"
      },
      {
        "en": "Escalation actions can only reassign Cases, not send notifications",
        "fr": "Les actions d’escalade peuvent seulement réaffecter, pas notifier"
      },
      {
        "en": "Escalation times always count calendar hours",
        "fr": "Les délais d’escalade comptent toujours en heures calendaires"
      },
      {
        "en": "Rule entries are evaluated in order and the first matching entry applies",
        "fr": "Les entrées sont évaluées dans l’ordre et la première qui correspond s’applique"
      }
    ],
    "answer": [
      1,
      4
    ],
    "explanation": {
      "en": "Like assignment rules, only one escalation rule is active; its entries are ordered and the first match defines the escalation actions.",
      "fr": "Comme pour l’affectation, une seule escalation rule est active ; ses entrées sont ordonnées et la première qui correspond définit les actions."
    },
    "distractorExplanations": {
      "en": [
        "Evaluation stops at the first matching entry.",
        "",
        "An escalation action can reassign and notify users.",
        "Entries can use business hours so nights and weekends are not counted.",
        ""
      ],
      "fr": [
        "L’évaluation s’arrête à la première entrée qui correspond.",
        "",
        "Une action d’escalade peut réaffecter et prévenir des utilisateurs.",
        "Les entrées peuvent utiliser des business hours pour ne pas compter nuits et week-ends.",
        ""
      ]
    }
  },
  {
    "id": "hard10-q28",
    "domain": "service",
    "lessonId": "lesson-04",
    "topicId": "case-management",
    "type": "single",
    "question": {
      "en": "Customer users with a high-volume Customer Community license must see all Cases of their own Account in the help center. Which feature grants this access?",
      "fr": "Des clients avec une licence Customer Community haut volume doivent voir tous les Cases de leur Account dans le centre d’aide. Quelle fonctionnalité donne cet accès ?"
    },
    "options": [
      {
        "en": "Account Teams",
        "fr": "Les Account Teams"
      },
      {
        "en": "A criteria-based sharing rule",
        "fr": "Une sharing rule sur critères"
      },
      {
        "en": "A sharing set",
        "fr": "Un sharing set"
      },
      {
        "en": "The role hierarchy",
        "fr": "La hiérarchie des rôles"
      }
    ],
    "answer": 2,
    "explanation": {
      "en": "Sharing sets grant high-volume external users access to records related to their Account or Contact, such as all Cases of their Account.",
      "fr": "Les sharing sets donnent aux externes haut volume un accès aux records liés à leur Account ou Contact, comme tous les Cases de leur Account."
    },
    "distractorExplanations": {
      "en": [
        "They are for internal users working on Accounts, not for customer users.",
        "High-volume users can’t be included in sharing rules.",
        "",
        "High-volume users have no role, so the hierarchy gives them nothing."
      ],
      "fr": [
        "Elles servent aux utilisateurs internes, pas aux clients.",
        "Les utilisateurs haut volume ne peuvent pas être inclus dans des sharing rules.",
        "",
        "Les utilisateurs haut volume n’ont pas de rôle : la hiérarchie ne leur donne rien."
      ]
    }
  },
  {
    "id": "hard10-q29",
    "domain": "service",
    "lessonId": "lesson-04",
    "topicId": "case-management",
    "type": "single",
    "question": {
      "en": "With Lightning Knowledge, “FAQ” articles need Question and Answer fields, while “Troubleshooting” articles need Symptoms, Cause and Steps fields. What should the admin configure?",
      "fr": "Avec Lightning Knowledge, les articles « FAQ » ont besoin de champs Question et Réponse, et les articles « Dépannage » de champs Symptômes, Cause et Étapes. Que configurer ?"
    },
    "options": [
      {
        "en": "Knowledge record types with their own layouts",
        "fr": "Des record types Knowledge avec leurs layouts"
      },
      {
        "en": "Data categories for each kind of article",
        "fr": "Des data categories par type d’article"
      },
      {
        "en": "Two custom objects, one per article format",
        "fr": "Deux objets custom, un par format d’article"
      },
      {
        "en": "Article types with their own fields",
        "fr": "Des article types avec leurs champs"
      }
    ],
    "answer": 0,
    "explanation": {
      "en": "In Lightning Knowledge all articles share one object; record types and page layouts give each kind of article its own fields.",
      "fr": "Dans Lightning Knowledge, tous les articles partagent un objet ; record types et page layouts donnent à chaque type d’article ses champs."
    },
    "distractorExplanations": {
      "en": [
        "",
        "They classify articles and control visibility, not which fields an article has.",
        "They would lose versioning, publishing and search of Knowledge.",
        "Article types belong to Classic Knowledge. Lightning Knowledge uses record types."
      ],
      "fr": [
        "",
        "Elles classent les articles et gèrent la visibilité, pas les champs d’un article.",
        "Ils perdraient versions, publication et recherche de Knowledge.",
        "Les article types appartiennent à Knowledge Classic. Lightning Knowledge utilise des record types."
      ]
    }
  },
  {
    "id": "hard10-q30",
    "domain": "service",
    "lessonId": "lesson-04",
    "topicId": "case-management",
    "type": "single",
    "question": {
      "en": "Agents must see which products each customer owns, with serial number and install date, and link Cases to them. What should the admin use?",
      "fr": "Les agents doivent voir les produits que possède chaque client, avec numéro de série et date d’installation, et y relier les Cases. Que faut-il utiliser ?"
    },
    "options": [
      {
        "en": "Entitlements",
        "fr": "Les Entitlements"
      },
      {
        "en": "Opportunity Products",
        "fr": "Les Opportunity Products"
      },
      {
        "en": "Products",
        "fr": "Les Products"
      },
      {
        "en": "Assets",
        "fr": "Les Assets"
      }
    ],
    "answer": 3,
    "explanation": {
      "en": "An Asset is a specific product owned by a customer, with fields such as serial number and install date. Cases have an Asset lookup.",
      "fr": "Un Asset est un produit précis possédé par un client, avec numéro de série et date d’installation. Les Cases ont un lookup Asset."
    },
    "distractorExplanations": {
      "en": [
        "Entitlements define support terms. They can refer to an Asset but don’t replace it.",
        "They record what was sold in a deal, not the units a customer owns.",
        "Products are the catalog. They are not tied to a customer or a serial number.",
        ""
      ],
      "fr": [
        "Les Entitlements définissent les conditions de support. Ils peuvent viser un Asset mais ne le remplacent pas.",
        "Ils décrivent ce qui a été vendu dans une affaire, pas les unités possédées par le client.",
        "Les Products sont le catalogue. Ils ne sont liés ni à un client ni à un numéro de série.",
        ""
      ]
    }
  },
  {
    "id": "hard10-q31",
    "domain": "productivity",
    "lessonId": "lesson-05",
    "topicId": "activities",
    "type": "single",
    "question": {
      "en": "Reps want a Task that repeats every Monday, but the Repeat option is missing when they create Tasks. What should the admin do?",
      "fr": "Les commerciaux veulent une Task répétée chaque lundi, mais l’option de répétition n’apparaît pas à la création. Que doit faire l’admin ?"
    },
    "options": [
      {
        "en": "Use a recurring Event instead",
        "fr": "Utiliser un Event récurrent à la place"
      },
      {
        "en": "Create a Task record type with a Repeat field",
        "fr": "Créer un record type de Task avec un champ Répétition"
      },
      {
        "en": "Build a scheduled flow that creates the Task each Monday",
        "fr": "Créer un flow planifié qui crée la Task chaque lundi"
      },
      {
        "en": "Enable the creation of recurring tasks in Activity Settings",
        "fr": "Activer la création de tâches récurrentes dans Activity Settings"
      }
    ],
    "answer": 3,
    "explanation": {
      "en": "Recurring tasks are off by default. Once enabled in Activity Settings, users can set a repeat pattern when creating a Task.",
      "fr": "Les tâches récurrentes sont désactivées par défaut. Activées dans Activity Settings, l’utilisateur choisit une répétition à la création."
    },
    "distractorExplanations": {
      "en": [
        "An Event is a calendar meeting, not a to-do with a status.",
        "A field alone doesn’t create the next occurrences.",
        "It works, but it is heavy for a built-in option users can manage themselves.",
        ""
      ],
      "fr": [
        "Un Event est un rendez-vous d’agenda, pas une tâche avec un statut.",
        "Un champ seul ne crée pas les occurrences suivantes.",
        "Cela marche, mais c’est lourd pour une option native que les utilisateurs gèrent seuls.",
        ""
      ]
    }
  },
  {
    "id": "hard10-q32",
    "domain": "productivity",
    "lessonId": "lesson-05",
    "topicId": "activities",
    "type": "single",
    "question": {
      "en": "Reps write to customers from their own mail client. They want to log selected emails on matching Salesforce records by adding an address in Bcc, without installing anything. What should the admin enable?",
      "fr": "Les commerciaux écrivent aux clients depuis leur messagerie. Ils veulent enregistrer certains emails sur les records Salesforce correspondants en ajoutant une adresse en Cci, sans rien installer. Que doit activer l’admin ?"
    },
    "options": [
      {
        "en": "The Outlook integration",
        "fr": "L’intégration Outlook"
      },
      {
        "en": "Einstein Activity Capture",
        "fr": "Einstein Activity Capture"
      },
      {
        "en": "Email-to-Case",
        "fr": "Email-to-Case"
      },
      {
        "en": "Email to Salesforce",
        "fr": "Email to Salesforce"
      }
    ],
    "answer": 3,
    "explanation": {
      "en": "Email to Salesforce gives each user a personal address. Emails sent in Bcc to it are logged as activities on matching records.",
      "fr": "Email to Salesforce donne à chaque utilisateur une adresse personnelle. Les emails envoyés en Cci sont enregistrés comme activités sur les records correspondants."
    },
    "distractorExplanations": {
      "en": [
        "It requires adding the Salesforce add-in to Outlook, and does not work by Bcc.",
        "It syncs emails automatically after connecting the mailbox. It doesn’t rely on a Bcc address.",
        "It creates Cases from incoming emails; it doesn’t log a rep’s sent emails.",
        ""
      ],
      "fr": [
        "Elle demande d’ajouter le complément Salesforce à Outlook, et ne fonctionne pas par Cci.",
        "Il synchronise automatiquement après connexion de la boîte. Il ne repose pas sur une adresse en Cci.",
        "Il crée des Cases à partir d’emails reçus ; il n’enregistre pas les envois des commerciaux.",
        ""
      ]
    }
  },
  {
    "id": "hard10-q33",
    "domain": "productivity",
    "lessonId": "lesson-05",
    "topicId": "chatter",
    "type": "single",
    "question": {
      "en": "200 employees only need Chatter, files and people profiles, with no access to CRM records. Which license is the lowest-cost fit?",
      "fr": "200 employés ont seulement besoin de Chatter, des fichiers et des profils, sans accès aux records CRM. Quelle licence coûte le moins ?"
    },
    "options": [
      {
        "en": "Chatter Free",
        "fr": "Chatter Free"
      },
      {
        "en": "Chatter External",
        "fr": "Chatter External"
      },
      {
        "en": "Salesforce Platform",
        "fr": "Salesforce Platform"
      },
      {
        "en": "Identity Only",
        "fr": "Identity Only"
      }
    ],
    "answer": 0,
    "explanation": {
      "en": "Chatter Free is meant for internal users who need Chatter, files and profiles but no CRM data.",
      "fr": "Chatter Free vise les utilisateurs internes qui ont besoin de Chatter, des fichiers et des profils, sans données CRM."
    },
    "distractorExplanations": {
      "en": [
        "",
        "It is for people outside the company, such as customers invited to groups.",
        "It gives access to custom apps and core objects, which these users don’t need.",
        "It covers single sign-on and identity services, not Chatter collaboration."
      ],
      "fr": [
        "",
        "Elle sert aux personnes extérieures à l’entreprise, comme des clients invités dans des groupes.",
        "Elle donne accès aux apps custom et aux objets de base, inutiles ici.",
        "Elle couvre l’authentification unique, pas la collaboration Chatter."
      ]
    }
  },
  {
    "id": "hard10-q34",
    "domain": "productivity",
    "lessonId": "lesson-05",
    "topicId": "slack",
    "type": "single",
    "question": {
      "en": "The account team wants to work with a partner company in a shared Slack channel, while each company stays in its own Slack workspace. What should they use?",
      "fr": "L’équipe commerciale veut travailler avec une entreprise partenaire dans un canal Slack partagé, chaque entreprise restant dans son propre workspace. Que faut-il utiliser ?"
    },
    "options": [
      {
        "en": "Slack Connect",
        "fr": "Slack Connect"
      },
      {
        "en": "A partner Experience Cloud site",
        "fr": "Un site partenaire Experience Cloud"
      },
      {
        "en": "Invite the partners as guests in the company workspace",
        "fr": "Inviter les partenaires comme invités dans le workspace de l’entreprise"
      },
      {
        "en": "A Chatter group that allows customers",
        "fr": "Un groupe Chatter ouvert aux clients"
      }
    ],
    "answer": 0,
    "explanation": {
      "en": "Slack Connect links channels between separate organizations, each keeping its own workspace, settings and data controls.",
      "fr": "Slack Connect relie des canaux entre organisations distinctes, chacune gardant son workspace, ses réglages et ses contrôles de données."
    },
    "distractorExplanations": {
      "en": [
        "",
        "It is a Salesforce portal, not a shared Slack channel.",
        "Guests join your workspace, which is what the partner wants to avoid.",
        "This stays in Salesforce Chatter, not in Slack."
      ],
      "fr": [
        "",
        "C’est un portail Salesforce, pas un canal Slack partagé.",
        "Les invités rejoignent votre workspace, ce que le partenaire veut éviter.",
        "Cela reste dans Chatter, pas dans Slack."
      ]
    }
  },
  {
    "id": "hard10-q35",
    "domain": "productivity",
    "lessonId": "lesson-05",
    "topicId": "appexchange",
    "type": "single",
    "question": {
      "en": "A managed package with per-user licenses is installed. 30 users get a license error when opening its app, while 10 others use it without problem. What should the admin do?",
      "fr": "Un managed package avec licences par utilisateur est installé. 30 utilisateurs ont une erreur de licence en ouvrant son app, 10 autres l’utilisent sans problème. Que faire ?"
    },
    "options": [
      {
        "en": "Assign them a package license",
        "fr": "Leur attribuer une licence du package"
      },
      {
        "en": "Assign them the package’s permission set only",
        "fr": "Leur attribuer uniquement le permission set du package"
      },
      {
        "en": "Reinstall the package for all users",
        "fr": "Réinstaller le package pour tous les utilisateurs"
      },
      {
        "en": "Make the app tabs visible on their profile",
        "fr": "Rendre visibles les onglets de l’app sur leur Profile"
      }
    ],
    "answer": 0,
    "explanation": {
      "en": "Licensed managed packages require each user to hold a package license, assigned by the admin from Installed Packages.",
      "fr": "Les managed packages sous licence exigent que chaque utilisateur ait une licence du package, attribuée par l’admin depuis Installed Packages."
    },
    "distractorExplanations": {
      "en": [
        "",
        "Permissions are needed too, but without a package license users are still blocked.",
        "Reinstalling doesn’t create seats. Licenses are assigned in Manage Licenses.",
        "The error is about the license, not tab visibility."
      ],
      "fr": [
        "",
        "Les permissions sont aussi nécessaires, mais sans licence du package les utilisateurs restent bloqués.",
        "Réinstaller ne crée pas de places. Les licences s’attribuent dans Manage Licenses.",
        "L’erreur concerne la licence, pas la visibilité des onglets."
      ]
    }
  },
  {
    "id": "hard10-q36",
    "domain": "productivity",
    "lessonId": "lesson-05",
    "topicId": "chatter",
    "type": "multiple",
    "question": {
      "en": "A rep wants to share a product sheet stored as a Salesforce File with a prospect who has no Salesforce login. Which two statements are true? Choose 2.",
      "fr": "Un commercial veut partager une fiche produit stockée en Salesforce File avec un prospect sans compte Salesforce. Quelles deux affirmations sont vraies ? Choisis 2."
    },
    "options": [
      {
        "en": "The prospect can edit the file through the link",
        "fr": "Le prospect peut modifier le fichier via le lien"
      },
      {
        "en": "The rep needs permission to create public links to files",
        "fr": "Le commercial doit avoir la permission de créer des liens publics vers les fichiers"
      },
      {
        "en": "Anyone who has the public link can view the file without logging in",
        "fr": "Toute personne qui a le lien public peut voir le fichier sans se connecter"
      },
      {
        "en": "The link stays valid even after the rep deletes it",
        "fr": "Le lien reste valide même après sa suppression par le commercial"
      },
      {
        "en": "The prospect needs a Chatter External license",
        "fr": "Le prospect a besoin d’une licence Chatter External"
      }
    ],
    "answer": [
      1,
      2
    ],
    "explanation": {
      "en": "With the right permission, a user creates a public link to a file. Whoever has the link can view it, until the link is deleted.",
      "fr": "Avec la bonne permission, un utilisateur crée un lien public vers un fichier. Quiconque a le lien peut le voir, jusqu’à sa suppression."
    },
    "distractorExplanations": {
      "en": [
        "A public link gives view and download access, not edit access.",
        "",
        "",
        "Deleting the link removes access for everyone who has it.",
        "Public links need no license for the viewer."
      ],
      "fr": [
        "Un lien public donne un accès en lecture et téléchargement, pas en modification.",
        "",
        "",
        "Supprimer le lien retire l’accès à tous ceux qui l’ont.",
        "Un lien public ne demande aucune licence au lecteur."
      ]
    }
  },
  {
    "id": "hard10-q37",
    "domain": "data-analytics",
    "lessonId": "lesson-06",
    "topicId": "data-loader",
    "type": "multiple",
    "question": {
      "en": "The admin plans to use the Data Loader Hard Delete operation to remove 400,000 obsolete records. Which two statements are true? Choose 2.",
      "fr": "L’admin prévoit l’opération Hard Delete de Data Loader pour supprimer 400 000 records obsolètes. Quelles deux affirmations sont vraies ? Choisis 2."
    },
    "options": [
      {
        "en": "Hard Delete requires the Bulk API to be enabled in Data Loader settings",
        "fr": "Hard Delete exige d’activer la Bulk API dans les paramètres de Data Loader"
      },
      {
        "en": "Hard-deleted records skip the Recycle Bin and can’t be restored from it",
        "fr": "Les records supprimés en Hard Delete évitent la corbeille et ne peuvent pas en être restaurés"
      },
      {
        "en": "Any user with Delete on the object can run it",
        "fr": "Tout utilisateur avec Delete sur l’objet peut l’exécuter"
      },
      {
        "en": "The records stay 15 days in the Recycle Bin first",
        "fr": "Les records restent d’abord 15 jours dans la corbeille"
      },
      {
        "en": "Hard Delete can be undone with the success file",
        "fr": "Hard Delete peut être annulé avec le fichier de succès"
      }
    ],
    "answer": [
      0,
      1
    ],
    "explanation": {
      "en": "Hard Delete runs through the Bulk API, needs the Bulk API Hard Delete permission and deletes records permanently.",
      "fr": "Hard Delete passe par la Bulk API, exige la permission Bulk API Hard Delete et supprime définitivement."
    },
    "distractorExplanations": {
      "en": [
        "",
        "",
        "It needs the specific “Bulk API Hard Delete” permission.",
        "That is a normal delete. Hard Delete bypasses the Recycle Bin.",
        "The success file only lists IDs. Restoring means reinserting from a backup, with new IDs."
      ],
      "fr": [
        "",
        "",
        "Il faut la permission spécifique « Bulk API Hard Delete ».",
        "C’est le comportement d’une suppression normale. Hard Delete contourne la corbeille.",
        "Le fichier de succès liste seulement des IDs. Restaurer veut dire réinsérer depuis une sauvegarde, avec de nouveaux IDs."
      ]
    }
  },
  {
    "id": "hard10-q38",
    "domain": "data-analytics",
    "lessonId": "lesson-06",
    "topicId": "data-management-tools",
    "type": "single",
    "question": {
      "en": "Data storage is at 95% of the limit. The admin must find which objects use the most storage. Where should the admin look?",
      "fr": "Le stockage des données est à 95 % de la limite. L’admin doit trouver les objets qui en consomment le plus. Où regarder ?"
    },
    "options": [
      {
        "en": "The Recycle Bin",
        "fr": "La corbeille"
      },
      {
        "en": "Data Export Service",
        "fr": "Data Export Service"
      },
      {
        "en": "A report on the Setup Audit Trail",
        "fr": "Un rapport sur le Setup Audit Trail"
      },
      {
        "en": "The Storage Usage page in Setup",
        "fr": "La page Storage Usage du Setup"
      }
    ],
    "answer": 3,
    "explanation": {
      "en": "Storage Usage shows data and file storage, with the record count and storage used by each object and by the top users.",
      "fr": "Storage Usage affiche le stockage données et fichiers, avec le nombre de records et l’espace utilisé par objet et par principaux utilisateurs."
    },
    "distractorExplanations": {
      "en": [
        "It lists deleted records, not the storage used by each object.",
        "It exports data; it doesn’t measure storage by object.",
        "The audit trail tracks configuration changes, not storage.",
        ""
      ],
      "fr": [
        "Elle liste les records supprimés, pas le stockage de chaque objet.",
        "Il exporte des données ; il ne mesure pas le stockage par objet.",
        "L’audit trail suit les changements de configuration, pas le stockage.",
        ""
      ]
    }
  },
  {
    "id": "hard10-q39",
    "domain": "data-analytics",
    "lessonId": "lesson-06",
    "topicId": "data-quality",
    "type": "single",
    "question": {
      "en": "A validation rule requires Region__c. The nightly integration user must bypass it, without changing its profile and without writing a user ID or name in the formula. What should the admin do?",
      "fr": "Une validation rule exige Region__c. L’utilisateur d’intégration de nuit doit la contourner, sans changer son Profile et sans écrire d’ID ou de nom d’utilisateur dans la formule. Que faire ?"
    },
    "options": [
      {
        "en": "Run the integration through the API, which skips validation rules",
        "fr": "Passer par l’API, qui ignore les validation rules"
      },
      {
        "en": "Check $Profile.Name in the rule",
        "fr": "Tester $Profile.Name dans la règle"
      },
      {
        "en": "A custom permission checked with $Permission in the rule",
        "fr": "Une custom permission testée avec $Permission dans la règle"
      },
      {
        "en": "Deactivate the rule every night during the load",
        "fr": "Désactiver la règle chaque nuit pendant le chargement"
      }
    ],
    "answer": 2,
    "explanation": {
      "en": "A custom permission checked with $Permission gives a clean, reusable bypass: grant the permission set to whoever needs it.",
      "fr": "Une custom permission testée avec $Permission offre un contournement propre et réutilisable : il suffit d’attribuer le permission set."
    },
    "distractorExplanations": {
      "en": [
        "Validation rules also run for API saves.",
        "It ties the rule to a profile name; every new exception means editing the rule.",
        "",
        "Users saving records at that time would also escape the rule."
      ],
      "fr": [
        "Les validation rules s’exécutent aussi pour les enregistrements par API.",
        "Cela lie la règle à un nom de Profile ; chaque nouvelle exception oblige à modifier la règle.",
        "",
        "Les utilisateurs qui enregistrent à ce moment échapperaient aussi à la règle."
      ]
    }
  },
  {
    "id": "hard10-q40",
    "domain": "data-analytics",
    "lessonId": "lesson-06",
    "topicId": "data-quality",
    "type": "single",
    "question": {
      "en": "Sales wants duplicate Leads to be saved, but every duplicate must be listed so data stewards can review and merge them later. What should the admin configure?",
      "fr": "Les ventes veulent que les Leads en double soient enregistrés, mais chaque doublon doit être listé pour que l’équipe données les revoie et fusionne plus tard. Que configurer ?"
    },
    "options": [
      {
        "en": "A duplicate rule set to Allow and Report",
        "fr": "Une duplicate rule en Allow avec Report"
      },
      {
        "en": "A matching rule on Email alone",
        "fr": "Une matching rule seule sur Email"
      },
      {
        "en": "A validation rule on Email",
        "fr": "Une validation rule sur Email"
      },
      {
        "en": "A duplicate rule with the Block action",
        "fr": "Une duplicate rule avec l’action Block"
      }
    ],
    "answer": 0,
    "explanation": {
      "en": "With Allow and Report, the record is saved and a duplicate record set is created, which can be reported on and used to merge.",
      "fr": "Avec Allow et Report, le record est enregistré et un duplicate record set est créé, utilisable en rapport et pour fusionner."
    },
    "distractorExplanations": {
      "en": [
        "",
        "A matching rule only defines what a duplicate is. A duplicate rule decides what happens.",
        "It would block the save and can’t compare with other records easily.",
        "Block prevents saving, which Sales does not want."
      ],
      "fr": [
        "",
        "Une matching rule définit seulement un doublon. Une duplicate rule décide de l’action.",
        "Elle bloquerait l’enregistrement et ne compare pas facilement avec d’autres records.",
        "Block empêche l’enregistrement, ce que les ventes refusent."
      ]
    }
  },
  {
    "id": "hard10-q41",
    "domain": "data-analytics",
    "lessonId": "lesson-06",
    "topicId": "data-loader",
    "type": "single",
    "question": {
      "en": "Every night at 2:00, Opportunities must be exported to a CSV file on a company server, with nobody clicking anything. What should the admin use?",
      "fr": "Chaque nuit à 2 h, les Opportunities doivent être exportées en CSV sur un serveur de l’entreprise, sans aucune action manuelle. Que faut-il utiliser ?"
    },
    "options": [
      {
        "en": "Data Export Service, scheduled",
        "fr": "Data Export Service, planifié"
      },
      {
        "en": "A daily report subscription",
        "fr": "Un abonnement quotidien à un rapport"
      },
      {
        "en": "Data Loader from the command line, scheduled",
        "fr": "Data Loader en ligne de commande, planifié"
      },
      {
        "en": "Data Import Wizard",
        "fr": "Data Import Wizard"
      }
    ],
    "answer": 2,
    "explanation": {
      "en": "Data Loader can run from the command line with saved configuration, so an operating system scheduler can launch exports unattended.",
      "fr": "Data Loader peut s’exécuter en ligne de commande avec une configuration enregistrée : un planificateur système lance les exports sans intervention."
    },
    "distractorExplanations": {
      "en": [
        "It runs at most weekly and produces a zip of the org, not a nightly file on a server.",
        "It emails the report to people; it doesn’t write a CSV to a server.",
        "",
        "It imports data only, and only through the browser."
      ],
      "fr": [
        "Il tourne au mieux chaque semaine et produit un zip de l’org, pas un fichier nocturne sur un serveur.",
        "Il envoie le rapport par email ; il n’écrit pas de CSV sur un serveur.",
        "",
        "Il importe seulement, et seulement depuis le navigateur."
      ]
    }
  },
  {
    "id": "hard10-q42",
    "domain": "data-analytics",
    "lessonId": "lesson-07",
    "topicId": "report-types",
    "type": "single",
    "question": {
      "en": "In one report, a manager wants each Account’s Opportunities and its Cases shown side by side in separate blocks, grouped by Account. What should the admin build?",
      "fr": "Dans un seul rapport, un manager veut voir pour chaque Account ses Opportunities et ses Cases dans des blocs séparés, regroupés par Account. Que construire ?"
    },
    "options": [
      {
        "en": "A custom report type Accounts with Opportunities and Cases",
        "fr": "Un custom report type Accounts avec Opportunities et Cases"
      },
      {
        "en": "A joined report with an Opportunities block and a Cases block",
        "fr": "Un joined report avec un bloc Opportunities et un bloc Cases"
      },
      {
        "en": "A matrix report",
        "fr": "Un matrix report"
      },
      {
        "en": "A cross filter on Cases",
        "fr": "Un cross filter sur Cases"
      }
    ],
    "answer": 1,
    "explanation": {
      "en": "A joined report combines blocks from different report types, grouped by a common field such as Account.",
      "fr": "Un joined report combine des blocs issus de report types différents, regroupés par un champ commun comme Account."
    },
    "distractorExplanations": {
      "en": [
        "Report type objects form a chain: Cases would have to be children of Opportunities.",
        "",
        "It groups one report type by rows and columns; it can’t show two unrelated child objects.",
        "Cross filters keep or exclude rows; they don’t display the other object’s records."
      ],
      "fr": [
        "Les objets d’un report type forment une chaîne : les Cases devraient être enfants des Opportunities.",
        "",
        "Il regroupe un seul report type en lignes et colonnes ; il n’affiche pas deux objets enfants distincts.",
        "Les cross filters gardent ou excluent des lignes ; ils n’affichent pas les records de l’autre objet."
      ]
    }
  },
  {
    "id": "hard10-q43",
    "domain": "data-analytics",
    "lessonId": "lesson-07",
    "topicId": "report-filters",
    "type": "single",
    "question": {
      "en": "A summary report is grouped by Region, then by Owner. Each owner’s row must show their share of the region’s total Amount. What should the admin add?",
      "fr": "Un rapport récapitulatif est regroupé par Region, puis par Owner. Chaque propriétaire doit afficher sa part du montant total de sa région. Que faut-il ajouter ?"
    },
    "options": [
      {
        "en": "A summary formula using PARENTGROUPVAL",
        "fr": "Une summary formula avec PARENTGROUPVAL"
      },
      {
        "en": "A row-level formula",
        "fr": "Une row-level formula"
      },
      {
        "en": "Conditional formatting on Amount",
        "fr": "Une mise en forme conditionnelle sur Amount"
      },
      {
        "en": "A bucket field on Amount",
        "fr": "Un bucket field sur Amount"
      }
    ],
    "answer": 0,
    "explanation": {
      "en": "PARENTGROUPVAL returns the value of a higher grouping, so a summary formula can divide the owner’s Amount by the region’s total.",
      "fr": "PARENTGROUPVAL renvoie la valeur d’un regroupement supérieur : une summary formula peut diviser le montant du propriétaire par le total de la région."
    },
    "distractorExplanations": {
      "en": [
        "",
        "It calculates on each record and can’t read group totals.",
        "It colors values; it adds no calculation.",
        "Buckets group values into ranges; they don’t compute a share."
      ],
      "fr": [
        "",
        "Elle calcule ligne par ligne et ne peut pas lire les totaux de groupe.",
        "Elle colore des valeurs ; elle n’ajoute aucun calcul.",
        "Les buckets regroupent des valeurs en tranches ; ils ne calculent pas de part."
      ]
    }
  },
  {
    "id": "hard10-q44",
    "domain": "data-analytics",
    "lessonId": "lesson-07",
    "topicId": "analytics-limits",
    "type": "multiple",
    "question": {
      "en": "Two managers run the same “All Opportunities” report and see different totals. Which two statements explain it? Choose 2.",
      "fr": "Deux managers lancent le même rapport « Toutes les Opportunities » et voient des totaux différents. Quelles deux affirmations l’expliquent ? Choisis 2."
    },
    "options": [
      {
        "en": "The “All” scope ignores sharing and shows every record",
        "fr": "La portée « Toutes » ignore le partage et montre tous les records"
      },
      {
        "en": "Each manager sees a copy of the report saved at a different date",
        "fr": "Chaque manager voit une copie du rapport enregistrée à une date différente"
      },
      {
        "en": "The report uses the running user of the last dashboard that showed it",
        "fr": "Le rapport utilise l’utilisateur d’exécution du dernier dashboard qui l’a affiché"
      },
      {
        "en": "Report results include only the records the running user can access",
        "fr": "Un rapport ne contient que les records accessibles à l’utilisateur qui le lance"
      },
      {
        "en": "Fields hidden by field-level security are not shown to that user",
        "fr": "Les champs masqués par la field-level security ne sont pas affichés à cet utilisateur"
      }
    ],
    "answer": [
      3,
      4
    ],
    "explanation": {
      "en": "Reports respect sharing and field-level security of the person running them, so two users can get different results.",
      "fr": "Les rapports respectent le partage et la field-level security de la personne qui les lance : deux utilisateurs peuvent obtenir des résultats différents."
    },
    "distractorExplanations": {
      "en": [
        "“All” means all records the user can see, never more.",
        "Reports run live on current data each time they are opened.",
        "Running users apply to dashboards only, not to reports opened directly.",
        "",
        ""
      ],
      "fr": [
        "« Toutes » signifie tous les records que l’utilisateur peut voir, jamais plus.",
        "Les rapports s’exécutent en direct sur les données actuelles à chaque ouverture.",
        "L’utilisateur d’exécution concerne les dashboards, pas les rapports ouverts directement.",
        "",
        ""
      ]
    }
  },
  {
    "id": "hard10-q45",
    "domain": "data-analytics",
    "lessonId": "lesson-07",
    "topicId": "dashboards",
    "type": "single",
    "question": {
      "en": "Regional VPs want one dashboard where they can pick a Region and a Product Family that filter every component, instead of one dashboard per region. What should the admin add?",
      "fr": "Les VP régionaux veulent un seul dashboard où choisir une Region et une Product Family qui filtrent tous les composants, au lieu d’un dashboard par région. Que faut-il ajouter ?"
    },
    "options": [
      {
        "en": "A dashboard subscription per region",
        "fr": "Un abonnement au dashboard par région"
      },
      {
        "en": "A dynamic dashboard",
        "fr": "Un dynamic dashboard"
      },
      {
        "en": "Dashboard filters",
        "fr": "Des dashboard filters"
      },
      {
        "en": "A fixed filter in each source report",
        "fr": "Un filtre fixe dans chaque rapport source"
      }
    ],
    "answer": 2,
    "explanation": {
      "en": "Dashboard filters let viewers choose values that apply to all compatible components (up to three filters per dashboard).",
      "fr": "Les dashboard filters permettent de choisir des valeurs appliquées à tous les composants compatibles (jusqu’à trois filtres par dashboard)."
    },
    "distractorExplanations": {
      "en": [
        "Subscriptions send the dashboard by email; they don’t filter it.",
        "It shows data as the viewer, but doesn’t let them pick a Region or Product Family.",
        "",
        "Fixed filters would need one copy of each report per region."
      ],
      "fr": [
        "Les abonnements envoient le dashboard par email ; ils ne le filtrent pas.",
        "Il affiche les données selon le lecteur, mais ne permet pas de choisir Region ou Product Family.",
        "",
        "Des filtres fixes demanderaient une copie de chaque rapport par région."
      ]
    }
  },
  {
    "id": "hard10-q46",
    "domain": "data-analytics",
    "lessonId": "lesson-07",
    "topicId": "report-types",
    "type": "single",
    "question": {
      "en": "Sales Ops needs a report showing who changed the Rating of Accounts last quarter, with old and new values. What is needed?",
      "fr": "Sales Ops veut un rapport montrant qui a modifié le Rating des Accounts le trimestre dernier, avec ancienne et nouvelle valeur. Que faut-il ?"
    },
    "options": [
      {
        "en": "A report on Setup Audit Trail",
        "fr": "Un rapport sur le Setup Audit Trail"
      },
      {
        "en": "Tracking on Rating, then an Account History report",
        "fr": "Suivi sur Rating, puis un rapport Account History"
      },
      {
        "en": "A daily reporting snapshot of Account Rating",
        "fr": "Un reporting snapshot quotidien du Rating"
      },
      {
        "en": "A Login History report on Sales Ops users",
        "fr": "Un rapport Login History sur Sales Ops"
      }
    ],
    "answer": 1,
    "explanation": {
      "en": "Once a field is tracked, its changes (user, date, old and new value) can be reported with the object’s History report type.",
      "fr": "Une fois le champ suivi, ses changements (utilisateur, date, ancienne et nouvelle valeur) sont analysables avec le report type History de l’objet."
    },
    "distractorExplanations": {
      "en": [
        "It tracks configuration changes, not record values.",
        "",
        "Snapshots store values at intervals; they don’t record who made each change.",
        "It lists logins, not record edits."
      ],
      "fr": [
        "Il suit les changements de configuration, pas les valeurs des records.",
        "",
        "Les snapshots stockent des valeurs à intervalles ; ils ne disent pas qui a fait chaque changement.",
        "Il liste les connexions, pas les modifications de records."
      ]
    }
  },
  {
    "id": "hard10-q47",
    "domain": "automation",
    "lessonId": "lesson-08",
    "topicId": "screen-scheduled-flow",
    "type": "single",
    "question": {
      "en": "In a screen flow, the “Other reason” text field must appear only when the agent selects “Other” in a picklist on the same screen. What should the admin do?",
      "fr": "Dans un screen flow, le champ « Autre raison » ne doit apparaître que si l’agent choisit « Autre » dans une picklist du même écran. Que doit faire l’admin ?"
    },
    "options": [
      {
        "en": "Set conditional visibility on the text component",
        "fr": "Définir une visibilité conditionnelle sur le composant texte"
      },
      {
        "en": "Add a Decision and a second screen",
        "fr": "Ajouter une Decision et un second écran"
      },
      {
        "en": "Add input validation to the text component",
        "fr": "Ajouter une validation de saisie au composant texte"
      },
      {
        "en": "Use a formula resource",
        "fr": "Utiliser une ressource formule"
      }
    ],
    "answer": 0,
    "explanation": {
      "en": "Screen components support conditional visibility, which reacts to other components on the same screen.",
      "fr": "Les composants d’écran gèrent la visibilité conditionnelle, qui réagit aux autres composants du même écran."
    },
    "distractorExplanations": {
      "en": [
        "",
        "It works, but the field would be on another screen, not the same one.",
        "Validation checks the value; it doesn’t hide the field.",
        "A formula computes a value; it doesn’t control what is displayed."
      ],
      "fr": [
        "",
        "Cela marche, mais le champ serait sur un autre écran, pas le même.",
        "La validation contrôle la valeur ; elle ne masque pas le champ.",
        "Une formule calcule une valeur ; elle ne contrôle pas l’affichage."
      ]
    }
  },
  {
    "id": "hard10-q48",
    "domain": "automation",
    "lessonId": "lesson-08",
    "topicId": "flow-builder",
    "type": "single",
    "question": {
      "en": "A Decision element has these outcomes in order: 1) Amount > 100,000 → “Large”; 2) Amount > 50,000 → “Medium”; default → “Small”. An Opportunity with an Amount of 120,000 enters. What happens?",
      "fr": "Un élément Decision a ces résultats dans l’ordre : 1) Amount > 100 000 → « Large » ; 2) Amount > 50 000 → « Medium » ; défaut → « Small ». Une Opportunity de 120 000 entre. Que se passe-t-il ?"
    },
    "options": [
      {
        "en": "The flow fails because the outcomes overlap",
        "fr": "Le flow échoue car les résultats se chevauchent"
      },
      {
        "en": "Only the “Large” path runs",
        "fr": "Seul le chemin « Large » s’exécute"
      },
      {
        "en": "Both “Large” and “Medium” paths run",
        "fr": "Les chemins « Large » et « Medium » s’exécutent"
      },
      {
        "en": "Only “Medium” runs because it is the last matching outcome",
        "fr": "Seul « Medium » s’exécute car c’est le dernier résultat vrai"
      }
    ],
    "answer": 1,
    "explanation": {
      "en": "A Decision evaluates its outcomes in order and takes the first one whose conditions are met; the default runs only if none match.",
      "fr": "Une Decision évalue ses résultats dans l’ordre et prend le premier dont les conditions sont remplies ; le défaut ne s’exécute que si aucun ne l’est."
    },
    "distractorExplanations": {
      "en": [
        "Overlap is allowed; order resolves it.",
        "",
        "A Decision follows a single path.",
        "Outcomes are evaluated from top to bottom; the first true one wins."
      ],
      "fr": [
        "Le chevauchement est permis ; l’ordre le résout.",
        "",
        "Une Decision ne suit qu’un seul chemin.",
        "Les résultats sont évalués de haut en bas ; le premier vrai l’emporte."
      ]
    }
  },
  {
    "id": "hard10-q49",
    "domain": "automation",
    "lessonId": "lesson-08",
    "topicId": "record-triggered-flow",
    "type": "single",
    "question": {
      "en": "When an Account’s Status becomes Inactive, all its open Opportunities must be set to Closed Lost. Which design fits?",
      "fr": "Quand le Status d’un Account passe à Inactive, toutes ses Opportunities ouvertes doivent passer à Closed Lost. Quelle conception choisir ?"
    },
    "options": [
      {
        "en": "A before-save flow on Account updating its open Opportunities",
        "fr": "Un flow before-save sur Account qui met à jour ses Opportunities ouvertes"
      },
      {
        "en": "A roll-up summary field on Account",
        "fr": "Un champ roll-up summary sur Account"
      },
      {
        "en": "An after-save flow on Account updating its open Opportunities",
        "fr": "Un flow after-save sur Account qui met à jour ses Opportunities ouvertes"
      },
      {
        "en": "A record-triggered flow on Opportunity that checks its Account",
        "fr": "Un record-triggered flow sur Opportunity qui vérifie son Account"
      }
    ],
    "answer": 2,
    "explanation": {
      "en": "Updating related records needs an after-save flow. Its Update Records element can target the triggering record’s related Opportunities with filters.",
      "fr": "Mettre à jour des records liés demande un flow after-save. Son Update Records peut viser les Opportunities liées au record déclencheur, avec filtres."
    },
    "distractorExplanations": {
      "en": [
        "Before-save flows can only change the record that triggered them.",
        "Roll-ups read child values; they never update the children.",
        "",
        "It runs when an Opportunity is saved, not when its Account changes."
      ],
      "fr": [
        "Un flow before-save ne peut modifier que le record déclencheur.",
        "Les roll-ups lisent les valeurs des enfants ; ils ne les modifient jamais.",
        "",
        "Il s’exécute quand une Opportunity est enregistrée, pas quand son Account change."
      ]
    }
  },
  {
    "id": "hard10-q50",
    "domain": "automation",
    "lessonId": "lesson-08",
    "topicId": "automation-governance",
    "type": "single",
    "question": {
      "en": "Several flows use a 15% discount threshold. Finance changes it twice a year and wants to edit it in one place, and the value must deploy from sandbox with the flows. What should the admin use?",
      "fr": "Plusieurs flows utilisent un seuil de remise de 15 %. La Finance le change deux fois par an et veut le modifier à un seul endroit, et la valeur doit se déployer depuis la sandbox avec les flows. Que faut-il utiliser ?"
    },
    "options": [
      {
        "en": "A constant in each flow",
        "fr": "Une constante dans chaque flow"
      },
      {
        "en": "A custom metadata record",
        "fr": "Un record de custom metadata"
      },
      {
        "en": "A custom setting record",
        "fr": "Un record de custom setting"
      },
      {
        "en": "A custom label",
        "fr": "Un custom label"
      }
    ],
    "answer": 1,
    "explanation": {
      "en": "Custom metadata records are metadata: flows can read them, admins edit them in one place, and they deploy with change sets.",
      "fr": "Les records de custom metadata sont des métadonnées : les flows les lisent, l’admin les modifie à un endroit et ils se déploient avec les change sets."
    },
    "distractorExplanations": {
      "en": [
        "The value would be repeated in every flow, so not edited in one place.",
        "",
        "Custom setting values are data: they don’t deploy with change sets.",
        "Labels are meant for translatable text shown to users, not configuration numbers."
      ],
      "fr": [
        "La valeur serait répétée dans chaque flow, donc pas modifiée à un seul endroit.",
        "",
        "Les valeurs de custom setting sont des données : elles ne se déploient pas avec les change sets.",
        "Les labels servent aux textes traduisibles affichés, pas aux paramètres numériques."
      ]
    }
  },
  {
    "id": "hard10-q51",
    "domain": "automation",
    "lessonId": "lesson-08",
    "topicId": "flow-builder",
    "type": "single",
    "question": {
      "en": "A flow must create Cases with the “Hardware” record type. The record type ID is different in sandbox and production. How should the flow set the record type?",
      "fr": "Un flow doit créer des Cases avec le record type « Hardware ». L’ID du record type diffère entre sandbox et production. Comment le flow doit-il définir le record type ?"
    },
    "options": [
      {
        "en": "Rely on the running user’s default record type",
        "fr": "Compter sur le record type par défaut de l’utilisateur"
      },
      {
        "en": "Set the record type name in the Create Records element",
        "fr": "Saisir le nom du record type dans Create Records"
      },
      {
        "en": "Hard-code the production ID in the Create Records element",
        "fr": "Écrire l’ID de production en dur dans Create Records"
      },
      {
        "en": "Get Records on Record Type by DeveloperName, then its Id",
        "fr": "Get Records sur Record Type par DeveloperName, puis son Id"
      }
    ],
    "answer": 3,
    "explanation": {
      "en": "DeveloperName is stable across orgs, so looking up the record type at run time avoids hard-coded IDs.",
      "fr": "DeveloperName est stable entre orgs : rechercher le record type à l’exécution évite les IDs en dur."
    },
    "distractorExplanations": {
      "en": [
        "The default depends on the user’s profile and may not be Hardware.",
        "Create Records needs RecordTypeId, not the name.",
        "It breaks in sandbox and after any change to the IDs.",
        ""
      ],
      "fr": [
        "Le défaut dépend du Profile de l’utilisateur et n’est pas forcément Hardware.",
        "Create Records attend RecordTypeId, pas le nom.",
        "Cela casse en sandbox et après tout changement d’ID.",
        ""
      ]
    }
  },
  {
    "id": "hard10-q52",
    "domain": "automation",
    "lessonId": "lesson-08",
    "topicId": "automation-governance",
    "type": "single",
    "question": {
      "en": "The admin wants repeatable tests that check that a record-triggered flow sets the expected field values, to rerun after every change. What should the admin use?",
      "fr": "L’admin veut des tests répétables qui vérifient qu’un record-triggered flow met les bonnes valeurs, à relancer après chaque modification. Que faut-il utiliser ?"
    },
    "options": [
      {
        "en": "A sandbox refresh before each change",
        "fr": "Un refresh de sandbox avant chaque modification"
      },
      {
        "en": "Agentforce Testing Center",
        "fr": "Agentforce Testing Center"
      },
      {
        "en": "Flow tests created in Flow Builder",
        "fr": "Des flow tests créés dans Flow Builder"
      },
      {
        "en": "Debug in Flow Builder",
        "fr": "Le Debug de Flow Builder"
      }
    ],
    "answer": 2,
    "explanation": {
      "en": "Flow tests store a triggering record setup and assertions on the outcome, and can be run again after each change.",
      "fr": "Les flow tests enregistrent un record déclencheur et des assertions sur le résultat, et se relancent après chaque modification."
    },
    "distractorExplanations": {
      "en": [
        "Refreshing gives fresh data, but doesn’t test anything.",
        "It tests agents and their utterances, not flows.",
        "",
        "Debug is a manual, one-off run with no saved assertions."
      ],
      "fr": [
        "Un refresh donne des données fraîches, mais ne teste rien.",
        "Il teste des agents et leurs énoncés, pas des flows.",
        "",
        "Le debug est une exécution manuelle et ponctuelle, sans assertions enregistrées."
      ]
    }
  },
  {
    "id": "hard10-q53",
    "domain": "automation",
    "lessonId": "lesson-08",
    "topicId": "approvals",
    "type": "multiple",
    "question": {
      "en": "The admin designs a discount approval process. Which two statements are true? Choose 2.",
      "fr": "L’admin conçoit un approval process pour les remises. Quelles deux affirmations sont vraies ? Choisis 2."
    },
    "options": [
      {
        "en": "Submitters can recall a pending request only if the process allows recall",
        "fr": "Le demandeur ne peut rappeler une demande en cours que si le processus l’autorise"
      },
      {
        "en": "An approval process can contain only one step",
        "fr": "Un approval process ne peut contenir qu’une étape"
      },
      {
        "en": "A record locked by an approval can’t be edited, even by administrators",
        "fr": "Un record verrouillé par une approbation ne peut pas être modifié, même par un admin"
      },
      {
        "en": "A step can route to the submitter’s manager using the Manager field of the user",
        "fr": "Une étape peut aller au manager du demandeur via le champ Manager de l’utilisateur"
      },
      {
        "en": "Records can be submitted only with the Submit for Approval button",
        "fr": "Les records ne peuvent être soumis qu’avec le bouton Submit for Approval"
      }
    ],
    "answer": [
      0,
      3
    ],
    "explanation": {
      "en": "Recall is a process setting. Approvers can be named users, queues, or the Manager field (or another user hierarchy field) of the submitter.",
      "fr": "Le rappel est un paramètre du processus. Les approbateurs peuvent être des utilisateurs, des files ou le champ Manager (ou autre champ hiérarchique) du demandeur."
    },
    "distractorExplanations": {
      "en": [
        "",
        "Processes can chain several steps, each with its own approvers and criteria.",
        "Administrators can edit locked records; the process can also allow approvers to.",
        "",
        "Flows can also submit records with the Submit for Approval action."
      ],
      "fr": [
        "",
        "Un processus peut enchaîner plusieurs étapes, chacune avec approbateurs et critères.",
        "Les admins peuvent modifier un record verrouillé ; le processus peut aussi l’autoriser aux approbateurs.",
        "",
        "Les flows peuvent aussi soumettre avec l’action Submit for Approval."
      ]
    }
  },
  {
    "id": "hard10-q54",
    "domain": "automation",
    "lessonId": "lesson-08",
    "topicId": "automation-governance",
    "type": "single",
    "question": {
      "en": "A Days_Open__c value on Case must always show the number of days since creation, up to date every day, even when nobody edits the Case. What should the admin use?",
      "fr": "Une valeur Days_Open__c sur Case doit toujours afficher le nombre de jours depuis la création, à jour chaque jour, même si personne ne modifie le Case. Que faut-il utiliser ?"
    },
    "options": [
      {
        "en": "A record-triggered flow that writes the value",
        "fr": "Un record-triggered flow qui écrit la valeur"
      },
      {
        "en": "A formula field such as TODAY() - DATEVALUE(CreatedDate)",
        "fr": "Un champ formule comme TODAY() - DATEVALUE(CreatedDate)"
      },
      {
        "en": "A scheduled flow that updates every Case each night",
        "fr": "Un flow planifié qui met à jour chaque Case la nuit"
      },
      {
        "en": "A roll-up summary field",
        "fr": "Un champ roll-up summary"
      }
    ],
    "answer": 1,
    "explanation": {
      "en": "Formula fields are calculated when read, so a TODAY()-based formula is always current without any automation.",
      "fr": "Les champs formule sont calculés à la lecture : une formule avec TODAY() est toujours à jour, sans automatisation."
    },
    "distractorExplanations": {
      "en": [
        "It only runs when the Case is saved, so the value gets old.",
        "",
        "It works but rewrites every Case daily for a value a formula gives for free.",
        "Roll-ups aggregate child records; they don’t compute dates on the record itself."
      ],
      "fr": [
        "Il ne s’exécute qu’à l’enregistrement du Case : la valeur vieillit.",
        "",
        "Cela marche mais réécrit chaque Case tous les jours pour une valeur qu’une formule donne gratuitement.",
        "Les roll-ups agrègent des enfants ; ils ne calculent pas de dates sur le record."
      ]
    }
  },
  {
    "id": "hard10-q55",
    "domain": "automation",
    "lessonId": "lesson-08",
    "topicId": "record-triggered-flow",
    "type": "multiple",
    "question": {
      "en": "When a Hot lead is assigned to a rep, the rep must get a push notification in the Salesforce mobile app and a bell notification on desktop. Which two items are needed? Choose 2.",
      "fr": "Quand un Lead « Hot » est affecté à un commercial, celui-ci doit recevoir une notification push dans l’app mobile et une notification (cloche) sur ordinateur. Quels deux éléments faut-il ? Choisis 2."
    },
    "options": [
      {
        "en": "A Chatter post on the Lead",
        "fr": "Un post Chatter sur le Lead"
      },
      {
        "en": "The notification email of the lead assignment rule",
        "fr": "L’email de notification de la lead assignment rule"
      },
      {
        "en": "A custom notification type with desktop and mobile channels",
        "fr": "Un custom notification type avec les canaux desktop et mobile"
      },
      {
        "en": "A record-triggered flow with the Send Custom Notification action",
        "fr": "Un record-triggered flow avec l’action Send Custom Notification"
      },
      {
        "en": "An email alert",
        "fr": "Une email alert"
      }
    ],
    "answer": [
      2,
      3
    ],
    "explanation": {
      "en": "Custom notifications need a notification type (with its channels) and a sender, typically a flow’s Send Custom Notification action.",
      "fr": "Les custom notifications demandent un type de notification (avec ses canaux) et un émetteur, en général l’action Send Custom Notification d’un flow."
    },
    "distractorExplanations": {
      "en": [
        "A feed post isn’t a push notification unless the rep is mentioned, and it is not the targeted alert asked for.",
        "It is an email too, not a bell or push notification.",
        "",
        "",
        "It sends an email, not an in-app or push notification."
      ],
      "fr": [
        "Un post de fil n’est pas une notification push sauf mention, et ce n’est pas l’alerte ciblée demandée.",
        "C’est aussi un email, pas une notification cloche ou push.",
        "",
        "",
        "Elle envoie un email, pas une notification dans l’app ou push."
      ]
    }
  },
  {
    "id": "hard10-q56",
    "domain": "agentforce",
    "lessonId": "lesson-09",
    "topicId": "prompt-builder",
    "type": "single",
    "question": {
      "en": "Reps want AI to draft a personalized email to a Contact directly from the email composer, grounded in the Contact and its open Opportunity. Which prompt template type fits?",
      "fr": "Les commerciaux veulent que l’IA rédige un email personnalisé à un Contact directement depuis l’éditeur d’email, à partir du Contact et de son Opportunity ouverte. Quel type de prompt template choisir ?"
    },
    "options": [
      {
        "en": "Field Generation",
        "fr": "Field Generation"
      },
      {
        "en": "Flex",
        "fr": "Flex"
      },
      {
        "en": "Sales Email",
        "fr": "Sales Email"
      },
      {
        "en": "Record Summary",
        "fr": "Record Summary"
      }
    ],
    "answer": 2,
    "explanation": {
      "en": "Sales Email templates appear in the email composer and draft personalized emails grounded in the recipient and a related record.",
      "fr": "Les templates Sales Email apparaissent dans l’éditeur d’email et rédigent des emails personnalisés à partir du destinataire et d’un record lié."
    },
    "distractorExplanations": {
      "en": [
        "It fills a field on a record page, not an email in the composer.",
        "Flex templates are invoked from flows, Apex or agents, not offered in the email composer.",
        "",
        "It summarizes a record; it doesn’t draft an email."
      ],
      "fr": [
        "Il remplit un champ sur une page de record, pas un email dans l’éditeur.",
        "Les templates Flex sont appelés par des flows, Apex ou des agents, pas proposés dans l’éditeur d’email.",
        "",
        "Il résume un record ; il ne rédige pas d’email."
      ]
    }
  },
  {
    "id": "hard10-q57",
    "domain": "agentforce",
    "lessonId": "lesson-09",
    "topicId": "agentforce-overview",
    "type": "single",
    "question": {
      "en": "Sales reps want an AI assistant inside Salesforce that answers questions about their own deals and acts only on records they can already access. What should the admin set up?",
      "fr": "Les commerciaux veulent un assistant IA dans Salesforce qui répond sur leurs affaires et n’agit que sur les records auxquels ils ont déjà accès. Que doit mettre en place l’admin ?"
    },
    "options": [
      {
        "en": "A rule-based Einstein Bot",
        "fr": "Un Einstein Bot à règles"
      },
      {
        "en": "A service agent deployed on the website",
        "fr": "Un agent de service déployé sur le site web"
      },
      {
        "en": "A Field Generation prompt template",
        "fr": "Un prompt template Field Generation"
      },
      {
        "en": "An employee agent for internal users",
        "fr": "Un agent pour les employés"
      }
    ],
    "answer": 3,
    "explanation": {
      "en": "Employee agents work inside Salesforce for internal users and respect each user’s sharing and permissions.",
      "fr": "Les agents pour employés travaillent dans Salesforce pour les utilisateurs internes et respectent le partage et les permissions de chacun."
    },
    "distractorExplanations": {
      "en": [
        "Bots follow scripted dialogs for customers, not open questions from employees.",
        "Service agents talk to customers and run as a dedicated agent user.",
        "It fills one field; it doesn’t answer questions or act on records.",
        ""
      ],
      "fr": [
        "Les bots suivent des dialogues scriptés pour les clients, pas des questions ouvertes d’employés.",
        "Les agents de service parlent aux clients et s’exécutent avec un utilisateur agent dédié.",
        "Il remplit un champ ; il ne répond pas aux questions et n’agit pas sur les records.",
        ""
      ]
    }
  },
  {
    "id": "hard10-q58",
    "domain": "agentforce",
    "lessonId": "lesson-09",
    "topicId": "agent-builder",
    "type": "single",
    "question": {
      "en": "A service agent must never promise refunds. It must explain the refund policy and offer to transfer the customer to a human. Where should the admin write this rule?",
      "fr": "Un agent de service ne doit jamais promettre de remboursement. Il doit expliquer la politique et proposer un transfert vers un humain. Où l’admin doit-il écrire cette règle ?"
    },
    "options": [
      {
        "en": "Remove the refund topic",
        "fr": "Supprimer le topic des remboursements"
      },
      {
        "en": "In the Einstein Trust Layer data masking settings",
        "fr": "Dans le data masking de l’Einstein Trust Layer"
      },
      {
        "en": "In the instructions of the relevant topic",
        "fr": "Dans les instructions du topic concerné"
      },
      {
        "en": "In the topic’s classification description",
        "fr": "Dans la classification description du topic"
      }
    ],
    "answer": 2,
    "explanation": {
      "en": "Topic instructions guide how the agent behaves and which actions it uses once the topic is selected.",
      "fr": "Les instructions d’un topic guident le comportement de l’agent et ses actions une fois le topic choisi."
    },
    "distractorExplanations": {
      "en": [
        "The agent could no longer explain the policy or offer the transfer.",
        "Masking hides sensitive data from the model; it doesn’t define what the agent may promise.",
        "",
        "The description helps the agent pick the topic; it doesn’t set behavior inside it."
      ],
      "fr": [
        "L’agent ne pourrait plus expliquer la politique ni proposer le transfert.",
        "Le masking cache les données sensibles au modèle ; il ne définit pas ce que l’agent peut promettre.",
        "",
        "La description aide l’agent à choisir le topic ; elle ne définit pas le comportement à l’intérieur."
      ]
    }
  },
  {
    "id": "hard10-q59",
    "domain": "agentforce",
    "lessonId": "lesson-09",
    "topicId": "prompt-builder",
    "type": "multiple",
    "question": {
      "en": "A prompt template must be grounded in Salesforce data. Which two resources can the admin insert into the template? Choose 2.",
      "fr": "Un prompt template doit s’appuyer sur des données Salesforce. Quelles deux ressources l’admin peut-il insérer dans le template ? Choisis 2."
    },
    "options": [
      {
        "en": "Merge fields from the record and its related records",
        "fr": "Des merge fields du record et de ses records liés"
      },
      {
        "en": "A spreadsheet the user uploads during the request",
        "fr": "Un tableur importé par l’utilisateur pendant la demande"
      },
      {
        "en": "Records of another Salesforce org, without any integration",
        "fr": "Des records d’une autre org Salesforce, sans intégration"
      },
      {
        "en": "Live results from a public web search",
        "fr": "Des résultats en direct d’une recherche web publique"
      },
      {
        "en": "The output of a flow built for the template",
        "fr": "La sortie d’un flow conçu pour le template"
      }
    ],
    "answer": [
      0,
      4
    ],
    "explanation": {
      "en": "Prompt Builder can ground templates with record and related merge fields, flows, Apex and Data Cloud retrievers.",
      "fr": "Prompt Builder peut alimenter un template avec des merge fields du record et des records liés, des flows, de l’Apex et des retrievers Data Cloud."
    },
    "distractorExplanations": {
      "en": [
        "",
        "Templates don’t take ad hoc uploads as a grounding resource.",
        "Data from another org must first be brought in through an integration.",
        "Prompt Builder grounds in Salesforce resources, not open web search.",
        ""
      ],
      "fr": [
        "",
        "Les templates n’acceptent pas d’import ponctuel comme source de grounding.",
        "Les données d’une autre org doivent d’abord arriver par une intégration.",
        "Prompt Builder s’appuie sur des ressources Salesforce, pas sur une recherche web ouverte.",
        ""
      ]
    }
  },
  {
    "id": "hard10-q60",
    "domain": "agentforce",
    "lessonId": "lesson-09",
    "topicId": "agent-builder",
    "type": "single",
    "question": {
      "en": "A service agent must answer product questions only from published Knowledge articles, not from the model’s general knowledge. What should the admin add to the topic?",
      "fr": "Un agent de service doit répondre aux questions produit uniquement à partir des articles Knowledge publiés, pas des connaissances générales du modèle. Que faut-il ajouter au topic ?"
    },
    "options": [
      {
        "en": "Toxicity detection in the Trust Layer",
        "fr": "La détection de toxicité du Trust Layer"
      },
      {
        "en": "A larger language model",
        "fr": "Un modèle de langage plus grand"
      },
      {
        "en": "The Answer Questions with Knowledge action",
        "fr": "L’action Answer Questions with Knowledge"
      },
      {
        "en": "A Field Generation prompt template on Knowledge",
        "fr": "Un template Field Generation sur Knowledge"
      }
    ],
    "answer": 2,
    "explanation": {
      "en": "The “Answer Questions with Knowledge” action retrieves relevant articles and grounds the agent’s answer in them.",
      "fr": "L’action « Answer Questions with Knowledge » récupère les articles pertinents et fonde la réponse de l’agent sur eux."
    },
    "distractorExplanations": {
      "en": [
        "It scores harmful content; it doesn’t ground answers in articles.",
        "A bigger model still answers from general knowledge without grounding.",
        "",
        "It writes a field on a record page; the agent doesn’t use it to answer."
      ],
      "fr": [
        "Elle évalue le contenu nuisible ; elle ne fonde pas les réponses sur des articles.",
        "Un modèle plus grand répond toujours de mémoire sans grounding.",
        "",
        "Il écrit un champ sur une page ; l’agent ne s’en sert pas pour répondre."
      ]
    }
  },
  {
    "id": "hard11-q01",
    "domain": "config",
    "lessonId": "lesson-02",
    "topicId": "role-hierarchy-sharing",
    "type": "single",
    "question": {
      "en": "A sharing rule must give Opportunity access to users in the Sales Manager role and every role below it, plus three named analysts who sit in another branch. What should the rule share with?",
      "fr": "Une sharing rule doit donner accès aux Opportunities aux utilisateurs du rôle Sales Manager et de tous les rôles en dessous, plus trois analystes nommés situés dans une autre branche. Avec quoi la règle doit-elle partager ?"
    },
    "options": [
      {
        "en": "Each analyst’s manager role",
        "fr": "Le rôle du manager de chaque analyste"
      },
      {
        "en": "A public group combining both",
        "fr": "Un groupe public qui combine les deux"
      },
      {
        "en": "The Sales Manager role only",
        "fr": "Le rôle Sales Manager seul"
      },
      {
        "en": "A queue with the same members",
        "fr": "Une file avec les mêmes membres"
      }
    ],
    "answer": 1,
    "explanation": {
      "en": "Public groups can mix users, roles, roles with subordinates and other groups, so one sharing rule can target this exact audience.",
      "fr": "Les groupes publics mélangent utilisateurs, rôles, rôles avec subordonnés et autres groupes : une seule sharing rule peut viser ce public précis."
    },
    "distractorExplanations": {
      "en": [
        "This would also open access to everyone in those roles.",
        "",
        "Roles below and the three analysts would be left out.",
        "Queues own records; sharing rules don’t target queues."
      ],
      "fr": [
        "Cela ouvrirait aussi l’accès à tous les membres de ces rôles.",
        "",
        "Les rôles inférieurs et les trois analystes seraient oubliés.",
        "Les files possèdent des records ; les sharing rules ne ciblent pas les files."
      ]
    }
  },
  {
    "id": "hard11-q02",
    "domain": "config",
    "lessonId": "lesson-02",
    "topicId": "security-controls-audit",
    "type": "single",
    "question": {
      "en": "A user reports she cannot log in since this morning. The admin wants to see her recent login attempts, their status and the IP address they came from. Where should the admin look?",
      "fr": "Une utilisatrice ne peut plus se connecter depuis ce matin. L’admin veut voir ses tentatives récentes, leur statut et l’adresse IP d’origine. Où regarder ?"
    },
    "options": [
      {
        "en": "Her Login History",
        "fr": "Son Login History"
      },
      {
        "en": "Field history of the User object",
        "fr": "L’historique des champs de l’objet User"
      },
      {
        "en": "Health Check",
        "fr": "Health Check"
      },
      {
        "en": "Setup Audit Trail",
        "fr": "Setup Audit Trail"
      }
    ],
    "answer": 0,
    "explanation": {
      "en": "Login History lists each login attempt with date, status (for example invalid password or restricted IP), source IP and login type.",
      "fr": "Login History liste chaque tentative avec date, statut (par exemple mot de passe invalide ou IP restreinte), IP d’origine et type de connexion."
    },
    "distractorExplanations": {
      "en": [
        "",
        "It tracks field values on the user record, not logins.",
        "It scores org settings; it shows nothing per user.",
        "It records Setup changes, not login attempts."
      ],
      "fr": [
        "",
        "Il suit des valeurs de champs, pas les connexions.",
        "Il note les paramètres de l’org ; il ne montre rien par utilisateur.",
        "Il enregistre les changements du Setup, pas les tentatives de connexion."
      ]
    }
  },
  {
    "id": "hard11-q03",
    "domain": "config",
    "lessonId": "lesson-02",
    "topicId": "profiles-permissions",
    "type": "single",
    "question": {
      "en": "The admin wants to give users of the standard “Standard User” profile the right to delete Contacts, but the Delete checkbox can’t be changed. What should the admin do?",
      "fr": "L’admin veut permettre aux utilisateurs du Profile standard « Standard User » de supprimer des Contacts, mais la case Delete ne peut pas être modifiée. Que faire ?"
    },
    "options": [
      {
        "en": "Change the Contact OWD to Public Read/Write",
        "fr": "Passer l’OWD Contact en Public Read/Write"
      },
      {
        "en": "Ask Salesforce Support to unlock the standard profile",
        "fr": "Demander au support Salesforce de déverrouiller le Profile standard"
      },
      {
        "en": "Edit the Contact page layout",
        "fr": "Modifier le page layout de Contact"
      },
      {
        "en": "Clone the profile, change the clone and assign it to the users",
        "fr": "Cloner le Profile, modifier le clone et l’attribuer aux utilisateurs"
      }
    ],
    "answer": 3,
    "explanation": {
      "en": "Most permissions of standard profiles are fixed. A cloned (custom) profile, or a permission set, can grant extra permissions.",
      "fr": "La plupart des permissions des Profiles standard sont figées. Un Profile cloné (custom), ou un permission set, peut en accorder davantage."
    },
    "distractorExplanations": {
      "en": [
        "OWD controls record access, not the Delete object permission.",
        "Standard profile permissions can’t be unlocked; that is by design.",
        "Layouts arrange fields and buttons; they don’t grant object permissions.",
        ""
      ],
      "fr": [
        "L’OWD règle l’accès aux records, pas la permission Delete sur l’objet.",
        "Les permissions des Profiles standard ne se déverrouillent pas : c’est voulu.",
        "Les layouts organisent champs et boutons ; ils ne donnent pas de permissions.",
        ""
      ]
    }
  },
  {
    "id": "hard11-q04",
    "domain": "config",
    "lessonId": "lesson-02",
    "topicId": "locale-currency-fiscal",
    "type": "multiple",
    "question": {
      "en": "The company is about to enable multiple currencies. Which two statements should the admin share first? Choose 2.",
      "fr": "L’entreprise va activer les devises multiples. Quelles deux affirmations l’admin doit-il partager d’abord ? Choisis 2."
    },
    "options": [
      {
        "en": "Exchange rates are updated automatically every day by Salesforce",
        "fr": "Les taux de change sont mis à jour chaque jour par Salesforce"
      },
      {
        "en": "Reports can only show amounts in the corporate currency",
        "fr": "Les rapports ne peuvent afficher que la devise de l’entreprise"
      },
      {
        "en": "Once enabled, multiple currencies can’t be disabled",
        "fr": "Une fois activées, les devises multiples ne peuvent plus être désactivées"
      },
      {
        "en": "Records get a currency field, and existing records take the corporate currency",
        "fr": "Les records reçoivent un champ devise, et les records existants prennent la devise de l’entreprise"
      },
      {
        "en": "Each user must use the corporate currency",
        "fr": "Chaque utilisateur doit utiliser la devise de l’entreprise"
      }
    ],
    "answer": [
      2,
      3
    ],
    "explanation": {
      "en": "Enabling multiple currencies is permanent. It adds a currency code to records; rates are managed in Setup or through the API.",
      "fr": "L’activation des devises multiples est définitive. Elle ajoute un code devise aux records ; les taux se gèrent dans le Setup ou par API."
    },
    "distractorExplanations": {
      "en": [
        "Rates are maintained by the admin or by an integration.",
        "Reports can show converted amounts as well as the record currency.",
        "",
        "",
        "Each user has a personal currency used as the default for new records."
      ],
      "fr": [
        "Les taux sont gérés par l’admin ou par une intégration.",
        "Les rapports peuvent afficher les montants convertis et la devise du record.",
        "",
        "",
        "Chaque utilisateur a une devise personnelle utilisée par défaut pour ses nouveaux records."
      ]
    }
  },
  {
    "id": "hard11-q05",
    "domain": "config",
    "lessonId": "lesson-02",
    "topicId": "user-management",
    "type": "single",
    "question": {
      "en": "A user is locked out after too many failed password attempts and must work right now. What should the admin do?",
      "fr": "Un utilisateur est verrouillé après trop de tentatives de mot de passe et doit travailler tout de suite. Que doit faire l’admin ?"
    },
    "options": [
      {
        "en": "Lengthen the lockout period in Password Policies",
        "fr": "Allonger la durée de verrouillage dans les Password Policies"
      },
      {
        "en": "Click Unlock on the user record",
        "fr": "Cliquer sur Unlock dans la fiche utilisateur"
      },
      {
        "en": "Freeze then unfreeze the user",
        "fr": "Geler puis dégeler l’utilisateur"
      },
      {
        "en": "Deactivate then reactivate the user",
        "fr": "Désactiver puis réactiver l’utilisateur"
      }
    ],
    "answer": 1,
    "explanation": {
      "en": "A locked-out user shows an Unlock button on the user record. Otherwise the lockout ends after the period set in Password Policies.",
      "fr": "Un utilisateur verrouillé a un bouton Unlock sur sa fiche. Sinon le verrouillage prend fin après la durée définie dans les Password Policies."
    },
    "distractorExplanations": {
      "en": [
        "That makes the wait longer, not shorter.",
        "",
        "Freezing is a separate block set by an admin; it doesn’t clear a lockout.",
        "It is disruptive and is not how a lockout is cleared."
      ],
      "fr": [
        "Cela rallonge l’attente au lieu de la raccourcir.",
        "",
        "Le gel est un blocage distinct posé par l’admin ; il n’efface pas un verrouillage.",
        "C’est perturbant et ce n’est pas ainsi qu’on lève un verrouillage."
      ]
    }
  },
  {
    "id": "hard11-q06",
    "domain": "config",
    "lessonId": "lesson-02",
    "topicId": "company-settings",
    "type": "single",
    "question": {
      "en": "A manager based in Tokyo sees her meetings at Paris times. The org default time zone is Paris. What should be changed?",
      "fr": "Une manager basée à Tokyo voit ses réunions à l’heure de Paris. Le fuseau par défaut de l’org est Paris. Que faut-il changer ?"
    },
    "options": [
      {
        "en": "The Time Zone on her user record or personal settings",
        "fr": "Le Time Zone de sa fiche utilisateur ou de ses paramètres personnels"
      },
      {
        "en": "Her Locale",
        "fr": "Sa Locale"
      },
      {
        "en": "Her Language",
        "fr": "Sa Language"
      },
      {
        "en": "The org default time zone in Company Information",
        "fr": "Le fuseau par défaut de l’org dans Company Information"
      }
    ],
    "answer": 0,
    "explanation": {
      "en": "Each user has a personal time zone. Times are stored once and shown in the viewer’s own time zone.",
      "fr": "Chaque utilisateur a son propre fuseau. Les heures sont stockées une fois et affichées dans le fuseau de celui qui regarde."
    },
    "distractorExplanations": {
      "en": [
        "",
        "Locale controls date and number formats, not the time zone.",
        "Language changes the interface text only.",
        "It would affect the default for others; her own setting is the issue."
      ],
      "fr": [
        "",
        "La Locale règle les formats de date et de nombre, pas le fuseau.",
        "La langue change seulement les textes de l’interface.",
        "Cela changerait le défaut des autres ; c’est son propre réglage qui pose problème."
      ]
    }
  },
  {
    "id": "hard11-q07",
    "domain": "config",
    "lessonId": "lesson-02",
    "topicId": "role-hierarchy-sharing",
    "type": "multiple",
    "question": {
      "en": "Which two can be members of a public group? Choose 2.",
      "fr": "Quels deux éléments peuvent être membres d’un groupe public ? Choisis 2."
    },
    "options": [
      {
        "en": "A Contact",
        "fr": "Un Contact"
      },
      {
        "en": "A role and its subordinates",
        "fr": "Un rôle et ses subordonnés"
      },
      {
        "en": "Another public group",
        "fr": "Un autre groupe public"
      },
      {
        "en": "A permission set",
        "fr": "Un permission set"
      },
      {
        "en": "A queue",
        "fr": "Une file"
      }
    ],
    "answer": [
      1,
      2
    ],
    "explanation": {
      "en": "Public group members can be users, roles, roles with subordinates (internal or all), territories and other public groups.",
      "fr": "Les membres d’un groupe public peuvent être des utilisateurs, des rôles, des rôles avec subordonnés, des territoires et d’autres groupes publics."
    },
    "distractorExplanations": {
      "en": [
        "Groups contain users, not Contacts.",
        "",
        "",
        "Permission sets grant permissions; they are not group members.",
        "Queues can’t be members of public groups."
      ],
      "fr": [
        "Les groupes contiennent des utilisateurs, pas des Contacts.",
        "",
        "",
        "Les permission sets donnent des permissions ; ce ne sont pas des membres de groupe.",
        "Les files ne peuvent pas être membres de groupes publics."
      ]
    }
  },
  {
    "id": "hard11-q08",
    "domain": "config",
    "lessonId": "lesson-02",
    "topicId": "licenses",
    "type": "single",
    "question": {
      "en": "A support lead with a Service Cloud license must write and publish Lightning Knowledge articles. Her permission set already includes the Knowledge permissions, but she can’t create articles. What is missing?",
      "fr": "Une responsable support avec une licence Service Cloud doit rédiger et publier des articles Lightning Knowledge. Son permission set contient déjà les permissions Knowledge, mais elle ne peut pas créer d’article. Que manque-t-il ?"
    },
    "options": [
      {
        "en": "A Knowledge Base queue",
        "fr": "Une file Knowledge"
      },
      {
        "en": "A data category for her role",
        "fr": "Une data category pour son rôle"
      },
      {
        "en": "The Marketing User checkbox",
        "fr": "La case Marketing User"
      },
      {
        "en": "The Knowledge User checkbox",
        "fr": "La case Knowledge User"
      }
    ],
    "answer": 3,
    "explanation": {
      "en": "Some features need a feature license on the user record in addition to permissions; Knowledge authoring needs Knowledge User.",
      "fr": "Certaines fonctionnalités exigent une feature license sur la fiche utilisateur en plus des permissions ; la rédaction Knowledge exige Knowledge User."
    },
    "distractorExplanations": {
      "en": [
        "Queues can own articles in workflows but don’t enable authoring.",
        "Categories control which articles she can see, not whether she can author.",
        "It is needed for Campaigns, not Knowledge.",
        ""
      ],
      "fr": [
        "Les files peuvent posséder des articles mais n’activent pas la rédaction.",
        "Les catégories contrôlent les articles visibles, pas le droit de rédiger.",
        "Elle sert aux Campaigns, pas à Knowledge.",
        ""
      ]
    }
  },
  {
    "id": "hard11-q09",
    "domain": "config",
    "lessonId": "lesson-02",
    "topicId": "org-wide-defaults",
    "type": "single",
    "question": {
      "en": "On Accounts, the Sharing button is missing, so reps cannot share a record manually. What is the most likely cause?",
      "fr": "Sur les Accounts, le bouton Sharing n’apparaît pas : les commerciaux ne peuvent pas partager un record manuellement. Quelle est la cause la plus probable ?"
    },
    "options": [
      {
        "en": "Grant Access Using Hierarchies is unchecked",
        "fr": "Grant Access Using Hierarchies est décoché"
      },
      {
        "en": "Account Teams are disabled",
        "fr": "Les Account Teams sont désactivées"
      },
      {
        "en": "The Account OWD is Public Read/Write",
        "fr": "L’OWD Account est Public Read/Write"
      },
      {
        "en": "The reps have no role",
        "fr": "Les commerciaux n’ont pas de rôle"
      }
    ],
    "answer": 2,
    "explanation": {
      "en": "Manual sharing exists only when the OWD is more restrictive than Public Read/Write. With full public access there is nothing to share.",
      "fr": "Le partage manuel n’existe que si l’OWD est plus restrictif que Public Read/Write. Avec un accès public complet, il n’y a rien à partager."
    },
    "distractorExplanations": {
      "en": [
        "This can’t be unchecked for standard objects such as Account, and it doesn’t hide the button.",
        "Teams are a separate feature; manual sharing doesn’t depend on them.",
        "",
        "Manual sharing doesn’t need the owner to have a role."
      ],
      "fr": [
        "Cette option ne se décoche pas sur les objets standard comme Account et ne masque pas le bouton.",
        "Les équipes sont une fonctionnalité distincte ; le partage manuel n’en dépend pas.",
        "",
        "Le partage manuel n’exige pas que le propriétaire ait un rôle."
      ]
    }
  },
  {
    "id": "hard11-q10",
    "domain": "objects",
    "lessonId": "lesson-03",
    "topicId": "fields-data-types",
    "type": "single",
    "question": {
      "en": "Project_Code__c must be unique across Projects, and “ab-1” and “AB-1” must count as the same code. How should the field be set?",
      "fr": "Project_Code__c doit être unique sur les Projects, et « ab-1 » et « AB-1 » doivent compter comme le même code. Comment régler le champ ?"
    },
    "options": [
      {
        "en": "Unique, treating “ABC” and “abc” as different values",
        "fr": "Unique, en traitant « ABC » et « abc » comme des valeurs différentes"
      },
      {
        "en": "Required, with a maximum length",
        "fr": "Obligatoire, avec une longueur maximale"
      },
      {
        "en": "Unique, treating “ABC” and “abc” as duplicate values",
        "fr": "Unique, en traitant « ABC » et « abc » comme des doublons"
      },
      {
        "en": "External ID only",
        "fr": "External ID seulement"
      }
    ],
    "answer": 2,
    "explanation": {
      "en": "A unique text field can be case-sensitive or case-insensitive; the case-insensitive option treats ABC and abc as the same value.",
      "fr": "Un champ texte unique peut être sensible ou non à la casse ; l’option non sensible considère ABC et abc comme identiques."
    },
    "distractorExplanations": {
      "en": [
        "“ab-1” and “AB-1” would both be accepted.",
        "It forces a value but allows duplicates.",
        "",
        "External ID indexes the field for matching; it doesn’t enforce uniqueness by itself."
      ],
      "fr": [
        "« ab-1 » et « AB-1 » seraient tous deux acceptés.",
        "Cela force une valeur mais autorise les doublons.",
        "",
        "External ID indexe le champ pour l’appariement ; il n’impose pas l’unicité seul."
      ]
    }
  },
  {
    "id": "hard11-q11",
    "domain": "objects",
    "lessonId": "lesson-03",
    "topicId": "object-relationships",
    "type": "multiple",
    "question": {
      "en": "Agencies are stored in the custom object Agency__c. The business wants each Contact under an Agency, with a count of Contacts on the Agency. Which two statements are true? Choose 2.",
      "fr": "Les agences sont stockées dans l’objet custom Agency__c. Le métier veut chaque Contact rattaché à une Agency, avec le nombre de Contacts sur l’Agency. Quelles deux affirmations sont vraies ? Choisis 2."
    },
    "options": [
      {
        "en": "A roll-up summary works on a lookup if the lookup is required",
        "fr": "Un roll-up summary marche sur un lookup s’il est obligatoire"
      },
      {
        "en": "Contact can’t be the detail side of a master-detail relationship with a custom object",
        "fr": "Contact ne peut pas être côté detail d’une master-detail avec un objet custom"
      },
      {
        "en": "Converting Agency__c to a standard object solves it",
        "fr": "Convertir Agency__c en objet standard résout le problème"
      },
      {
        "en": "A lookup from Contact to Agency__c works, and a flow can maintain the count",
        "fr": "Un lookup de Contact vers Agency__c fonctionne, et un flow peut maintenir le compteur"
      },
      {
        "en": "A master-detail is allowed once every Contact has an Agency",
        "fr": "Une master-detail est permise dès que chaque Contact a une Agency"
      }
    ],
    "answer": [
      1,
      3
    ],
    "explanation": {
      "en": "Standard objects like Contact can’t be on the detail side of a master-detail with a custom master. A lookup plus automation (or a third-party tool) provides the count.",
      "fr": "Les objets standard comme Contact ne peuvent pas être côté detail d’une master-detail avec un master custom. Un lookup plus une automatisation (ou un outil tiers) donne le compteur."
    },
    "distractorExplanations": {
      "en": [
        "Roll-up summary fields need a master-detail relationship.",
        "",
        "Custom objects can’t be converted into standard objects.",
        "",
        "That condition applies to converting custom lookups, not to a standard detail object."
      ],
      "fr": [
        "Les roll-up summary exigent une relation master-detail.",
        "",
        "Un objet custom ne peut pas devenir un objet standard.",
        "",
        "Cette condition vaut pour convertir des lookups custom, pas pour un objet detail standard."
      ]
    }
  },
  {
    "id": "hard11-q12",
    "domain": "objects",
    "lessonId": "lesson-03",
    "topicId": "fields-data-types",
    "type": "single",
    "question": {
      "en": "The Lead Source value “Fair” must be replaced by “Trade Show” on 3,000 existing records in one step, without Data Loader. “Fair” must stay defined for history. What should the admin use?",
      "fr": "La valeur « Salon » de Lead Source doit être remplacée par « Trade Show » sur 3 000 records existants en une étape, sans Data Loader. « Salon » doit rester définie pour l’historique. Que faut-il utiliser ?"
    },
    "options": [
      {
        "en": "Move the values into a global value set",
        "fr": "Déplacer les valeurs dans un global value set"
      },
      {
        "en": "Delete the value “Fair”",
        "fr": "Supprimer la valeur « Salon »"
      },
      {
        "en": "Deactivate the value “Fair”",
        "fr": "Désactiver la valeur « Salon »"
      },
      {
        "en": "The Replace option of the picklist field",
        "fr": "L’option Replace du champ picklist"
      }
    ],
    "answer": 3,
    "explanation": {
      "en": "Replace updates every record that holds one picklist value to another value, while the old value stays in the field definition.",
      "fr": "Replace met à jour tous les records qui ont une valeur vers une autre, tandis que l’ancienne valeur reste dans la définition du champ."
    },
    "distractorExplanations": {
      "en": [
        "It shares the list across fields; it doesn’t change record values.",
        "The value would no longer be defined, which the business wants to avoid.",
        "Existing records would keep “Fair”; only new selections are prevented.",
        ""
      ],
      "fr": [
        "Cela partage la liste entre champs ; cela ne change pas les valeurs des records.",
        "La valeur ne serait plus définie, ce que le métier veut éviter.",
        "Les records existants garderaient « Salon » ; seules les nouvelles sélections seraient empêchées.",
        ""
      ]
    }
  },
  {
    "id": "hard11-q13",
    "domain": "objects",
    "lessonId": "lesson-03",
    "topicId": "fields-data-types",
    "type": "single",
    "question": {
      "en": "Follow_Up_Date__c must be prefilled with today + 7 days when a user creates a record, and users must be able to change it before saving. What should the admin use?",
      "fr": "Follow_Up_Date__c doit être prérempli à aujourd’hui + 7 jours à la création, et l’utilisateur doit pouvoir le modifier avant d’enregistrer. Que faut-il utiliser ?"
    },
    "options": [
      {
        "en": "A before-save flow that sets the date",
        "fr": "Un flow before-save qui fixe la date"
      },
      {
        "en": "A validation rule that requires the date",
        "fr": "Une validation rule qui exige la date"
      },
      {
        "en": "A formula field TODAY() + 7",
        "fr": "Un champ formule TODAY() + 7"
      },
      {
        "en": "A default value formula TODAY() + 7 on the field",
        "fr": "Une valeur par défaut TODAY() + 7 sur le champ"
      }
    ],
    "answer": 3,
    "explanation": {
      "en": "A default value is set when the new record form opens, so users see it and can change it before saving.",
      "fr": "Une valeur par défaut est posée à l’ouverture du formulaire : l’utilisateur la voit et peut la modifier avant d’enregistrer."
    },
    "distractorExplanations": {
      "en": [
        "Users don’t see the value in the form and the flow could overwrite their choice.",
        "It forces a value but doesn’t propose one.",
        "Formula fields are read-only and recalculate every day.",
        ""
      ],
      "fr": [
        "L’utilisateur ne voit pas la valeur dans le formulaire et le flow pourrait écraser son choix.",
        "Elle impose une valeur mais n’en propose aucune.",
        "Les champs formule sont en lecture seule et changent chaque jour.",
        ""
      ]
    }
  },
  {
    "id": "hard11-q14",
    "domain": "objects",
    "lessonId": "lesson-03",
    "topicId": "lightning-app-builder",
    "type": "single",
    "question": {
      "en": "In the Sales app, sales managers need a different Home page from the reps. What should the admin do?",
      "fr": "Dans l’app Sales, les managers doivent avoir une page d’accueil différente de celle des commerciaux. Que doit faire l’admin ?"
    },
    "options": [
      {
        "en": "A Home page assigned by app and profile",
        "fr": "Une page Home attribuée par app et Profile"
      },
      {
        "en": "Create a second Sales app for managers",
        "fr": "Créer une seconde app Sales pour les managers"
      },
      {
        "en": "Add the manager components to the utility bar",
        "fr": "Ajouter les composants manager dans la barre d’utilitaires"
      },
      {
        "en": "Set the page as the org default Home page",
        "fr": "Définir la page comme Home par défaut de l’org"
      }
    ],
    "answer": 0,
    "explanation": {
      "en": "Home pages can be assigned as org default, app default, or by app and profile, the most specific assignment wins.",
      "fr": "Les pages Home s’attribuent par défaut de l’org, par défaut de l’app, ou par app et Profile ; l’affectation la plus précise l’emporte."
    },
    "distractorExplanations": {
      "en": [
        "",
        "Heavy: the page can be assigned by profile inside the same app.",
        "The utility bar is the same for all users of the app.",
        "Everyone without a more specific assignment would get it, reps included."
      ],
      "fr": [
        "",
        "Lourd : la page peut être attribuée par Profile dans la même app.",
        "La barre d’utilitaires est la même pour tous les utilisateurs de l’app.",
        "Tous ceux sans affectation plus précise l’auraient, commerciaux compris."
      ]
    }
  },
  {
    "id": "hard11-q15",
    "domain": "objects",
    "lessonId": "lesson-03",
    "topicId": "lightning-app-builder",
    "type": "single",
    "question": {
      "en": "The Sales Ops team wants one page in the Sales app with a report chart, a list view and a screen flow, not tied to any record. What should the admin create?",
      "fr": "L’équipe Sales Ops veut une page dans l’app Sales avec un graphique de rapport, une list view et un screen flow, sans lien avec un record. Que créer ?"
    },
    "options": [
      {
        "en": "A record page",
        "fr": "Une record page"
      },
      {
        "en": "An App Page",
        "fr": "Une App Page"
      },
      {
        "en": "A dashboard",
        "fr": "Un dashboard"
      },
      {
        "en": "The utility bar",
        "fr": "La barre d’utilitaires"
      }
    ],
    "answer": 1,
    "explanation": {
      "en": "App pages are standalone Lightning pages that can combine any components and be added as a tab of an app.",
      "fr": "Les App Pages sont des pages Lightning autonomes qui combinent tous types de composants et s’ajoutent comme onglet d’une app."
    },
    "distractorExplanations": {
      "en": [
        "Record pages display a specific record.",
        "",
        "Dashboards hold report components, not list views and flows.",
        "It holds small tools in a footer, not a full page."
      ],
      "fr": [
        "Les record pages affichent un record précis.",
        "",
        "Les dashboards contiennent des composants de rapport, pas des list views et des flows.",
        "Elle contient de petits outils en pied de page, pas une page complète."
      ]
    }
  },
  {
    "id": "hard11-q16",
    "domain": "objects",
    "lessonId": "lesson-03",
    "topicId": "lightning-app-builder",
    "type": "single",
    "question": {
      "en": "The admin saved a new Account record page in Lightning App Builder, but users still see the old page. What is missing?",
      "fr": "L’admin a enregistré une nouvelle page Account dans Lightning App Builder, mais les utilisateurs voient toujours l’ancienne. Que manque-t-il ?"
    },
    "options": [
      {
        "en": "Adding the page to the page layout",
        "fr": "Ajouter la page au page layout"
      },
      {
        "en": "Deploying it with a change set",
        "fr": "La déployer avec un change set"
      },
      {
        "en": "Clearing the users’ browser cache",
        "fr": "Vider le cache des navigateurs"
      },
      {
        "en": "Activating the page and assigning it",
        "fr": "Activer la page et l’attribuer"
      }
    ],
    "answer": 3,
    "explanation": {
      "en": "Saving a Lightning page does not publish it. Activation assigns it as org default, app default, or by app, record type and profile.",
      "fr": "Enregistrer une page Lightning ne la publie pas. L’activation l’attribue par défaut de l’org, de l’app, ou par app, record type et Profile."
    },
    "distractorExplanations": {
      "en": [
        "Layouts don’t reference Lightning pages.",
        "The page is already in this org; it only needs activation.",
        "A saved page isn’t shown until it is assigned, whatever the cache.",
        ""
      ],
      "fr": [
        "Les layouts ne référencent pas les pages Lightning.",
        "La page est déjà dans cette org ; il suffit de l’activer.",
        "Une page enregistrée ne s’affiche pas tant qu’elle n’est pas attribuée, quel que soit le cache.",
        ""
      ]
    }
  },
  {
    "id": "hard11-q17",
    "domain": "objects",
    "lessonId": "lesson-03",
    "topicId": "page-layouts",
    "type": "single",
    "question": {
      "en": "In global search results for Accounts, users want to see the Phone and Account Owner columns. What should the admin change?",
      "fr": "Dans les résultats de recherche globale des Accounts, les utilisateurs veulent voir les colonnes Phone et Account Owner. Que modifier ?"
    },
    "options": [
      {
        "en": "The Account page layout",
        "fr": "Le page layout d’Account"
      },
      {
        "en": "An Account list view",
        "fr": "Une list view Account"
      },
      {
        "en": "The Account search layouts",
        "fr": "Les search layouts d’Account"
      },
      {
        "en": "The Account compact layout",
        "fr": "Le compact layout d’Account"
      }
    ],
    "answer": 2,
    "explanation": {
      "en": "Search layouts define which fields appear as columns in search results and lookup dialogs.",
      "fr": "Les search layouts définissent les champs affichés en colonnes dans les résultats de recherche et les fenêtres de lookup."
    },
    "distractorExplanations": {
      "en": [
        "It arranges the record detail page.",
        "List view columns don’t change search results.",
        "",
        "It defines the highlights panel and mobile header, not search columns."
      ],
      "fr": [
        "Il organise la page de détail du record.",
        "Les colonnes d’une list view ne changent pas la recherche.",
        "",
        "Il définit le panneau de résumé et l’en-tête mobile, pas les colonnes de recherche."
      ]
    }
  },
  {
    "id": "hard11-q18",
    "domain": "objects",
    "lessonId": "lesson-03",
    "topicId": "page-layouts",
    "type": "multiple",
    "question": {
      "en": "A rep creates a list view called “My Hot Accounts”. Which two statements are true? Choose 2.",
      "fr": "Un commercial crée une list view « Mes Accounts chauds ». Quelles deux affirmations sont vraies ? Choisis 2."
    },
    "options": [
      {
        "en": "Without the Manage Public List Views permission, only the rep can see it",
        "fr": "Sans la permission Manage Public List Views, lui seul peut la voir"
      },
      {
        "en": "Anyone who sees the list view only sees the records they can access",
        "fr": "Toute personne qui voit la list view n’y voit que les records auxquels elle a accès"
      },
      {
        "en": "A list view can show fields of child records such as Opportunities",
        "fr": "Une list view peut afficher des champs d’enfants comme les Opportunities"
      },
      {
        "en": "Sharing the list view gives access to its records",
        "fr": "Partager la list view donne accès à ses records"
      },
      {
        "en": "Only administrators can create list views",
        "fr": "Seuls les administrateurs peuvent créer des list views"
      }
    ],
    "answer": [
      0,
      1
    ],
    "explanation": {
      "en": "Users create private list views; sharing them with groups or roles needs Manage Public List Views. Visibility of a list view never overrides sharing.",
      "fr": "Les utilisateurs créent des list views privées ; les partager à des groupes ou rôles demande Manage Public List Views. La visibilité d’une list view ne remplace jamais le partage."
    },
    "distractorExplanations": {
      "en": [
        "",
        "",
        "List views show fields of the object itself, not child records.",
        "List views never change record access.",
        "Users can create private list views."
      ],
      "fr": [
        "",
        "",
        "Une list view affiche les champs de l’objet lui-même, pas ceux des enfants.",
        "Une list view ne change jamais l’accès aux records.",
        "Les utilisateurs peuvent créer des list views privées."
      ]
    }
  },
  {
    "id": "hard11-q19",
    "domain": "sales",
    "lessonId": "lesson-04",
    "topicId": "opportunity-management",
    "type": "single",
    "question": {
      "en": "When a rep sets an Opportunity to the Stage “Proposal”, Probability must default to 60% instead of 50%. What should the admin change?",
      "fr": "Quand un commercial passe une Opportunity au Stage « Proposal », la Probability doit valoir 60 % au lieu de 50 % par défaut. Que modifier ?"
    },
    "options": [
      {
        "en": "A validation rule on Probability",
        "fr": "Une validation rule sur Probability"
      },
      {
        "en": "A record-triggered flow that sets Probability",
        "fr": "Un record-triggered flow qui fixe Probability"
      },
      {
        "en": "The Stage value’s probability",
        "fr": "La probabilité de la valeur de Stage"
      },
      {
        "en": "The forecast category of the stage",
        "fr": "La forecast category du stage"
      }
    ],
    "answer": 2,
    "explanation": {
      "en": "Each Stage value carries a default probability and forecast category, edited on the Stage picklist.",
      "fr": "Chaque valeur de Stage porte une probabilité et une forecast category par défaut, réglées sur la picklist Stage."
    },
    "distractorExplanations": {
      "en": [
        "It can block values but doesn’t set a default.",
        "It works, but duplicates a built-in setting of each Stage value.",
        "",
        "It decides the forecast column, not the probability."
      ],
      "fr": [
        "Elle peut bloquer des valeurs mais ne fixe pas de défaut.",
        "Cela marche, mais double un réglage natif de chaque valeur de Stage.",
        "",
        "Elle décide de la colonne de prévision, pas de la probabilité."
      ]
    }
  },
  {
    "id": "hard11-q20",
    "domain": "sales",
    "lessonId": "lesson-04",
    "topicId": "lead-management",
    "type": "multiple",
    "question": {
      "en": "A Lead is converted into a new Account, Contact and Opportunity. Which two statements are true? Choose 2.",
      "fr": "Un Lead est converti en nouveaux Account, Contact et Opportunity. Quelles deux affirmations sont vraies ? Choisis 2."
    },
    "options": [
      {
        "en": "The converted Lead becomes read-only for users without “View and Edit Converted Leads”",
        "fr": "Le Lead converti devient non modifiable pour les utilisateurs sans « View and Edit Converted Leads »"
      },
      {
        "en": "A Convert can be undone with an Unconvert button",
        "fr": "Une conversion s’annule avec un bouton Unconvert"
      },
      {
        "en": "Open and completed activities of the Lead move to the new records",
        "fr": "Les activités ouvertes et terminées du Lead passent aux nouveaux records"
      },
      {
        "en": "The Lead record is deleted",
        "fr": "Le record Lead est supprimé"
      },
      {
        "en": "Custom Lead fields are copied to all three records automatically",
        "fr": "Les champs custom du Lead sont copiés automatiquement dans les trois records"
      }
    ],
    "answer": [
      0,
      2
    ],
    "explanation": {
      "en": "Conversion keeps the Lead (converted, normally read-only) and transfers its activities and mapped fields to the new Account, Contact and Opportunity.",
      "fr": "La conversion garde le Lead (converti, normalement en lecture seule) et transfère ses activités et ses champs mappés vers les nouveaux records."
    },
    "distractorExplanations": {
      "en": [
        "",
        "There is no standard way to unconvert a Lead.",
        "",
        "It is kept with converted status and links to the new records.",
        "Custom fields are copied only if they are mapped."
      ],
      "fr": [
        "",
        "Il n’existe pas de moyen standard d’annuler une conversion.",
        "",
        "Il est conservé avec un statut converti et des liens vers les nouveaux records.",
        "Les champs custom ne sont copiés que s’ils sont mappés."
      ]
    }
  },
  {
    "id": "hard11-q21",
    "domain": "sales",
    "lessonId": "lesson-04",
    "topicId": "campaign-management",
    "type": "single",
    "question": {
      "en": "Marketing has a Contact report with 800 existing Contacts and must add them to a campaign, without exporting a file. What should they use?",
      "fr": "Le marketing a un rapport de 800 Contacts existants et doit les ajouter à une campagne, sans exporter de fichier. Que faut-il utiliser ?"
    },
    "options": [
      {
        "en": "Add to Campaign from the report",
        "fr": "Add to Campaign depuis le rapport"
      },
      {
        "en": "Web-to-Lead with a campaign field",
        "fr": "Web-to-Lead avec un champ campagne"
      },
      {
        "en": "A campaign hierarchy",
        "fr": "Une hiérarchie de campagnes"
      },
      {
        "en": "A lead assignment rule",
        "fr": "Une lead assignment rule"
      }
    ],
    "answer": 0,
    "explanation": {
      "en": "Lead and Contact reports offer Add to Campaign, which adds the report’s records as members with a chosen status.",
      "fr": "Les rapports Leads et Contacts proposent Add to Campaign, qui ajoute les records du rapport comme membres avec un statut choisi."
    },
    "distractorExplanations": {
      "en": [
        "",
        "It creates new Leads from a web form.",
        "It groups campaigns; it doesn’t add members.",
        "It assigns Lead owners, not campaign members."
      ],
      "fr": [
        "",
        "Il crée des Leads à partir d’un formulaire web.",
        "Elle regroupe des campagnes ; elle n’ajoute pas de membres.",
        "Elle affecte des propriétaires de Lead, pas des membres de campagne."
      ]
    }
  },
  {
    "id": "hard11-q22",
    "domain": "sales",
    "lessonId": "lesson-04",
    "topicId": "sales-productivity",
    "type": "single",
    "question": {
      "en": "A sales manager does not see her team’s numbers in Collaborative Forecasts, while each rep sees their own forecast. What should the admin check?",
      "fr": "Une manager ne voit pas les chiffres de son équipe dans Collaborative Forecasts, alors que chaque commercial voit sa prévision. Que doit vérifier l’admin ?"
    },
    "options": [
      {
        "en": "That the forecast categories are mapped",
        "fr": "Que les forecast categories sont mappées"
      },
      {
        "en": "Her forecast manager setting in the hierarchy",
        "fr": "Son réglage de forecast manager dans la hiérarchie"
      },
      {
        "en": "That she is in each Opportunity Team",
        "fr": "Qu’elle est dans chaque Opportunity Team"
      },
      {
        "en": "That a sharing rule gives her the reps’ Opportunities",
        "fr": "Qu’une sharing rule lui donne les Opportunities des commerciaux"
      }
    ],
    "answer": 1,
    "explanation": {
      "en": "Forecasts roll up through the role hierarchy to the user designated as forecast manager for each role.",
      "fr": "Les prévisions remontent par la hiérarchie des rôles jusqu’à l’utilisateur désigné forecast manager de chaque rôle."
    },
    "distractorExplanations": {
      "en": [
        "Reps already see forecasts, so categories work; the rollup to her is missing.",
        "",
        "Team membership doesn’t build forecast rollups.",
        "Record access doesn’t make her a forecast manager."
      ],
      "fr": [
        "Les commerciaux voient déjà leurs prévisions, donc les catégories marchent ; c’est le cumul vers elle qui manque.",
        "",
        "Être dans une équipe ne crée pas de cumul de prévisions.",
        "L’accès aux records ne fait pas d’elle une forecast manager."
      ]
    }
  },
  {
    "id": "hard11-q23",
    "domain": "sales",
    "lessonId": "lesson-04",
    "topicId": "opportunity-management",
    "type": "single",
    "question": {
      "en": "40 subsidiaries must appear under their global group company, and users want to view the whole structure from any Account. What should the admin use?",
      "fr": "40 filiales doivent apparaître sous leur maison mère, et les utilisateurs veulent voir toute la structure depuis n’importe quel Account. Que faut-il utiliser ?"
    },
    "options": [
      {
        "en": "The Parent Account field",
        "fr": "Le champ Parent Account"
      },
      {
        "en": "Person Accounts",
        "fr": "Les Person Accounts"
      },
      {
        "en": "Account Teams",
        "fr": "Les Account Teams"
      },
      {
        "en": "Contacts to Multiple Accounts",
        "fr": "Contacts to Multiple Accounts"
      }
    ],
    "answer": 0,
    "explanation": {
      "en": "Parent Account builds an account hierarchy that users can display with View Account Hierarchy.",
      "fr": "Parent Account construit une hiérarchie de comptes que l’on affiche avec View Account Hierarchy."
    },
    "distractorExplanations": {
      "en": [
        "",
        "They model individuals, not company groups.",
        "Teams list users working on an Account, not company structure.",
        "It links Contacts to several Accounts, not Accounts to each other."
      ],
      "fr": [
        "",
        "Ils modélisent des particuliers, pas des groupes d’entreprises.",
        "Les équipes listent des utilisateurs, pas la structure d’entreprise.",
        "Il relie des Contacts à plusieurs Accounts, pas des Accounts entre eux."
      ]
    }
  },
  {
    "id": "hard11-q24",
    "domain": "sales",
    "lessonId": "lesson-04",
    "topicId": "lead-management",
    "type": "single",
    "question": {
      "en": "Marketing imports 5,000 Leads with the Data Import Wizard. The Leads must be routed by the active lead assignment rule. What should they do?",
      "fr": "Le marketing importe 5 000 Leads avec le Data Import Wizard. Les Leads doivent être routés par la lead assignment rule active. Que faire ?"
    },
    "options": [
      {
        "en": "Run a scheduled flow after the import",
        "fr": "Lancer un flow planifié après l’import"
      },
      {
        "en": "Nothing, the rule always runs on imports",
        "fr": "Rien, la règle s’exécute toujours à l’import"
      },
      {
        "en": "Select the assignment rule option in the wizard",
        "fr": "Cocher l’option de règle d’affectation dans l’assistant"
      },
      {
        "en": "Set the import file’s Owner column to the queue",
        "fr": "Mettre la colonne Owner du fichier sur la file"
      }
    ],
    "answer": 2,
    "explanation": {
      "en": "The Data Import Wizard lets the admin apply the active lead assignment rule to imported Leads.",
      "fr": "Le Data Import Wizard permet d’appliquer la lead assignment rule active aux Leads importés."
    },
    "distractorExplanations": {
      "en": [
        "Heavy: the wizard already offers the option.",
        "Imports don’t apply the rule unless asked.",
        "",
        "All Leads would go to one queue instead of following the rule entries."
      ],
      "fr": [
        "Lourd : l’assistant propose déjà l’option.",
        "Les imports n’appliquent pas la règle sauf si on le demande.",
        "",
        "Tous les Leads iraient dans une seule file au lieu de suivre les entrées de la règle."
      ]
    }
  },
  {
    "id": "hard11-q25",
    "domain": "service",
    "lessonId": "lesson-04",
    "topicId": "service-automation",
    "type": "single",
    "question": {
      "en": "Customers who submit a Case through the web form must receive an email with their case number, with a different template for Gold customers. What should the admin configure?",
      "fr": "Les clients qui créent un Case par le formulaire web doivent recevoir un email avec le numéro de Case, avec un modèle différent pour les clients Gold. Que configurer ?"
    },
    "options": [
      {
        "en": "A case assignment rule",
        "fr": "Une case assignment rule"
      },
      {
        "en": "A case auto-response rule",
        "fr": "Une case auto-response rule"
      },
      {
        "en": "An escalation rule",
        "fr": "Une escalation rule"
      },
      {
        "en": "A macro",
        "fr": "Une macro"
      }
    ],
    "answer": 1,
    "explanation": {
      "en": "Case auto-response rules send the template of the first matching entry to the customer who created the Case from the web or email.",
      "fr": "Les case auto-response rules envoient au client le modèle de la première entrée correspondante quand il crée un Case par le web ou l’email."
    },
    "distractorExplanations": {
      "en": [
        "It sets the owner and can notify the owner, not the customer.",
        "",
        "It acts when Cases stay open too long.",
        "Agents run macros by hand; nothing is sent automatically."
      ],
      "fr": [
        "Elle fixe le propriétaire et peut le prévenir, pas le client.",
        "",
        "Elle agit quand les Cases restent ouverts trop longtemps.",
        "Les agents lancent les macros à la main ; rien n’est envoyé automatiquement."
      ]
    }
  },
  {
    "id": "hard11-q26",
    "domain": "service",
    "lessonId": "lesson-04",
    "topicId": "service-automation",
    "type": "single",
    "question": {
      "en": "With Omni-Channel, agents must receive only chat work when they set themselves to “Available for Chat”, and only Cases when they choose “Available for Cases”. What should the admin configure?",
      "fr": "Avec Omni-Channel, les agents doivent recevoir uniquement des chats quand ils se mettent « Disponible chat », et uniquement des Cases avec « Disponible Cases ». Que configurer ?"
    },
    "options": [
      {
        "en": "A routing configuration with a higher priority for chat",
        "fr": "Une routing configuration avec une priorité plus haute pour le chat"
      },
      {
        "en": "Presence statuses, each linked to the matching service channel",
        "fr": "Des presence statuses, chacun relié au service channel correspondant"
      },
      {
        "en": "Skills for chat and for Cases",
        "fr": "Des skills pour le chat et les Cases"
      },
      {
        "en": "Two queues with different members",
        "fr": "Deux files avec des membres différents"
      }
    ],
    "answer": 1,
    "explanation": {
      "en": "A presence status lists the service channels an agent can receive work from while in that status.",
      "fr": "Un presence status liste les service channels dont l’agent peut recevoir du travail dans ce statut."
    },
    "distractorExplanations": {
      "en": [
        "Priority orders work; it doesn’t limit the channel to the chosen status.",
        "",
        "Skills describe agent abilities; they don’t follow the status the agent picks.",
        "Agents would get the same work whatever status they choose."
      ],
      "fr": [
        "La priorité ordonne le travail ; elle ne limite pas le canal au statut choisi.",
        "",
        "Les skills décrivent les compétences ; elles ne suivent pas le statut choisi.",
        "Les agents recevraient le même travail quel que soit leur statut."
      ]
    }
  },
  {
    "id": "hard11-q27",
    "domain": "service",
    "lessonId": "lesson-04",
    "topicId": "service-automation",
    "type": "single",
    "question": {
      "en": "Agents type the same short sentences in emails and chats all day and want to insert them with a few keystrokes. What should the admin provide?",
      "fr": "Les agents tapent toute la journée les mêmes phrases courtes dans les emails et les chats et veulent les insérer en quelques touches. Que fournir ?"
    },
    "options": [
      {
        "en": "Email templates",
        "fr": "Des modèles d’email"
      },
      {
        "en": "Knowledge articles",
        "fr": "Des articles Knowledge"
      },
      {
        "en": "Macros",
        "fr": "Des macros"
      },
      {
        "en": "Quick Text",
        "fr": "Quick Text"
      }
    ],
    "answer": 3,
    "explanation": {
      "en": "Quick Text stores short reusable messages that agents insert into emails, chats and other fields.",
      "fr": "Quick Text stocke de courts messages réutilisables que les agents insèrent dans emails, chats et autres champs."
    },
    "distractorExplanations": {
      "en": [
        "Templates build whole emails and don’t work in chats.",
        "Articles document solutions; they are not short reusable phrases.",
        "Macros run a series of actions; they are heavier than inserting a sentence.",
        ""
      ],
      "fr": [
        "Les modèles construisent des emails entiers et ne servent pas dans les chats.",
        "Les articles documentent des solutions ; ce ne sont pas des phrases courtes.",
        "Les macros exécutent une série d’actions ; c’est plus lourd qu’insérer une phrase.",
        ""
      ]
    }
  },
  {
    "id": "hard11-q28",
    "domain": "service",
    "lessonId": "lesson-04",
    "topicId": "case-management",
    "type": "multiple",
    "question": {
      "en": "Which two statements about Web-to-Case are true? Choose 2.",
      "fr": "Quelles deux affirmations sur Web-to-Case sont vraies ? Choisis 2."
    },
    "options": [
      {
        "en": "Visitors must log in before submitting the form",
        "fr": "Les visiteurs doivent se connecter avant d’envoyer le formulaire"
      },
      {
        "en": "The form can create records of any custom object",
        "fr": "Le formulaire peut créer des records de n’importe quel objet custom"
      },
      {
        "en": "An org can capture up to 5,000 Cases in 24 hours",
        "fr": "Une org peut recevoir jusqu’à 5 000 Cases en 24 heures"
      },
      {
        "en": "Each submission creates a new Contact",
        "fr": "Chaque envoi crée un nouveau Contact"
      },
      {
        "en": "New Cases can be routed by the active case assignment rule",
        "fr": "Les nouveaux Cases peuvent être routés par la case assignment rule active"
      }
    ],
    "answer": [
      2,
      4
    ],
    "explanation": {
      "en": "Web-to-Case has a daily limit (5,000 Cases per 24 hours), can use the active assignment rule and matches Contacts by email.",
      "fr": "Web-to-Case a une limite (5 000 Cases par 24 heures), peut utiliser la règle d’affectation active et rattache les Contacts par email."
    },
    "distractorExplanations": {
      "en": [
        "The form is public HTML on the company website.",
        "Web-to-Case creates Cases only.",
        "",
        "Web-to-Case links the Case to a Contact with the same email if one exists; it doesn’t create Contacts.",
        ""
      ],
      "fr": [
        "Le formulaire est du HTML public sur le site de l’entreprise.",
        "Web-to-Case ne crée que des Cases.",
        "",
        "Web-to-Case relie le Case à un Contact de même email s’il existe ; il ne crée pas de Contact.",
        ""
      ]
    }
  },
  {
    "id": "hard11-q29",
    "domain": "service",
    "lessonId": "lesson-04",
    "topicId": "case-management",
    "type": "single",
    "question": {
      "en": "A new Case Status value “Resolved - No Reply” must count as closed in reports and in the Closed checkbox. What should the admin do?",
      "fr": "Une nouvelle valeur de Status « Résolu - sans réponse » doit compter comme fermée dans les rapports et la case Closed. Que doit faire l’admin ?"
    },
    "options": [
      {
        "en": "Mark the value as Closed in the Case Status picklist",
        "fr": "Marquer la valeur comme Closed dans la picklist Case Status"
      },
      {
        "en": "A validation rule that blocks edits on that status",
        "fr": "Une validation rule qui bloque les modifications sur ce statut"
      },
      {
        "en": "Add the value to a support process",
        "fr": "Ajouter la valeur à un support process"
      },
      {
        "en": "A flow that sets IsClosed to true",
        "fr": "Un flow qui met IsClosed à vrai"
      }
    ],
    "answer": 0,
    "explanation": {
      "en": "Each Case Status value has a Closed flag; Cases in a closed status get IsClosed = true.",
      "fr": "Chaque valeur de Case Status a un indicateur Closed ; les Cases dans un statut fermé ont IsClosed = vrai."
    },
    "distractorExplanations": {
      "en": [
        "",
        "Locking edits doesn’t make the Case closed.",
        "This makes it available for a record type, not closed.",
        "IsClosed is read-only; it comes from the status definition."
      ],
      "fr": [
        "",
        "Bloquer les modifications ne ferme pas le Case.",
        "Cela la rend disponible pour un record type, pas fermée.",
        "IsClosed est en lecture seule ; il découle de la définition du statut."
      ]
    }
  },
  {
    "id": "hard11-q30",
    "domain": "service",
    "lessonId": "lesson-04",
    "topicId": "service-automation",
    "type": "multiple",
    "question": {
      "en": "Which two statements about Omni-Channel routing configurations are true? Choose 2.",
      "fr": "Quelles deux affirmations sur les routing configurations Omni-Channel sont vraies ? Choisis 2."
    },
    "options": [
      {
        "en": "They push work to agents even when they are at full capacity",
        "fr": "Elles poussent du travail aux agents même à pleine capacité"
      },
      {
        "en": "They add agents to queues",
        "fr": "Elles ajoutent des agents aux files"
      },
      {
        "en": "They only work with Cases",
        "fr": "Elles ne fonctionnent qu’avec les Cases"
      },
      {
        "en": "Routing priority decides which queue’s work is pushed first",
        "fr": "La priorité de routage décide quelle file est servie en premier"
      },
      {
        "en": "They set how much agent capacity each work item uses",
        "fr": "Elles définissent la capacité d’agent consommée par chaque élément"
      }
    ],
    "answer": [
      3,
      4
    ],
    "explanation": {
      "en": "A routing configuration, linked to queues, sets routing model, priority and the capacity each item consumes.",
      "fr": "Une routing configuration, liée aux files, définit le modèle de routage, la priorité et la capacité consommée par élément."
    },
    "distractorExplanations": {
      "en": [
        "Omni-Channel waits until the agent has enough capacity.",
        "Agents are added as queue members, not by the routing configuration.",
        "Any object enabled as a service channel can be routed.",
        "",
        ""
      ],
      "fr": [
        "Omni-Channel attend que l’agent ait assez de capacité.",
        "Les agents sont membres des files, ce n’est pas la routing configuration qui les ajoute.",
        "Tout objet activé comme service channel peut être routé.",
        "",
        ""
      ]
    }
  },
  {
    "id": "hard11-q31",
    "domain": "productivity",
    "lessonId": "lesson-05",
    "topicId": "chatter",
    "type": "single",
    "question": {
      "en": "A manager wants one feed that combines updates from 10 key Accounts and 5 strategic Opportunities, separate from everything else they follow. What should they create?",
      "fr": "Une manager veut un fil qui réunit les mises à jour de 10 Accounts clés et 5 Opportunities stratégiques, séparé de tout ce qu’elle suit par ailleurs. Que créer ?"
    },
    "options": [
      {
        "en": "Follow the records and read the “What I Follow” feed",
        "fr": "Suivre les records et lire le fil « Ce que je suis »"
      },
      {
        "en": "A dashboard",
        "fr": "Un dashboard"
      },
      {
        "en": "A private Chatter group",
        "fr": "Un groupe Chatter privé"
      },
      {
        "en": "A Chatter stream",
        "fr": "Un Chatter stream"
      }
    ],
    "answer": 3,
    "explanation": {
      "en": "Chatter streams combine the feeds of chosen records, people and groups into one custom feed.",
      "fr": "Les Chatter streams réunissent les fils de records, personnes et groupes choisis dans un fil personnalisé."
    },
    "distractorExplanations": {
      "en": [
        "That feed mixes these records with everything else she follows.",
        "Dashboards show report data, not feed updates.",
        "Group feeds show posts made in the group, not record updates.",
        ""
      ],
      "fr": [
        "Ce fil mélange ces records avec tout ce qu’elle suit par ailleurs.",
        "Les dashboards montrent des données de rapport, pas des mises à jour de fil.",
        "Le fil d’un groupe montre les posts du groupe, pas les mises à jour des records.",
        ""
      ]
    }
  },
  {
    "id": "hard11-q32",
    "domain": "productivity",
    "lessonId": "lesson-05",
    "topicId": "activities",
    "type": "single",
    "question": {
      "en": "Reps book the demo room for customer meetings and want to see when it is free. What should the admin set up?",
      "fr": "Les commerciaux réservent la salle de démo pour leurs rendez-vous et veulent voir quand elle est libre. Que doit mettre en place l’admin ?"
    },
    "options": [
      {
        "en": "A shared Task",
        "fr": "Une Task partagée"
      },
      {
        "en": "A custom object for bookings",
        "fr": "Un objet custom de réservations"
      },
      {
        "en": "A resource calendar for the room",
        "fr": "Un calendrier de ressource pour la salle"
      },
      {
        "en": "A queue for the room",
        "fr": "Une file pour la salle"
      }
    ],
    "answer": 2,
    "explanation": {
      "en": "Public and resource calendars represent shared resources such as rooms; inviting them to Events shows their availability.",
      "fr": "Les calendriers publics et de ressource représentent des ressources partagées comme des salles ; les inviter aux Events montre leur disponibilité."
    },
    "distractorExplanations": {
      "en": [
        "Tasks are to-dos without a time slot.",
        "It rebuilds what calendars already do, without a calendar view.",
        "",
        "Queues own records; they don’t show availability."
      ],
      "fr": [
        "Les Tasks sont des choses à faire sans créneau horaire.",
        "Il reconstruit ce que font les calendriers, sans vue agenda.",
        "",
        "Les files possèdent des records ; elles ne montrent pas de disponibilité."
      ]
    }
  },
  {
    "id": "hard11-q33",
    "domain": "productivity",
    "lessonId": "lesson-05",
    "topicId": "activities",
    "type": "single",
    "question": {
      "en": "Reps work in Outlook all day. They want to see Salesforce records next to each email and log emails to Salesforce from there. What should the admin set up?",
      "fr": "Les commerciaux travaillent toute la journée dans Outlook. Ils veulent voir les records Salesforce à côté de chaque email et enregistrer les emails depuis là. Que mettre en place ?"
    },
    "options": [
      {
        "en": "The Gmail integration",
        "fr": "L’intégration Gmail"
      },
      {
        "en": "The Outlook integration",
        "fr": "L’intégration Outlook"
      },
      {
        "en": "Einstein Activity Capture alone",
        "fr": "Einstein Activity Capture seul"
      },
      {
        "en": "Email to Salesforce",
        "fr": "Email to Salesforce"
      }
    ],
    "answer": 1,
    "explanation": {
      "en": "The Outlook integration shows related Salesforce records in a side panel and lets users log emails and events.",
      "fr": "L’intégration Outlook affiche les records Salesforce liés dans un panneau latéral et permet d’enregistrer emails et événements."
    },
    "distractorExplanations": {
      "en": [
        "It works in Gmail, not Outlook.",
        "",
        "It syncs activity automatically but doesn’t add a Salesforce panel in Outlook.",
        "It logs emails sent in Bcc but shows no records in Outlook."
      ],
      "fr": [
        "Elle fonctionne dans Gmail, pas dans Outlook.",
        "",
        "Il synchronise automatiquement mais n’ajoute pas de panneau Salesforce dans Outlook.",
        "Il enregistre les emails envoyés en Cci mais n’affiche aucun record dans Outlook."
      ]
    }
  },
  {
    "id": "hard11-q34",
    "domain": "productivity",
    "lessonId": "lesson-05",
    "topicId": "appexchange",
    "type": "multiple",
    "question": {
      "en": "The admin wants to uninstall a managed package that is no longer used. Which two statements are true? Choose 2.",
      "fr": "L’admin veut désinstaller un managed package qui ne sert plus. Quelles deux affirmations sont vraies ? Choisis 2."
    },
    "options": [
      {
        "en": "Uninstall fails if components outside the package reference package components",
        "fr": "La désinstallation échoue si des composants hors package référencent des composants du package"
      },
      {
        "en": "Only the publisher can uninstall a managed package",
        "fr": "Seul l’éditeur peut désinstaller un managed package"
      },
      {
        "en": "An uninstall can be undone from the Recycle Bin for 15 days",
        "fr": "Une désinstallation s’annule depuis la corbeille pendant 15 jours"
      },
      {
        "en": "Package data stays in hidden fields after uninstall",
        "fr": "Les données du package restent dans des champs cachés"
      },
      {
        "en": "Uninstalling deletes the package’s components and their data",
        "fr": "La désinstallation supprime les composants du package et leurs données"
      }
    ],
    "answer": [
      0,
      4
    ],
    "explanation": {
      "en": "Before uninstalling, remove references from your own components. Uninstall removes the package’s metadata and data.",
      "fr": "Avant de désinstaller, retirez les références depuis vos composants. La désinstallation supprime métadonnées et données du package."
    },
    "distractorExplanations": {
      "en": [
        "",
        "Admins of the subscriber org uninstall it from Installed Packages.",
        "Uninstalled packages are not restored from the Recycle Bin.",
        "The data is deleted with the components (an export can be saved first).",
        ""
      ],
      "fr": [
        "",
        "Les admins de l’org cliente le désinstallent depuis Installed Packages.",
        "Les packages désinstallés ne se restaurent pas depuis la corbeille.",
        "Les données sont supprimées avec les composants (on peut d’abord en sauvegarder un export).",
        ""
      ]
    }
  },
  {
    "id": "hard11-q35",
    "domain": "productivity",
    "lessonId": "lesson-05",
    "topicId": "appexchange",
    "type": "single",
    "question": {
      "en": "The admin wants to try an AppExchange app with the company’s own configuration and realistic data before deciding, without risk to production. What should the admin do?",
      "fr": "L’admin veut essayer une app AppExchange avec la configuration de l’entreprise et des données réalistes avant de décider, sans risque pour la production. Que faire ?"
    },
    "options": [
      {
        "en": "Install the package in a sandbox first",
        "fr": "Installer d’abord le package dans une sandbox"
      },
      {
        "en": "Use the listing’s Test Drive",
        "fr": "Utiliser le Test Drive de la fiche"
      },
      {
        "en": "Read the reviews on the listing",
        "fr": "Lire les avis de la fiche"
      },
      {
        "en": "Install it in production for administrators only",
        "fr": "L’installer en production pour les admins seulement"
      }
    ],
    "answer": 0,
    "explanation": {
      "en": "Installing in a sandbox lets the admin test the app against the org’s own setup and data before a production install.",
      "fr": "Installer en sandbox permet de tester l’app avec la configuration et les données de l’org avant la production."
    },
    "distractorExplanations": {
      "en": [
        "",
        "A Test Drive uses the publisher’s sample org, not your configuration.",
        "Useful, but it is not a test with your configuration.",
        "It still changes production metadata."
      ],
      "fr": [
        "",
        "Un Test Drive utilise une org d’exemple de l’éditeur, pas votre configuration.",
        "Utile, mais ce n’est pas un test avec votre configuration.",
        "Cela modifie quand même les métadonnées de production."
      ]
    }
  },
  {
    "id": "hard11-q36",
    "domain": "productivity",
    "lessonId": "lesson-05",
    "topicId": "chatter",
    "type": "single",
    "question": {
      "en": "The owner of a Chatter group wants a message to stay highlighted at the top of the group until a set date. What should they use?",
      "fr": "Le propriétaire d’un groupe Chatter veut qu’un message reste mis en avant en haut du groupe jusqu’à une date donnée. Que doit-il utiliser ?"
    },
    "options": [
      {
        "en": "A bookmark on the post",
        "fr": "Un favori sur le post"
      },
      {
        "en": "A group announcement",
        "fr": "Une annonce de groupe"
      },
      {
        "en": "A poll",
        "fr": "Un sondage"
      },
      {
        "en": "A topic on the post",
        "fr": "Un topic sur le post"
      }
    ],
    "answer": 1,
    "explanation": {
      "en": "Group announcements are shown at the top of the group until their expiration date.",
      "fr": "Les annonces de groupe s’affichent en haut du groupe jusqu’à leur date d’expiration."
    },
    "distractorExplanations": {
      "en": [
        "Bookmarks are personal; others don’t see them.",
        "",
        "A poll asks a question; it is not kept on top.",
        "Topics classify posts; they don’t keep them on top."
      ],
      "fr": [
        "Les favoris sont personnels ; les autres ne les voient pas.",
        "",
        "Un sondage pose une question ; il ne reste pas en haut.",
        "Les topics classent les posts ; ils ne les gardent pas en haut."
      ]
    }
  },
  {
    "id": "hard11-q37",
    "domain": "data-analytics",
    "lessonId": "lesson-06",
    "topicId": "data-loader",
    "type": "single",
    "question": {
      "en": "The admin loads Opportunity Products with Data Loader. Which ID ties each line to both a product and its price in a price book?",
      "fr": "L’admin charge des Opportunity Products avec Data Loader. Quel ID relie chaque ligne à la fois à un produit et à son prix dans un catalogue ?"
    },
    "options": [
      {
        "en": "The Opportunity’s Amount",
        "fr": "L’Amount de l’Opportunity"
      },
      {
        "en": "Pricebook2Id",
        "fr": "Pricebook2Id"
      },
      {
        "en": "PricebookEntryId",
        "fr": "PricebookEntryId"
      },
      {
        "en": "ProductCode",
        "fr": "ProductCode"
      }
    ],
    "answer": 2,
    "explanation": {
      "en": "An Opportunity Product (OpportunityLineItem) references a price book entry, which links a product to a price in a price book.",
      "fr": "Un Opportunity Product (OpportunityLineItem) référence une entrée de catalogue, qui relie un produit à un prix dans un catalogue."
    },
    "distractorExplanations": {
      "en": [
        "Amount is calculated from the lines.",
        "It identifies the price book, not a product’s price in it.",
        "",
        "It is a text code on the product, not an ID with a price."
      ],
      "fr": [
        "Amount est calculé à partir des lignes.",
        "Il identifie le catalogue, pas le prix d’un produit dedans.",
        "",
        "C’est un code texte du produit, pas un ID lié à un prix."
      ]
    }
  },
  {
    "id": "hard11-q38",
    "domain": "data-analytics",
    "lessonId": "lesson-06",
    "topicId": "data-quality",
    "type": "single",
    "question": {
      "en": "Once Approved__c is checked, users must not change the Amount of an Opportunity, but all other fields must stay editable. What should the admin create?",
      "fr": "Une fois Approved__c coché, les utilisateurs ne doivent plus modifier l’Amount d’une Opportunity, mais les autres champs restent modifiables. Que créer ?"
    },
    "options": [
      {
        "en": "Make Amount read-only on the page layout",
        "fr": "Mettre Amount en lecture seule sur le page layout"
      },
      {
        "en": "Field-level security Read Only on Amount",
        "fr": "Field-level security en Read Only sur Amount"
      },
      {
        "en": "A validation rule: AND(Approved__c, ISCHANGED(Amount))",
        "fr": "Une validation rule : AND(Approved__c, ISCHANGED(Amount))"
      },
      {
        "en": "Lock the record with an approval process",
        "fr": "Verrouiller le record avec un approval process"
      }
    ],
    "answer": 2,
    "explanation": {
      "en": "ISCHANGED detects an edit to a field; combined with the approval flag, the rule blocks only that change.",
      "fr": "ISCHANGED détecte la modification d’un champ ; combinée à l’indicateur d’approbation, la règle bloque seulement ce changement."
    },
    "distractorExplanations": {
      "en": [
        "Always read-only in the UI, and still editable through the API.",
        "Amount would be read-only all the time, even before approval.",
        "",
        "Locking blocks every field, not only Amount."
      ],
      "fr": [
        "Toujours en lecture seule à l’écran, et encore modifiable par API.",
        "Amount serait toujours en lecture seule, même avant l’approbation.",
        "",
        "Le verrouillage bloque tous les champs, pas seulement Amount."
      ]
    }
  },
  {
    "id": "hard11-q39",
    "domain": "data-analytics",
    "lessonId": "lesson-06",
    "topicId": "data-quality",
    "type": "single",
    "question": {
      "en": "Three Contact records describe the same person. The admin wants to keep one record, choose which field values to keep and move related records to it. What should the admin use?",
      "fr": "Trois Contacts décrivent la même personne. L’admin veut garder un record, choisir les valeurs à conserver et y déplacer les records liés. Que faut-il utiliser ?"
    },
    "options": [
      {
        "en": "Merge Contacts",
        "fr": "Merge Contacts"
      },
      {
        "en": "Delete the two extra Contacts",
        "fr": "Supprimer les deux Contacts en trop"
      },
      {
        "en": "A Data Loader upsert",
        "fr": "Un upsert Data Loader"
      },
      {
        "en": "A duplicate rule",
        "fr": "Une duplicate rule"
      }
    ],
    "answer": 0,
    "explanation": {
      "en": "Merge combines up to three records into a master record, lets the user pick field values and reparents related records.",
      "fr": "Merge combine jusqu’à trois records dans un record maître, permet de choisir les valeurs et rattache les records liés."
    },
    "distractorExplanations": {
      "en": [
        "",
        "Their related records and history would be lost or orphaned.",
        "It updates or inserts; it doesn’t merge records or move related records.",
        "It acts on new saves; it doesn’t merge existing records."
      ],
      "fr": [
        "",
        "Leurs records liés et leur historique seraient perdus ou orphelins.",
        "Il met à jour ou insère ; il ne fusionne pas et ne déplace pas les records liés.",
        "Elle agit sur les nouveaux enregistrements ; elle ne fusionne pas l’existant."
      ]
    }
  },
  {
    "id": "hard11-q40",
    "domain": "data-analytics",
    "lessonId": "lesson-06",
    "topicId": "import-wizard",
    "type": "multiple",
    "question": {
      "en": "The admin must import 70,000 Contacts. Which two statements are true? Choose 2.",
      "fr": "L’admin doit importer 70 000 Contacts. Quelles deux affirmations sont vraies ? Choisis 2."
    },
    "options": [
      {
        "en": "Data Import Wizard must be installed on the computer",
        "fr": "Le Data Import Wizard s’installe sur l’ordinateur"
      },
      {
        "en": "Data Import Wizard can’t import more than 50,000 records at a time",
        "fr": "Le Data Import Wizard ne peut pas importer plus de 50 000 records à la fois"
      },
      {
        "en": "Data Loader can only insert, not update",
        "fr": "Data Loader peut seulement insérer, pas mettre à jour"
      },
      {
        "en": "Data Loader can’t load custom objects",
        "fr": "Data Loader ne charge pas les objets custom"
      },
      {
        "en": "Data Loader can handle this volume in one job",
        "fr": "Data Loader peut traiter ce volume en un seul job"
      }
    ],
    "answer": [
      1,
      4
    ],
    "explanation": {
      "en": "The wizard handles up to 50,000 records for common objects; Data Loader handles larger volumes (up to 5 million) and every operation.",
      "fr": "L’assistant gère jusqu’à 50 000 records pour les objets courants ; Data Loader gère de plus gros volumes (jusqu’à 5 millions) et toutes les opérations."
    },
    "distractorExplanations": {
      "en": [
        "It runs in the browser from Setup.",
        "",
        "It supports insert, update, upsert, delete, hard delete and export.",
        "Data Loader supports standard and custom objects.",
        ""
      ],
      "fr": [
        "Il s’utilise dans le navigateur depuis le Setup.",
        "",
        "Il gère insert, update, upsert, delete, hard delete et export.",
        "Data Loader gère objets standard et custom.",
        ""
      ]
    }
  },
  {
    "id": "hard11-q41",
    "domain": "data-analytics",
    "lessonId": "lesson-07",
    "topicId": "report-filters",
    "type": "single",
    "question": {
      "en": "In a summary report of Opportunities grouped by Owner, owners whose total Amount is below 50,000 must appear in red. What should the admin add?",
      "fr": "Dans un rapport d’Opportunities regroupé par Owner, les propriétaires dont le total est inférieur à 50 000 doivent apparaître en rouge. Que faut-il ajouter ?"
    },
    "options": [
      {
        "en": "A filter Amount < 50,000",
        "fr": "Un filtre Amount < 50 000"
      },
      {
        "en": "A bucket field on Amount",
        "fr": "Un bucket field sur Amount"
      },
      {
        "en": "A row-level formula",
        "fr": "Une row-level formula"
      },
      {
        "en": "Conditional formatting",
        "fr": "Une mise en forme conditionnelle"
      }
    ],
    "answer": 3,
    "explanation": {
      "en": "Conditional formatting colors summary values of summary and matrix reports by ranges.",
      "fr": "La mise en forme conditionnelle colore les valeurs récapitulatives des rapports summary et matrix selon des seuils."
    },
    "distractorExplanations": {
      "en": [
        "It would hide other owners and filter records, not group totals.",
        "Buckets group records into ranges; they don’t color group totals.",
        "It calculates per record, not per group, and adds no color.",
        ""
      ],
      "fr": [
        "Il masquerait les autres propriétaires et filtrerait des records, pas des totaux.",
        "Les buckets regroupent par tranches ; ils ne colorent pas les totaux.",
        "Elle calcule par record, pas par groupe, et n’ajoute pas de couleur.",
        ""
      ]
    }
  },
  {
    "id": "hard11-q42",
    "domain": "data-analytics",
    "lessonId": "lesson-07",
    "topicId": "report-filters",
    "type": "single",
    "question": {
      "en": "A manager wants the sum of Amount with owners as rows and close months as columns, with totals both ways. Which report format fits?",
      "fr": "Un manager veut la somme d’Amount avec les propriétaires en lignes et les mois de clôture en colonnes, avec des totaux dans les deux sens. Quel format choisir ?"
    },
    "options": [
      {
        "en": "Matrix",
        "fr": "Matrix"
      },
      {
        "en": "Tabular",
        "fr": "Tabular"
      },
      {
        "en": "Summary with two row groupings",
        "fr": "Summary avec deux regroupements de lignes"
      },
      {
        "en": "Joined",
        "fr": "Joined"
      }
    ],
    "answer": 0,
    "explanation": {
      "en": "Matrix reports group by rows and columns and show subtotals for each.",
      "fr": "Les matrix reports regroupent en lignes et en colonnes avec des sous-totaux pour chacun."
    },
    "distractorExplanations": {
      "en": [
        "",
        "Tabular reports have no groupings.",
        "Months would be nested rows, not columns.",
        "Joined reports combine blocks of report types; they don’t cross rows and columns."
      ],
      "fr": [
        "",
        "Les rapports tabulaires n’ont pas de regroupements.",
        "Les mois seraient des lignes imbriquées, pas des colonnes.",
        "Les joined reports combinent des blocs ; ils ne croisent pas lignes et colonnes."
      ]
    }
  },
  {
    "id": "hard11-q43",
    "domain": "data-analytics",
    "lessonId": "lesson-07",
    "topicId": "dashboards",
    "type": "multiple",
    "question": {
      "en": "Which two statements about Lightning dashboard components are true? Choose 2.",
      "fr": "Quelles deux affirmations sur les composants de dashboard Lightning sont vraies ? Choisis 2."
    },
    "options": [
      {
        "en": "Each component takes its data from one source report",
        "fr": "Chaque composant tire ses données d’un seul rapport source"
      },
      {
        "en": "A component can combine two source reports",
        "fr": "Un composant peut combiner deux rapports sources"
      },
      {
        "en": "Components always show live data at every view",
        "fr": "Les composants montrent toujours les données en direct"
      },
      {
        "en": "Clicking a component opens its source report",
        "fr": "Cliquer sur un composant ouvre son rapport source"
      },
      {
        "en": "Each component can have its own running user",
        "fr": "Chaque composant peut avoir son utilisateur d’exécution"
      }
    ],
    "answer": [
      0,
      3
    ],
    "explanation": {
      "en": "A dashboard component visualizes one source report; data is as of the last refresh and the running user applies to the whole dashboard.",
      "fr": "Un composant visualise un rapport source ; les données datent du dernier rafraîchissement et l’utilisateur d’exécution vaut pour tout le dashboard."
    },
    "distractorExplanations": {
      "en": [
        "",
        "One component, one source report.",
        "They show data as of the last refresh.",
        "",
        "The running user is set for the whole dashboard."
      ],
      "fr": [
        "",
        "Un composant, un rapport source.",
        "Ils montrent les données du dernier rafraîchissement.",
        "",
        "L’utilisateur d’exécution se règle pour tout le dashboard."
      ]
    }
  },
  {
    "id": "hard11-q44",
    "domain": "data-analytics",
    "lessonId": "lesson-07",
    "topicId": "subscriptions",
    "type": "single",
    "question": {
      "en": "The sales director wants the pipeline dashboard refreshed and emailed every weekday at 7:00, before the morning meeting. What should be set up?",
      "fr": "Le directeur commercial veut que le dashboard du pipeline soit rafraîchi et envoyé par email chaque jour ouvré à 7 h, avant la réunion du matin. Que mettre en place ?"
    },
    "options": [
      {
        "en": "Enable historical trending",
        "fr": "Activer le historical trending"
      },
      {
        "en": "Subscribe to one of the source reports",
        "fr": "S’abonner à l’un des rapports sources"
      },
      {
        "en": "A dashboard subscription",
        "fr": "Un abonnement au dashboard"
      },
      {
        "en": "Make the dashboard dynamic",
        "fr": "Rendre le dashboard dynamique"
      }
    ],
    "answer": 2,
    "explanation": {
      "en": "A dashboard subscription refreshes the dashboard on its schedule and emails it to the subscribers.",
      "fr": "Un abonnement au dashboard le rafraîchit selon sa planification et l’envoie par email aux abonnés."
    },
    "distractorExplanations": {
      "en": [
        "It tracks changes over time; it doesn’t schedule anything.",
        "Only that report would be sent, not the dashboard.",
        "",
        "It changes whose data is shown, not when it refreshes or is sent."
      ],
      "fr": [
        "Il suit les évolutions ; il ne planifie rien.",
        "Seul ce rapport serait envoyé, pas le dashboard.",
        "",
        "Cela change les données affichées selon le lecteur, pas l’heure d’envoi."
      ]
    }
  },
  {
    "id": "hard11-q45",
    "domain": "data-analytics",
    "lessonId": "lesson-06",
    "topicId": "data-quality",
    "type": "single",
    "question": {
      "en": "For compliance, each custom field must record who owns it, how it is used and whether it holds personal data, directly in Salesforce. What should the admin use?",
      "fr": "Pour la conformité, chaque champ custom doit indiquer qui en est responsable, son usage et s’il contient des données personnelles, directement dans Salesforce. Que faut-il utiliser ?"
    },
    "options": [
      {
        "en": "Field history tracking on each field",
        "fr": "Le suivi d’historique de chaque champ"
      },
      {
        "en": "The field’s data classification settings",
        "fr": "Les paramètres de classification du champ"
      },
      {
        "en": "The field’s Description",
        "fr": "La Description du champ"
      },
      {
        "en": "Encrypting the sensitive fields",
        "fr": "Chiffrer les champs sensibles"
      }
    ],
    "answer": 1,
    "explanation": {
      "en": "Data classification metadata on fields documents ownership, usage, sensitivity and compliance categories.",
      "fr": "Les métadonnées de classification des champs documentent responsabilité, usage, sensibilité et catégories de conformité."
    },
    "distractorExplanations": {
      "en": [
        "It tracks value changes, not ownership or sensitivity.",
        "",
        "Free text: it can’t be filtered or reported consistently.",
        "Encryption protects data; it doesn’t document it."
      ],
      "fr": [
        "Il suit les changements de valeur, pas la responsabilité ni la sensibilité.",
        "",
        "Texte libre : impossible de filtrer ou d’analyser de façon fiable.",
        "Le chiffrement protège la donnée ; il ne la documente pas."
      ]
    }
  },
  {
    "id": "hard11-q46",
    "domain": "data-analytics",
    "lessonId": "lesson-07",
    "topicId": "report-types",
    "type": "single",
    "question": {
      "en": "The admin created a custom report type, but users don’t see it when they create a report. The admin can see it. What is the most likely cause?",
      "fr": "L’admin a créé un custom report type, mais les utilisateurs ne le voient pas en créant un rapport. L’admin le voit. Quelle est la cause la plus probable ?"
    },
    "options": [
      {
        "en": "Users lack access to the report folder",
        "fr": "Les utilisateurs n’ont pas accès au dossier de rapports"
      },
      {
        "en": "The report type has fewer than four objects",
        "fr": "Le report type a moins de quatre objets"
      },
      {
        "en": "Users need the Modify All Data permission",
        "fr": "Les utilisateurs ont besoin de Modify All Data"
      },
      {
        "en": "Its deployment status is still In Development",
        "fr": "Son statut de déploiement est encore In Development"
      }
    ],
    "answer": 3,
    "explanation": {
      "en": "A custom report type In Development is visible only to users who can manage report types. Set it to Deployed to share it.",
      "fr": "Un custom report type In Development n’est visible que par ceux qui gèrent les report types. Passez-le en Deployed pour le partager."
    },
    "distractorExplanations": {
      "en": [
        "Folders hold saved reports, not report types.",
        "Four is the maximum, not a minimum.",
        "Report types don’t require it once deployed.",
        ""
      ],
      "fr": [
        "Les dossiers contiennent des rapports, pas des report types.",
        "Quatre est un maximum, pas un minimum.",
        "Les report types ne l’exigent pas une fois déployés.",
        ""
      ]
    }
  },
  {
    "id": "hard11-q47",
    "domain": "automation",
    "lessonId": "lesson-08",
    "topicId": "approvals",
    "type": "single",
    "question": {
      "en": "Opportunities with a Discount above 20% must enter the discount approval process automatically when saved, without users clicking anything. What should the admin build?",
      "fr": "Les Opportunities avec une remise supérieure à 20 % doivent entrer automatiquement dans l’approval process à l’enregistrement, sans clic des utilisateurs. Que construire ?"
    },
    "options": [
      {
        "en": "A validation rule on Discount",
        "fr": "Une validation rule sur Discount"
      },
      {
        "en": "The approval process alone, with entry criteria Discount > 20%",
        "fr": "L’approval process seul, avec des critères Discount > 20 %"
      },
      {
        "en": "An assignment rule",
        "fr": "Une assignment rule"
      },
      {
        "en": "A record-triggered flow with the Submit for Approval action",
        "fr": "Un record-triggered flow avec l’action Submit for Approval"
      }
    ],
    "answer": 3,
    "explanation": {
      "en": "Approval processes start on submission. A flow’s Submit for Approval action submits records automatically.",
      "fr": "Un approval process démarre à la soumission. L’action Submit for Approval d’un flow soumet automatiquement."
    },
    "distractorExplanations": {
      "en": [
        "It would block the save instead of starting an approval.",
        "Entry criteria only check eligibility; something must still submit the record.",
        "Assignment rules exist for Leads and Cases and set owners.",
        ""
      ],
      "fr": [
        "Elle bloquerait l’enregistrement au lieu de lancer une approbation.",
        "Les critères vérifient seulement l’éligibilité ; il faut encore soumettre le record.",
        "Les assignment rules existent pour Leads et Cases et fixent des propriétaires.",
        ""
      ]
    }
  },
  {
    "id": "hard11-q48",
    "domain": "automation",
    "lessonId": "lesson-08",
    "topicId": "flow-builder",
    "type": "single",
    "question": {
      "en": "A flow must loop over all open Cases of an Account, but its Get Records element returns only one Case. What should the admin change?",
      "fr": "Un flow doit parcourir tous les Cases ouverts d’un Account, mais son Get Records ne renvoie qu’un Case. Que modifier ?"
    },
    "options": [
      {
        "en": "Use a Decision element",
        "fr": "Utiliser une Decision"
      },
      {
        "en": "Add a Loop before Get Records",
        "fr": "Ajouter un Loop avant Get Records"
      },
      {
        "en": "Store all records in Get Records",
        "fr": "Stocker tous les records dans Get Records"
      },
      {
        "en": "Remove the filter on Status",
        "fr": "Retirer le filtre sur Status"
      }
    ],
    "answer": 2,
    "explanation": {
      "en": "Get Records can store only the first record or all records as a collection; loops need the collection.",
      "fr": "Get Records stocke soit le premier record, soit tous les records en collection ; les boucles ont besoin de la collection."
    },
    "distractorExplanations": {
      "en": [
        "Decisions branch; they don’t fetch records.",
        "The loop needs the collection first; order is Get Records, then Loop.",
        "",
        "It would return closed Cases too, and still store only one."
      ],
      "fr": [
        "Une Decision crée des branches ; elle ne récupère pas de records.",
        "La boucle a besoin de la collection d’abord : Get Records puis Loop.",
        "",
        "Cela renverrait aussi les Cases fermés, et n’en stockerait toujours qu’un."
      ]
    }
  },
  {
    "id": "hard11-q49",
    "domain": "automation",
    "lessonId": "lesson-08",
    "topicId": "flow-builder",
    "type": "single",
    "question": {
      "en": "Employee onboarding needs IT, then HR, then the manager to each complete their own screens, possibly days apart, tracked as one process with work items. What should the admin use?",
      "fr": "L’intégration d’un salarié exige que l’IT, puis les RH, puis le manager remplissent chacun leurs écrans, parfois à plusieurs jours d’écart, suivis comme un seul processus avec des tâches. Que faut-il utiliser ?"
    },
    "options": [
      {
        "en": "Flow Orchestration",
        "fr": "Flow Orchestration"
      },
      {
        "en": "An approval process",
        "fr": "Un approval process"
      },
      {
        "en": "One long screen flow",
        "fr": "Un seul long screen flow"
      },
      {
        "en": "A schedule-triggered flow",
        "fr": "Un schedule-triggered flow"
      }
    ],
    "answer": 0,
    "explanation": {
      "en": "Flow Orchestration chains stages and steps across users, creating work items that each person completes in turn.",
      "fr": "Flow Orchestration enchaîne étapes et tâches entre utilisateurs, avec des work items que chacun complète à son tour."
    },
    "distractorExplanations": {
      "en": [
        "",
        "Approvals collect approve or reject decisions, not forms filled by each team.",
        "One user runs a screen flow; it can’t hand screens to other people days later.",
        "It runs in the background on a schedule; it has no screens for users."
      ],
      "fr": [
        "",
        "Les approbations recueillent des décisions, pas des formulaires remplis par chaque équipe.",
        "Un seul utilisateur exécute un screen flow ; il ne passe pas d’écrans à d’autres personnes des jours plus tard.",
        "Il tourne en arrière-plan selon un planning ; il n’a pas d’écrans pour les utilisateurs."
      ]
    }
  },
  {
    "id": "hard11-q50",
    "domain": "automation",
    "lessonId": "lesson-08",
    "topicId": "record-triggered-flow",
    "type": "multiple",
    "question": {
      "en": "Which two statements about before-save record-triggered flows (fast field updates) are true? Choose 2.",
      "fr": "Quelles deux affirmations sur les record-triggered flows before-save (fast field updates) sont vraies ? Choisis 2."
    },
    "options": [
      {
        "en": "They run after the record is committed to the database",
        "fr": "Ils s’exécutent après l’enregistrement en base"
      },
      {
        "en": "They can’t use Decision elements",
        "fr": "Ils ne peuvent pas utiliser de Decision"
      },
      {
        "en": "They are faster than after-save flows for updating fields on the triggering record",
        "fr": "Ils sont plus rapides que les flows after-save pour modifier le record déclencheur"
      },
      {
        "en": "They can’t create related records or send emails",
        "fr": "Ils ne peuvent pas créer de records liés ni envoyer d’emails"
      },
      {
        "en": "They can update the parent Account of the record",
        "fr": "Ils peuvent modifier l’Account parent du record"
      }
    ],
    "answer": [
      2,
      3
    ],
    "explanation": {
      "en": "Before-save flows change the triggering record without an extra save, which is fast, but they can’t perform actions or touch other records.",
      "fr": "Les flows before-save modifient le record déclencheur sans enregistrement supplémentaire, donc vite, mais ne font ni actions ni modifications d’autres records."
    },
    "distractorExplanations": {
      "en": [
        "They run before the save; after-save flows run after it.",
        "Decisions, assignments and formulas are available.",
        "",
        "",
        "They can only change the triggering record."
      ],
      "fr": [
        "Ils s’exécutent avant l’enregistrement ; les flows after-save après.",
        "Decisions, assignments et formules sont disponibles.",
        "",
        "",
        "Ils ne modifient que le record déclencheur."
      ]
    }
  },
  {
    "id": "hard11-q51",
    "domain": "automation",
    "lessonId": "lesson-08",
    "topicId": "screen-scheduled-flow",
    "type": "single",
    "question": {
      "en": "In a screen flow, the phone number entered must have exactly 10 digits before the agent can go to the next screen. What should the admin use?",
      "fr": "Dans un screen flow, le numéro saisi doit avoir exactement 10 chiffres avant que l’agent puisse passer à l’écran suivant. Que faut-il utiliser ?"
    },
    "options": [
      {
        "en": "Conditional visibility",
        "fr": "La visibilité conditionnelle"
      },
      {
        "en": "Input validation on the component",
        "fr": "Une validation de saisie sur le composant"
      },
      {
        "en": "A Decision after the screen that loops back",
        "fr": "Une Decision après l’écran qui revient en arrière"
      },
      {
        "en": "A validation rule on the object",
        "fr": "Une validation rule sur l’objet"
      }
    ],
    "answer": 1,
    "explanation": {
      "en": "Screen input components accept a validation formula and error message that block navigation until the value is valid.",
      "fr": "Les composants de saisie acceptent une formule de validation et un message qui bloquent la navigation tant que la valeur est invalide."
    },
    "distractorExplanations": {
      "en": [
        "It shows or hides components; it doesn’t check values.",
        "",
        "It works but is clumsy and shows no inline error.",
        "It runs only when a record is saved, maybe screens later or never."
      ],
      "fr": [
        "Elle affiche ou masque des composants ; elle ne contrôle pas les valeurs.",
        "",
        "Cela marche mais c’est maladroit et sans message d’erreur sur le champ.",
        "Elle ne s’exécute qu’à l’enregistrement d’un record, plusieurs écrans plus tard ou jamais."
      ]
    }
  },
  {
    "id": "hard11-q52",
    "domain": "automation",
    "lessonId": "lesson-08",
    "topicId": "automation-governance",
    "type": "single",
    "question": {
      "en": "Two record-triggered after-save flows on Opportunity must always run in the same order. What should the admin set?",
      "fr": "Deux record-triggered flows after-save sur Opportunity doivent toujours s’exécuter dans le même ordre. Que régler ?"
    },
    "options": [
      {
        "en": "Flow Trigger Explorer alone",
        "fr": "Flow Trigger Explorer seul"
      },
      {
        "en": "The Trigger Order value on each flow",
        "fr": "La valeur Trigger Order de chaque flow"
      },
      {
        "en": "The flows’ API names in alphabetical order",
        "fr": "Les noms API des flows dans l’ordre alphabétique"
      },
      {
        "en": "Activate them one after the other",
        "fr": "Les activer l’un après l’autre"
      }
    ],
    "answer": 1,
    "explanation": {
      "en": "Trigger Order (1 to 2000) sets the run order of record-triggered flows on the same object and timing.",
      "fr": "Trigger Order (1 à 2000) fixe l’ordre d’exécution des record-triggered flows du même objet et moment."
    },
    "distractorExplanations": {
      "en": [
        "It shows the order; the order itself comes from Trigger Order.",
        "",
        "Name order is only a tie-breaker, not a reliable control.",
        "Activation date doesn’t define a stable order."
      ],
      "fr": [
        "Il montre l’ordre ; l’ordre lui-même vient de Trigger Order.",
        "",
        "L’ordre des noms n’est qu’un départage, pas un contrôle fiable.",
        "La date d’activation ne définit pas un ordre stable."
      ]
    }
  },
  {
    "id": "hard11-q53",
    "domain": "automation",
    "lessonId": "lesson-08",
    "topicId": "flow-builder",
    "type": "single",
    "question": {
      "en": "A flow holds a collection of Opportunities and needs only the 5 with the highest Amount, without another query. Which element fits?",
      "fr": "Un flow contient une collection d’Opportunities et n’a besoin que des 5 au plus gros Amount, sans nouvelle requête. Quel élément utiliser ?"
    },
    "options": [
      {
        "en": "Collection Sort with a limit of 5",
        "fr": "Collection Sort avec une limite de 5"
      },
      {
        "en": "An Assignment with Equals Count",
        "fr": "Un Assignment avec Equals Count"
      },
      {
        "en": "A second Get Records",
        "fr": "Un second Get Records"
      },
      {
        "en": "Collection Filter on Amount",
        "fr": "Collection Filter sur Amount"
      }
    ],
    "answer": 0,
    "explanation": {
      "en": "Collection Sort orders a collection by fields and can keep only the first N items.",
      "fr": "Collection Sort trie une collection par champs et peut ne garder que les N premiers éléments."
    },
    "distractorExplanations": {
      "en": [
        "",
        "It counts items; it doesn’t pick the top ones.",
        "It works but adds the query the admin wants to avoid.",
        "It keeps items that meet conditions, but doesn’t rank them."
      ],
      "fr": [
        "",
        "Il compte les éléments ; il ne choisit pas les premiers.",
        "Cela marche mais ajoute la requête à éviter.",
        "Il garde les éléments qui respectent des conditions, sans les classer."
      ]
    }
  },
  {
    "id": "hard11-q54",
    "domain": "automation",
    "lessonId": "lesson-08",
    "topicId": "screen-scheduled-flow",
    "type": "single",
    "question": {
      "en": "On the first day of each month, a summary record must be created for each active Region__c record. No user action or record change triggers it. What should the admin build?",
      "fr": "Le premier jour de chaque mois, un record de synthèse doit être créé pour chaque Region__c active. Aucune action ni modification de record ne le déclenche. Que construire ?"
    },
    "options": [
      {
        "en": "A platform event-triggered flow",
        "fr": "Un platform event-triggered flow"
      },
      {
        "en": "A screen flow on the Home page",
        "fr": "Un screen flow sur la page d’accueil"
      },
      {
        "en": "A schedule-triggered flow running monthly on active Region__c records",
        "fr": "Un schedule-triggered flow mensuel sur les Region__c actives"
      },
      {
        "en": "A scheduled path in a record-triggered flow",
        "fr": "Un scheduled path dans un record-triggered flow"
      }
    ],
    "answer": 2,
    "explanation": {
      "en": "Schedule-triggered flows run at a set time and frequency, optionally for each record that meets filter conditions.",
      "fr": "Les schedule-triggered flows s’exécutent à heure et fréquence fixes, éventuellement pour chaque record qui respecte des filtres."
    },
    "distractorExplanations": {
      "en": [
        "It needs an event to be published.",
        "Someone would have to run it each month.",
        "",
        "Scheduled paths start from a record change and a date on that record, not the calendar."
      ],
      "fr": [
        "Il a besoin qu’un événement soit publié.",
        "Quelqu’un devrait le lancer chaque mois.",
        "",
        "Les scheduled paths partent d’un changement de record et d’une date du record, pas du calendrier."
      ]
    }
  },
  {
    "id": "hard11-q55",
    "domain": "automation",
    "lessonId": "lesson-08",
    "topicId": "approvals",
    "type": "single",
    "question": {
      "en": "A purchase request must be approved by any one of three buyers, whoever answers first. How should the approval step be set?",
      "fr": "Une demande d’achat doit être approuvée par l’un des trois acheteurs, le premier qui répond. Comment régler l’étape d’approbation ?"
    },
    "options": [
      {
        "en": "Three steps, one per buyer",
        "fr": "Trois étapes, une par acheteur"
      },
      {
        "en": "Three approvers with unanimous approval",
        "fr": "Trois approbateurs avec approbation unanime"
      },
      {
        "en": "A delegated approver for one buyer",
        "fr": "Un approbateur délégué pour un acheteur"
      },
      {
        "en": "Three approvers with the first response option",
        "fr": "Trois approbateurs avec l’option première réponse"
      }
    ],
    "answer": 3,
    "explanation": {
      "en": "With several approvers in a step, the admin chooses unanimous approval or the first response, which decides for everyone.",
      "fr": "Avec plusieurs approbateurs dans une étape, l’admin choisit l’unanimité ou la première réponse, qui décide pour tous."
    },
    "distractorExplanations": {
      "en": [
        "Each buyer would approve in sequence.",
        "All three would have to approve.",
        "Delegation covers absence; it doesn’t make the first answer decide.",
        ""
      ],
      "fr": [
        "Chaque acheteur approuverait à son tour.",
        "Les trois devraient approuver.",
        "La délégation couvre une absence ; elle ne fait pas décider la première réponse.",
        ""
      ]
    }
  },
  {
    "id": "hard11-q56",
    "domain": "agentforce",
    "lessonId": "lesson-09",
    "topicId": "prompt-builder",
    "type": "single",
    "question": {
      "en": "A prompt template must take an Account and a Product as inputs and be called from a flow and from an agent action. Which prompt template type fits?",
      "fr": "Un prompt template doit prendre un Account et un Product en entrées et être appelé depuis un flow et une action d’agent. Quel type de prompt template choisir ?"
    },
    "options": [
      {
        "en": "Field Generation",
        "fr": "Field Generation"
      },
      {
        "en": "Record Summary",
        "fr": "Record Summary"
      },
      {
        "en": "Flex",
        "fr": "Flex"
      },
      {
        "en": "Sales Email",
        "fr": "Sales Email"
      }
    ],
    "answer": 2,
    "explanation": {
      "en": "Flex templates define their own inputs (several objects or values) and can be invoked by flows, Apex and agents.",
      "fr": "Les templates Flex définissent leurs propres entrées (plusieurs objets ou valeurs) et sont appelés par des flows, Apex et des agents."
    },
    "distractorExplanations": {
      "en": [
        "It is bound to one object’s field on a record page.",
        "It summarizes one record of one object.",
        "",
        "It drafts emails in the email composer."
      ],
      "fr": [
        "Il est lié à un champ d’un objet sur une page de record.",
        "Il résume un record d’un objet.",
        "",
        "Il rédige des emails dans l’éditeur d’email."
      ]
    }
  },
  {
    "id": "hard11-q57",
    "domain": "agentforce",
    "lessonId": "lesson-09",
    "topicId": "prompt-builder",
    "type": "single",
    "question": {
      "en": "A Field Generation template is active and users have the right permissions, but the AI option does not appear next to the field on the Account page. What is the most likely cause?",
      "fr": "Un template Field Generation est actif et les utilisateurs ont les bonnes permissions, mais l’option IA n’apparaît pas à côté du champ sur la page Account. Quelle est la cause la plus probable ?"
    },
    "options": [
      {
        "en": "The org has not enabled Data Masking",
        "fr": "L’org n’a pas activé le Data Masking"
      },
      {
        "en": "No Dynamic Forms setup for the field",
        "fr": "Pas de configuration Dynamic Forms pour le champ"
      },
      {
        "en": "The field must be a Rich Text Area",
        "fr": "Le champ doit être un Rich Text Area"
      },
      {
        "en": "The template is not added to an agent topic",
        "fr": "Le template n’est pas ajouté à un topic d’agent"
      }
    ],
    "answer": 1,
    "explanation": {
      "en": "Field Generation templates are assigned to a field in Lightning App Builder on a Dynamic Forms page.",
      "fr": "Les templates Field Generation s’attribuent à un champ dans Lightning App Builder sur une page Dynamic Forms."
    },
    "distractorExplanations": {
      "en": [
        "Masking protects data sent to the model; it doesn’t show the option.",
        "",
        "Text fields such as Long Text Area are supported too.",
        "Field Generation works on the record page without any agent."
      ],
      "fr": [
        "Le masking protège les données envoyées au modèle ; il n’affiche pas l’option.",
        "",
        "Les champs texte comme Long Text Area sont aussi acceptés.",
        "Field Generation fonctionne sur la page sans aucun agent."
      ]
    }
  },
  {
    "id": "hard11-q58",
    "domain": "agentforce",
    "lessonId": "lesson-09",
    "topicId": "prompt-builder",
    "type": "single",
    "question": {
      "en": "Before activating a prompt template, the admin wants to see the final prompt with merge fields filled and the model’s response for a real Account. What should the admin use?",
      "fr": "Avant d’activer un prompt template, l’admin veut voir le prompt final avec les merge fields remplis et la réponse du modèle pour un vrai Account. Que faut-il utiliser ?"
    },
    "options": [
      {
        "en": "Preview in Prompt Builder with a sample record",
        "fr": "Preview dans Prompt Builder avec un record d’exemple"
      },
      {
        "en": "Agentforce Testing Center",
        "fr": "Agentforce Testing Center"
      },
      {
        "en": "A debug log",
        "fr": "Un debug log"
      },
      {
        "en": "Activate the template and try it on the page",
        "fr": "Activer le template et l’essayer sur la page"
      }
    ],
    "answer": 0,
    "explanation": {
      "en": "Prompt Builder’s preview resolves the template for a chosen record and shows both the resolved prompt and the response.",
      "fr": "L’aperçu de Prompt Builder résout le template pour un record choisi et affiche le prompt résolu et la réponse."
    },
    "distractorExplanations": {
      "en": [
        "",
        "It runs test utterances against agents.",
        "It shows code and flow execution, not the resolved prompt.",
        "That tests in front of users, which the admin wants to avoid."
      ],
      "fr": [
        "",
        "Il exécute des énoncés de test sur des agents.",
        "Il montre l’exécution de code et de flows, pas le prompt résolu.",
        "Cela teste devant les utilisateurs, ce que l’admin veut éviter."
      ]
    }
  },
  {
    "id": "hard11-q59",
    "domain": "agentforce",
    "lessonId": "lesson-09",
    "topicId": "agentforce-governance",
    "type": "single",
    "question": {
      "en": "An agent action expects an order number such as ORD-12345, but in tests the agent passes the customer’s email address instead. What should the admin improve first?",
      "fr": "Une action d’agent attend un numéro de commande comme ORD-12345, mais en test l’agent transmet l’adresse email du client. Que doit améliorer l’admin d’abord ?"
    },
    "options": [
      {
        "en": "Turn on Trust Layer data masking",
        "fr": "Activer le data masking du Trust Layer"
      },
      {
        "en": "Add more topics",
        "fr": "Ajouter des topics"
      },
      {
        "en": "Switch to a larger model",
        "fr": "Passer à un modèle plus grand"
      },
      {
        "en": "The action’s input instructions",
        "fr": "Les instructions d’entrée de l’action"
      }
    ],
    "answer": 3,
    "explanation": {
      "en": "Action input and output instructions tell the agent what each parameter means and which format it expects.",
      "fr": "Les instructions d’entrée et de sortie d’une action indiquent à l’agent le sens et le format attendu de chaque paramètre."
    },
    "distractorExplanations": {
      "en": [
        "Masking hides data from the model; it doesn’t fix inputs.",
        "The right topic is already chosen; the input mapping is wrong.",
        "The agent lacks guidance on the input; a bigger model doesn’t fix that.",
        ""
      ],
      "fr": [
        "Le masking cache des données au modèle ; il ne corrige pas les entrées.",
        "Le bon topic est déjà choisi ; c’est la valeur d’entrée qui est fausse.",
        "L’agent manque d’indications sur l’entrée ; un modèle plus grand ne règle pas cela.",
        ""
      ]
    }
  },
  {
    "id": "hard11-q60",
    "domain": "agentforce",
    "lessonId": "lesson-09",
    "topicId": "agent-builder",
    "type": "multiple",
    "question": {
      "en": "Which two statements about topics in Agent Builder are true? Choose 2.",
      "fr": "Quelles deux affirmations sur les topics dans Agent Builder sont vraies ? Choisis 2."
    },
    "options": [
      {
        "en": "Each topic can contain only one action",
        "fr": "Chaque topic ne peut contenir qu’une action"
      },
      {
        "en": "The classification description helps the agent decide when to use the topic",
        "fr": "La classification description aide l’agent à décider quand utiliser le topic"
      },
      {
        "en": "The scope states what the agent may and may not do in that topic",
        "fr": "Le scope indique ce que l’agent peut faire ou non dans ce topic"
      },
      {
        "en": "Topics are selected by exact keyword match",
        "fr": "Les topics sont choisis par mot-clé exact"
      },
      {
        "en": "Actions can only be flows",
        "fr": "Les actions ne peuvent être que des flows"
      }
    ],
    "answer": [
      1,
      2
    ],
    "explanation": {
      "en": "A topic has a name, a classification description, a scope, instructions and actions; the agent picks topics by meaning.",
      "fr": "Un topic a un nom, une classification description, un scope, des instructions et des actions ; l’agent le choisit selon le sens."
    },
    "distractorExplanations": {
      "en": [
        "A topic usually holds several actions.",
        "",
        "",
        "The reasoning engine selects topics from meaning, using their descriptions.",
        "Actions can also be Apex, prompt templates and standard actions."
      ],
      "fr": [
        "Un topic contient en général plusieurs actions.",
        "",
        "",
        "Le moteur de raisonnement choisit selon le sens, à partir des descriptions.",
        "Les actions peuvent aussi être de l’Apex, des prompt templates et des actions standard."
      ]
    }
  },
  {
    "id": "hard12-q01",
    "domain": "config",
    "lessonId": "lesson-02",
    "topicId": "security-layers",
    "type": "single",
    "question": {
      "en": "A user can see a confidential Account and the admin must find out why: ownership, role, sharing rule, team or manual share. What should the admin use?",
      "fr": "Un utilisateur voit un Account confidentiel et l’admin doit comprendre pourquoi : propriété, rôle, sharing rule, équipe ou partage manuel. Que faut-il utiliser ?"
    },
    "options": [
      {
        "en": "Setup Audit Trail",
        "fr": "Setup Audit Trail"
      },
      {
        "en": "The user’s Login History",
        "fr": "Le Login History de l’utilisateur"
      },
      {
        "en": "Field history of the Account",
        "fr": "L’historique des champs de l’Account"
      },
      {
        "en": "The record’s Sharing Hierarchy",
        "fr": "La Sharing Hierarchy du record"
      }
    ],
    "answer": 3,
    "explanation": {
      "en": "From the record, the sharing hierarchy lists users with access and the reason (owner, role, rule, team, manual share).",
      "fr": "Depuis le record, la sharing hierarchy liste les utilisateurs qui ont accès et la raison (propriétaire, rôle, règle, équipe, partage manuel)."
    },
    "distractorExplanations": {
      "en": [
        "It lists configuration changes, not why someone can see a record.",
        "It lists logins, not record access.",
        "It shows value changes, not access reasons.",
        ""
      ],
      "fr": [
        "Il liste les changements de configuration, pas pourquoi quelqu’un voit un record.",
        "Il liste les connexions, pas l’accès aux records.",
        "Il montre les changements de valeur, pas les raisons d’accès.",
        ""
      ]
    }
  },
  {
    "id": "hard12-q02",
    "domain": "config",
    "lessonId": "lesson-02",
    "topicId": "role-hierarchy-sharing",
    "type": "single",
    "question": {
      "en": "Opportunity OWD is Private. Users in the APAC Sales role must read every Opportunity owned by users in the EMEA Sales role, a parallel branch of the hierarchy. What should the admin create?",
      "fr": "L’OWD Opportunity est Private. Les utilisateurs du rôle APAC Sales doivent lire toutes les Opportunities détenues par le rôle EMEA Sales, une branche parallèle de la hiérarchie. Que créer ?"
    },
    "options": [
      {
        "en": "Move APAC Sales above EMEA Sales in the hierarchy",
        "fr": "Placer APAC Sales au-dessus d’EMEA Sales"
      },
      {
        "en": "A criteria-based sharing rule on the owner’s role",
        "fr": "Une sharing rule sur critères avec le rôle du propriétaire"
      },
      {
        "en": "Manual sharing on each Opportunity",
        "fr": "Le partage manuel sur chaque Opportunity"
      },
      {
        "en": "An owner-based sharing rule",
        "fr": "Une sharing rule basée sur le propriétaire"
      }
    ],
    "answer": 3,
    "explanation": {
      "en": "Owner-based sharing rules open records owned by a role, group or territory to another one, across branches of the hierarchy.",
      "fr": "Les sharing rules par propriétaire ouvrent les records d’un rôle, groupe ou territoire à un autre, entre branches de la hiérarchie."
    },
    "distractorExplanations": {
      "en": [
        "It distorts the reporting structure and gives edit access too.",
        "Criteria rules use field values of the record; the owner’s role is not such a criterion.",
        "It doesn’t scale and misses future Opportunities.",
        ""
      ],
      "fr": [
        "Cela fausse la structure hiérarchique et donne aussi la modification.",
        "Les règles sur critères utilisent des champs du record ; le rôle du propriétaire n’en fait pas partie.",
        "Cela ne passe pas à l’échelle et rate les futures Opportunities.",
        ""
      ]
    }
  },
  {
    "id": "hard12-q03",
    "domain": "config",
    "lessonId": "lesson-02",
    "topicId": "profiles-permissions",
    "type": "multiple",
    "question": {
      "en": "Which two statements about permission sets are true? Choose 2.",
      "fr": "Quelles deux affirmations sur les permission sets sont vraies ? Choisis 2."
    },
    "options": [
      {
        "en": "A permission set sets the user’s default record type",
        "fr": "Un permission set fixe le record type par défaut"
      },
      {
        "en": "A permission set assigns page layouts",
        "fr": "Un permission set attribue les page layouts"
      },
      {
        "en": "A permission set defines login hours",
        "fr": "Un permission set définit des login hours"
      },
      {
        "en": "A user has one profile but can have several permission sets",
        "fr": "Un utilisateur a un seul Profile mais peut avoir plusieurs permission sets"
      },
      {
        "en": "A permission set can add permissions but can’t remove those given by the profile",
        "fr": "Un permission set peut ajouter des permissions mais ne peut pas retirer celles du Profile"
      }
    ],
    "answer": [
      3,
      4
    ],
    "explanation": {
      "en": "Permission sets only add access. Layout assignments, login hours, IP ranges and default record types stay on the profile.",
      "fr": "Les permission sets ne font qu’ajouter des accès. Attribution des layouts, login hours, plages IP et record type par défaut restent sur le Profile."
    },
    "distractorExplanations": {
      "en": [
        "Permission sets can grant record types, but the default comes from the profile.",
        "Page layout assignment is done on the profile.",
        "Login hours are a profile setting.",
        "",
        ""
      ],
      "fr": [
        "Les permission sets peuvent donner des record types, mais le défaut vient du Profile.",
        "L’attribution des page layouts se fait sur le Profile.",
        "Les login hours sont un réglage du Profile.",
        "",
        ""
      ]
    }
  },
  {
    "id": "hard12-q04",
    "domain": "config",
    "lessonId": "lesson-02",
    "topicId": "login-security",
    "type": "single",
    "question": {
      "en": "Users may log in with a password only, but anyone who opens reports or dashboards must first complete multi-factor authentication in that session. What should the admin configure?",
      "fr": "Les utilisateurs peuvent se connecter avec un mot de passe seul, mais quiconque ouvre des rapports ou dashboards doit d’abord valider une MFA dans la session. Que configurer ?"
    },
    "options": [
      {
        "en": "A shorter session timeout for report users",
        "fr": "Un délai de session plus court pour les rapports"
      },
      {
        "en": "Login IP ranges on all profiles",
        "fr": "Des plages IP de connexion sur tous les Profiles"
      },
      {
        "en": "High-assurance sessions for reports",
        "fr": "Haute assurance exigée pour les rapports"
      },
      {
        "en": "Folder sharing set to Viewer",
        "fr": "Le partage des dossiers en Viewer"
      }
    ],
    "answer": 2,
    "explanation": {
      "en": "Session security levels let the admin require a high-assurance session (for example after MFA) for specific resources such as reports and dashboards.",
      "fr": "Les niveaux de sécurité de session permettent d’exiger une session de haute assurance (par exemple après MFA) pour des ressources comme les rapports et dashboards."
    },
    "distractorExplanations": {
      "en": [
        "It ends idle sessions but asks for no second factor.",
        "They restrict where users log in from, not access to reports.",
        "",
        "Folder access controls who sees reports, not how they authenticated."
      ],
      "fr": [
        "Il ferme les sessions inactives mais ne demande aucun second facteur.",
        "Elles limitent l’origine des connexions, pas l’accès aux rapports.",
        "",
        "L’accès aux dossiers contrôle qui voit les rapports, pas comment on s’est authentifié."
      ]
    }
  },
  {
    "id": "hard12-q05",
    "domain": "config",
    "lessonId": "lesson-02",
    "topicId": "sandboxes",
    "type": "multiple",
    "question": {
      "en": "Which two statements about sandbox refresh intervals are true? Choose 2.",
      "fr": "Quelles deux affirmations sur les délais de refresh des sandboxes sont vraies ? Choisis 2."
    },
    "options": [
      {
        "en": "A Developer Pro sandbox includes a copy of production data",
        "fr": "Une sandbox Developer Pro contient une copie des données de production"
      },
      {
        "en": "A Partial Copy sandbox can be refreshed every 29 days",
        "fr": "Une sandbox Partial Copy se rafraîchit tous les 29 jours"
      },
      {
        "en": "A Developer sandbox can be refreshed once a day",
        "fr": "Une sandbox Developer peut être rafraîchie une fois par jour"
      },
      {
        "en": "A Full sandbox can be refreshed every 29 days",
        "fr": "Une sandbox Full peut être rafraîchie tous les 29 jours"
      },
      {
        "en": "A Full sandbox can never include field history",
        "fr": "Une sandbox Full ne peut jamais inclure l’historique des champs"
      }
    ],
    "answer": [
      2,
      3
    ],
    "explanation": {
      "en": "Refresh intervals: Developer and Developer Pro 1 day, Partial Copy 5 days, Full 29 days.",
      "fr": "Délais de refresh : Developer et Developer Pro 1 jour, Partial Copy 5 jours, Full 29 jours."
    },
    "distractorExplanations": {
      "en": [
        "Developer and Developer Pro copy metadata only.",
        "Partial Copy can be refreshed every 5 days.",
        "",
        "",
        "Field history and Chatter data are options when creating or refreshing a Full sandbox."
      ],
      "fr": [
        "Developer et Developer Pro ne copient que les métadonnées.",
        "Une Partial Copy se rafraîchit tous les 5 jours.",
        "",
        "",
        "L’historique des champs et Chatter sont des options à la création ou au refresh d’une Full."
      ]
    }
  },
  {
    "id": "hard12-q06",
    "domain": "config",
    "lessonId": "lesson-02",
    "topicId": "profiles-permissions",
    "type": "single",
    "question": {
      "en": "The Credit_Limit__c field must be read-only for Support users everywhere, including the API and imports, while Finance users can edit it. What should the admin configure?",
      "fr": "Le champ Credit_Limit__c doit être en lecture seule pour le Support partout, API et imports compris, tandis que la Finance peut le modifier. Que configurer ?"
    },
    "options": [
      {
        "en": "Field-level security by profile",
        "fr": "La field-level security par Profile"
      },
      {
        "en": "A validation rule that rejects Support edits",
        "fr": "Une validation rule qui refuse les modifications du Support"
      },
      {
        "en": "A record type for Support",
        "fr": "Un record type pour le Support"
      },
      {
        "en": "Read-only on the Support page layout",
        "fr": "Lecture seule sur le page layout Support"
      }
    ],
    "answer": 0,
    "explanation": {
      "en": "Field-level security applies everywhere: UI, reports, list views, API and imports.",
      "fr": "La field-level security s’applique partout : interface, rapports, list views, API et imports."
    },
    "distractorExplanations": {
      "en": [
        "",
        "It shows an error after the edit instead of making the field read-only, and needs maintenance.",
        "Record types don’t control field editability by user.",
        "Layouts only affect the UI; the API could still change the field."
      ],
      "fr": [
        "",
        "Elle affiche une erreur après coup au lieu de rendre le champ non modifiable, et demande de la maintenance.",
        "Les record types ne contrôlent pas la modification d’un champ par utilisateur.",
        "Les layouts ne touchent que l’écran ; l’API pourrait toujours modifier le champ."
      ]
    }
  },
  {
    "id": "hard12-q07",
    "domain": "config",
    "lessonId": "lesson-02",
    "topicId": "user-management",
    "type": "single",
    "question": {
      "en": "New Application__c records must wait in a shared pool where any recruiter can take ownership. What should the admin create?",
      "fr": "Les nouveaux Application__c doivent attendre dans un pool partagé où n’importe quel recruteur peut en prendre la propriété. Que créer ?"
    },
    "options": [
      {
        "en": "A Recruiter role",
        "fr": "Un rôle Recruiter"
      },
      {
        "en": "A public group of recruiters",
        "fr": "Un groupe public de recruteurs"
      },
      {
        "en": "An Account Team",
        "fr": "Une Account Team"
      },
      {
        "en": "A queue for Application__c",
        "fr": "Une file pour Application__c"
      }
    ],
    "answer": 3,
    "explanation": {
      "en": "Queues own records of the objects they support; members can take records from the queue’s list view.",
      "fr": "Les files possèdent des records des objets choisis ; leurs membres prennent les records depuis la list view de la file."
    },
    "distractorExplanations": {
      "en": [
        "Roles don’t own records.",
        "Groups can receive access but can’t own records.",
        "Account Teams exist only on Accounts.",
        ""
      ],
      "fr": [
        "Les rôles ne possèdent pas de records.",
        "Les groupes peuvent recevoir un accès mais ne possèdent pas de records.",
        "Les Account Teams n’existent que sur les Accounts.",
        ""
      ]
    }
  },
  {
    "id": "hard12-q08",
    "domain": "config",
    "lessonId": "lesson-02",
    "topicId": "user-management",
    "type": "single",
    "question": {
      "en": "The admin assigns the same permission set to 120 users. What is the fastest built-in way?",
      "fr": "L’admin doit attribuer le même permission set à 120 utilisateurs. Quel est le moyen natif le plus rapide ?"
    },
    "options": [
      {
        "en": "Add the permissions to their profile",
        "fr": "Ajouter les permissions à leur Profile"
      },
      {
        "en": "Data Import Wizard on User",
        "fr": "Le Data Import Wizard sur User"
      },
      {
        "en": "Manage Assignments on the permission set",
        "fr": "Manage Assignments sur le permission set"
      },
      {
        "en": "Edit each user record",
        "fr": "Modifier chaque fiche utilisateur"
      }
    ],
    "answer": 2,
    "explanation": {
      "en": "Manage Assignments on a permission set adds or removes many users at once.",
      "fr": "Manage Assignments sur un permission set ajoute ou retire de nombreux utilisateurs d’un coup."
    },
    "distractorExplanations": {
      "en": [
        "Other users of the profile would get them too.",
        "The wizard doesn’t import users or permission set assignments.",
        "",
        "It works but means 120 separate edits."
      ],
      "fr": [
        "Les autres utilisateurs du Profile les recevraient aussi.",
        "L’assistant n’importe ni utilisateurs ni attributions de permission sets.",
        "",
        "Cela marche mais demande 120 modifications."
      ]
    }
  },
  {
    "id": "hard12-q09",
    "domain": "config",
    "lessonId": "lesson-02",
    "topicId": "company-settings",
    "type": "single",
    "question": {
      "en": "A French user wants the Salesforce interface in French. The company default language is English and must stay English. What should change?",
      "fr": "Un utilisateur français veut l’interface Salesforce en français. La langue par défaut de l’entreprise est l’anglais et doit le rester. Que modifier ?"
    },
    "options": [
      {
        "en": "His personal Language setting",
        "fr": "Son réglage personnel Language"
      },
      {
        "en": "His Locale",
        "fr": "Sa Locale"
      },
      {
        "en": "Translation Workbench for his profile",
        "fr": "Translation Workbench pour son Profile"
      },
      {
        "en": "The company default language",
        "fr": "La langue par défaut de l’entreprise"
      }
    ],
    "answer": 0,
    "explanation": {
      "en": "Each user has a personal language that controls the interface; the company default only applies to new users.",
      "fr": "Chaque utilisateur a sa propre langue d’interface ; la langue par défaut de l’entreprise ne vaut que pour les nouveaux utilisateurs."
    },
    "distractorExplanations": {
      "en": [
        "",
        "Locale changes date, number and name formats, not the interface language.",
        "It translates custom labels and metadata; the user still needs his language set.",
        "It must stay English for everyone else."
      ],
      "fr": [
        "",
        "La Locale change les formats de date, nombre et nom, pas la langue de l’interface.",
        "Il traduit les libellés custom ; l’utilisateur doit quand même choisir sa langue.",
        "Elle doit rester l’anglais pour les autres."
      ]
    }
  },
  {
    "id": "hard12-q10",
    "domain": "objects",
    "lessonId": "lesson-03",
    "topicId": "object-relationships",
    "type": "single",
    "question": {
      "en": "The admin tries to convert the lookup from Expense__c to Project__c into a master-detail relationship, and Salesforce refuses. What is the most likely cause?",
      "fr": "L’admin tente de convertir le lookup d’Expense__c vers Project__c en master-detail, et Salesforce refuse. Quelle est la cause la plus probable ?"
    },
    "options": [
      {
        "en": "Some existing Expense__c records have an empty Project lookup",
        "fr": "Certains Expense__c existants ont le lookup Project vide"
      },
      {
        "en": "Expense__c has fewer than 100 records",
        "fr": "Expense__c a moins de 100 records"
      },
      {
        "en": "Master-detail can’t be used between custom objects",
        "fr": "Une master-detail est impossible entre objets custom"
      },
      {
        "en": "Project__c already has a roll-up summary field",
        "fr": "Project__c a déjà un champ roll-up summary"
      }
    ],
    "answer": 0,
    "explanation": {
      "en": "A detail record always needs a master. Before converting, every existing record must have a value in the lookup.",
      "fr": "Un record detail a toujours un master. Avant la conversion, chaque record doit avoir une valeur dans le lookup."
    },
    "distractorExplanations": {
      "en": [
        "",
        "Record count doesn’t matter here.",
        "It is the most common case for custom objects.",
        "Roll-ups need master-detail; they don’t block a conversion."
      ],
      "fr": [
        "",
        "Le nombre de records n’a pas d’importance ici.",
        "C’est le cas le plus courant entre objets custom.",
        "Les roll-ups exigent une master-detail ; ils ne bloquent pas une conversion."
      ]
    }
  },
  {
    "id": "hard12-q11",
    "domain": "objects",
    "lessonId": "lesson-03",
    "topicId": "lightning-app-builder",
    "type": "multiple",
    "question": {
      "en": "Which two statements about Dynamic Forms are true? Choose 2.",
      "fr": "Quelles deux affirmations sur Dynamic Forms sont vraies ? Choisis 2."
    },
    "options": [
      {
        "en": "Fields and sections can have visibility rules on the Lightning page",
        "fr": "Champs et sections peuvent avoir des règles de visibilité sur la page Lightning"
      },
      {
        "en": "Dynamic Forms change field-level security",
        "fr": "Dynamic Forms modifie la field-level security"
      },
      {
        "en": "A field hidden by a visibility rule can’t be updated through the API",
        "fr": "Un champ masqué par visibilité ne peut pas être modifié par API"
      },
      {
        "en": "Field placement is managed in Lightning App Builder instead of the page layout",
        "fr": "La place des champs se gère dans Lightning App Builder au lieu du page layout"
      },
      {
        "en": "Dynamic Forms work only on custom objects",
        "fr": "Dynamic Forms ne marche que sur les objets custom"
      }
    ],
    "answer": [
      0,
      3
    ],
    "explanation": {
      "en": "Dynamic Forms move fields and sections onto the Lightning page with visibility rules; security still comes from FLS and sharing.",
      "fr": "Dynamic Forms place champs et sections sur la page Lightning avec des règles de visibilité ; la sécurité vient toujours de la FLS et du partage."
    },
    "distractorExplanations": {
      "en": [
        "",
        "Hiding a field on the page doesn’t remove access; FLS still applies.",
        "Visibility is a UI rule; the API follows permissions.",
        "",
        "They are available on custom objects and many standard objects."
      ],
      "fr": [
        "",
        "Masquer un champ sur la page ne retire pas l’accès ; la FLS s’applique toujours.",
        "La visibilité est une règle d’affichage ; l’API suit les permissions.",
        "",
        "Ils sont disponibles sur les objets custom et de nombreux objets standard."
      ]
    }
  },
  {
    "id": "hard12-q12",
    "domain": "objects",
    "lessonId": "lesson-03",
    "topicId": "lightning-app-builder",
    "type": "single",
    "question": {
      "en": "Reps want to add their “Hot Accounts” list view to the Sales app navigation bar themselves, without asking the admin. What makes this possible?",
      "fr": "Les commerciaux veulent ajouter eux-mêmes leur list view « Accounts chauds » à la barre de navigation de l’app Sales, sans passer par l’admin. Qu’est-ce qui le permet ?"
    },
    "options": [
      {
        "en": "The utility bar",
        "fr": "La barre d’utilitaires"
      },
      {
        "en": "A new Lightning app per rep",
        "fr": "Une nouvelle app Lightning par commercial"
      },
      {
        "en": "Navigation bar personalization",
        "fr": "La personnalisation de la barre de navigation"
      },
      {
        "en": "A custom tab for each list view",
        "fr": "Un onglet custom par list view"
      }
    ],
    "answer": 2,
    "explanation": {
      "en": "Users can add items such as records, list views or dashboards to their app’s navigation bar, unless the admin disabled personalization for that app.",
      "fr": "Les utilisateurs peuvent ajouter records, list views ou dashboards à leur barre de navigation, sauf si l’admin a désactivé la personnalisation de l’app."
    },
    "distractorExplanations": {
      "en": [
        "It is configured by the admin for the whole app.",
        "Only admins create apps, and it is far too heavy.",
        "",
        "Tabs are created by admins, not users."
      ],
      "fr": [
        "Elle est configurée par l’admin pour toute l’app.",
        "Seuls les admins créent des apps, et c’est bien trop lourd.",
        "",
        "Les onglets sont créés par les admins, pas par les utilisateurs."
      ]
    }
  },
  {
    "id": "hard12-q13",
    "domain": "objects",
    "lessonId": "lesson-03",
    "topicId": "page-layouts",
    "type": "single",
    "question": {
      "en": "Agents want a “Close as Duplicate” button on Case that opens a small window and sets Status and Reason in one step. What should the admin create?",
      "fr": "Les agents veulent un bouton « Fermer comme doublon » sur Case qui ouvre une petite fenêtre et fixe Status et Reason en une étape. Que créer ?"
    },
    "options": [
      {
        "en": "A Create a Record quick action",
        "fr": "Une quick action Create a Record"
      },
      {
        "en": "An Update a Record quick action",
        "fr": "Une quick action Update a Record"
      },
      {
        "en": "A validation rule",
        "fr": "Une validation rule"
      },
      {
        "en": "A report with an action button",
        "fr": "Un rapport avec bouton d’action"
      }
    ],
    "answer": 1,
    "explanation": {
      "en": "Update a Record actions edit the current record in a small form; predefined values fill fields automatically.",
      "fr": "Les actions Update a Record modifient le record courant dans un petit formulaire ; les valeurs prédéfinies remplissent les champs."
    },
    "distractorExplanations": {
      "en": [
        "It creates a new record instead of updating the Case.",
        "",
        "It checks values; it doesn’t add a button.",
        "Reports don’t update the current Case."
      ],
      "fr": [
        "Elle crée un nouveau record au lieu de modifier le Case.",
        "",
        "Elle contrôle des valeurs ; elle n’ajoute pas de bouton.",
        "Les rapports ne modifient pas le Case en cours."
      ]
    }
  },
  {
    "id": "hard12-q14",
    "domain": "objects",
    "lessonId": "lesson-03",
    "topicId": "fields-data-types",
    "type": "single",
    "question": {
      "en": "The admin needs a “Meeting Outcome” picklist available on both Tasks and Events. What should the admin do?",
      "fr": "L’admin a besoin d’une picklist « Résultat du rendez-vous » disponible à la fois sur les Tasks et les Events. Que faire ?"
    },
    "options": [
      {
        "en": "Create a custom Meeting object",
        "fr": "Créer un objet custom Meeting"
      },
      {
        "en": "Create the field once on the Activity object",
        "fr": "Créer le champ une fois sur l’objet Activity"
      },
      {
        "en": "Use a global value set only",
        "fr": "Utiliser seulement un global value set"
      },
      {
        "en": "Create the same field on Task and on Event",
        "fr": "Créer le même champ sur Task et sur Event"
      }
    ],
    "answer": 1,
    "explanation": {
      "en": "Activity custom fields are defined on the Activity object and appear on both Task and Event layouts.",
      "fr": "Les champs custom d’activité se définissent sur l’objet Activity et apparaissent sur les layouts de Task et Event."
    },
    "distractorExplanations": {
      "en": [
        "It duplicates activities and loses the activity timeline.",
        "",
        "It shares values, but a field is still needed.",
        "Custom fields for activities are created on Activity, then shared by Task and Event."
      ],
      "fr": [
        "Il duplique les activités et perd la timeline d’activité.",
        "",
        "Il partage les valeurs, mais il faut encore un champ.",
        "Les champs custom d’activité se créent sur Activity, puis sont partagés par Task et Event."
      ]
    }
  },
  {
    "id": "hard12-q15",
    "domain": "objects",
    "lessonId": "lesson-03",
    "topicId": "fields-data-types",
    "type": "single",
    "question": {
      "en": "Project__c is the master of Project_Task__c. Each Project must show the earliest Start Date among its tasks. What should the admin create?",
      "fr": "Project__c est le master de Project_Task__c. Chaque Project doit afficher la date de début la plus ancienne de ses tâches. Que créer ?"
    },
    "options": [
      {
        "en": "A formula field on Project",
        "fr": "Un champ formule sur Project"
      },
      {
        "en": "A roll-up summary of type COUNT",
        "fr": "Un roll-up summary de type COUNT"
      },
      {
        "en": "A lookup from Project to the first task",
        "fr": "Un lookup de Project vers la première tâche"
      },
      {
        "en": "A roll-up summary field of type MIN on Start Date",
        "fr": "Un champ roll-up summary de type MIN sur Start Date"
      }
    ],
    "answer": 3,
    "explanation": {
      "en": "Roll-up summary fields support COUNT, SUM, MIN and MAX; MIN works on date fields.",
      "fr": "Les roll-up summary gèrent COUNT, SUM, MIN et MAX ; MIN fonctionne sur les dates."
    },
    "distractorExplanations": {
      "en": [
        "Formulas can’t aggregate child records.",
        "COUNT returns the number of tasks, not a date.",
        "It would need maintaining each time tasks change.",
        ""
      ],
      "fr": [
        "Une formule ne peut pas agréger des enfants.",
        "COUNT renvoie un nombre de tâches, pas une date.",
        "Il faudrait le maintenir à chaque changement de tâches.",
        ""
      ]
    }
  },
  {
    "id": "hard12-q16",
    "domain": "objects",
    "lessonId": "lesson-03",
    "topicId": "record-types-processes",
    "type": "multiple",
    "question": {
      "en": "The admin deactivates the Account record type “Legacy”, used by 2,000 Accounts. Which two statements are true? Choose 2.",
      "fr": "L’admin désactive le record type Account « Legacy », utilisé par 2 000 Accounts. Quelles deux affirmations sont vraies ? Choisis 2."
    },
    "options": [
      {
        "en": "Existing records switch to the default record type",
        "fr": "Les records existants passent au record type par défaut"
      },
      {
        "en": "Existing records keep the Legacy record type",
        "fr": "Les records existants gardent le record type Legacy"
      },
      {
        "en": "Users can no longer choose Legacy for new records",
        "fr": "Les utilisateurs ne peuvent plus choisir Legacy pour de nouveaux records"
      },
      {
        "en": "The 2,000 Accounts are moved to the Recycle Bin",
        "fr": "Les 2 000 Accounts partent dans la corbeille"
      },
      {
        "en": "An inactive record type can’t be activated again",
        "fr": "Un record type inactif ne peut plus être réactivé"
      }
    ],
    "answer": [
      1,
      2
    ],
    "explanation": {
      "en": "Deactivating a record type only prevents its use for new records; existing records keep it until changed.",
      "fr": "Désactiver un record type empêche seulement son usage pour de nouveaux records ; les existants le gardent jusqu’à modification."
    },
    "distractorExplanations": {
      "en": [
        "Nothing changes on existing records.",
        "",
        "",
        "Deactivation never deletes records.",
        "It can be activated again at any time."
      ],
      "fr": [
        "Rien ne change sur les records existants.",
        "",
        "",
        "La désactivation ne supprime jamais de records.",
        "On peut le réactiver à tout moment."
      ]
    }
  },
  {
    "id": "hard12-q17",
    "domain": "objects",
    "lessonId": "lesson-03",
    "topicId": "object-relationships",
    "type": "single",
    "question": {
      "en": "Expense__c is the detail of Project__c. Users must be able to move an expense from one Project to another. What should the admin enable?",
      "fr": "Expense__c est le detail de Project__c. Les utilisateurs doivent pouvoir déplacer une dépense d’un Project à un autre. Que doit activer l’admin ?"
    },
    "options": [
      {
        "en": "Allow reparenting on the master-detail field",
        "fr": "Allow reparenting sur le champ master-detail"
      },
      {
        "en": "Convert the relationship to a lookup",
        "fr": "Convertir la relation en lookup"
      },
      {
        "en": "Give users Modify All on Project__c",
        "fr": "Donner Modify All sur Project__c"
      },
      {
        "en": "Make the master-detail field read-only on the layout",
        "fr": "Mettre le champ master-detail en lecture seule"
      }
    ],
    "answer": 0,
    "explanation": {
      "en": "By default a detail record can’t change master. The Allow reparenting option lets users with edit access move it.",
      "fr": "Par défaut un detail ne peut pas changer de master. L’option Allow reparenting permet de le déplacer à qui a le droit de modifier."
    },
    "distractorExplanations": {
      "en": [
        "",
        "It would also remove roll-ups and cascade delete.",
        "Access doesn’t unlock changing the master when reparenting is off.",
        "That prevents the change instead of allowing it."
      ],
      "fr": [
        "",
        "Cela supprimerait aussi les roll-ups et la suppression en cascade.",
        "L’accès ne permet pas de changer de master si le reparenting est désactivé.",
        "Cela empêche le changement au lieu de le permettre."
      ]
    }
  },
  {
    "id": "hard12-q18",
    "domain": "objects",
    "lessonId": "lesson-03",
    "topicId": "standard-custom-objects",
    "type": "single",
    "question": {
      "en": "The admin wants to delete the standard Fax field on Account, which nobody uses. What should the admin know?",
      "fr": "L’admin veut supprimer le champ standard Fax d’Account, que personne n’utilise. Que doit-il savoir ?"
    },
    "options": [
      {
        "en": "It can be deleted and restored within 15 days",
        "fr": "On peut le supprimer et le restaurer sous 15 jours"
      },
      {
        "en": "Salesforce Support can delete it",
        "fr": "Le support Salesforce peut le supprimer"
      },
      {
        "en": "It can be deleted once all values are empty",
        "fr": "On peut le supprimer une fois vidé"
      },
      {
        "en": "It can’t be deleted; hide it instead",
        "fr": "Il ne se supprime pas ; on le masque"
      }
    ],
    "answer": 3,
    "explanation": {
      "en": "Only custom fields can be deleted. Unused standard fields are removed from layouts, and FLS hides them when the field allows it.",
      "fr": "Seuls les champs custom se suppriment. Les champs standard inutiles sont retirés des layouts, et la FLS les masque quand le champ le permet."
    },
    "distractorExplanations": {
      "en": [
        "That applies to custom fields only.",
        "Standard fields are part of the platform schema.",
        "Empty or not, standard fields can’t be deleted.",
        ""
      ],
      "fr": [
        "Cela ne concerne que les champs custom.",
        "Les champs standard font partie du schéma de la plateforme.",
        "Vide ou non, un champ standard ne se supprime pas.",
        ""
      ]
    }
  },
  {
    "id": "hard12-q19",
    "domain": "sales",
    "lessonId": "lesson-04",
    "topicId": "lead-management",
    "type": "single",
    "question": {
      "en": "Reps click Convert on a Lead, but the Converted Status list is empty and conversion fails. What should the admin fix?",
      "fr": "Les commerciaux cliquent sur Convert, mais la liste Converted Status est vide et la conversion échoue. Que doit corriger l’admin ?"
    },
    "options": [
      {
        "en": "Activate a lead assignment rule",
        "fr": "Activer une lead assignment rule"
      },
      {
        "en": "Give reps Create permission on Campaigns",
        "fr": "Donner la permission Create sur Campaigns"
      },
      {
        "en": "A Lead Status value marked Converted",
        "fr": "Une valeur de Lead Status marquée Converted"
      },
      {
        "en": "Map all custom Lead fields to Contact",
        "fr": "Mapper tous les champs custom du Lead vers Contact"
      }
    ],
    "answer": 2,
    "explanation": {
      "en": "Conversion sets the Lead to a status flagged as Converted; without such a value, conversion can’t complete.",
      "fr": "La conversion met le Lead dans un statut marqué Converted ; sans une telle valeur, elle ne peut aboutir."
    },
    "distractorExplanations": {
      "en": [
        "Assignment doesn’t affect conversion.",
        "Campaigns are not created by conversion.",
        "",
        "Unmapped fields are not copied, but they don’t block conversion."
      ],
      "fr": [
        "L’affectation n’agit pas sur la conversion.",
        "La conversion ne crée pas de Campaigns.",
        "",
        "Les champs non mappés ne sont pas copiés, mais ne bloquent pas la conversion."
      ]
    }
  },
  {
    "id": "hard12-q20",
    "domain": "sales",
    "lessonId": "lesson-04",
    "topicId": "campaign-management",
    "type": "multiple",
    "question": {
      "en": "A marketing coordinator can’t create Campaigns. Which two items does she need? Choose 2.",
      "fr": "Une coordinatrice marketing ne peut pas créer de Campaigns. De quels deux éléments a-t-elle besoin ? Choisis 2."
    },
    "options": [
      {
        "en": "The Marketing User checkbox on her user record",
        "fr": "La case Marketing User sur sa fiche utilisateur"
      },
      {
        "en": "Ownership of the parent campaign",
        "fr": "La propriété de la campagne parente"
      },
      {
        "en": "Create permission on Campaigns from her profile or a permission set",
        "fr": "La permission Create sur Campaigns via son Profile ou un permission set"
      },
      {
        "en": "Customizable Campaign Influence enabled",
        "fr": "Customizable Campaign Influence activé"
      },
      {
        "en": "A Marketing role",
        "fr": "Un rôle Marketing"
      }
    ],
    "answer": [
      0,
      2
    ],
    "explanation": {
      "en": "Creating and editing Campaigns needs the Marketing User feature checkbox plus the object permissions.",
      "fr": "Créer et modifier des Campaigns demande la case Marketing User plus les permissions sur l’objet."
    },
    "distractorExplanations": {
      "en": [
        "",
        "Creating a campaign doesn’t require owning another one.",
        "",
        "It changes revenue attribution, not campaign creation.",
        "Roles drive record access, not the ability to create Campaigns."
      ],
      "fr": [
        "",
        "Créer une campagne n’exige pas d’en posséder une autre.",
        "",
        "Il modifie l’attribution du revenu, pas la création de campagnes.",
        "Les rôles pilotent l’accès aux records, pas la création de Campaigns."
      ]
    }
  },
  {
    "id": "hard12-q21",
    "domain": "sales",
    "lessonId": "lesson-04",
    "topicId": "opportunity-management",
    "type": "single",
    "question": {
      "en": "Multiple currencies are enabled. A product must be sold at exactly 100 EUR in Europe and 110 USD in the US, not converted from one price. What should the admin set up?",
      "fr": "Les devises multiples sont activées. Un produit doit être vendu exactement 100 EUR en Europe et 110 USD aux États-Unis, sans conversion d’un prix unique. Que mettre en place ?"
    },
    "options": [
      {
        "en": "A discount field on the Opportunity",
        "fr": "Un champ remise sur l’Opportunity"
      },
      {
        "en": "Dated exchange rates per country",
        "fr": "Des taux de change datés par pays"
      },
      {
        "en": "Two products, one per currency",
        "fr": "Deux produits, un par devise"
      },
      {
        "en": "A price book entry per currency",
        "fr": "Une entrée de catalogue par devise"
      }
    ],
    "answer": 3,
    "explanation": {
      "en": "With multiple currencies, each price book entry has its own currency, so a product can have a distinct price per currency.",
      "fr": "Avec les devises multiples, chaque entrée de catalogue a sa devise : un produit peut avoir un prix propre par devise."
    },
    "distractorExplanations": {
      "en": [
        "Reps would have to adjust prices by hand.",
        "Rates convert amounts; they don’t fix a separate list price.",
        "It duplicates the catalog and breaks product reporting.",
        ""
      ],
      "fr": [
        "Les commerciaux devraient ajuster les prix à la main.",
        "Les taux convertissent ; ils ne fixent pas un prix distinct.",
        "Cela duplique le catalogue et casse l’analyse par produit.",
        ""
      ]
    }
  },
  {
    "id": "hard12-q22",
    "domain": "sales",
    "lessonId": "lesson-04",
    "topicId": "lead-management",
    "type": "single",
    "question": {
      "en": "Leads from the website form must be added automatically as members of the “Spring Webinar” campaign with the status “Registered”. What should the admin do?",
      "fr": "Les Leads du formulaire web doivent devenir automatiquement membres de la campagne « Spring Webinar » avec le statut « Registered ». Que faire ?"
    },
    "options": [
      {
        "en": "Hidden campaign fields in the Web-to-Lead form",
        "fr": "Des champs campagne cachés dans le formulaire Web-to-Lead"
      },
      {
        "en": "A campaign hierarchy",
        "fr": "Une hiérarchie de campagnes"
      },
      {
        "en": "A lead assignment rule entry for the campaign",
        "fr": "Une entrée de lead assignment rule pour la campagne"
      },
      {
        "en": "Customizable Campaign Influence",
        "fr": "Customizable Campaign Influence"
      }
    ],
    "answer": 0,
    "explanation": {
      "en": "A Web-to-Lead form can carry a Campaign ID and member status, so each new Lead is added to that campaign.",
      "fr": "Un formulaire Web-to-Lead peut porter un ID de campagne et un statut, pour ajouter chaque nouveau Lead à cette campagne."
    },
    "distractorExplanations": {
      "en": [
        "",
        "It groups campaigns; it doesn’t add members.",
        "Assignment rules set owners, not campaign membership.",
        "It attributes Opportunity revenue to campaigns."
      ],
      "fr": [
        "",
        "Elle regroupe des campagnes ; elle n’ajoute pas de membres.",
        "Les assignment rules fixent des propriétaires, pas l’appartenance aux campagnes.",
        "Il attribue le revenu des Opportunities aux campagnes."
      ]
    }
  },
  {
    "id": "hard12-q23",
    "domain": "sales",
    "lessonId": "lesson-04",
    "topicId": "opportunity-management",
    "type": "multiple",
    "question": {
      "en": "Which two statements about Opportunity Teams are true? Choose 2.",
      "fr": "Quelles deux affirmations sur les Opportunity Teams sont vraies ? Choisis 2."
    },
    "options": [
      {
        "en": "Team members can be given Read or Read/Write access to the Opportunity",
        "fr": "Les membres peuvent recevoir un accès Read ou Read/Write à l’Opportunity"
      },
      {
        "en": "Opportunity Teams must first be enabled in Setup",
        "fr": "Les Opportunity Teams doivent d’abord être activées dans le Setup"
      },
      {
        "en": "Team members automatically share revenue credit in forecasts",
        "fr": "Les membres partagent automatiquement le crédit dans les prévisions"
      },
      {
        "en": "Customer Contacts can be team members",
        "fr": "Des Contacts clients peuvent être membres"
      },
      {
        "en": "Opportunity Teams replace the owner",
        "fr": "Les Opportunity Teams remplacent le propriétaire"
      }
    ],
    "answer": [
      0,
      1
    ],
    "explanation": {
      "en": "Opportunity Teams, once enabled, list users with a role and an access level on the deal. Splits are a separate feature.",
      "fr": "Les Opportunity Teams, une fois activées, listent des utilisateurs avec un rôle et un niveau d’accès. Les splits sont une fonctionnalité distincte."
    },
    "distractorExplanations": {
      "en": [
        "",
        "",
        "Credit sharing needs Opportunity Splits.",
        "Members are users; Contacts go in Contact Roles.",
        "The Opportunity keeps a single owner."
      ],
      "fr": [
        "",
        "",
        "Le partage du crédit demande les Opportunity Splits.",
        "Les membres sont des utilisateurs ; les Contacts vont dans les Contact Roles.",
        "L’Opportunity garde un seul propriétaire."
      ]
    }
  },
  {
    "id": "hard12-q24",
    "domain": "sales",
    "lessonId": "lesson-04",
    "topicId": "sales-productivity",
    "type": "single",
    "question": {
      "en": "Managers want to compare each rep’s forecast with a quarterly quota in Collaborative Forecasts. What must the admin do?",
      "fr": "Les managers veulent comparer la prévision de chaque commercial à un quota trimestriel dans Collaborative Forecasts. Que doit faire l’admin ?"
    },
    "options": [
      {
        "en": "Add a Quota field on User",
        "fr": "Ajouter un champ Quota sur User"
      },
      {
        "en": "Enable and load forecast quotas",
        "fr": "Activer et charger les quotas de prévision"
      },
      {
        "en": "Create a goal dashboard per rep",
        "fr": "Créer un dashboard d’objectif par commercial"
      },
      {
        "en": "Set forecast categories on each stage",
        "fr": "Régler les forecast categories des stages"
      }
    ],
    "answer": 1,
    "explanation": {
      "en": "Collaborative Forecasts show quota attainment once quotas are enabled and loaded, for example with Data Loader.",
      "fr": "Collaborative Forecasts affiche l’atteinte des quotas une fois ceux-ci activés et chargés, par exemple avec Data Loader."
    },
    "distractorExplanations": {
      "en": [
        "Forecasts don’t read a custom user field.",
        "",
        "It shows targets outside the forecast page.",
        "Categories group amounts; they don’t store quotas."
      ],
      "fr": [
        "Les prévisions ne lisent pas un champ custom sur User.",
        "",
        "Il affiche des objectifs hors de la page des prévisions.",
        "Les catégories regroupent des montants ; elles ne stockent pas de quotas."
      ]
    }
  },
  {
    "id": "hard12-q25",
    "domain": "service",
    "lessonId": "lesson-04",
    "topicId": "case-management",
    "type": "single",
    "question": {
      "en": "The admin imports 2,000 Cases with Data Loader. They must be assigned by the active case assignment rule. What should the admin do?",
      "fr": "L’admin importe 2 000 Cases avec Data Loader. Ils doivent être affectés par la case assignment rule active. Que faire ?"
    },
    "options": [
      {
        "en": "Enter the assignment rule ID in Data Loader settings",
        "fr": "Indiquer l’ID de la règle d’affectation dans les paramètres de Data Loader"
      },
      {
        "en": "Fill the Owner column with the default queue",
        "fr": "Remplir la colonne Owner avec la file par défaut"
      },
      {
        "en": "Nothing, rules always run on API inserts",
        "fr": "Rien, les règles s’exécutent toujours à l’insertion par API"
      },
      {
        "en": "Turn on Omni-Channel",
        "fr": "Activer Omni-Channel"
      }
    ],
    "answer": 0,
    "explanation": {
      "en": "Data Loader can apply an assignment rule to inserted or updated records when its ID is entered in the settings.",
      "fr": "Data Loader peut appliquer une assignment rule aux records insérés ou modifiés quand son ID est renseigné dans les paramètres."
    },
    "distractorExplanations": {
      "en": [
        "",
        "All Cases would go to one queue, bypassing the rule entries.",
        "API inserts don’t apply assignment rules unless asked.",
        "Omni-Channel routes work to agents; it doesn’t run assignment rules on imports."
      ],
      "fr": [
        "",
        "Tous les Cases iraient dans une file, sans suivre les entrées de la règle.",
        "Les insertions par API n’appliquent pas les règles sauf demande.",
        "Omni-Channel route le travail vers les agents ; il n’exécute pas les règles à l’import."
      ]
    }
  },
  {
    "id": "hard12-q26",
    "domain": "service",
    "lessonId": "lesson-04",
    "topicId": "case-management",
    "type": "single",
    "question": {
      "en": "Knowledge articles written by agents must be reviewed by a product expert before they are published. What should the admin configure?",
      "fr": "Les articles Knowledge rédigés par les agents doivent être relus par un expert produit avant publication. Que configurer ?"
    },
    "options": [
      {
        "en": "Data categories",
        "fr": "Des data categories"
      },
      {
        "en": "An approval process on the Knowledge object",
        "fr": "Un approval process sur l’objet Knowledge"
      },
      {
        "en": "Remove the Publish permission from everyone",
        "fr": "Retirer la permission Publish à tous"
      },
      {
        "en": "A Case Team for each article",
        "fr": "Une Case Team par article"
      }
    ],
    "answer": 1,
    "explanation": {
      "en": "Lightning Knowledge supports approval processes, so drafts go through review before publication.",
      "fr": "Lightning Knowledge accepte les approval processes : les brouillons passent en relecture avant publication."
    },
    "distractorExplanations": {
      "en": [
        "They classify articles and control visibility, not review.",
        "",
        "Nobody, experts included, could publish.",
        "Case Teams work on Cases, not articles."
      ],
      "fr": [
        "Elles classent les articles et gèrent la visibilité, pas la relecture.",
        "",
        "Plus personne, expert compris, ne pourrait publier.",
        "Les Case Teams portent sur les Cases, pas les articles."
      ]
    }
  },
  {
    "id": "hard12-q27",
    "domain": "service",
    "lessonId": "lesson-04",
    "topicId": "service-automation",
    "type": "single",
    "question": {
      "en": "A support supervisor wants to see, in real time, which agents are online, their presence status and the work they are handling. What should the admin set up?",
      "fr": "Une superviseure veut voir en temps réel quels agents sont connectés, leur presence status et le travail en cours. Que mettre en place ?"
    },
    "options": [
      {
        "en": "A Case list view by owner",
        "fr": "Une list view des Cases par propriétaire"
      },
      {
        "en": "Login History",
        "fr": "Login History"
      },
      {
        "en": "Omni-Channel Supervisor",
        "fr": "Omni-Channel Supervisor"
      },
      {
        "en": "A dynamic dashboard on Cases",
        "fr": "Un dynamic dashboard sur les Cases"
      }
    ],
    "answer": 2,
    "explanation": {
      "en": "Omni-Channel Supervisor shows agents’ presence, capacity and assigned work, plus queue backlogs, in real time.",
      "fr": "Omni-Channel Supervisor affiche en temps réel présence, capacité et travail des agents, ainsi que l’attente des files."
    },
    "distractorExplanations": {
      "en": [
        "It shows ownership, not who is online.",
        "It lists logins, not presence or current work.",
        "",
        "Dashboards show data as of the last refresh, not live presence."
      ],
      "fr": [
        "Elle montre la propriété, pas qui est connecté.",
        "Il liste les connexions, pas la présence ou le travail en cours.",
        "",
        "Les dashboards montrent les données du dernier rafraîchissement, pas la présence en direct."
      ]
    }
  },
  {
    "id": "hard12-q28",
    "domain": "service",
    "lessonId": "lesson-04",
    "topicId": "service-automation",
    "type": "single",
    "question": {
      "en": "Customers want to contact support through WhatsApp, and conversations must reach available agents like other work. What should the admin set up?",
      "fr": "Les clients veulent contacter le support par WhatsApp, et les conversations doivent arriver aux agents disponibles comme le reste du travail. Que mettre en place ?"
    },
    "options": [
      {
        "en": "Web-to-Case on the company site",
        "fr": "Web-to-Case sur le site"
      },
      {
        "en": "A WhatsApp Messaging channel with Omni-Channel",
        "fr": "Un canal Messaging WhatsApp avec Omni-Channel"
      },
      {
        "en": "A Chatter group for customers",
        "fr": "Un groupe Chatter pour les clients"
      },
      {
        "en": "Email-to-Case with a WhatsApp address",
        "fr": "Email-to-Case avec une adresse WhatsApp"
      }
    ],
    "answer": 1,
    "explanation": {
      "en": "Messaging channels (SMS, WhatsApp, web and in-app) create messaging sessions that Omni-Channel routes to agents.",
      "fr": "Les canaux Messaging (SMS, WhatsApp, web et in-app) créent des sessions que Omni-Channel route vers les agents."
    },
    "distractorExplanations": {
      "en": [
        "A web form is not a WhatsApp conversation.",
        "",
        "Chatter is not a messaging channel for customers.",
        "Email-to-Case handles emails only."
      ],
      "fr": [
        "Un formulaire web n’est pas une conversation WhatsApp.",
        "",
        "Chatter n’est pas un canal de messagerie client.",
        "Email-to-Case ne gère que des emails."
      ]
    }
  },
  {
    "id": "hard12-q29",
    "domain": "service",
    "lessonId": "lesson-04",
    "topicId": "service-automation",
    "type": "single",
    "question": {
      "en": "Entitlement milestone timers must pause while a Case waits for the customer’s answer, and restart when the customer replies. What should the admin use?",
      "fr": "Les compteurs de milestones doivent se mettre en pause quand un Case attend la réponse du client, et reprendre quand il répond. Que faut-il utiliser ?"
    },
    "options": [
      {
        "en": "Business hours",
        "fr": "Les business hours"
      },
      {
        "en": "An escalation rule",
        "fr": "Une escalation rule"
      },
      {
        "en": "Close the Case and reopen it later",
        "fr": "Fermer le Case et le rouvrir plus tard"
      },
      {
        "en": "The Case’s Stopped checkbox",
        "fr": "La case Stopped du Case"
      }
    ],
    "answer": 3,
    "explanation": {
      "en": "When a Case’s Stopped flag is true, its milestones pause; clearing it resumes them.",
      "fr": "Quand l’indicateur Stopped d’un Case est vrai, ses milestones sont en pause ; le décocher les relance."
    },
    "distractorExplanations": {
      "en": [
        "They exclude closed hours, not customer waiting time.",
        "It escalates Cases; it doesn’t pause milestones.",
        "It distorts reporting and may complete or violate milestones.",
        ""
      ],
      "fr": [
        "Elles excluent les heures de fermeture, pas l’attente du client.",
        "Elle escalade des Cases ; elle ne met pas les milestones en pause.",
        "Cela fausse les rapports et peut terminer ou violer les milestones.",
        ""
      ]
    }
  },
  {
    "id": "hard12-q30",
    "domain": "service",
    "lessonId": "lesson-04",
    "topicId": "case-management",
    "type": "multiple",
    "question": {
      "en": "Two support teams need different Case Status values: Hardware uses 5 statuses, Software uses 7. Which two items should the admin configure? Choose 2.",
      "fr": "Deux équipes support ont besoin de valeurs de Status différentes : Hardware en utilise 5, Software 7. Quels deux éléments configurer ? Choisis 2."
    },
    "options": [
      {
        "en": "A validation rule per team",
        "fr": "Une validation rule par équipe"
      },
      {
        "en": "A support process per team with its Status values",
        "fr": "Un support process par équipe avec ses valeurs de Status"
      },
      {
        "en": "A Path per team",
        "fr": "Un Path par équipe"
      },
      {
        "en": "A page layout per team alone",
        "fr": "Un page layout par équipe seul"
      },
      {
        "en": "A Case record type per team, linked to its support process",
        "fr": "Un record type Case par équipe, relié à son support process"
      }
    ],
    "answer": [
      1,
      4
    ],
    "explanation": {
      "en": "Support processes select Case Status values; record types link a support process to the Cases of each team.",
      "fr": "Les support processes choisissent les valeurs de Status ; les record types relient un support process aux Cases de chaque équipe."
    },
    "distractorExplanations": {
      "en": [
        "It can reject values but leaves every value in the list.",
        "",
        "Path displays steps; it doesn’t define the available statuses.",
        "Layouts don’t filter picklist values.",
        ""
      ],
      "fr": [
        "Elle peut refuser des valeurs mais laisse toute la liste.",
        "",
        "Path affiche des étapes ; il ne définit pas les statuts disponibles.",
        "Les layouts ne filtrent pas les valeurs de picklist.",
        ""
      ]
    }
  },
  {
    "id": "hard12-q31",
    "domain": "productivity",
    "lessonId": "lesson-05",
    "topicId": "chatter",
    "type": "single",
    "question": {
      "en": "Managers want to approve or reject requests directly from their Chatter feed. What should the admin enable?",
      "fr": "Les managers veulent approuver ou refuser les demandes directement depuis leur fil Chatter. Que doit activer l’admin ?"
    },
    "options": [
      {
        "en": "A Chatter group for approvers",
        "fr": "Un groupe Chatter d’approbateurs"
      },
      {
        "en": "Email approval response",
        "fr": "La réponse d’approbation par email"
      },
      {
        "en": "Approvals in Chatter",
        "fr": "Les approbations dans Chatter"
      },
      {
        "en": "Feed tracking on the object",
        "fr": "Le suivi de fil sur l’objet"
      }
    ],
    "answer": 2,
    "explanation": {
      "en": "With approvals in Chatter, approval requests appear as feed items that approvers can approve or reject.",
      "fr": "Avec les approbations dans Chatter, les demandes apparaissent dans le fil et l’approbateur peut approuver ou refuser."
    },
    "distractorExplanations": {
      "en": [
        "A group doesn’t turn approval requests into actionable posts.",
        "It works by replying to the email, not in the feed.",
        "",
        "It posts field changes; it doesn’t post approval requests."
      ],
      "fr": [
        "Un groupe ne transforme pas les demandes en posts actionnables.",
        "Elle fonctionne en répondant à l’email, pas dans le fil.",
        "",
        "Il publie les changements de champs, pas les demandes d’approbation."
      ]
    }
  },
  {
    "id": "hard12-q32",
    "domain": "productivity",
    "lessonId": "lesson-05",
    "topicId": "mobile-app",
    "type": "single",
    "question": {
      "en": "In the Salesforce mobile app, reps want “Log a Call” to be the first action in the Opportunity action bar. What should the admin change?",
      "fr": "Dans l’app mobile, les commerciaux veulent que « Log a Call » soit la première action de la barre d’actions des Opportunities. Que modifier ?"
    },
    "options": [
      {
        "en": "The action order on the layout or Dynamic Actions",
        "fr": "L’ordre des actions du layout ou les Dynamic Actions"
      },
      {
        "en": "The mobile navigation menu",
        "fr": "Le menu de navigation mobile"
      },
      {
        "en": "A global action named Log a Call",
        "fr": "Une global action nommée Log a Call"
      },
      {
        "en": "The compact layout of Opportunity",
        "fr": "Le compact layout d’Opportunity"
      }
    ],
    "answer": 0,
    "explanation": {
      "en": "Record actions in the mobile app follow the action order from the page layout or from Dynamic Actions.",
      "fr": "Les actions d’un record dans l’app mobile suivent l’ordre du page layout ou des Dynamic Actions."
    },
    "distractorExplanations": {
      "en": [
        "",
        "It lists apps and tabs, not record actions.",
        "Global actions are not tied to the Opportunity and its activity.",
        "It sets the header fields, not the actions."
      ],
      "fr": [
        "",
        "Il liste apps et onglets, pas les actions d’un record.",
        "Les global actions ne sont pas liées à l’Opportunity.",
        "Il fixe les champs d’en-tête, pas les actions."
      ]
    }
  },
  {
    "id": "hard12-q33",
    "domain": "productivity",
    "lessonId": "lesson-05",
    "topicId": "appexchange",
    "type": "single",
    "question": {
      "en": "The vendor of an installed managed package releases a new version with fixes. What should the admin expect?",
      "fr": "L’éditeur d’un managed package installé publie une nouvelle version avec des correctifs. À quoi doit s’attendre l’admin ?"
    },
    "options": [
      {
        "en": "The package must be uninstalled and reinstalled",
        "fr": "Il faut désinstaller puis réinstaller le package"
      },
      {
        "en": "The admin edits the package code to apply the fix",
        "fr": "L’admin modifie le code du package"
      },
      {
        "en": "Upgrades happen only with a new production org",
        "fr": "Les mises à jour exigent une nouvelle org de production"
      },
      {
        "en": "The package can be upgraded in place, keeping its data",
        "fr": "Le package se met à jour sur place, en gardant ses données"
      }
    ],
    "answer": 3,
    "explanation": {
      "en": "Managed packages are upgradeable: a new version installs over the current one (or is pushed by the vendor) and keeps the data.",
      "fr": "Les managed packages sont évolutifs : une nouvelle version s’installe par-dessus (ou est poussée par l’éditeur) et garde les données."
    },
    "distractorExplanations": {
      "en": [
        "Uninstalling would delete its data; managed packages upgrade.",
        "Managed package code is protected and can’t be edited.",
        "Upgrades are installed in the existing org.",
        ""
      ],
      "fr": [
        "La désinstallation supprimerait ses données ; les managed packages se mettent à jour.",
        "Le code d’un managed package est protégé et non modifiable.",
        "Les mises à jour s’installent dans l’org existante.",
        ""
      ]
    }
  },
  {
    "id": "hard12-q34",
    "domain": "productivity",
    "lessonId": "lesson-05",
    "topicId": "activities",
    "type": "single",
    "question": {
      "en": "Emails that reps send from Salesforce must go through their company Gmail accounts so they appear in their Gmail Sent folder. What should the admin enable?",
      "fr": "Les emails envoyés depuis Salesforce doivent passer par les comptes Gmail de l’entreprise pour apparaître dans le dossier Envoyés de Gmail. Que doit activer l’admin ?"
    },
    "options": [
      {
        "en": "Email to Salesforce",
        "fr": "Email to Salesforce"
      },
      {
        "en": "Email-to-Case",
        "fr": "Email-to-Case"
      },
      {
        "en": "Deliverability set to All email",
        "fr": "La délivrabilité en All email"
      },
      {
        "en": "Send through Gmail",
        "fr": "L’envoi via Gmail"
      }
    ],
    "answer": 3,
    "explanation": {
      "en": "Salesforce can send users’ email through Gmail or Microsoft 365, so messages are sent from their own accounts.",
      "fr": "Salesforce peut envoyer les emails des utilisateurs via Gmail ou Microsoft 365, depuis leurs propres comptes."
    },
    "distractorExplanations": {
      "en": [
        "It logs emails sent from Gmail into Salesforce, the opposite direction.",
        "It creates Cases from incoming email.",
        "It allows sending, but mail still leaves through Salesforce servers.",
        ""
      ],
      "fr": [
        "Il enregistre dans Salesforce les emails envoyés depuis Gmail, l’inverse.",
        "Il crée des Cases à partir d’emails reçus.",
        "Elle autorise l’envoi, mais les emails partent toujours par Salesforce.",
        ""
      ]
    }
  },
  {
    "id": "hard12-q35",
    "domain": "productivity",
    "lessonId": "lesson-05",
    "topicId": "slack",
    "type": "single",
    "question": {
      "en": "Every weekday at 9:00, a Slack team wants a form posted in its channel that asks each member for blockers. No Salesforce data is involved. What should they use?",
      "fr": "Chaque jour ouvré à 9 h, une équipe veut qu’un formulaire soit publié dans son canal Slack pour demander les blocages de chacun. Aucune donnée Salesforce n’est en jeu. Que faut-il utiliser ?"
    },
    "options": [
      {
        "en": "A schedule-triggered flow in Salesforce",
        "fr": "Un schedule-triggered flow dans Salesforce"
      },
      {
        "en": "A Chatter poll",
        "fr": "Un sondage Chatter"
      },
      {
        "en": "Slack Connect",
        "fr": "Slack Connect"
      },
      {
        "en": "Slack Workflow Builder",
        "fr": "Slack Workflow Builder"
      }
    ],
    "answer": 3,
    "explanation": {
      "en": "Workflow Builder automates tasks inside Slack, such as scheduled messages with forms.",
      "fr": "Workflow Builder automatise des tâches dans Slack, comme des messages planifiés avec formulaire."
    },
    "distractorExplanations": {
      "en": [
        "It needs Salesforce and can’t collect a Slack form by itself.",
        "It is in Chatter, not Slack.",
        "It shares channels between companies.",
        ""
      ],
      "fr": [
        "Il passe par Salesforce et ne recueille pas un formulaire Slack seul.",
        "Il est dans Chatter, pas dans Slack.",
        "Il partage des canaux entre entreprises.",
        ""
      ]
    }
  },
  {
    "id": "hard12-q36",
    "domain": "productivity",
    "lessonId": "lesson-05",
    "topicId": "activities",
    "type": "multiple",
    "question": {
      "en": "Which two statements about Notes (enhanced notes) are true? Choose 2.",
      "fr": "Quelles deux affirmations sur les Notes (notes améliorées) sont vraies ? Choisis 2."
    },
    "options": [
      {
        "en": "Notes are visible to everyone, whatever their record access",
        "fr": "Les notes sont visibles par tous, quel que soit l’accès"
      },
      {
        "en": "Notes can’t be found with global search",
        "fr": "Les notes ne se trouvent pas par la recherche globale"
      },
      {
        "en": "A note can be related to several records",
        "fr": "Une note peut être reliée à plusieurs records"
      },
      {
        "en": "Every note is also posted to Chatter",
        "fr": "Chaque note est aussi publiée dans Chatter"
      },
      {
        "en": "Notes support rich text formatting",
        "fr": "Les notes acceptent la mise en forme"
      }
    ],
    "answer": [
      2,
      4
    ],
    "explanation": {
      "en": "Enhanced notes are rich-text records that can be related to multiple records and are searchable.",
      "fr": "Les notes améliorées sont des records en texte enrichi, reliables à plusieurs records et trouvables par recherche."
    },
    "distractorExplanations": {
      "en": [
        "Access to a note follows sharing of the note and its records.",
        "Notes are searchable.",
        "",
        "Notes are separate from the feed.",
        ""
      ],
      "fr": [
        "L’accès à une note suit son partage et celui de ses records.",
        "Les notes sont trouvables par la recherche.",
        "",
        "Les notes sont séparées du fil.",
        ""
      ]
    }
  },
  {
    "id": "hard12-q37",
    "domain": "data-analytics",
    "lessonId": "lesson-06",
    "topicId": "data-loader",
    "type": "single",
    "question": {
      "en": "After a Data Loader import, many Close Dates are one day earlier than in the file. What should the admin check first?",
      "fr": "Après un import Data Loader, de nombreuses Close Dates sont décalées d’un jour par rapport au fichier. Que vérifier d’abord ?"
    },
    "options": [
      {
        "en": "The org’s fiscal year",
        "fr": "L’exercice fiscal de l’org"
      },
      {
        "en": "Field history tracking on Close Date",
        "fr": "Le suivi d’historique sur Close Date"
      },
      {
        "en": "The Bulk API option",
        "fr": "L’option Bulk API"
      },
      {
        "en": "The time zone setting of Data Loader",
        "fr": "Le réglage de fuseau horaire de Data Loader"
      }
    ],
    "answer": 3,
    "explanation": {
      "en": "Data Loader converts dates using its time zone setting; a mismatch with the file can shift dates by a day.",
      "fr": "Data Loader convertit les dates selon son fuseau ; un écart avec le fichier peut décaler les dates d’un jour."
    },
    "distractorExplanations": {
      "en": [
        "Fiscal settings don’t change stored dates.",
        "It records changes; it doesn’t shift values.",
        "The API mode doesn’t explain a one-day shift.",
        ""
      ],
      "fr": [
        "Les réglages fiscaux ne changent pas les dates enregistrées.",
        "Il enregistre les changements ; il ne décale pas les valeurs.",
        "Le mode d’API n’explique pas un décalage d’un jour.",
        ""
      ]
    }
  },
  {
    "id": "hard12-q38",
    "domain": "data-analytics",
    "lessonId": "lesson-06",
    "topicId": "data-management-tools",
    "type": "single",
    "question": {
      "en": "A country renamed in the company’s list must be updated on 5,000 Account and Contact addresses at once, without exporting data. What should the admin use?",
      "fr": "Un pays renommé doit être mis à jour sur 5 000 adresses d’Accounts et de Contacts d’un coup, sans exporter de données. Que faut-il utiliser ?"
    },
    "options": [
      {
        "en": "Data Import Wizard",
        "fr": "Le Data Import Wizard"
      },
      {
        "en": "Mass Update Addresses",
        "fr": "Mass Update Addresses"
      },
      {
        "en": "Mass Transfer Records",
        "fr": "Mass Transfer Records"
      },
      {
        "en": "A duplicate rule",
        "fr": "Une duplicate rule"
      }
    ],
    "answer": 1,
    "explanation": {
      "en": "Mass Update Addresses replaces country or state values in addresses of Accounts, Contacts and Leads in bulk.",
      "fr": "Mass Update Addresses remplace en masse les pays ou états dans les adresses d’Accounts, Contacts et Leads."
    },
    "distractorExplanations": {
      "en": [
        "It needs an import file, which the admin wants to avoid.",
        "",
        "It changes record owners, not addresses.",
        "It detects duplicates; it doesn’t update values."
      ],
      "fr": [
        "Il demande un fichier d’import, ce qu’on veut éviter.",
        "",
        "Il change les propriétaires, pas les adresses.",
        "Elle détecte des doublons ; elle ne modifie pas de valeurs."
      ]
    }
  },
  {
    "id": "hard12-q39",
    "domain": "data-analytics",
    "lessonId": "lesson-06",
    "topicId": "data-quality",
    "type": "single",
    "question": {
      "en": "A validation rule written as StageName = \"Closed Won\" returns a syntax error. What should the admin write instead?",
      "fr": "Une validation rule écrite StageName = \"Closed Won\" renvoie une erreur de syntaxe. Que faut-il écrire à la place ?"
    },
    "options": [
      {
        "en": "CONTAINS(StageName, \"Closed Won\")",
        "fr": "CONTAINS(StageName, \"Closed Won\")"
      },
      {
        "en": "ISCHANGED(StageName)",
        "fr": "ISCHANGED(StageName)"
      },
      {
        "en": "ISPICKVAL(StageName, \"Closed Won\")",
        "fr": "ISPICKVAL(StageName, \"Closed Won\")"
      },
      {
        "en": "StageName == \"Closed Won\"",
        "fr": "StageName == \"Closed Won\""
      }
    ],
    "answer": 2,
    "explanation": {
      "en": "Picklist fields can’t be compared directly in formulas; use ISPICKVAL, or TEXT() to convert them.",
      "fr": "Une picklist ne se compare pas directement dans une formule ; on utilise ISPICKVAL, ou TEXT() pour la convertir."
    },
    "distractorExplanations": {
      "en": [
        "CONTAINS expects text; a picklist must be tested with ISPICKVAL or converted with TEXT.",
        "It is valid but tests a change, not the value Closed Won.",
        "",
        "The comparison operator doesn’t work on picklists either."
      ],
      "fr": [
        "CONTAINS attend du texte ; une picklist se teste avec ISPICKVAL ou se convertit avec TEXT.",
        "C’est valide mais teste un changement, pas la valeur Closed Won.",
        "",
        "L’opérateur de comparaison ne fonctionne pas non plus sur une picklist."
      ]
    }
  },
  {
    "id": "hard12-q40",
    "domain": "data-analytics",
    "lessonId": "lesson-06",
    "topicId": "export-backup",
    "type": "single",
    "question": {
      "en": "Before updating 50,000 records with Data Loader, the admin wants to be able to put back the old values if the file is wrong. What should the admin do first?",
      "fr": "Avant de mettre à jour 50 000 records avec Data Loader, l’admin veut pouvoir remettre les anciennes valeurs si le fichier est faux. Que faire d’abord ?"
    },
    "options": [
      {
        "en": "Export the records with their IDs and the fields being changed",
        "fr": "Exporter les records avec leurs IDs et les champs modifiés"
      },
      {
        "en": "Enable field history tracking after the update",
        "fr": "Activer le suivi d’historique après la mise à jour"
      },
      {
        "en": "Run the update in a Developer sandbox only",
        "fr": "Faire la mise à jour seulement en sandbox Developer"
      },
      {
        "en": "Rely on the Recycle Bin",
        "fr": "Compter sur la corbeille"
      }
    ],
    "answer": 0,
    "explanation": {
      "en": "An export of IDs and current values is a simple rollback file: reload it with an update if needed.",
      "fr": "Un export des IDs et valeurs actuelles sert de fichier de retour arrière : on le recharge en update si besoin."
    },
    "distractorExplanations": {
      "en": [
        "",
        "History starts when enabled, too late for this load.",
        "Testing is wise, but production still needs a backup before the real update.",
        "Updates don’t go to the Recycle Bin; only deletions do."
      ],
      "fr": [
        "",
        "L’historique démarre à l’activation, trop tard pour ce chargement.",
        "Tester est sage, mais la production a quand même besoin d’une sauvegarde avant la vraie mise à jour.",
        "Les mises à jour ne passent pas par la corbeille ; seules les suppressions."
      ]
    }
  },
  {
    "id": "hard12-q41",
    "domain": "data-analytics",
    "lessonId": "lesson-07",
    "topicId": "report-filters",
    "type": "single",
    "question": {
      "en": "A report must show only the 10 largest open Opportunities by Amount. What should the admin configure?",
      "fr": "Un rapport doit afficher seulement les 10 plus grosses Opportunities ouvertes par Amount. Que configurer ?"
    },
    "options": [
      {
        "en": "A row limit of 10 sorted by Amount descending",
        "fr": "Une limite de 10 lignes triée par Amount décroissant"
      },
      {
        "en": "A bucket field on Amount",
        "fr": "Un bucket field sur Amount"
      },
      {
        "en": "A filter Amount greater than a fixed value",
        "fr": "Un filtre Amount supérieur à une valeur fixe"
      },
      {
        "en": "A summary formula",
        "fr": "Une summary formula"
      }
    ],
    "answer": 0,
    "explanation": {
      "en": "Tabular reports support a row limit with a sort field, which returns the top N records.",
      "fr": "Les rapports tabulaires acceptent une limite de lignes avec un tri, qui renvoie les N premiers records."
    },
    "distractorExplanations": {
      "en": [
        "",
        "Buckets group values; they don’t limit rows.",
        "The number of rows would vary with the data.",
        "It calculates on groups; it doesn’t keep the top rows."
      ],
      "fr": [
        "",
        "Les buckets regroupent ; ils ne limitent pas les lignes.",
        "Le nombre de lignes varierait avec les données.",
        "Elle calcule sur des groupes ; elle ne garde pas les premières lignes."
      ]
    }
  },
  {
    "id": "hard12-q42",
    "domain": "data-analytics",
    "lessonId": "lesson-07",
    "topicId": "dashboards",
    "type": "single",
    "question": {
      "en": "Leadership wants to see how the pipeline narrows from stage to stage, from first contact to closing. Which dashboard chart fits best?",
      "fr": "La direction veut voir comment le pipeline se rétrécit d’étape en étape, du premier contact à la signature. Quel graphique choisir ?"
    },
    "options": [
      {
        "en": "Metric",
        "fr": "Metric"
      },
      {
        "en": "Scatter chart",
        "fr": "Nuage de points"
      },
      {
        "en": "Funnel chart",
        "fr": "Funnel"
      },
      {
        "en": "Gauge",
        "fr": "Gauge"
      }
    ],
    "answer": 2,
    "explanation": {
      "en": "A funnel chart shows the value of each stage in sequence, highlighting where the pipeline narrows.",
      "fr": "Un funnel montre la valeur de chaque étape à la suite et met en évidence où le pipeline se rétrécit."
    },
    "distractorExplanations": {
      "en": [
        "It shows a single number.",
        "It shows relationships between two measures, not stages.",
        "",
        "It shows progress of one value toward a target."
      ],
      "fr": [
        "Il affiche un seul nombre.",
        "Il montre une relation entre deux mesures, pas des étapes.",
        "",
        "Il montre la progression d’une valeur vers un objectif."
      ]
    }
  },
  {
    "id": "hard12-q43",
    "domain": "data-analytics",
    "lessonId": "lesson-07",
    "topicId": "report-types",
    "type": "multiple",
    "question": {
      "en": "Which two statements about custom report types are true? Choose 2.",
      "fr": "Quelles deux affirmations sur les custom report types sont vraies ? Choisis 2."
    },
    "options": [
      {
        "en": "They can include up to four objects in a chain",
        "fr": "Ils peuvent inclure jusqu’à quatre objets en chaîne"
      },
      {
        "en": "Two child objects of the same parent can sit side by side",
        "fr": "Deux objets enfants du même parent peuvent être côte à côte"
      },
      {
        "en": "Editing a custom report type also changes the standard report types",
        "fr": "Modifier un custom report type change aussi les report types standard"
      },
      {
        "en": "They are visible to users as soon as they are saved",
        "fr": "Ils sont visibles des utilisateurs dès l’enregistrement"
      },
      {
        "en": "Fields from objects related through lookups can be added to the layout",
        "fr": "Des champs d’objets liés par lookup peuvent être ajoutés à la mise en page"
      }
    ],
    "answer": [
      0,
      4
    ],
    "explanation": {
      "en": "A custom report type chains up to four objects (with or without related records) and can add fields through lookups.",
      "fr": "Un custom report type enchaîne jusqu’à quatre objets (avec ou sans records liés) et peut ajouter des champs via des lookups."
    },
    "distractorExplanations": {
      "en": [
        "",
        "Objects form a single chain; side by side needs a joined report.",
        "Standard report types are separate and can’t be edited.",
        "They must be set to Deployed first.",
        ""
      ],
      "fr": [
        "",
        "Les objets forment une seule chaîne ; côte à côte demande un joined report.",
        "Les report types standard sont distincts et non modifiables.",
        "Il faut d’abord les passer en Deployed.",
        ""
      ]
    }
  },
  {
    "id": "hard12-q44",
    "domain": "data-analytics",
    "lessonId": "lesson-07",
    "topicId": "report-filters",
    "type": "single",
    "question": {
      "en": "An Account report must list each Account once, but only Accounts that have at least one Closed Won Opportunity. What should the admin use?",
      "fr": "Un rapport d’Accounts doit lister chaque Account une seule fois, mais seulement ceux qui ont au moins une Opportunity Closed Won. Que faut-il utiliser ?"
    },
    "options": [
      {
        "en": "A cross filter with a Stage subfilter",
        "fr": "Un cross filter avec un sous-filtre Stage"
      },
      {
        "en": "An Accounts with Opportunities report filtered on Stage",
        "fr": "Un rapport Accounts avec Opportunities filtré sur Stage"
      },
      {
        "en": "A bucket field on Stage",
        "fr": "Un bucket field sur Stage"
      },
      {
        "en": "A row-level formula",
        "fr": "Une row-level formula"
      }
    ],
    "answer": 0,
    "explanation": {
      "en": "Cross filters keep parent records with (or without) related records; subfilters narrow which related records count.",
      "fr": "Les cross filters gardent les parents avec (ou sans) records liés ; les sous-filtres précisent quels records liés comptent."
    },
    "distractorExplanations": {
      "en": [
        "",
        "Each Account would appear once per matching Opportunity.",
        "It groups stages; it doesn’t filter Accounts.",
        "It calculates per row and can’t look at child records."
      ],
      "fr": [
        "",
        "Chaque Account apparaîtrait une fois par Opportunity correspondante.",
        "Il regroupe des stages ; il ne filtre pas les Accounts.",
        "Elle calcule par ligne et ne regarde pas les enfants."
      ]
    }
  },
  {
    "id": "hard12-q45",
    "domain": "data-analytics",
    "lessonId": "lesson-07",
    "topicId": "report-types",
    "type": "single",
    "question": {
      "en": "A manager wants a report of the calls each rep logged this month. Which report type should the admin use?",
      "fr": "Un manager veut un rapport des appels enregistrés par chaque commercial ce mois-ci. Quel report type utiliser ?"
    },
    "options": [
      {
        "en": "Accounts and Contacts",
        "fr": "Accounts and Contacts"
      },
      {
        "en": "Tasks and Events",
        "fr": "Tasks and Events"
      },
      {
        "en": "Opportunities",
        "fr": "Opportunities"
      },
      {
        "en": "Login History",
        "fr": "Login History"
      }
    ],
    "answer": 1,
    "explanation": {
      "en": "Logged calls are Tasks; the Tasks and Events report type, filtered on the call subtype or type, lists them by owner.",
      "fr": "Les appels enregistrés sont des Tasks ; le report type Tasks and Events, filtré sur le type appel, les liste par propriétaire."
    },
    "distractorExplanations": {
      "en": [
        "It reports records, not the calls logged on them.",
        "",
        "It reports deals, not activities.",
        "It lists logins."
      ],
      "fr": [
        "Il porte sur les records, pas les appels enregistrés.",
        "",
        "Il porte sur les affaires, pas les activités.",
        "Il liste les connexions."
      ]
    }
  },
  {
    "id": "hard12-q46",
    "domain": "data-analytics",
    "lessonId": "lesson-06",
    "topicId": "data-quality",
    "type": "multiple",
    "question": {
      "en": "Which two statements about duplicate management are true? Choose 2.",
      "fr": "Quelles deux affirmations sur la gestion des doublons sont vraies ? Choisis 2."
    },
    "options": [
      {
        "en": "Duplicate rules work only on standard objects",
        "fr": "Les duplicate rules ne marchent que sur les objets standard"
      },
      {
        "en": "Standard matching rules exist for Accounts, Contacts and Leads",
        "fr": "Des matching rules standard existent pour Accounts, Contacts et Leads"
      },
      {
        "en": "Duplicate rules merge records automatically",
        "fr": "Les duplicate rules fusionnent automatiquement"
      },
      {
        "en": "Matching rules can use fuzzy matching methods on some fields",
        "fr": "Les matching rules peuvent utiliser des méthodes floues sur certains champs"
      },
      {
        "en": "A matching rule blocks duplicates by itself",
        "fr": "Une matching rule bloque seule les doublons"
      }
    ],
    "answer": [
      1,
      3
    ],
    "explanation": {
      "en": "Matching rules define how records match (exact or fuzzy); duplicate rules decide whether to allow, alert, block or report.",
      "fr": "Les matching rules définissent la correspondance (exacte ou floue) ; les duplicate rules décident d’autoriser, alerter, bloquer ou signaler."
    },
    "distractorExplanations": {
      "en": [
        "Custom objects are supported with custom matching rules.",
        "",
        "They alert, block or report; merging is a separate step.",
        "",
        "A duplicate rule decides the action."
      ],
      "fr": [
        "Les objets custom sont gérés avec des matching rules custom.",
        "",
        "Elles alertent, bloquent ou signalent ; la fusion est une étape à part.",
        "",
        "C’est la duplicate rule qui décide de l’action."
      ]
    }
  },
  {
    "id": "hard12-q47",
    "domain": "automation",
    "lessonId": "lesson-08",
    "topicId": "record-triggered-flow",
    "type": "single",
    "question": {
      "en": "A reminder must go 7 days after a Lead becomes “Working”. If the Lead becomes “Qualified” before then, the reminder must not be sent. How should the record-triggered flow be set?",
      "fr": "Un rappel doit partir 7 jours après le passage d’un Lead à « Working ». Si le Lead passe à « Qualified » avant, le rappel ne doit pas partir. Comment régler le record-triggered flow ?"
    },
    "options": [
      {
        "en": "A 7-day scheduled path on Status = Working",
        "fr": "Un scheduled path à 7 jours sur Status = Working"
      },
      {
        "en": "A Wait element of 7 days in a screen flow",
        "fr": "Un élément d’attente de 7 jours dans un screen flow"
      },
      {
        "en": "A daily scheduled flow that emails every Working Lead",
        "fr": "Un flow planifié quotidien qui écrit à tous les Leads Working"
      },
      {
        "en": "An immediate path with a delay field",
        "fr": "Un chemin immédiat avec un champ de délai"
      }
    ],
    "answer": 0,
    "explanation": {
      "en": "When a record no longer meets the flow’s entry conditions, its pending scheduled paths are cancelled.",
      "fr": "Quand un record ne remplit plus les conditions d’entrée du flow, ses scheduled paths en attente sont annulés."
    },
    "distractorExplanations": {
      "en": [
        "",
        "Screen flows run with a user; they don’t wait in the background on a record.",
        "Leads would get emails every day, not once after 7 days.",
        "Immediate paths run at save time; delays need a scheduled path."
      ],
      "fr": [
        "",
        "Les screen flows s’exécutent avec un utilisateur ; ils n’attendent pas en arrière-plan.",
        "Les Leads recevraient un email chaque jour, pas une fois après 7 jours.",
        "Les chemins immédiats s’exécutent à l’enregistrement ; un délai demande un scheduled path."
      ]
    }
  },
  {
    "id": "hard12-q48",
    "domain": "automation",
    "lessonId": "lesson-08",
    "topicId": "flow-builder",
    "type": "single",
    "question": {
      "en": "A flow needs the number of Contacts returned by a Get Records element, without looping through them. What should the admin use?",
      "fr": "Un flow a besoin du nombre de Contacts renvoyés par un Get Records, sans les parcourir. Que faut-il utiliser ?"
    },
    "options": [
      {
        "en": "A Loop that adds 1 to a counter",
        "fr": "Un Loop qui ajoute 1 à un compteur"
      },
      {
        "en": "Collection Filter",
        "fr": "Collection Filter"
      },
      {
        "en": "An Assignment with Equals Count",
        "fr": "Un Assignment avec Equals Count"
      },
      {
        "en": "A roll-up summary field",
        "fr": "Un champ roll-up summary"
      }
    ],
    "answer": 2,
    "explanation": {
      "en": "Equals Count stores the number of items of a collection into a number variable.",
      "fr": "Equals Count place le nombre d’éléments d’une collection dans une variable numérique."
    },
    "distractorExplanations": {
      "en": [
        "It works but is the loop the admin wants to avoid.",
        "It returns a filtered collection, not a number.",
        "",
        "It lives on the object; it doesn’t count a flow collection."
      ],
      "fr": [
        "Cela marche mais c’est la boucle à éviter.",
        "Il renvoie une collection filtrée, pas un nombre.",
        "",
        "Il vit sur l’objet ; il ne compte pas une collection de flow."
      ]
    }
  },
  {
    "id": "hard12-q49",
    "domain": "automation",
    "lessonId": "lesson-08",
    "topicId": "screen-scheduled-flow",
    "type": "single",
    "question": {
      "en": "In a screen flow, an agent must select several Contacts of the Account from a list, with checkboxes, before continuing. Which screen component fits?",
      "fr": "Dans un screen flow, un agent doit sélectionner plusieurs Contacts de l’Account dans une liste à cocher avant de continuer. Quel composant d’écran choisir ?"
    },
    "options": [
      {
        "en": "Display Text",
        "fr": "Display Text"
      },
      {
        "en": "Lookup",
        "fr": "Lookup"
      },
      {
        "en": "Picklist",
        "fr": "Picklist"
      },
      {
        "en": "Data Table",
        "fr": "Data Table"
      }
    ],
    "answer": 3,
    "explanation": {
      "en": "The Data Table component shows a record collection in columns and lets users select one or several rows.",
      "fr": "Le composant Data Table affiche une collection en colonnes et permet de sélectionner une ou plusieurs lignes."
    },
    "distractorExplanations": {
      "en": [
        "It only shows text.",
        "It selects one record by search.",
        "It offers fixed choices, not records with columns.",
        ""
      ],
      "fr": [
        "Il affiche seulement du texte.",
        "Il sélectionne un record par recherche.",
        "Il propose des choix fixes, pas des records avec colonnes.",
        ""
      ]
    }
  },
  {
    "id": "hard12-q50",
    "domain": "automation",
    "lessonId": "lesson-08",
    "topicId": "approvals",
    "type": "single",
    "question": {
      "en": "Approvers often work from their phone’s mail app and want to approve by replying “APPROVE” to the request email. What should the admin enable?",
      "fr": "Les approbateurs travaillent souvent depuis la messagerie de leur téléphone et veulent approuver en répondant « APPROVE » à l’email. Que doit activer l’admin ?"
    },
    "options": [
      {
        "en": "Email approval response",
        "fr": "Email approval response"
      },
      {
        "en": "Approvals in Chatter",
        "fr": "Les approbations dans Chatter"
      },
      {
        "en": "A delegated approver",
        "fr": "Un approbateur délégué"
      },
      {
        "en": "An email alert in the final approval actions",
        "fr": "Une email alert dans les actions finales"
      }
    ],
    "answer": 0,
    "explanation": {
      "en": "With email approval response, approvers reply to the request email with approve or reject keywords.",
      "fr": "Avec email approval response, l’approbateur répond à l’email avec des mots-clés d’approbation ou de refus."
    },
    "distractorExplanations": {
      "en": [
        "",
        "They work in the feed, not by email reply.",
        "It changes who approves, not how.",
        "It notifies after the decision; it doesn’t record one."
      ],
      "fr": [
        "",
        "Elles fonctionnent dans le fil, pas par réponse email.",
        "Il change qui approuve, pas comment.",
        "Elle prévient après la décision ; elle n’en enregistre pas."
      ]
    }
  },
  {
    "id": "hard12-q51",
    "domain": "automation",
    "lessonId": "lesson-08",
    "topicId": "flow-builder",
    "type": "multiple",
    "question": {
      "en": "Which two can start an autolaunched flow (no trigger)? Choose 2.",
      "fr": "Quels deux éléments peuvent lancer un autolaunched flow (sans déclencheur) ? Choisis 2."
    },
    "options": [
      {
        "en": "A validation rule",
        "fr": "Une validation rule"
      },
      {
        "en": "An email template",
        "fr": "Un modèle d’email"
      },
      {
        "en": "A report subscription",
        "fr": "Un abonnement à un rapport"
      },
      {
        "en": "Another flow through a Subflow element",
        "fr": "Un autre flow via un élément Subflow"
      },
      {
        "en": "Apex code or the REST API",
        "fr": "Du code Apex ou l’API REST"
      }
    ],
    "answer": [
      3,
      4
    ],
    "explanation": {
      "en": "Autolaunched flows without a trigger are called by other flows, Apex, the REST API, agents and similar callers.",
      "fr": "Les autolaunched flows sans déclencheur sont appelés par d’autres flows, l’Apex, l’API REST, des agents, etc."
    },
    "distractorExplanations": {
      "en": [
        "Validation rules can’t start flows.",
        "Templates format emails; they can’t run logic.",
        "Subscriptions send reports; they don’t run flows.",
        "",
        ""
      ],
      "fr": [
        "Les validation rules ne lancent pas de flows.",
        "Les modèles mettent en forme des emails ; ils n’exécutent pas de logique.",
        "Les abonnements envoient des rapports ; ils ne lancent pas de flows.",
        "",
        ""
      ]
    }
  },
  {
    "id": "hard12-q52",
    "domain": "automation",
    "lessonId": "lesson-08",
    "topicId": "flow-builder",
    "type": "single",
    "question": {
      "en": "A flow needs the most recent Case of a Contact. How should the Get Records element be set?",
      "fr": "Un flow a besoin du Case le plus récent d’un Contact. Comment régler Get Records ?"
    },
    "options": [
      {
        "en": "Sort by Created Date ascending and store the first record",
        "fr": "Trier par Created Date croissant et garder le premier"
      },
      {
        "en": "Filter on the Contact and store only the first record, without sorting",
        "fr": "Filtrer sur le Contact et garder le premier record, sans tri"
      },
      {
        "en": "Sort by Created Date descending, first record only",
        "fr": "Tri par Created Date décroissant, premier record seulement"
      },
      {
        "en": "Store all records and take the last item of the collection",
        "fr": "Garder tous les records et prendre le dernier élément"
      }
    ],
    "answer": 2,
    "explanation": {
      "en": "Get Records supports sorting; combined with “only the first record”, it returns the latest or highest record.",
      "fr": "Get Records accepte un tri ; combiné avec « seulement le premier record », il renvoie le plus récent ou le plus grand."
    },
    "distractorExplanations": {
      "en": [
        "That returns the oldest Case.",
        "Without sort, the “first” record is not guaranteed to be the latest.",
        "",
        "Without sort, order is not guaranteed, and it loads every Case."
      ],
      "fr": [
        "Cela renvoie le Case le plus ancien.",
        "Sans tri, le « premier » record n’est pas forcément le plus récent.",
        "",
        "Sans tri, l’ordre n’est pas garanti, et tous les Cases sont chargés."
      ]
    }
  },
  {
    "id": "hard12-q53",
    "domain": "automation",
    "lessonId": "lesson-08",
    "topicId": "flow-builder",
    "type": "single",
    "question": {
      "en": "A parent flow must pass an AccountId to a subflow and get back a Score calculated by it. What should the admin set in the subflow?",
      "fr": "Un flow parent doit passer un AccountId à un subflow et récupérer un Score qu’il calcule. Que régler dans le subflow ?"
    },
    "options": [
      {
        "en": "A custom setting to store the Score",
        "fr": "Un custom setting pour stocker le Score"
      },
      {
        "en": "Input and output availability on the variables",
        "fr": "Disponibilité en entrée et sortie des variables"
      },
      {
        "en": "Global variables for both",
        "fr": "Des variables globales pour les deux"
      },
      {
        "en": "Both variables as constants",
        "fr": "Les deux variables en constantes"
      }
    ],
    "answer": 1,
    "explanation": {
      "en": "Subflow variables marked Available for input or output are the parameters a parent flow can set and read.",
      "fr": "Les variables d’un subflow marquées Available for input ou output sont les paramètres que le parent peut fixer et lire."
    },
    "distractorExplanations": {
      "en": [
        "Heavy and unsafe when several users run the flow at once.",
        "",
        "Flows have no custom global variables shared between flows.",
        "Constants can’t receive or return values."
      ],
      "fr": [
        "Lourd et risqué quand plusieurs utilisateurs lancent le flow en même temps.",
        "",
        "Les flows n’ont pas de variables globales custom partagées.",
        "Les constantes ne reçoivent ni ne renvoient de valeurs."
      ]
    }
  },
  {
    "id": "hard12-q54",
    "domain": "automation",
    "lessonId": "lesson-08",
    "topicId": "automation-governance",
    "type": "single",
    "question": {
      "en": "A record-triggered flow on Account must not run for the nightly integration user, but must keep running for everyone else. What is the cleanest approach?",
      "fr": "Un record-triggered flow sur Account ne doit pas s’exécuter pour l’utilisateur d’intégration de nuit, mais doit continuer pour tous les autres. Quelle est l’approche la plus propre ?"
    },
    "options": [
      {
        "en": "Deactivate the flow every night",
        "fr": "Désactiver le flow chaque nuit"
      },
      {
        "en": "Compare the user ID in the entry conditions",
        "fr": "Comparer l’ID utilisateur dans les conditions"
      },
      {
        "en": "A custom permission check in the entry conditions",
        "fr": "Un test de custom permission dans les conditions d’entrée"
      },
      {
        "en": "Load the data with the Bulk API, which skips flows",
        "fr": "Charger avec la Bulk API, qui ignore les flows"
      }
    ],
    "answer": 2,
    "explanation": {
      "en": "A custom permission checked with $Permission gives a reusable bypass that deploys between orgs.",
      "fr": "Une custom permission testée avec $Permission offre un contournement réutilisable qui se déploie entre orgs."
    },
    "distractorExplanations": {
      "en": [
        "Other users saving at night would also skip it.",
        "Hard-coded IDs differ between orgs and break on changes.",
        "",
        "Record-triggered flows also run for Bulk API loads."
      ],
      "fr": [
        "Les autres utilisateurs qui enregistrent la nuit l’éviteraient aussi.",
        "Les IDs en dur diffèrent entre orgs et cassent au moindre changement.",
        "",
        "Les record-triggered flows s’exécutent aussi pour les chargements Bulk API."
      ]
    }
  },
  {
    "id": "hard12-q55",
    "domain": "automation",
    "lessonId": "lesson-08",
    "topicId": "screen-scheduled-flow",
    "type": "single",
    "question": {
      "en": "A screen flow placed on the Case record page must know which Case it is running on. What should the admin create in the flow?",
      "fr": "Un screen flow placé sur la page d’un Case doit savoir sur quel Case il s’exécute. Que créer dans le flow ?"
    },
    "options": [
      {
        "en": "A constant with the Case ID",
        "fr": "Une constante avec l’ID du Case"
      },
      {
        "en": "An input variable named recordId",
        "fr": "Une variable d’entrée nommée recordId"
      },
      {
        "en": "A screen that asks the agent for the Case number",
        "fr": "Un écran qui demande le numéro de Case"
      },
      {
        "en": "A Get Records on the most recent Case",
        "fr": "Un Get Records sur le Case le plus récent"
      }
    ],
    "answer": 1,
    "explanation": {
      "en": "On a record page, the flow component passes the current record ID to an input variable named recordId.",
      "fr": "Sur une page de record, le composant flow transmet l’ID du record courant à une variable d’entrée nommée recordId."
    },
    "distractorExplanations": {
      "en": [
        "The ID changes for every Case.",
        "",
        "It works but makes agents type what the page already knows.",
        "It would fetch any recent Case, not the one on screen."
      ],
      "fr": [
        "L’ID change pour chaque Case.",
        "",
        "Cela marche mais fait saisir ce que la page connaît déjà.",
        "Il récupérerait un Case récent quelconque, pas celui affiché."
      ]
    }
  },
  {
    "id": "hard12-q56",
    "domain": "agentforce",
    "lessonId": "lesson-09",
    "topicId": "agentforce-overview",
    "type": "single",
    "question": {
      "en": "A service agent on the website must hand the conversation to a human agent when the customer asks for one. What does the admin need?",
      "fr": "Un agent de service sur le site doit passer la conversation à un humain quand le client le demande. De quoi l’admin a-t-il besoin ?"
    },
    "options": [
      {
        "en": "A Field Generation prompt template",
        "fr": "Un template Field Generation"
      },
      {
        "en": "An escalation topic with an Omni-Channel flow",
        "fr": "Un topic d’escalade avec un flow Omni-Channel"
      },
      {
        "en": "An email alert to the support manager",
        "fr": "Une email alert au responsable support"
      },
      {
        "en": "A case escalation rule",
        "fr": "Une case escalation rule"
      }
    ],
    "answer": 1,
    "explanation": {
      "en": "Escalation from an agent uses Omni-Channel: the messaging channel’s routing sends the conversation to human agents.",
      "fr": "L’escalade depuis un agent passe par Omni-Channel : le routage du canal envoie la conversation aux agents humains."
    },
    "distractorExplanations": {
      "en": [
        "It fills fields; it doesn’t route conversations.",
        "",
        "The customer would wait without being transferred.",
        "It acts on Cases left open, not on live conversations."
      ],
      "fr": [
        "Il remplit des champs ; il ne route pas de conversations.",
        "",
        "Le client attendrait sans être transféré.",
        "Elle agit sur les Cases restés ouverts, pas sur une conversation en direct."
      ]
    }
  },
  {
    "id": "hard12-q57",
    "domain": "agentforce",
    "lessonId": "lesson-09",
    "topicId": "prompt-builder",
    "type": "single",
    "question": {
      "en": "Legal requires that one prompt template use a model hosted in the company’s own LLM provider account. Where is that model connected?",
      "fr": "Le juridique exige qu’un prompt template utilise un modèle hébergé dans le compte du fournisseur LLM de l’entreprise. Où ce modèle est-il connecté ?"
    },
    "options": [
      {
        "en": "In the agent’s topic instructions",
        "fr": "Dans les instructions du topic de l’agent"
      },
      {
        "en": "In Model Builder (Einstein Studio), then selected in the template",
        "fr": "Dans Model Builder (Einstein Studio), puis choisi dans le template"
      },
      {
        "en": "In a Named Credential used by a flow only",
        "fr": "Dans un Named Credential utilisé par un flow seulement"
      },
      {
        "en": "In the Trust Layer data masking settings",
        "fr": "Dans les paramètres de data masking du Trust Layer"
      }
    ],
    "answer": 1,
    "explanation": {
      "en": "Model Builder lets admins connect their own LLM (bring your own model) and use it in Prompt Builder.",
      "fr": "Model Builder permet de connecter son propre LLM (bring your own model) et de l’utiliser dans Prompt Builder."
    },
    "distractorExplanations": {
      "en": [
        "Instructions guide behavior; they don’t connect models.",
        "",
        "The template would not use that model for generation.",
        "Masking protects data; it doesn’t add models."
      ],
      "fr": [
        "Les instructions guident le comportement ; elles ne connectent pas de modèles.",
        "",
        "Le template n’utiliserait pas ce modèle pour générer.",
        "Le masking protège les données ; il n’ajoute pas de modèles."
      ]
    }
  },
  {
    "id": "hard12-q58",
    "domain": "agentforce",
    "lessonId": "lesson-09",
    "topicId": "agentforce-governance",
    "type": "multiple",
    "question": {
      "en": "Which two statements about a customer-facing service agent are true? Choose 2.",
      "fr": "Quelles deux affirmations sur un agent de service pour les clients sont vraies ? Choisis 2."
    },
    "options": [
      {
        "en": "It bypasses sharing to answer faster",
        "fr": "Il contourne le partage pour répondre plus vite"
      },
      {
        "en": "It can call any flow of the org",
        "fr": "Il peut appeler n’importe quel flow de l’org"
      },
      {
        "en": "It runs as a dedicated agent user whose permissions limit what it can read and do",
        "fr": "Il s’exécute avec un utilisateur agent dédié dont les permissions limitent ce qu’il lit et fait"
      },
      {
        "en": "It can only use actions that were added to its topics",
        "fr": "Il ne peut utiliser que les actions ajoutées à ses topics"
      },
      {
        "en": "It runs with the customer’s Contact permissions",
        "fr": "Il s’exécute avec les permissions du Contact du client"
      }
    ],
    "answer": [
      2,
      3
    ],
    "explanation": {
      "en": "A service agent acts as its agent user and is limited to the topics and actions configured for it.",
      "fr": "Un agent de service agit avec son utilisateur agent et se limite aux topics et actions configurés."
    },
    "distractorExplanations": {
      "en": [
        "It respects the agent user’s access.",
        "Only flows exposed as actions in its topics.",
        "",
        "",
        "Contacts have no permissions; the agent user does."
      ],
      "fr": [
        "Il respecte les accès de l’utilisateur agent.",
        "Seulement les flows exposés comme actions dans ses topics.",
        "",
        "",
        "Les Contacts n’ont pas de permissions ; c’est l’utilisateur agent qui en a."
      ]
    }
  },
  {
    "id": "hard12-q59",
    "domain": "agentforce",
    "lessonId": "lesson-09",
    "topicId": "agent-builder",
    "type": "single",
    "question": {
      "en": "Legal defined a fixed format for answers about invoices. The agent must produce exactly this format from the invoice record. What should the admin build?",
      "fr": "Le juridique a défini un format fixe pour les réponses sur les factures. L’agent doit produire exactement ce format à partir du record de facture. Que construire ?"
    },
    "options": [
      {
        "en": "Trust Layer toxicity detection",
        "fr": "La détection de toxicité du Trust Layer"
      },
      {
        "en": "A validation rule on Invoice",
        "fr": "Une validation rule sur Invoice"
      },
      {
        "en": "A prompt template used as a topic action",
        "fr": "Un prompt template utilisé comme action du topic"
      },
      {
        "en": "Longer classification description",
        "fr": "Une classification description plus longue"
      }
    ],
    "answer": 2,
    "explanation": {
      "en": "Prompt templates can be agent actions: the template’s instructions and grounding produce a controlled output.",
      "fr": "Les prompt templates peuvent être des actions d’agent : instructions et grounding du template produisent un résultat maîtrisé."
    },
    "distractorExplanations": {
      "en": [
        "It scores harmful content; it doesn’t enforce a format.",
        "It checks saved data, not the agent’s answers.",
        "",
        "It helps choose the topic, not shape the answer."
      ],
      "fr": [
        "Elle évalue le contenu nuisible ; elle n’impose pas de format.",
        "Elle contrôle les données enregistrées, pas les réponses de l’agent.",
        "",
        "Elle aide à choisir le topic, pas à façonner la réponse."
      ]
    }
  },
  {
    "id": "hard12-q60",
    "domain": "agentforce",
    "lessonId": "lesson-09",
    "topicId": "prompt-builder",
    "type": "single",
    "question": {
      "en": "The admin edits an active prompt template, but users still get the old behavior. What is missing?",
      "fr": "L’admin modifie un prompt template actif, mais les utilisateurs obtiennent toujours l’ancien comportement. Que manque-t-il ?"
    },
    "options": [
      {
        "en": "Refreshing a sandbox",
        "fr": "Rafraîchir une sandbox"
      },
      {
        "en": "A new active version of the template",
        "fr": "Une nouvelle version activée du template"
      },
      {
        "en": "Reassigning the Prompt Template User permission set",
        "fr": "Réattribuer le permission set Prompt Template User"
      },
      {
        "en": "Turning off Trust Layer audit",
        "fr": "Désactiver l’audit du Trust Layer"
      }
    ],
    "answer": 1,
    "explanation": {
      "en": "Prompt templates are versioned; only the active version runs, so edits need a new version that is activated.",
      "fr": "Les prompt templates sont versionnés ; seule la version active s’exécute, il faut donc activer la nouvelle version."
    },
    "distractorExplanations": {
      "en": [
        "Sandbox refreshes don’t touch production templates.",
        "",
        "Users already run the template; the active version is the issue.",
        "Audit records activity; it doesn’t decide which version runs."
      ],
      "fr": [
        "Un refresh de sandbox ne touche pas les templates de production.",
        "",
        "Les utilisateurs exécutent déjà le template ; c’est la version active qui pose problème.",
        "L’audit enregistre l’activité ; il ne décide pas de la version exécutée."
      ]
    }
  }
]);

window.ADMINPREP_DATA.mockQuestionSets.push(...[
  {
    "seriesNo": 10,
    "difficulty": "hard",
    "questionIds": [
      "hard10-q01",
      "hard10-q02",
      "hard10-q03",
      "hard10-q04",
      "hard10-q05",
      "hard10-q06",
      "hard10-q07",
      "hard10-q08",
      "hard10-q09",
      "hard10-q10",
      "hard10-q11",
      "hard10-q12",
      "hard10-q13",
      "hard10-q14",
      "hard10-q15",
      "hard10-q16",
      "hard10-q17",
      "hard10-q18",
      "hard10-q19",
      "hard10-q20",
      "hard10-q21",
      "hard10-q22",
      "hard10-q23",
      "hard10-q24",
      "hard10-q25",
      "hard10-q26",
      "hard10-q27",
      "hard10-q28",
      "hard10-q29",
      "hard10-q30",
      "hard10-q31",
      "hard10-q32",
      "hard10-q33",
      "hard10-q34",
      "hard10-q35",
      "hard10-q36",
      "hard10-q37",
      "hard10-q38",
      "hard10-q39",
      "hard10-q40",
      "hard10-q41",
      "hard10-q42",
      "hard10-q43",
      "hard10-q44",
      "hard10-q45",
      "hard10-q46",
      "hard10-q47",
      "hard10-q48",
      "hard10-q49",
      "hard10-q50",
      "hard10-q51",
      "hard10-q52",
      "hard10-q53",
      "hard10-q54",
      "hard10-q55",
      "hard10-q56",
      "hard10-q57",
      "hard10-q58",
      "hard10-q59",
      "hard10-q60"
    ]
  },
  {
    "seriesNo": 11,
    "difficulty": "hard",
    "questionIds": [
      "hard11-q01",
      "hard11-q02",
      "hard11-q03",
      "hard11-q04",
      "hard11-q05",
      "hard11-q06",
      "hard11-q07",
      "hard11-q08",
      "hard11-q09",
      "hard11-q10",
      "hard11-q11",
      "hard11-q12",
      "hard11-q13",
      "hard11-q14",
      "hard11-q15",
      "hard11-q16",
      "hard11-q17",
      "hard11-q18",
      "hard11-q19",
      "hard11-q20",
      "hard11-q21",
      "hard11-q22",
      "hard11-q23",
      "hard11-q24",
      "hard11-q25",
      "hard11-q26",
      "hard11-q27",
      "hard11-q28",
      "hard11-q29",
      "hard11-q30",
      "hard11-q31",
      "hard11-q32",
      "hard11-q33",
      "hard11-q34",
      "hard11-q35",
      "hard11-q36",
      "hard11-q37",
      "hard11-q38",
      "hard11-q39",
      "hard11-q40",
      "hard11-q41",
      "hard11-q42",
      "hard11-q43",
      "hard11-q44",
      "hard11-q45",
      "hard11-q46",
      "hard11-q47",
      "hard11-q48",
      "hard11-q49",
      "hard11-q50",
      "hard11-q51",
      "hard11-q52",
      "hard11-q53",
      "hard11-q54",
      "hard11-q55",
      "hard11-q56",
      "hard11-q57",
      "hard11-q58",
      "hard11-q59",
      "hard11-q60"
    ]
  },
  {
    "seriesNo": 12,
    "difficulty": "hard",
    "questionIds": [
      "hard12-q01",
      "hard12-q02",
      "hard12-q03",
      "hard12-q04",
      "hard12-q05",
      "hard12-q06",
      "hard12-q07",
      "hard12-q08",
      "hard12-q09",
      "hard12-q10",
      "hard12-q11",
      "hard12-q12",
      "hard12-q13",
      "hard12-q14",
      "hard12-q15",
      "hard12-q16",
      "hard12-q17",
      "hard12-q18",
      "hard12-q19",
      "hard12-q20",
      "hard12-q21",
      "hard12-q22",
      "hard12-q23",
      "hard12-q24",
      "hard12-q25",
      "hard12-q26",
      "hard12-q27",
      "hard12-q28",
      "hard12-q29",
      "hard12-q30",
      "hard12-q31",
      "hard12-q32",
      "hard12-q33",
      "hard12-q34",
      "hard12-q35",
      "hard12-q36",
      "hard12-q37",
      "hard12-q38",
      "hard12-q39",
      "hard12-q40",
      "hard12-q41",
      "hard12-q42",
      "hard12-q43",
      "hard12-q44",
      "hard12-q45",
      "hard12-q46",
      "hard12-q47",
      "hard12-q48",
      "hard12-q49",
      "hard12-q50",
      "hard12-q51",
      "hard12-q52",
      "hard12-q53",
      "hard12-q54",
      "hard12-q55",
      "hard12-q56",
      "hard12-q57",
      "hard12-q58",
      "hard12-q59",
      "hard12-q60"
    ]
  }
]);

// Glossary terms used by series 10 to 12 (hover help).
window.ADMINPREP_DATA.glossary.push(...[
  {
    "term": "Health Check",
    "full": "Health Check",
    "category": "Security",
    "en": "Setup page that scores security settings against a baseline and can fix risky values.",
    "fr": "Page du Setup qui note les paramètres de sécurité par rapport à une référence et peut corriger les valeurs à risque."
  },
  {
    "term": "Session Timeout",
    "full": "Session Timeout",
    "category": "Security",
    "en": "Idle time after which a session ends; set for the org and optionally per profile.",
    "fr": "Durée d’inactivité après laquelle la session se ferme ; réglée pour l’org et éventuellement par Profile.",
    "aliases": [
      "session timeout"
    ]
  },
  {
    "term": "High-assurance session",
    "full": "High-assurance session",
    "category": "Security",
    "en": "Session level reached after a strong login such as MFA; some resources can require it.",
    "fr": "Niveau de session atteint après une connexion forte comme la MFA ; certaines ressources peuvent l’exiger.",
    "aliases": [
      "high-assurance session",
      "high assurance session"
    ]
  },
  {
    "term": "Sharing Hierarchy",
    "full": "Sharing Hierarchy",
    "category": "Security",
    "en": "Record view listing users who have access and the reason for that access.",
    "fr": "Vue d’un record qui liste les utilisateurs ayant accès et la raison de cet accès.",
    "aliases": [
      "sharing hierarchy"
    ]
  },
  {
    "term": "Sharing set",
    "full": "Sharing set",
    "category": "Security",
    "en": "Grants high-volume external users access to records related to their Account or Contact.",
    "fr": "Donne aux utilisateurs externes haut volume l’accès aux records liés à leur Account ou Contact.",
    "aliases": [
      "sharing set",
      "sharing sets"
    ]
  },
  {
    "term": "Custom permission",
    "full": "Custom permission",
    "category": "Security",
    "en": "Admin-defined permission, granted by permission sets, that formulas and flows can check.",
    "fr": "Permission définie par l’admin, donnée par permission set, que formules et flows peuvent tester.",
    "aliases": [
      "custom permission",
      "custom permissions"
    ]
  },
  {
    "term": "Knowledge User",
    "full": "Knowledge User",
    "category": "Licensing",
    "en": "Feature license checkbox on the user record needed to author Knowledge articles.",
    "fr": "Case de feature license sur la fiche utilisateur, nécessaire pour rédiger des articles Knowledge."
  },
  {
    "term": "Marketing User",
    "full": "Marketing User",
    "category": "Licensing",
    "en": "Feature checkbox on the user record needed to create and edit Campaigns.",
    "fr": "Case sur la fiche utilisateur nécessaire pour créer et modifier des Campaigns."
  },
  {
    "term": "Restricted picklist",
    "full": "Restricted picklist",
    "category": "Objects",
    "en": "Picklist that accepts only the values defined in its value set, from any source.",
    "fr": "Picklist qui n’accepte que les valeurs de son value set, quelle que soit la source.",
    "aliases": [
      "restricted picklist"
    ]
  },
  {
    "term": "Auto Number",
    "full": "Auto Number",
    "category": "Objects",
    "en": "Read-only field that numbers records automatically with a display format.",
    "fr": "Champ en lecture seule qui numérote les records automatiquement selon un format.",
    "aliases": [
      "Auto Number field"
    ]
  },
  {
    "term": "Lookup filter",
    "full": "Lookup filter",
    "category": "Objects",
    "en": "Criteria that limit which records can be chosen in a lookup field.",
    "fr": "Critères qui limitent les records sélectionnables dans un lookup.",
    "aliases": [
      "lookup filter",
      "lookup filters"
    ]
  },
  {
    "term": "Allow reparenting",
    "full": "Allow reparenting",
    "category": "Objects",
    "en": "Master-detail option that lets a detail record move to another master.",
    "fr": "Option de master-detail qui permet à un detail de changer de master."
  },
  {
    "term": "Dynamic Actions",
    "full": "Dynamic Actions",
    "category": "Objects",
    "en": "Lightning page feature that shows each action based on visibility rules.",
    "fr": "Fonctionnalité des pages Lightning qui affiche chaque action selon des règles de visibilité.",
    "aliases": [
      "Dynamic Action"
    ]
  },
  {
    "term": "Global action",
    "full": "Global action",
    "category": "Objects",
    "en": "Action not tied to a record, available from the global actions menu.",
    "fr": "Action non liée à un record, disponible dans le menu des actions globales.",
    "aliases": [
      "global action",
      "global actions",
      "global publisher layout"
    ]
  },
  {
    "term": "Search layouts",
    "full": "Search layouts",
    "category": "Objects",
    "en": "Define the columns shown in search results and lookup dialogs for an object.",
    "fr": "Définissent les colonnes affichées dans les résultats de recherche et les lookups d’un objet.",
    "aliases": [
      "search layouts",
      "search layout"
    ]
  },
  {
    "term": "App Page",
    "full": "App Page",
    "category": "Objects",
    "en": "Standalone Lightning page added to an app’s navigation, not tied to a record.",
    "fr": "Page Lightning autonome ajoutée à la navigation d’une app, sans lien avec un record.",
    "aliases": [
      "App Pages",
      "app page"
    ]
  },
  {
    "term": "Opportunity Contact Roles",
    "full": "Opportunity Contact Roles",
    "category": "Sales",
    "en": "Links Contacts to an Opportunity with a role such as decision maker.",
    "fr": "Relie des Contacts à une Opportunity avec un rôle comme décideur.",
    "aliases": [
      "Opportunity Contact Role",
      "Contact Roles"
    ]
  },
  {
    "term": "Person Account",
    "full": "Person Account",
    "category": "Sales",
    "en": "Account that represents an individual and holds Contact fields.",
    "fr": "Account qui représente un particulier et porte les champs du Contact.",
    "aliases": [
      "Person Accounts"
    ]
  },
  {
    "term": "Revenue schedules",
    "full": "Revenue schedules",
    "category": "Sales",
    "en": "Product schedules that spread an Opportunity product’s revenue over dates.",
    "fr": "Échéanciers qui répartissent le revenu d’un produit d’Opportunity dans le temps.",
    "aliases": [
      "revenue schedules",
      "product schedules",
      "revenue schedule"
    ]
  },
  {
    "term": "Enterprise Territory Management",
    "full": "Enterprise Territory Management",
    "category": "Sales",
    "en": "Models sales territories with assignment rules and gives users access to territory Accounts.",
    "fr": "Modélise des territoires commerciaux avec des règles d’affectation et donne accès aux Accounts du territoire.",
    "aliases": [
      "Territory Management"
    ]
  },
  {
    "term": "Forecasts Hierarchy",
    "full": "Forecasts Hierarchy",
    "category": "Sales",
    "en": "Setup that defines who is forecast manager for each role in Collaborative Forecasts.",
    "fr": "Réglage qui définit le forecast manager de chaque rôle dans Collaborative Forecasts.",
    "aliases": [
      "forecast manager"
    ]
  },
  {
    "term": "PricebookEntryId",
    "full": "PricebookEntryId",
    "category": "Sales",
    "en": "ID of a price book entry, the link between a product and its price in a price book.",
    "fr": "ID d’une entrée de catalogue, le lien entre un produit et son prix dans un catalogue.",
    "aliases": [
      "price book entry",
      "price book entries"
    ]
  },
  {
    "term": "Parent Case",
    "full": "Parent Case",
    "category": "Service",
    "en": "Lookup that builds a case hierarchy between related Cases.",
    "fr": "Lookup qui crée une hiérarchie entre Cases liés."
  },
  {
    "term": "Asset",
    "full": "Asset",
    "category": "Service",
    "en": "A specific product owned by a customer, with details such as serial number.",
    "fr": "Un produit précis possédé par un client, avec des détails comme le numéro de série.",
    "aliases": [
      "Assets"
    ]
  },
  {
    "term": "Presence status",
    "full": "Presence status",
    "category": "Service",
    "en": "Omni-Channel status that sets whether an agent is available and for which channels.",
    "fr": "Statut Omni-Channel qui indique si un agent est disponible et pour quels canaux.",
    "aliases": [
      "presence status",
      "presence statuses"
    ]
  },
  {
    "term": "Routing configuration",
    "full": "Routing configuration",
    "category": "Service",
    "en": "Omni-Channel settings for a queue: routing model, priority and capacity per item.",
    "fr": "Réglages Omni-Channel d’une file : modèle de routage, priorité et capacité par élément.",
    "aliases": [
      "routing configuration",
      "routing configurations"
    ]
  },
  {
    "term": "Omni-Channel Supervisor",
    "full": "Omni-Channel Supervisor",
    "category": "Service",
    "en": "Real-time view of agents, their presence, capacity and queues.",
    "fr": "Vue en temps réel des agents, de leur présence, capacité et des files."
  },
  {
    "term": "Email to Salesforce",
    "full": "Email to Salesforce",
    "category": "Productivity",
    "en": "Personal address that logs emails sent in Bcc to matching Salesforce records.",
    "fr": "Adresse personnelle qui enregistre les emails envoyés en Cci sur les records correspondants."
  },
  {
    "term": "Outlook integration",
    "full": "Outlook integration",
    "category": "Productivity",
    "en": "Add-in that shows Salesforce records in Outlook and logs emails and events.",
    "fr": "Complément qui affiche les records Salesforce dans Outlook et enregistre emails et événements.",
    "aliases": [
      "Outlook integration"
    ]
  },
  {
    "term": "Slack Connect",
    "full": "Slack Connect",
    "category": "Productivity",
    "en": "Shared Slack channels between separate organizations.",
    "fr": "Canaux Slack partagés entre organisations distinctes."
  },
  {
    "term": "Workflow Builder",
    "full": "Workflow Builder",
    "category": "Productivity",
    "en": "Slack tool that automates tasks and messages inside Slack.",
    "fr": "Outil Slack qui automatise tâches et messages dans Slack.",
    "aliases": [
      "Slack Workflow Builder"
    ]
  },
  {
    "term": "Chatter stream",
    "full": "Chatter stream",
    "category": "Productivity",
    "en": "Custom feed combining chosen records, people and groups.",
    "fr": "Fil personnalisé qui réunit des records, personnes et groupes choisis.",
    "aliases": [
      "Chatter streams"
    ]
  },
  {
    "term": "Resource calendar",
    "full": "Resource calendar",
    "category": "Productivity",
    "en": "Calendar for a shared resource such as a room, invited to events.",
    "fr": "Calendrier d’une ressource partagée comme une salle, invité aux événements.",
    "aliases": [
      "resource calendar",
      "resource calendars"
    ]
  },
  {
    "term": "Storage Usage",
    "full": "Storage Usage",
    "category": "Data",
    "en": "Setup page showing data and file storage by object and by user.",
    "fr": "Page du Setup qui montre le stockage données et fichiers par objet et par utilisateur."
  },
  {
    "term": "Mass Update Addresses",
    "full": "Mass Update Addresses",
    "category": "Data",
    "en": "Setup tool that replaces country or state values in many addresses.",
    "fr": "Outil du Setup qui remplace pays ou états dans de nombreuses adresses."
  },
  {
    "term": "Data classification",
    "full": "Data classification",
    "category": "Data",
    "en": "Field metadata such as Data Owner, Field Usage and sensitivity level.",
    "fr": "Métadonnées de champ comme Data Owner, Field Usage et niveau de sensibilité.",
    "aliases": [
      "data classification"
    ]
  },
  {
    "term": "ISPICKVAL",
    "full": "ISPICKVAL",
    "category": "Data",
    "en": "Formula function that tests whether a picklist has a given value.",
    "fr": "Fonction de formule qui teste si une picklist a une valeur donnée."
  },
  {
    "term": "PARENTGROUPVAL",
    "full": "PARENTGROUPVAL",
    "category": "Analytics",
    "en": "Summary formula function that returns a value from a higher grouping.",
    "fr": "Fonction de summary formula qui renvoie la valeur d’un regroupement supérieur."
  },
  {
    "term": "Matrix report",
    "full": "Matrix report",
    "category": "Analytics",
    "en": "Report grouped by rows and columns with subtotals for each.",
    "fr": "Rapport regroupé en lignes et colonnes avec sous-totaux.",
    "aliases": [
      "matrix report",
      "Matrix"
    ]
  },
  {
    "term": "Dashboard filters",
    "full": "Dashboard filters",
    "category": "Analytics",
    "en": "Filters viewers pick to change the data of all compatible dashboard components.",
    "fr": "Filtres choisis par le lecteur qui modifient tous les composants compatibles d’un dashboard.",
    "aliases": [
      "dashboard filters",
      "dashboard filter"
    ]
  },
  {
    "term": "Funnel chart",
    "full": "Funnel chart",
    "category": "Analytics",
    "en": "Chart showing values of sequential stages, such as pipeline by stage.",
    "fr": "Graphique des valeurs d’étapes successives, comme le pipeline par étape.",
    "aliases": [
      "Funnel"
    ]
  },
  {
    "term": "Custom metadata type",
    "full": "Custom metadata type",
    "category": "Automation",
    "en": "Deployable configuration records that formulas, flows and code can read.",
    "fr": "Records de configuration déployables, lisibles par formules, flows et code.",
    "aliases": [
      "custom metadata type",
      "custom metadata"
    ]
  },
  {
    "term": "Flow tests",
    "full": "Flow tests",
    "category": "Automation",
    "en": "Saved tests with a triggering record and assertions for a flow.",
    "fr": "Tests enregistrés avec un record déclencheur et des assertions pour un flow.",
    "aliases": [
      "flow tests",
      "flow test"
    ]
  },
  {
    "term": "Custom notification",
    "full": "Custom notification",
    "category": "Automation",
    "en": "Desktop or mobile push notification defined by a notification type and sent by a flow.",
    "fr": "Notification desktop ou push mobile définie par un type et envoyée par un flow.",
    "aliases": [
      "custom notification",
      "Send Custom Notification",
      "custom notification type"
    ]
  },
  {
    "term": "Flow Orchestration",
    "full": "Flow Orchestration",
    "category": "Automation",
    "en": "Chains stages and steps across users, with work items for each person.",
    "fr": "Enchaîne étapes et tâches entre utilisateurs, avec des work items pour chacun."
  },
  {
    "term": "Trigger Order",
    "full": "Trigger Order",
    "category": "Automation",
    "en": "Number that sets the run order of record-triggered flows on the same object.",
    "fr": "Nombre qui fixe l’ordre d’exécution des record-triggered flows d’un même objet."
  },
  {
    "term": "Collection Sort",
    "full": "Collection Sort",
    "category": "Automation",
    "en": "Flow element that sorts a collection and can keep only the first items.",
    "fr": "Élément de flow qui trie une collection et peut garder les premiers éléments."
  },
  {
    "term": "Equals Count",
    "full": "Equals Count",
    "category": "Automation",
    "en": "Assignment operator that stores the number of items in a collection.",
    "fr": "Opérateur d’Assignment qui stocke le nombre d’éléments d’une collection."
  },
  {
    "term": "Data Table",
    "full": "Data Table",
    "category": "Automation",
    "en": "Screen flow component that shows records in columns and allows row selection.",
    "fr": "Composant de screen flow qui affiche des records en colonnes avec sélection de lignes."
  },
  {
    "term": "recordId",
    "full": "recordId",
    "category": "Automation",
    "en": "Input variable name that receives the current record’s ID on a Lightning page.",
    "fr": "Nom de variable d’entrée qui reçoit l’ID du record courant sur une page Lightning."
  },
  {
    "term": "Email approval response",
    "full": "Email approval response",
    "category": "Automation",
    "en": "Lets approvers approve or reject by replying to the request email.",
    "fr": "Permet d’approuver ou refuser en répondant à l’email de demande.",
    "aliases": [
      "email approval response"
    ]
  },
  {
    "term": "Employee agent",
    "full": "Employee agent",
    "category": "Agentforce",
    "en": "Agent for internal users that runs with the permissions of the user talking to it.",
    "fr": "Agent pour utilisateurs internes qui s’exécute avec les permissions de l’utilisateur.",
    "aliases": [
      "employee agent",
      "employee-facing agent"
    ]
  },
  {
    "term": "Model Builder",
    "full": "Model Builder",
    "category": "Agentforce",
    "en": "Einstein Studio tool to connect or configure models, including your own LLM.",
    "fr": "Outil d’Einstein Studio pour connecter ou configurer des modèles, y compris son propre LLM."
  }
]);
