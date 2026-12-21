// AdminPrep Hard mock exams: series 4 to 9 (60 original practice questions each).
// Loaded after app-data.js. Same question schema as app-data.js (see AGENTS.md).
// Not real exam questions. Behaviour cross-checked against Salesforce Help / Trailhead:
// https://trailhead.salesforce.com/content/learn/modules/administrator-certification-prep-setup-and-objects/get-started-with-administrator-certification-prep
// https://trailhead.salesforce.com/content/learn/modules/record-triggered-flows/get-started-with-triggered-flows
// https://help.salesforce.com/s/articleView?id=sf.managing_the_sharing_model.htm&language=en_US&type=0
// https://trailhead.salesforce.com/content/learn/modules/agentforce-specialist-certification-maintenance-summer-25/get-up-to-date-on-agentforce-concepts
window.ADMINPREP_DATA.hardMockQuestions = [
  {
    "id": "hard4-q01",
    "domain": "config",
    "lessonId": "lesson-02",
    "topicId": "profiles-permissions",
    "type": "single",
    "question": {
      "en": "A support lead needs temporary Case delete access; the baseline profile must stay unchanged. What is the smallest change?",
      "fr": "Un responsable a besoin temporairement de supprimer des Cases ; le Profile de base doit rester inchangé. Quel changement minimal faire ?"
    },
    "options": [
      {
        "en": "Edit the Profile",
        "fr": "Modifier le Profile"
      },
      {
        "en": "Assign a Permission Set",
        "fr": "Attribuer un Permission Set"
      },
      {
        "en": "Change Case OWD",
        "fr": "Modifier l’OWD de Case"
      },
      {
        "en": "Change the Role",
        "fr": "Modifier le Role"
      }
    ],
    "answer": 1,
    "explanation": {
      "en": "A Permission Set adds permissions without changing the baseline Profile.",
      "fr": "Un Permission Set ajoute des permissions sans modifier le Profile de base."
    },
    "distractorExplanations": {
      "en": [
        "Edit the Profile does not fit this scenario: A Permission Set adds permissions without changing the baseline Profile.",
        "",
        "Change Case OWD does not fit this scenario: A Permission Set adds permissions without changing the baseline Profile.",
        "Change the Role does not fit this scenario: A Permission Set adds permissions without changing the baseline Profile."
      ],
      "fr": [
        "Modifier le Profile ne convient pas à ce scénario : Un Permission Set ajoute des permissions sans modifier le Profile de base.",
        "",
        "Modifier l’OWD de Case ne convient pas à ce scénario : Un Permission Set ajoute des permissions sans modifier le Profile de base.",
        "Modifier le Role ne convient pas à ce scénario : Un Permission Set ajoute des permissions sans modifier le Profile de base."
      ]
    }
  },
  {
    "id": "hard4-q02",
    "domain": "config",
    "lessonId": "lesson-02",
    "topicId": "security-layers",
    "type": "single",
    "question": {
      "en": "A user may open an Account but must not see its margin field. Other Account fields remain visible. Which control fits?",
      "fr": "Un utilisateur peut ouvrir un Account, mais ne doit pas voir son champ de marge. Les autres champs restent visibles. Quel contrôle convient ?"
    },
    "options": [
      {
        "en": "OWD",
        "fr": "OWD"
      },
      {
        "en": "Role hierarchy",
        "fr": "Hiérarchie des rôles"
      },
      {
        "en": "Field-Level Security",
        "fr": "Field-Level Security"
      },
      {
        "en": "Sharing rule",
        "fr": "Sharing Rule"
      }
    ],
    "answer": 2,
    "explanation": {
      "en": "Field-Level Security controls field access independently of record access.",
      "fr": "Field-Level Security contrôle l’accès au champ indépendamment de l’accès au record."
    },
    "distractorExplanations": {
      "en": [
        "OWD does not fit this scenario: Field-Level Security controls field access independently of record access.",
        "Role hierarchy does not fit this scenario: Field-Level Security controls field access independently of record access.",
        "",
        "Sharing rule does not fit this scenario: Field-Level Security controls field access independently of record access."
      ],
      "fr": [
        "OWD ne convient pas à ce scénario : Field-Level Security contrôle l’accès au champ indépendamment de l’accès au record.",
        "Hiérarchie des rôles ne convient pas à ce scénario : Field-Level Security contrôle l’accès au champ indépendamment de l’accès au record.",
        "",
        "Sharing Rule ne convient pas à ce scénario : Field-Level Security contrôle l’accès au champ indépendamment de l’accès au record."
      ]
    }
  },
  {
    "id": "hard4-q03",
    "domain": "config",
    "lessonId": "lesson-02",
    "topicId": "org-wide-defaults",
    "type": "multiple",
    "question": {
      "en": "Reps see only their Opportunities; managers see their teams’ records. Which baseline and extension fit? Choose 2.",
      "fr": "Les commerciaux voient uniquement leurs Opportunities ; les managers voient celles de leur équipe. Quelle base et extension conviennent ? Choisis 2."
    },
    "options": [
      {
        "en": "Set OWD to Private",
        "fr": "OWD Private"
      },
      {
        "en": "Use role hierarchy",
        "fr": "Utiliser la hiérarchie des rôles"
      },
      {
        "en": "Set OWD to Public Read/Write",
        "fr": "OWD Public Read/Write"
      },
      {
        "en": "Use validation rules",
        "fr": "Utiliser des Validation Rules"
      },
      {
        "en": "Use manual sharing on every Opportunity",
        "fr": "Partager manuellement chaque Opportunity"
      }
    ],
    "answer": [
      0,
      1
    ],
    "explanation": {
      "en": "Private sets the restrictive baseline; the role hierarchy can open access upward.",
      "fr": "Private définit la base restrictive ; la hiérarchie peut ouvrir l’accès aux niveaux supérieurs."
    },
    "distractorExplanations": {
      "en": [
        "",
        "",
        "Set OWD to Public Read/Write does not fit this scenario: Private sets the restrictive baseline; the role hierarchy can open access upward.",
        "Use validation rules does not fit this scenario: Private sets the restrictive baseline; the role hierarchy can open access upward.",
        "Manual sharing grants one record at a time; it does not give managers automatic access to their team’s records."
      ],
      "fr": [
        "",
        "",
        "OWD Public Read/Write ne convient pas à ce scénario : Private définit la base restrictive ; la hiérarchie peut ouvrir l’accès aux niveaux supérieurs.",
        "Utiliser des Validation Rules ne convient pas à ce scénario : Private définit la base restrictive ; la hiérarchie peut ouvrir l’accès aux niveaux supérieurs.",
        "Le partage manuel s’applique record par record ; il ne donne pas aux managers un accès automatique aux records de leur équipe."
      ]
    }
  },
  {
    "id": "hard4-q04",
    "domain": "config",
    "lessonId": "lesson-02",
    "topicId": "role-hierarchy-sharing",
    "type": "single",
    "question": {
      "en": "An analyst needs read access to Accounts where Region = West, regardless of owner. What should the admin use?",
      "fr": "Un analyste doit lire les Accounts dont Region = West, quel que soit le propriétaire. Quel outil utiliser ?"
    },
    "options": [
      {
        "en": "Role hierarchy",
        "fr": "Hiérarchie des rôles"
      },
      {
        "en": "Criteria-based sharing rule",
        "fr": "Criteria-Based Sharing Rule"
      },
      {
        "en": "Manual sharing on each record",
        "fr": "Partage manuel de chaque record"
      },
      {
        "en": "Profile",
        "fr": "Profile"
      }
    ],
    "answer": 1,
    "explanation": {
      "en": "A criteria-based sharing rule grants access according to record field values.",
      "fr": "Une Criteria-Based Sharing Rule accorde l’accès selon les valeurs des champs."
    },
    "distractorExplanations": {
      "en": [
        "Role hierarchy does not fit this scenario: A criteria-based sharing rule grants access according to record field values.",
        "",
        "Manual sharing on each record does not fit this scenario: A criteria-based sharing rule grants access according to record field values.",
        "Profile does not fit this scenario: A criteria-based sharing rule grants access according to record field values."
      ],
      "fr": [
        "Hiérarchie des rôles ne convient pas à ce scénario : Une Criteria-Based Sharing Rule accorde l’accès selon les valeurs des champs.",
        "",
        "Partage manuel de chaque record ne convient pas à ce scénario : Une Criteria-Based Sharing Rule accorde l’accès selon les valeurs des champs.",
        "Profile ne convient pas à ce scénario : Une Criteria-Based Sharing Rule accorde l’accès selon les valeurs des champs."
      ]
    }
  },
  {
    "id": "hard4-q05",
    "domain": "config",
    "lessonId": "lesson-02",
    "topicId": "sandboxes",
    "type": "single",
    "question": {
      "en": "A team needs metadata and a template-defined sample of production records for integration testing. Which sandbox fits?",
      "fr": "Une équipe a besoin des métadonnées et d’un échantillon de records défini par template pour un test d’intégration. Quel sandbox convient ?"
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
    "answer": 2,
    "explanation": {
      "en": "Partial Copy includes metadata and a sample selected with a Sandbox Template.",
      "fr": "Partial Copy contient les métadonnées et un échantillon choisi avec un Sandbox Template."
    },
    "distractorExplanations": {
      "en": [
        "Developer does not fit this scenario: Partial Copy includes metadata and a sample selected with a Sandbox Template.",
        "Developer Pro does not fit this scenario: Partial Copy includes metadata and a sample selected with a Sandbox Template.",
        "",
        "Full does not fit this scenario: Partial Copy includes metadata and a sample selected with a Sandbox Template."
      ],
      "fr": [
        "Developer ne convient pas à ce scénario : Partial Copy contient les métadonnées et un échantillon choisi avec un Sandbox Template.",
        "Developer Pro ne convient pas à ce scénario : Partial Copy contient les métadonnées et un échantillon choisi avec un Sandbox Template.",
        "",
        "Full ne convient pas à ce scénario : Partial Copy contient les métadonnées et un échantillon choisi avec un Sandbox Template."
      ]
    }
  },
  {
    "id": "hard4-q06",
    "domain": "config",
    "lessonId": "lesson-02",
    "topicId": "sandboxes",
    "type": "single",
    "question": {
      "en": "A developer needs an isolated org for configuration work with no production records. What is the lightest fit?",
      "fr": "Un développeur veut un org isolé pour configurer, sans records de production. Quelle option est la plus légère ?"
    },
    "options": [
      {
        "en": "Developer sandbox",
        "fr": "Developer sandbox"
      },
      {
        "en": "Partial Copy",
        "fr": "Partial Copy"
      },
      {
        "en": "Full sandbox",
        "fr": "Full sandbox"
      },
      {
        "en": "Production clone",
        "fr": "Clone de production"
      }
    ],
    "answer": 0,
    "explanation": {
      "en": "A Developer sandbox supports development without copied production records.",
      "fr": "Un Developer sandbox sert au développement sans copier les records de production."
    },
    "distractorExplanations": {
      "en": [
        "",
        "Partial Copy does not fit this scenario: A Developer sandbox supports development without copied production records.",
        "Full sandbox does not fit this scenario: A Developer sandbox supports development without copied production records.",
        "Production clone does not fit this scenario: A Developer sandbox supports development without copied production records."
      ],
      "fr": [
        "",
        "Partial Copy ne convient pas à ce scénario : Un Developer sandbox sert au développement sans copier les records de production.",
        "Full sandbox ne convient pas à ce scénario : Un Developer sandbox sert au développement sans copier les records de production.",
        "Clone de production ne convient pas à ce scénario : Un Developer sandbox sert au développement sans copier les records de production."
      ]
    }
  },
  {
    "id": "hard4-q07",
    "domain": "config",
    "lessonId": "lesson-02",
    "topicId": "login-security",
    "type": "single",
    "question": {
      "en": "An employee may log in only 08:00–18:00, but session duration must stay unchanged. What setting controls the window?",
      "fr": "Un employé peut se connecter uniquement de 8 h à 18 h, sans changer la durée des sessions. Quel réglage définit la plage ?"
    },
    "options": [
      {
        "en": "Session timeout",
        "fr": "Session timeout"
      },
      {
        "en": "Profile Login Hours",
        "fr": "Login Hours du Profile"
      },
      {
        "en": "Password expiration",
        "fr": "Expiration du mot de passe"
      },
      {
        "en": "Trusted IP range",
        "fr": "Plage IP de confiance"
      }
    ],
    "answer": 1,
    "explanation": {
      "en": "Profile Login Hours control when users may log in; timeout controls session duration.",
      "fr": "Login Hours du Profile définit quand l’utilisateur peut se connecter ; timeout règle la durée de session."
    },
    "distractorExplanations": {
      "en": [
        "Session timeout does not fit this scenario: Profile Login Hours control when users may log in; timeout controls session duration.",
        "",
        "Password expiration does not fit this scenario: Profile Login Hours control when users may log in; timeout controls session duration.",
        "Trusted IP range does not fit this scenario: Profile Login Hours control when users may log in; timeout controls session duration."
      ],
      "fr": [
        "Session timeout ne convient pas à ce scénario : Login Hours du Profile définit quand l’utilisateur peut se connecter ; timeout règle la durée de session.",
        "",
        "Expiration du mot de passe ne convient pas à ce scénario : Login Hours du Profile définit quand l’utilisateur peut se connecter ; timeout règle la durée de session.",
        "Plage IP de confiance ne convient pas à ce scénario : Login Hours du Profile définit quand l’utilisateur peut se connecter ; timeout règle la durée de session."
      ]
    }
  },
  {
    "id": "hard4-q08",
    "domain": "config",
    "lessonId": "lesson-02",
    "topicId": "user-management",
    "type": "single",
    "question": {
      "en": "A departing employee must stop logging in today; record reassignment is planned next week. What action fits now?",
      "fr": "Un employé quitte l’entreprise et ne doit plus se connecter aujourd’hui ; les records seront réattribués la semaine prochaine. Que faire maintenant ?"
    },
    "options": [
      {
        "en": "Freeze the user, then deactivate later",
        "fr": "Geler l’utilisateur, puis désactiver plus tard"
      },
      {
        "en": "Delete the user",
        "fr": "Supprimer l’utilisateur"
      },
      {
        "en": "Change the username",
        "fr": "Changer son username"
      },
      {
        "en": "Remove the role",
        "fr": "Retirer son rôle"
      }
    ],
    "answer": 0,
    "explanation": {
      "en": "Freezing blocks login immediately while preserving time to plan deactivation and reassignment.",
      "fr": "Le gel bloque la connexion immédiatement et laisse le temps de planifier désactivation et réattribution."
    },
    "distractorExplanations": {
      "en": [
        "",
        "Delete the user does not fit this scenario: Freezing blocks login immediately while preserving time to plan deactivation and reassignment.",
        "Change the username does not fit this scenario: Freezing blocks login immediately while preserving time to plan deactivation and reassignment.",
        "Remove the role does not fit this scenario: Freezing blocks login immediately while preserving time to plan deactivation and reassignment."
      ],
      "fr": [
        "",
        "Supprimer l’utilisateur ne convient pas à ce scénario : Le gel bloque la connexion immédiatement et laisse le temps de planifier désactivation et réattribution.",
        "Changer son username ne convient pas à ce scénario : Le gel bloque la connexion immédiatement et laisse le temps de planifier désactivation et réattribution.",
        "Retirer son rôle ne convient pas à ce scénario : Le gel bloque la connexion immédiatement et laisse le temps de planifier désactivation et réattribution."
      ]
    }
  },
  {
    "id": "hard4-q09",
    "domain": "config",
    "lessonId": "lesson-02",
    "topicId": "licenses",
    "type": "single",
    "question": {
      "en": "A user has the required CRM user license but lacks a feature entitlement. Which assignment should the admin evaluate?",
      "fr": "Un utilisateur possède la licence CRM requise, mais il lui manque le droit à une fonctionnalité. Quelle attribution évaluer ?"
    },
    "options": [
      {
        "en": "Permission Set License",
        "fr": "Permission Set License"
      },
      {
        "en": "Change OWD",
        "fr": "Modifier l’OWD"
      },
      {
        "en": "New Profile only",
        "fr": "Nouveau Profile uniquement"
      },
      {
        "en": "Fiscal year",
        "fr": "Exercice fiscal"
      }
    ],
    "answer": 0,
    "explanation": {
      "en": "A Permission Set License enables a feature entitlement; permission sets grant available permissions.",
      "fr": "Une Permission Set License ouvre un droit de fonctionnalité ; les Permission Sets attribuent les permissions disponibles."
    },
    "distractorExplanations": {
      "en": [
        "",
        "Change OWD does not fit this scenario: A Permission Set License enables a feature entitlement; permission sets grant available permissions.",
        "New Profile only does not fit this scenario: A Permission Set License enables a feature entitlement; permission sets grant available permissions.",
        "Fiscal year does not fit this scenario: A Permission Set License enables a feature entitlement; permission sets grant available permissions."
      ],
      "fr": [
        "",
        "Modifier l’OWD ne convient pas à ce scénario : Une Permission Set License ouvre un droit de fonctionnalité ; les Permission Sets attribuent les permissions disponibles.",
        "Nouveau Profile uniquement ne convient pas à ce scénario : Une Permission Set License ouvre un droit de fonctionnalité ; les Permission Sets attribuent les permissions disponibles.",
        "Exercice fiscal ne convient pas à ce scénario : Une Permission Set License ouvre un droit de fonctionnalité ; les Permission Sets attribuent les permissions disponibles."
      ]
    }
  },
  {
    "id": "hard4-q10",
    "domain": "objects",
    "lessonId": "lesson-03",
    "topicId": "record-types-processes",
    "type": "multiple",
    "question": {
      "en": "Sales and Service need different Case statuses and layouts. What should be configured together? Choose 2.",
      "fr": "Sales et Service ont besoin de statuts Case et layouts différents. Que configurer ensemble ? Choisis 2."
    },
    "options": [
      {
        "en": "Separate Record Types",
        "fr": "Record Types distincts"
      },
      {
        "en": "Separate Business Processes",
        "fr": "Business Processes distincts"
      },
      {
        "en": "Different OWD per Record Type",
        "fr": "OWD différent par Record Type"
      },
      {
        "en": "Separate objects",
        "fr": "Objets distincts"
      },
      {
        "en": "Separate Lightning apps",
        "fr": "Applications Lightning distinctes"
      }
    ],
    "answer": [
      0,
      1
    ],
    "explanation": {
      "en": "Record Types select business processes and can be mapped to layouts by profile.",
      "fr": "Les Record Types sélectionnent des processus et peuvent être associés à des layouts par Profile."
    },
    "distractorExplanations": {
      "en": [
        "",
        "",
        "Different OWD per Record Type does not fit this scenario: Record Types select business processes and can be mapped to layouts by profile.",
        "Separate objects does not fit this scenario: Record Types select business processes and can be mapped to layouts by profile.",
        "An app changes navigation; it does not define Case statuses or layouts per team."
      ],
      "fr": [
        "",
        "",
        "OWD différent par Record Type ne convient pas à ce scénario : Les Record Types sélectionnent des processus et peuvent être associés à des layouts par Profile.",
        "Objets distincts ne convient pas à ce scénario : Les Record Types sélectionnent des processus et peuvent être associés à des layouts par Profile.",
        "Une application change la navigation ; elle ne définit ni les statuts de Case ni les mises en page par équipe."
      ]
    }
  },
  {
    "id": "hard4-q11",
    "domain": "objects",
    "lessonId": "lesson-03",
    "topicId": "record-types-processes",
    "type": "single",
    "question": {
      "en": "Two teams want different Opportunity picklist values but the same object and fields. What is the clean design?",
      "fr": "Deux équipes veulent des valeurs de picklist différentes sur Opportunity, avec le même objet et les mêmes champs. Quelle conception convient ?"
    },
    "options": [
      {
        "en": "Record Types and assigned values",
        "fr": "Record Types et valeurs attribuées"
      },
      {
        "en": "Two Opportunity objects",
        "fr": "Deux objets Opportunity"
      },
      {
        "en": "Two OWD settings",
        "fr": "Deux OWD"
      },
      {
        "en": "Formula per team",
        "fr": "Formula par équipe"
      }
    ],
    "answer": 0,
    "explanation": {
      "en": "Record Types provide different picklist values and processes on one object.",
      "fr": "Les Record Types fournissent des valeurs de picklist et processus distincts sur un objet commun."
    },
    "distractorExplanations": {
      "en": [
        "",
        "Two Opportunity objects does not fit this scenario: Record Types provide different picklist values and processes on one object.",
        "Two OWD settings does not fit this scenario: Record Types provide different picklist values and processes on one object.",
        "Formula per team does not fit this scenario: Record Types provide different picklist values and processes on one object."
      ],
      "fr": [
        "",
        "Deux objets Opportunity ne convient pas à ce scénario : Les Record Types fournissent des valeurs de picklist et processus distincts sur un objet commun.",
        "Deux OWD ne convient pas à ce scénario : Les Record Types fournissent des valeurs de picklist et processus distincts sur un objet commun.",
        "Formula par équipe ne convient pas à ce scénario : Les Record Types fournissent des valeurs de picklist et processus distincts sur un objet commun."
      ]
    }
  },
  {
    "id": "hard4-q12",
    "domain": "objects",
    "lessonId": "lesson-03",
    "topicId": "object-relationships",
    "type": "single",
    "question": {
      "en": "A child must inherit parent sharing and be deleted with its parent. Which relationship fits?",
      "fr": "Un enfant doit hériter du partage du parent et être supprimé avec lui. Quelle relation convient ?"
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
        "en": "Hierarchical lookup",
        "fr": "Hierarchical lookup"
      }
    ],
    "answer": 1,
    "explanation": {
      "en": "Master-Detail inherits sharing and supports cascade deletion.",
      "fr": "Master-Detail hérite du partage et permet la suppression en cascade."
    },
    "distractorExplanations": {
      "en": [
        "Lookup does not fit this scenario: Master-Detail inherits sharing and supports cascade deletion.",
        "",
        "External Lookup does not fit this scenario: Master-Detail inherits sharing and supports cascade deletion.",
        "Hierarchical lookup does not fit this scenario: Master-Detail inherits sharing and supports cascade deletion."
      ],
      "fr": [
        "Lookup ne convient pas à ce scénario : Master-Detail hérite du partage et permet la suppression en cascade.",
        "",
        "External Lookup ne convient pas à ce scénario : Master-Detail hérite du partage et permet la suppression en cascade.",
        "Hierarchical lookup ne convient pas à ce scénario : Master-Detail hérite du partage et permet la suppression en cascade."
      ]
    }
  },
  {
    "id": "hard4-q13",
    "domain": "objects",
    "lessonId": "lesson-03",
    "topicId": "object-relationships",
    "type": "single",
    "question": {
      "en": "A child may have no parent and must remain if the parent is deleted. Which relationship is safer?",
      "fr": "Un enfant peut ne pas avoir de parent et doit rester si le parent est supprimé. Quelle relation convient ?"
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
      "en": "Lookup can be optional and does not require cascade deletion.",
      "fr": "Lookup peut être facultative et n’impose pas la suppression en cascade."
    },
    "distractorExplanations": {
      "en": [
        "Master-Detail does not fit this scenario: Lookup can be optional and does not require cascade deletion.",
        "",
        "Roll-Up Summary does not fit this scenario: Lookup can be optional and does not require cascade deletion.",
        "Record Type does not fit this scenario: Lookup can be optional and does not require cascade deletion."
      ],
      "fr": [
        "Master-Detail ne convient pas à ce scénario : Lookup peut être facultative et n’impose pas la suppression en cascade.",
        "",
        "Roll-Up Summary ne convient pas à ce scénario : Lookup peut être facultative et n’impose pas la suppression en cascade.",
        "Record Type ne convient pas à ce scénario : Lookup peut être facultative et n’impose pas la suppression en cascade."
      ]
    }
  },
  {
    "id": "hard4-q14",
    "domain": "objects",
    "lessonId": "lesson-03",
    "topicId": "fields-data-types",
    "type": "single",
    "question": {
      "en": "A parent needs a total of child Amounts recalculated from related records. Which field type fits the supported relationship?",
      "fr": "Un parent doit afficher le total des Amounts des enfants calculé depuis les records liés. Quel champ convient si la relation le permet ?"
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
        "en": "Text Area",
        "fr": "Text Area"
      },
      {
        "en": "External ID",
        "fr": "External ID"
      }
    ],
    "answer": 1,
    "explanation": {
      "en": "Roll-Up Summary aggregates child values onto a master record.",
      "fr": "Roll-Up Summary agrège les valeurs enfant sur le record maître."
    },
    "distractorExplanations": {
      "en": [
        "Formula does not fit this scenario: Roll-Up Summary aggregates child values onto a master record.",
        "",
        "Text Area does not fit this scenario: Roll-Up Summary aggregates child values onto a master record.",
        "External ID does not fit this scenario: Roll-Up Summary aggregates child values onto a master record."
      ],
      "fr": [
        "Formula ne convient pas à ce scénario : Roll-Up Summary agrège les valeurs enfant sur le record maître.",
        "",
        "Text Area ne convient pas à ce scénario : Roll-Up Summary agrège les valeurs enfant sur le record maître.",
        "External ID ne convient pas à ce scénario : Roll-Up Summary agrège les valeurs enfant sur le record maître."
      ]
    }
  },
  {
    "id": "hard4-q15",
    "domain": "objects",
    "lessonId": "lesson-03",
    "topicId": "fields-data-types",
    "type": "single",
    "question": {
      "en": "A label is computed from fields on the same record and must not be edited manually. Which field type?",
      "fr": "Un libellé est calculé depuis des champs du même record et ne doit pas être modifié manuellement. Quel type de champ ?"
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
        "en": "Auto Number",
        "fr": "Auto Number"
      },
      {
        "en": "Long Text Area",
        "fr": "Long Text Area"
      }
    ],
    "answer": 0,
    "explanation": {
      "en": "A Formula calculates from record fields and is not manually edited.",
      "fr": "Une Formula calcule sa valeur depuis les champs du record et n’est pas modifiée manuellement."
    },
    "distractorExplanations": {
      "en": [
        "",
        "Roll-Up Summary does not fit this scenario: A Formula calculates from record fields and is not manually edited.",
        "Auto Number does not fit this scenario: A Formula calculates from record fields and is not manually edited.",
        "Long Text Area does not fit this scenario: A Formula calculates from record fields and is not manually edited."
      ],
      "fr": [
        "",
        "Roll-Up Summary ne convient pas à ce scénario : Une Formula calcule sa valeur depuis les champs du record et n’est pas modifiée manuellement.",
        "Auto Number ne convient pas à ce scénario : Une Formula calcule sa valeur depuis les champs du record et n’est pas modifiée manuellement.",
        "Long Text Area ne convient pas à ce scénario : Une Formula calcule sa valeur depuis les champs du record et n’est pas modifiée manuellement."
      ]
    }
  },
  {
    "id": "hard4-q16",
    "domain": "objects",
    "lessonId": "lesson-03",
    "topicId": "page-layouts",
    "type": "single",
    "question": {
      "en": "A field must be visible to everyone but editable only by a manager. Which control determines whether users can edit its value?",
      "fr": "Un champ doit être visible par tous mais modifiable uniquement par un manager. Quel contrôle détermine le droit de modifier sa valeur ?"
    },
    "options": [
      {
        "en": "Page Layout only",
        "fr": "Page Layout uniquement"
      },
      {
        "en": "Field-Level Security",
        "fr": "Field-Level Security"
      },
      {
        "en": "Compact Layout",
        "fr": "Compact Layout"
      },
      {
        "en": "Related List settings",
        "fr": "Réglages de Related List"
      }
    ],
    "answer": 1,
    "explanation": {
      "en": "Field permissions govern edit access; layout settings alone do not grant field permission.",
      "fr": "Les permissions de champ gouvernent la modification ; le layout seul n’accorde pas la permission."
    },
    "distractorExplanations": {
      "en": [
        "Page Layout only does not fit this scenario: Field permissions govern edit access; layout settings alone do not grant field permission.",
        "",
        "Compact Layout does not fit this scenario: Field permissions govern edit access; layout settings alone do not grant field permission.",
        "Related List settings does not fit this scenario: Field permissions govern edit access; layout settings alone do not grant field permission."
      ],
      "fr": [
        "Page Layout uniquement ne convient pas à ce scénario : Les permissions de champ gouvernent la modification ; le layout seul n’accorde pas la permission.",
        "",
        "Compact Layout ne convient pas à ce scénario : Les permissions de champ gouvernent la modification ; le layout seul n’accorde pas la permission.",
        "Réglages de Related List ne convient pas à ce scénario : Les permissions de champ gouvernent la modification ; le layout seul n’accorde pas la permission."
      ]
    }
  },
  {
    "id": "hard4-q17",
    "domain": "objects",
    "lessonId": "lesson-03",
    "topicId": "lightning-app-builder",
    "type": "single",
    "question": {
      "en": "Show a component only when Case Priority is Critical. Which feature should control visibility?",
      "fr": "Afficher un composant uniquement si Case Priority est Critical. Quelle fonctionnalité gère la visibilité ?"
    },
    "options": [
      {
        "en": "Component visibility filter",
        "fr": "Filtre de visibilité de composant"
      },
      {
        "en": "Record Type",
        "fr": "Record Type"
      },
      {
        "en": "Compact Layout",
        "fr": "Compact Layout"
      },
      {
        "en": "Sharing rule",
        "fr": "Sharing Rule"
      }
    ],
    "answer": 0,
    "explanation": {
      "en": "Component visibility filters display components based on record or user criteria.",
      "fr": "Les filtres de visibilité affichent les composants selon les critères du record ou de l’utilisateur."
    },
    "distractorExplanations": {
      "en": [
        "",
        "Record Type does not fit this scenario: Component visibility filters display components based on record or user criteria.",
        "Compact Layout does not fit this scenario: Component visibility filters display components based on record or user criteria.",
        "Sharing rule does not fit this scenario: Component visibility filters display components based on record or user criteria."
      ],
      "fr": [
        "",
        "Record Type ne convient pas à ce scénario : Les filtres de visibilité affichent les composants selon les critères du record ou de l’utilisateur.",
        "Compact Layout ne convient pas à ce scénario : Les filtres de visibilité affichent les composants selon les critères du record ou de l’utilisateur.",
        "Sharing Rule ne convient pas à ce scénario : Les filtres de visibilité affichent les composants selon les critères du record ou de l’utilisateur."
      ]
    }
  },
  {
    "id": "hard4-q18",
    "domain": "objects",
    "lessonId": "lesson-03",
    "topicId": "schema-builder",
    "type": "single",
    "question": {
      "en": "Before changing a custom object, an admin wants to inspect objects, fields, and relationships visually. Which tool?",
      "fr": "Avant de modifier un objet custom, un admin veut voir visuellement objets, champs et relations. Quel outil ?"
    },
    "options": [
      {
        "en": "Schema Builder",
        "fr": "Schema Builder"
      },
      {
        "en": "Data Import Wizard",
        "fr": "Data Import Wizard"
      },
      {
        "en": "Path",
        "fr": "Path"
      },
      {
        "en": "Report Builder",
        "fr": "Report Builder"
      }
    ],
    "answer": 0,
    "explanation": {
      "en": "Schema Builder provides a visual model of objects, fields, and relationships.",
      "fr": "Schema Builder présente visuellement les objets, champs et relations."
    },
    "distractorExplanations": {
      "en": [
        "",
        "Data Import Wizard does not fit this scenario: Schema Builder provides a visual model of objects, fields, and relationships.",
        "Path does not fit this scenario: Schema Builder provides a visual model of objects, fields, and relationships.",
        "Report Builder does not fit this scenario: Schema Builder provides a visual model of objects, fields, and relationships."
      ],
      "fr": [
        "",
        "Data Import Wizard ne convient pas à ce scénario : Schema Builder présente visuellement les objets, champs et relations.",
        "Path ne convient pas à ce scénario : Schema Builder présente visuellement les objets, champs et relations.",
        "Report Builder ne convient pas à ce scénario : Schema Builder présente visuellement les objets, champs et relations."
      ]
    }
  },
  {
    "id": "hard4-q19",
    "domain": "sales",
    "lessonId": "lesson-04",
    "topicId": "lead-management",
    "type": "single",
    "question": {
      "en": "Webinar Leads go to a queue only when Campaign = Spring Webinar; other Leads retain territory routing. What should change?",
      "fr": "Les Leads du webinar vont dans une queue seulement si Campaign = Spring Webinar ; les autres gardent le routage territorial. Que modifier ?"
    },
    "options": [
      {
        "en": "Add a targeted Lead Assignment Rule entry",
        "fr": "Ajouter une entrée ciblée à Lead Assignment Rules"
      },
      {
        "en": "Create a sharing rule",
        "fr": "Créer une Sharing Rule"
      },
      {
        "en": "Change Opportunity assignment",
        "fr": "Modifier l’attribution Opportunity"
      },
      {
        "en": "Add a validation rule",
        "fr": "Ajouter une Validation Rule"
      }
    ],
    "answer": 0,
    "explanation": {
      "en": "Assignment Rule entries route matching Leads while other entries handle other criteria.",
      "fr": "Les entrées d’Assignment Rule routent les Leads correspondants et les autres critères restent séparés."
    },
    "distractorExplanations": {
      "en": [
        "",
        "Create a sharing rule does not fit this scenario: Assignment Rule entries route matching Leads while other entries handle other criteria.",
        "Change Opportunity assignment does not fit this scenario: Assignment Rule entries route matching Leads while other entries handle other criteria.",
        "Add a validation rule does not fit this scenario: Assignment Rule entries route matching Leads while other entries handle other criteria."
      ],
      "fr": [
        "",
        "Créer une Sharing Rule ne convient pas à ce scénario : Les entrées d’Assignment Rule routent les Leads correspondants et les autres critères restent séparés.",
        "Modifier l’attribution Opportunity ne convient pas à ce scénario : Les entrées d’Assignment Rule routent les Leads correspondants et les autres critères restent séparés.",
        "Ajouter une Validation Rule ne convient pas à ce scénario : Les entrées d’Assignment Rule routent les Leads correspondants et les autres critères restent séparés."
      ]
    }
  },
  {
    "id": "hard4-q20",
    "domain": "sales",
    "lessonId": "lesson-04",
    "topicId": "campaign-management",
    "type": "single",
    "question": {
      "en": "Marketing must report which Campaigns influenced an Opportunity and distinguish the primary one. What concept?",
      "fr": "Marketing veut voir les Campaigns ayant influencé une Opportunity et distinguer la principale. Quel concept ?"
    },
    "options": [
      {
        "en": "Campaign Influence",
        "fr": "Campaign Influence"
      },
      {
        "en": "Lead Assignment",
        "fr": "Lead Assignment"
      },
      {
        "en": "Opportunity Teams",
        "fr": "Opportunity Teams"
      },
      {
        "en": "Case Teams",
        "fr": "Case Teams"
      }
    ],
    "answer": 0,
    "explanation": {
      "en": "Campaign Influence associates campaigns with opportunities and identifies a primary campaign.",
      "fr": "Campaign Influence associe des campagnes aux opportunités et identifie la principale."
    },
    "distractorExplanations": {
      "en": [
        "",
        "Lead Assignment does not fit this scenario: Campaign Influence associates campaigns with opportunities and identifies a primary campaign.",
        "Opportunity Teams does not fit this scenario: Campaign Influence associates campaigns with opportunities and identifies a primary campaign.",
        "Case Teams does not fit this scenario: Campaign Influence associates campaigns with opportunities and identifies a primary campaign."
      ],
      "fr": [
        "",
        "Lead Assignment ne convient pas à ce scénario : Campaign Influence associe des campagnes aux opportunités et identifie la principale.",
        "Opportunity Teams ne convient pas à ce scénario : Campaign Influence associe des campagnes aux opportunités et identifie la principale.",
        "Case Teams ne convient pas à ce scénario : Campaign Influence associe des campagnes aux opportunités et identifie la principale."
      ]
    }
  },
  {
    "id": "hard4-q21",
    "domain": "sales",
    "lessonId": "lesson-04",
    "topicId": "opportunity-management",
    "type": "single",
    "question": {
      "en": "Two sellers share credit for one won Opportunity and need revenue attribution percentages. Which feature?",
      "fr": "Deux commerciaux partagent le crédit d’une Opportunity gagnée et veulent répartir le revenu en pourcentages. Quelle fonctionnalité ?"
    },
    "options": [
      {
        "en": "Opportunity Splits",
        "fr": "Opportunity Splits"
      },
      {
        "en": "Campaign Member Status",
        "fr": "Campaign Member Status"
      },
      {
        "en": "Account Teams",
        "fr": "Account Teams"
      },
      {
        "en": "Forecast Category",
        "fr": "Forecast Category"
      }
    ],
    "answer": 0,
    "explanation": {
      "en": "Opportunity Splits allocate revenue credit among opportunity team members.",
      "fr": "Opportunity Splits répartit le crédit de revenu entre les membres de l’équipe Opportunity."
    },
    "distractorExplanations": {
      "en": [
        "",
        "Campaign Member Status does not fit this scenario: Opportunity Splits allocate revenue credit among opportunity team members.",
        "Account Teams does not fit this scenario: Opportunity Splits allocate revenue credit among opportunity team members.",
        "Forecast Category does not fit this scenario: Opportunity Splits allocate revenue credit among opportunity team members."
      ],
      "fr": [
        "",
        "Campaign Member Status ne convient pas à ce scénario : Opportunity Splits répartit le crédit de revenu entre les membres de l’équipe Opportunity.",
        "Account Teams ne convient pas à ce scénario : Opportunity Splits répartit le crédit de revenu entre les membres de l’équipe Opportunity.",
        "Forecast Category ne convient pas à ce scénario : Opportunity Splits répartit le crédit de revenu entre les membres de l’équipe Opportunity."
      ]
    }
  },
  {
    "id": "hard4-q22",
    "domain": "sales",
    "lessonId": "lesson-04",
    "topicId": "sales-productivity",
    "type": "single",
    "question": {
      "en": "Reps need stage-specific guidance and key fields while updating Opportunities. Which tool guides them on the record?",
      "fr": "Les commerciaux veulent des conseils et champs clés selon l’étape de l’Opportunity. Quel outil les guide sur le record ?"
    },
    "options": [
      {
        "en": "Path",
        "fr": "Path"
      },
      {
        "en": "Kanban",
        "fr": "Kanban"
      },
      {
        "en": "Forecast hierarchy",
        "fr": "Hiérarchie de prévisions"
      },
      {
        "en": "Campaign Influence",
        "fr": "Campaign Influence"
      }
    ],
    "answer": 0,
    "explanation": {
      "en": "Path provides stage-based guidance and key fields on supported records.",
      "fr": "Path fournit des conseils et champs clés par étape sur les records pris en charge."
    },
    "distractorExplanations": {
      "en": [
        "",
        "Kanban does not fit this scenario: Path provides stage-based guidance and key fields on supported records.",
        "Forecast hierarchy does not fit this scenario: Path provides stage-based guidance and key fields on supported records.",
        "Campaign Influence does not fit this scenario: Path provides stage-based guidance and key fields on supported records."
      ],
      "fr": [
        "",
        "Kanban ne convient pas à ce scénario : Path fournit des conseils et champs clés par étape sur les records pris en charge.",
        "Hiérarchie de prévisions ne convient pas à ce scénario : Path fournit des conseils et champs clés par étape sur les records pris en charge.",
        "Campaign Influence ne convient pas à ce scénario : Path fournit des conseils et champs clés par étape sur les records pris en charge."
      ]
    }
  },
  {
    "id": "hard4-q23",
    "domain": "sales",
    "lessonId": "lesson-04",
    "topicId": "sales-productivity",
    "type": "single",
    "question": {
      "en": "Executives review revenue by forecast category and manager hierarchy. What should the admin configure?",
      "fr": "La direction analyse le revenu par catégorie de prévision et hiérarchie des managers. Que configurer ?"
    },
    "options": [
      {
        "en": "Collaborative Forecasts",
        "fr": "Collaborative Forecasts"
      },
      {
        "en": "Campaign Influence",
        "fr": "Campaign Influence"
      },
      {
        "en": "Lead queues",
        "fr": "Queues de Leads"
      },
      {
        "en": "Case escalation",
        "fr": "Escalation de Case"
      }
    ],
    "answer": 0,
    "explanation": {
      "en": "Collaborative Forecasts organize opportunity revenue by forecast category and role hierarchy.",
      "fr": "Collaborative Forecasts organisent le revenu des opportunités par catégorie et hiérarchie."
    },
    "distractorExplanations": {
      "en": [
        "",
        "Campaign Influence does not fit this scenario: Collaborative Forecasts organize opportunity revenue by forecast category and role hierarchy.",
        "Lead queues does not fit this scenario: Collaborative Forecasts organize opportunity revenue by forecast category and role hierarchy.",
        "Case escalation does not fit this scenario: Collaborative Forecasts organize opportunity revenue by forecast category and role hierarchy."
      ],
      "fr": [
        "",
        "Campaign Influence ne convient pas à ce scénario : Collaborative Forecasts organisent le revenu des opportunités par catégorie et hiérarchie.",
        "Queues de Leads ne convient pas à ce scénario : Collaborative Forecasts organisent le revenu des opportunités par catégorie et hiérarchie.",
        "Escalation de Case ne convient pas à ce scénario : Collaborative Forecasts organisent le revenu des opportunités par catégorie et hiérarchie."
      ]
    }
  },
  {
    "id": "hard4-q24",
    "domain": "sales",
    "lessonId": "lesson-04",
    "topicId": "opportunity-management",
    "type": "single",
    "question": {
      "en": "A rep needs a priced proposal from an Opportunity and wants its line items synchronized with products. Which feature?",
      "fr": "Un commercial doit créer un devis depuis une Opportunity et synchroniser ses lignes avec les produits. Quelle fonctionnalité ?"
    },
    "options": [
      {
        "en": "Salesforce Quotes with quote sync",
        "fr": "Salesforce Quotes avec Quote Sync"
      },
      {
        "en": "Campaigns",
        "fr": "Campaigns"
      },
      {
        "en": "Order of Execution",
        "fr": "Order of Execution"
      },
      {
        "en": "Case milestones",
        "fr": "Case Milestones"
      }
    ],
    "answer": 0,
    "explanation": {
      "en": "Quote sync synchronizes quote line items with opportunity products.",
      "fr": "Quote Sync synchronise les lignes du devis avec les produits de l’opportunité."
    },
    "distractorExplanations": {
      "en": [
        "",
        "Campaigns does not fit this scenario: Quote sync synchronizes quote line items with opportunity products.",
        "Order of Execution does not fit this scenario: Quote sync synchronizes quote line items with opportunity products.",
        "Case milestones does not fit this scenario: Quote sync synchronizes quote line items with opportunity products."
      ],
      "fr": [
        "",
        "Campaigns ne convient pas à ce scénario : Quote Sync synchronise les lignes du devis avec les produits de l’opportunité.",
        "Order of Execution ne convient pas à ce scénario : Quote Sync synchronise les lignes du devis avec les produits de l’opportunité.",
        "Case Milestones ne convient pas à ce scénario : Quote Sync synchronise les lignes du devis avec les produits de l’opportunité."
      ]
    }
  },
  {
    "id": "hard4-q25",
    "domain": "service",
    "lessonId": "lesson-04",
    "topicId": "case-management",
    "type": "single",
    "question": {
      "en": "Billing Cases go to a specialist queue; other Cases retain normal routing. Which mechanism routes new cases by criteria?",
      "fr": "Les Cases de facturation vont à une queue spécialisée ; les autres gardent le routage normal. Quel mécanisme route selon des critères ?"
    },
    "options": [
      {
        "en": "Case Assignment Rule",
        "fr": "Case Assignment Rule"
      },
      {
        "en": "Auto-Response Rule",
        "fr": "Auto-Response Rule"
      },
      {
        "en": "Escalation Rule only",
        "fr": "Escalation Rule uniquement"
      },
      {
        "en": "Duplicate Rule",
        "fr": "Duplicate Rule"
      }
    ],
    "answer": 0,
    "explanation": {
      "en": "Case Assignment Rules route new cases to users or queues based on criteria.",
      "fr": "Case Assignment Rules routent les nouveaux Cases vers utilisateurs ou queues selon des critères."
    },
    "distractorExplanations": {
      "en": [
        "",
        "Auto-Response Rule does not fit this scenario: Case Assignment Rules route new cases to users or queues based on criteria.",
        "Escalation Rule only does not fit this scenario: Case Assignment Rules route new cases to users or queues based on criteria.",
        "Duplicate Rule does not fit this scenario: Case Assignment Rules route new cases to users or queues based on criteria."
      ],
      "fr": [
        "",
        "Auto-Response Rule ne convient pas à ce scénario : Case Assignment Rules routent les nouveaux Cases vers utilisateurs ou queues selon des critères.",
        "Escalation Rule uniquement ne convient pas à ce scénario : Case Assignment Rules routent les nouveaux Cases vers utilisateurs ou queues selon des critères.",
        "Duplicate Rule ne convient pas à ce scénario : Case Assignment Rules routent les nouveaux Cases vers utilisateurs ou queues selon des critères."
      ]
    }
  },
  {
    "id": "hard4-q26",
    "domain": "service",
    "lessonId": "lesson-04",
    "topicId": "service-automation",
    "type": "single",
    "question": {
      "en": "A customer needs an immediate acknowledgement for a new Case, independent of later agent assignment. Which automation?",
      "fr": "Un client doit recevoir un accusé de réception immédiat à la création du Case, indépendamment de son attribution. Quelle automatisation ?"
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
        "en": "Entitlement Process",
        "fr": "Entitlement Process"
      },
      {
        "en": "Queue membership",
        "fr": "Membre de queue"
      }
    ],
    "answer": 0,
    "explanation": {
      "en": "Auto-Response Rules send acknowledgement messages when cases meet criteria.",
      "fr": "Auto-Response Rules envoient des accusés de réception lorsque les Cases remplissent les critères."
    },
    "distractorExplanations": {
      "en": [
        "",
        "Case Escalation Rule does not fit this scenario: Auto-Response Rules send acknowledgement messages when cases meet criteria.",
        "Entitlement Process does not fit this scenario: Auto-Response Rules send acknowledgement messages when cases meet criteria.",
        "Queue membership does not fit this scenario: Auto-Response Rules send acknowledgement messages when cases meet criteria."
      ],
      "fr": [
        "",
        "Case Escalation Rule ne convient pas à ce scénario : Auto-Response Rules envoient des accusés de réception lorsque les Cases remplissent les critères.",
        "Entitlement Process ne convient pas à ce scénario : Auto-Response Rules envoient des accusés de réception lorsque les Cases remplissent les critères.",
        "Membre de queue ne convient pas à ce scénario : Auto-Response Rules envoient des accusés de réception lorsque les Cases remplissent les critères."
      ]
    }
  },
  {
    "id": "hard4-q27",
    "domain": "service",
    "lessonId": "lesson-04",
    "topicId": "service-automation",
    "type": "single",
    "question": {
      "en": "An unanswered high-priority Case must notify a manager and be reassigned after a deadline. What fits?",
      "fr": "Un Case prioritaire sans réponse doit prévenir un manager et être réattribué après un délai. Quel outil convient ?"
    },
    "options": [
      {
        "en": "Escalation Rule",
        "fr": "Escalation Rule"
      },
      {
        "en": "Auto-Response Rule",
        "fr": "Auto-Response Rule"
      },
      {
        "en": "Lead Assignment Rule",
        "fr": "Lead Assignment Rule"
      },
      {
        "en": "Approval Process",
        "fr": "Approval Process"
      }
    ],
    "answer": 0,
    "explanation": {
      "en": "Escalation Rules act on cases open beyond defined time criteria.",
      "fr": "Escalation Rules agissent sur les Cases ouverts au-delà du délai défini."
    },
    "distractorExplanations": {
      "en": [
        "",
        "Auto-Response Rule does not fit this scenario: Escalation Rules act on cases open beyond defined time criteria.",
        "Lead Assignment Rule does not fit this scenario: Escalation Rules act on cases open beyond defined time criteria.",
        "Approval Process does not fit this scenario: Escalation Rules act on cases open beyond defined time criteria."
      ],
      "fr": [
        "",
        "Auto-Response Rule ne convient pas à ce scénario : Escalation Rules agissent sur les Cases ouverts au-delà du délai défini.",
        "Lead Assignment Rule ne convient pas à ce scénario : Escalation Rules agissent sur les Cases ouverts au-delà du délai défini.",
        "Approval Process ne convient pas à ce scénario : Escalation Rules agissent sur les Cases ouverts au-delà du délai défini."
      ]
    }
  },
  {
    "id": "hard4-q28",
    "domain": "service",
    "lessonId": "lesson-04",
    "topicId": "case-management",
    "type": "single",
    "question": {
      "en": "A public Web-to-Case form receives bot spam. The team wants a challenge before submission. Which control?",
      "fr": "Un formulaire public Web-to-Case reçoit du spam automatisé. L’équipe veut un contrôle avant envoi. Quel réglage ?"
    },
    "options": [
      {
        "en": "Require reCAPTCHA Verification",
        "fr": "Require reCAPTCHA Verification"
      },
      {
        "en": "Create a duplicate rule",
        "fr": "Créer une Duplicate Rule"
      },
      {
        "en": "Enable case escalation",
        "fr": "Activer l’escalade"
      },
      {
        "en": "Use a queue",
        "fr": "Utiliser une queue"
      }
    ],
    "answer": 0,
    "explanation": {
      "en": "Web-to-Case can require reCAPTCHA to reduce automated submissions.",
      "fr": "Web-to-Case peut exiger reCAPTCHA pour limiter les envois automatisés."
    },
    "distractorExplanations": {
      "en": [
        "",
        "Create a duplicate rule does not fit this scenario: Web-to-Case can require reCAPTCHA to reduce automated submissions.",
        "Enable case escalation does not fit this scenario: Web-to-Case can require reCAPTCHA to reduce automated submissions.",
        "Use a queue does not fit this scenario: Web-to-Case can require reCAPTCHA to reduce automated submissions."
      ],
      "fr": [
        "",
        "Créer une Duplicate Rule ne convient pas à ce scénario : Web-to-Case peut exiger reCAPTCHA pour limiter les envois automatisés.",
        "Activer l’escalade ne convient pas à ce scénario : Web-to-Case peut exiger reCAPTCHA pour limiter les envois automatisés.",
        "Utiliser une queue ne convient pas à ce scénario : Web-to-Case peut exiger reCAPTCHA pour limiter les envois automatisés."
      ]
    }
  },
  {
    "id": "hard4-q29",
    "domain": "service",
    "lessonId": "lesson-04",
    "topicId": "service-automation",
    "type": "single",
    "question": {
      "en": "Agents repeat the same action sequence on Cases and want a guided shortcut in the console. What should they use?",
      "fr": "Les agents répètent la même séquence sur les Cases et veulent un raccourci guidé dans la console. Que choisir ?"
    },
    "options": [
      {
        "en": "Macro",
        "fr": "Macro"
      },
      {
        "en": "Escalation Rule",
        "fr": "Escalation Rule"
      },
      {
        "en": "Validation Rule",
        "fr": "Validation Rule"
      },
      {
        "en": "Campaign Influence",
        "fr": "Campaign Influence"
      }
    ],
    "answer": 0,
    "explanation": {
      "en": "Macros automate repeatable user actions in supported service workflows.",
      "fr": "Les Macros automatisent des actions répétitives dans les workflows de service pris en charge."
    },
    "distractorExplanations": {
      "en": [
        "",
        "Escalation Rule does not fit this scenario: Macros automate repeatable user actions in supported service workflows.",
        "Validation Rule does not fit this scenario: Macros automate repeatable user actions in supported service workflows.",
        "Campaign Influence does not fit this scenario: Macros automate repeatable user actions in supported service workflows."
      ],
      "fr": [
        "",
        "Escalation Rule ne convient pas à ce scénario : Les Macros automatisent des actions répétitives dans les workflows de service pris en charge.",
        "Validation Rule ne convient pas à ce scénario : Les Macros automatisent des actions répétitives dans les workflows de service pris en charge.",
        "Campaign Influence ne convient pas à ce scénario : Les Macros automatisent des actions répétitives dans les workflows de service pris en charge."
      ]
    }
  },
  {
    "id": "hard4-q30",
    "domain": "service",
    "lessonId": "lesson-04",
    "topicId": "service-automation",
    "type": "multiple",
    "question": {
      "en": "A team measures response and resolution targets promised in support contracts. Which concepts fit? Choose 2.",
      "fr": "Une équipe mesure les délais de réponse et résolution promis par les contrats de support. Quels concepts conviennent ? Choisis 2."
    },
    "options": [
      {
        "en": "Entitlements",
        "fr": "Entitlements"
      },
      {
        "en": "Milestones",
        "fr": "Milestones"
      },
      {
        "en": "Campaigns",
        "fr": "Campaigns"
      },
      {
        "en": "Lead queues",
        "fr": "Queues de Leads"
      },
      {
        "en": "Escalation Rules",
        "fr": "Escalation Rules"
      }
    ],
    "answer": [
      0,
      1
    ],
    "explanation": {
      "en": "Entitlements and milestones model service levels and time-based support commitments.",
      "fr": "Entitlements et Milestones modélisent les niveaux de service et engagements temporels."
    },
    "distractorExplanations": {
      "en": [
        "",
        "",
        "Campaigns does not fit this scenario: Entitlements and milestones model service levels and time-based support commitments.",
        "Lead queues does not fit this scenario: Entitlements and milestones model service levels and time-based support commitments.",
        "Escalation Rules reassign or notify after a delay; they do not model the response and resolution targets of a contract."
      ],
      "fr": [
        "",
        "",
        "Campaigns ne convient pas à ce scénario : Entitlements et Milestones modélisent les niveaux de service et engagements temporels.",
        "Queues de Leads ne convient pas à ce scénario : Entitlements et Milestones modélisent les niveaux de service et engagements temporels.",
        "Les Escalation Rules réaffectent ou notifient après un délai ; elles ne modélisent pas les objectifs de réponse et de résolution d’un contrat."
      ]
    }
  },
  {
    "id": "hard4-q31",
    "domain": "productivity",
    "lessonId": "lesson-05",
    "topicId": "activities",
    "type": "multiple",
    "question": {
      "en": "A dated customer meeting and a separate follow-up to-do must be logged. Which two activity types? Choose 2.",
      "fr": "Un rendez-vous client daté et une tâche de suivi distincte doivent être enregistrés. Quels types d’activité ? Choisis 2."
    },
    "options": [
      {
        "en": "Event for the meeting",
        "fr": "Event pour le rendez-vous"
      },
      {
        "en": "Task for the follow-up",
        "fr": "Task pour le suivi"
      },
      {
        "en": "Campaign for the meeting",
        "fr": "Campaign pour le rendez-vous"
      },
      {
        "en": "Note for the task",
        "fr": "Note pour la tâche"
      },
      {
        "en": "Chatter post for the meeting",
        "fr": "Publication Chatter pour le rendez-vous"
      }
    ],
    "answer": [
      0,
      1
    ],
    "explanation": {
      "en": "Events have scheduled duration; Tasks represent to-dos.",
      "fr": "Les Events ont une durée planifiée ; les Tasks représentent des actions à faire."
    },
    "distractorExplanations": {
      "en": [
        "",
        "",
        "Campaign for the meeting does not fit this scenario: Events have scheduled duration; Tasks represent to-dos.",
        "Note for the task does not fit this scenario: Events have scheduled duration; Tasks represent to-dos.",
        "A Chatter post shares an update; it is not a dated calendar activity."
      ],
      "fr": [
        "",
        "",
        "Campaign pour le rendez-vous ne convient pas à ce scénario : Les Events ont une durée planifiée ; les Tasks représentent des actions à faire.",
        "Note pour la tâche ne convient pas à ce scénario : Les Events ont une durée planifiée ; les Tasks représentent des actions à faire.",
        "Une publication Chatter partage une information ; ce n’est pas une activité datée dans le calendrier."
      ]
    }
  },
  {
    "id": "hard4-q32",
    "domain": "productivity",
    "lessonId": "lesson-05",
    "topicId": "chatter",
    "type": "single",
    "question": {
      "en": "A team needs a private place for project updates and files, restricted to invited members. Which feature?",
      "fr": "Une équipe veut un espace privé pour les actualités et fichiers du projet, réservé aux membres invités. Quelle fonctionnalité ?"
    },
    "options": [
      {
        "en": "Private Chatter Group",
        "fr": "Groupe Chatter privé"
      },
      {
        "en": "Public list view",
        "fr": "List View publique"
      },
      {
        "en": "Campaign",
        "fr": "Campaign"
      },
      {
        "en": "Dashboard folder",
        "fr": "Dossier de Dashboard"
      }
    ],
    "answer": 0,
    "explanation": {
      "en": "A private Chatter Group limits its conversations to group members.",
      "fr": "Un groupe Chatter privé réserve ses conversations à ses membres."
    },
    "distractorExplanations": {
      "en": [
        "",
        "Public list view does not fit this scenario: A private Chatter Group limits its conversations to group members.",
        "Campaign does not fit this scenario: A private Chatter Group limits its conversations to group members.",
        "Dashboard folder does not fit this scenario: A private Chatter Group limits its conversations to group members."
      ],
      "fr": [
        "",
        "List View publique ne convient pas à ce scénario : Un groupe Chatter privé réserve ses conversations à ses membres.",
        "Campaign ne convient pas à ce scénario : Un groupe Chatter privé réserve ses conversations à ses membres.",
        "Dossier de Dashboard ne convient pas à ce scénario : Un groupe Chatter privé réserve ses conversations à ses membres."
      ]
    }
  },
  {
    "id": "hard4-q33",
    "domain": "productivity",
    "lessonId": "lesson-05",
    "topicId": "mobile-app",
    "type": "multiple",
    "question": {
      "en": "Field reps need offline viewing and offline edits on mobile. Which two settings should the admin evaluate? Choose 2.",
      "fr": "Les commerciaux terrain doivent consulter et modifier des records hors ligne sur mobile. Quels réglages évaluer ? Choisis 2."
    },
    "options": [
      {
        "en": "Enable caching",
        "fr": "Activer le caching"
      },
      {
        "en": "Enable offline create, edit, and delete",
        "fr": "Activer create, edit et delete hors ligne"
      },
      {
        "en": "Change report folder sharing",
        "fr": "Modifier le partage des rapports"
      },
      {
        "en": "Enable email approvals",
        "fr": "Activer les approbations par email"
      },
      {
        "en": "Add fields to the Compact Layout",
        "fr": "Ajouter des champs à la Compact Layout"
      }
    ],
    "answer": [
      0,
      1
    ],
    "explanation": {
      "en": "Caching supports offline viewing; offline create/edit/delete enables offline changes.",
      "fr": "Le caching permet la consultation hors ligne ; create/edit/delete permet les modifications hors ligne."
    },
    "distractorExplanations": {
      "en": [
        "",
        "",
        "Change report folder sharing does not fit this scenario: Caching supports offline viewing; offline create/edit/delete enables offline changes.",
        "Enable email approvals does not fit this scenario: Caching supports offline viewing; offline create/edit/delete enables offline changes.",
        "A Compact Layout chooses the key fields shown on a record; it does not make records available or editable offline."
      ],
      "fr": [
        "",
        "",
        "Modifier le partage des rapports ne convient pas à ce scénario : Le caching permet la consultation hors ligne ; create/edit/delete permet les modifications hors ligne.",
        "Activer les approbations par email ne convient pas à ce scénario : Le caching permet la consultation hors ligne ; create/edit/delete permet les modifications hors ligne.",
        "La Compact Layout choisit les champs clés affichés ; elle ne rend pas les records consultables ou modifiables hors ligne."
      ]
    }
  },
  {
    "id": "hard4-q34",
    "domain": "productivity",
    "lessonId": "lesson-05",
    "topicId": "slack",
    "type": "single",
    "question": {
      "en": "A Salesforce record update should appear in its relevant Slack conversation. What should be evaluated?",
      "fr": "Une mise à jour Salesforce doit apparaître dans la conversation Slack correspondante. Que faut-il évaluer ?"
    },
    "options": [
      {
        "en": "Salesforce-Slack integration and record association",
        "fr": "Intégration Salesforce-Slack et association du record"
      },
      {
        "en": "A sharing rule",
        "fr": "Une Sharing Rule"
      },
      {
        "en": "A report subscription only",
        "fr": "Une subscription de rapport uniquement"
      },
      {
        "en": "An Approval Process",
        "fr": "Un Approval Process"
      }
    ],
    "answer": 0,
    "explanation": {
      "en": "The integration links records and conversations; Salesforce permissions still govern record access.",
      "fr": "L’intégration relie records et conversations ; les permissions Salesforce gouvernent toujours l’accès."
    },
    "distractorExplanations": {
      "en": [
        "",
        "A sharing rule does not fit this scenario: The integration links records and conversations; Salesforce permissions still govern record access.",
        "A report subscription only does not fit this scenario: The integration links records and conversations; Salesforce permissions still govern record access.",
        "An Approval Process does not fit this scenario: The integration links records and conversations; Salesforce permissions still govern record access."
      ],
      "fr": [
        "",
        "Une Sharing Rule ne convient pas à ce scénario : L’intégration relie records et conversations ; les permissions Salesforce gouvernent toujours l’accès.",
        "Une subscription de rapport uniquement ne convient pas à ce scénario : L’intégration relie records et conversations ; les permissions Salesforce gouvernent toujours l’accès.",
        "Un Approval Process ne convient pas à ce scénario : L’intégration relie records et conversations ; les permissions Salesforce gouvernent toujours l’accès."
      ]
    }
  },
  {
    "id": "hard4-q35",
    "domain": "productivity",
    "lessonId": "lesson-05",
    "topicId": "appexchange",
    "type": "single",
    "question": {
      "en": "Before granting users access to an installed managed package, what should the admin inspect?",
      "fr": "Avant d’accorder l’accès à un managed package, que doit vérifier l’admin ?"
    },
    "options": [
      {
        "en": "Package contents and required permission sets",
        "fr": "Contenu du package et Permission Sets requis"
      },
      {
        "en": "OWD for all objects",
        "fr": "OWD de tous les objets"
      },
      {
        "en": "Fiscal year settings",
        "fr": "Exercice fiscal"
      },
      {
        "en": "Campaign statuses",
        "fr": "Statuts Campaign"
      }
    ],
    "answer": 0,
    "explanation": {
      "en": "Review package components and documented permissions before assigning access.",
      "fr": "Vérifie les composants du package et les permissions documentées avant l’attribution."
    },
    "distractorExplanations": {
      "en": [
        "",
        "OWD for all objects does not fit this scenario: Review package components and documented permissions before assigning access.",
        "Fiscal year settings does not fit this scenario: Review package components and documented permissions before assigning access.",
        "Campaign statuses does not fit this scenario: Review package components and documented permissions before assigning access."
      ],
      "fr": [
        "",
        "OWD de tous les objets ne convient pas à ce scénario : Vérifie les composants du package et les permissions documentées avant l’attribution.",
        "Exercice fiscal ne convient pas à ce scénario : Vérifie les composants du package et les permissions documentées avant l’attribution.",
        "Statuts Campaign ne convient pas à ce scénario : Vérifie les composants du package et les permissions documentées avant l’attribution."
      ]
    }
  },
  {
    "id": "hard4-q36",
    "domain": "productivity",
    "lessonId": "lesson-05",
    "topicId": "activities",
    "type": "single",
    "question": {
      "en": "A record-related call note is needed, but no calendar meeting should be created. What should the rep log?",
      "fr": "Une note d’appel liée au record est requise, sans créer de rendez-vous calendrier. Que doit enregistrer le commercial ?"
    },
    "options": [
      {
        "en": "Log a call as a Task",
        "fr": "Enregistrer l’appel comme Task"
      },
      {
        "en": "Create an Event",
        "fr": "Créer un Event"
      },
      {
        "en": "Create a Campaign",
        "fr": "Créer une Campaign"
      },
      {
        "en": "Schedule a dashboard refresh",
        "fr": "Planifier l’actualisation du Dashboard"
      }
    ],
    "answer": 0,
    "explanation": {
      "en": "Logging a call records an activity without a scheduled meeting duration.",
      "fr": "L’enregistrement d’un appel crée une activité sans durée de rendez-vous planifiée."
    },
    "distractorExplanations": {
      "en": [
        "",
        "Create an Event does not fit this scenario: Logging a call records an activity without a scheduled meeting duration.",
        "Create a Campaign does not fit this scenario: Logging a call records an activity without a scheduled meeting duration.",
        "Schedule a dashboard refresh does not fit this scenario: Logging a call records an activity without a scheduled meeting duration."
      ],
      "fr": [
        "",
        "Créer un Event ne convient pas à ce scénario : L’enregistrement d’un appel crée une activité sans durée de rendez-vous planifiée.",
        "Créer une Campaign ne convient pas à ce scénario : L’enregistrement d’un appel crée une activité sans durée de rendez-vous planifiée.",
        "Planifier l’actualisation du Dashboard ne convient pas à ce scénario : L’enregistrement d’un appel crée une activité sans durée de rendez-vous planifiée."
      ]
    }
  },
  {
    "id": "hard4-q37",
    "domain": "data-analytics",
    "lessonId": "lesson-06",
    "topicId": "data-loader",
    "type": "single",
    "question": {
      "en": "An import updates Contacts matching an external key and inserts rows with no match. Which operation?",
      "fr": "Un import met à jour les Contacts correspondant à une clé externe et insère les autres lignes. Quelle opération ?"
    },
    "options": [
      {
        "en": "Upsert using External ID",
        "fr": "Upsert avec External ID"
      },
      {
        "en": "Insert only",
        "fr": "Insert uniquement"
      },
      {
        "en": "Export All",
        "fr": "Export All"
      },
      {
        "en": "Mass Transfer",
        "fr": "Mass Transfer"
      }
    ],
    "answer": 0,
    "explanation": {
      "en": "Upsert updates matches and inserts nonmatching rows.",
      "fr": "Upsert met à jour les correspondances et insère les lignes sans correspondance."
    },
    "distractorExplanations": {
      "en": [
        "",
        "Insert only does not fit this scenario: Upsert updates matches and inserts nonmatching rows.",
        "Export All does not fit this scenario: Upsert updates matches and inserts nonmatching rows.",
        "Mass Transfer does not fit this scenario: Upsert updates matches and inserts nonmatching rows."
      ],
      "fr": [
        "",
        "Insert uniquement ne convient pas à ce scénario : Upsert met à jour les correspondances et insère les lignes sans correspondance.",
        "Export All ne convient pas à ce scénario : Upsert met à jour les correspondances et insère les lignes sans correspondance.",
        "Mass Transfer ne convient pas à ce scénario : Upsert met à jour les correspondances et insère les lignes sans correspondance."
      ]
    }
  },
  {
    "id": "hard4-q38",
    "domain": "data-analytics",
    "lessonId": "lesson-06",
    "topicId": "data-loader",
    "type": "single",
    "question": {
      "en": "A migration matches source records using an external-system key, not Salesforce IDs. What field is needed?",
      "fr": "Une migration fait correspondre les records avec une clé externe, pas les IDs Salesforce. Quel champ faut-il ?"
    },
    "options": [
      {
        "en": "External ID",
        "fr": "External ID"
      },
      {
        "en": "Formula",
        "fr": "Formula"
      },
      {
        "en": "Encrypted Text only",
        "fr": "Encrypted Text uniquement"
      },
      {
        "en": "Roll-Up Summary",
        "fr": "Roll-Up Summary"
      }
    ],
    "answer": 0,
    "explanation": {
      "en": "An External ID stores a source key that can be used during matching and upsert.",
      "fr": "Un External ID stocke une clé source utilisable pour le matching et l’upsert."
    },
    "distractorExplanations": {
      "en": [
        "",
        "Formula does not fit this scenario: An External ID stores a source key that can be used during matching and upsert.",
        "Encrypted Text only does not fit this scenario: An External ID stores a source key that can be used during matching and upsert.",
        "Roll-Up Summary does not fit this scenario: An External ID stores a source key that can be used during matching and upsert."
      ],
      "fr": [
        "",
        "Formula ne convient pas à ce scénario : Un External ID stocke une clé source utilisable pour le matching et l’upsert.",
        "Encrypted Text uniquement ne convient pas à ce scénario : Un External ID stocke une clé source utilisable pour le matching et l’upsert.",
        "Roll-Up Summary ne convient pas à ce scénario : Un External ID stocke une clé source utilisable pour le matching et l’upsert."
      ]
    }
  },
  {
    "id": "hard4-q39",
    "domain": "data-analytics",
    "lessonId": "lesson-06",
    "topicId": "data-loader",
    "type": "single",
    "question": {
      "en": "A team must permanently delete selected records rather than send them to the Recycle Bin. Which action?",
      "fr": "Une équipe doit supprimer définitivement des records sans les envoyer dans Recycle Bin. Quelle action ?"
    },
    "options": [
      {
        "en": "Hard Delete",
        "fr": "Hard Delete"
      },
      {
        "en": "Update",
        "fr": "Update"
      },
      {
        "en": "Export",
        "fr": "Export"
      },
      {
        "en": "Upsert",
        "fr": "Upsert"
      }
    ],
    "answer": 0,
    "explanation": {
      "en": "Hard Delete bypasses the Recycle Bin; validate the selection before using it.",
      "fr": "Hard Delete contourne Recycle Bin ; vérifie la sélection avant utilisation."
    },
    "distractorExplanations": {
      "en": [
        "",
        "Update does not fit this scenario: Hard Delete bypasses the Recycle Bin; validate the selection before using it.",
        "Export does not fit this scenario: Hard Delete bypasses the Recycle Bin; validate the selection before using it.",
        "Upsert does not fit this scenario: Hard Delete bypasses the Recycle Bin; validate the selection before using it."
      ],
      "fr": [
        "",
        "Update ne convient pas à ce scénario : Hard Delete contourne Recycle Bin ; vérifie la sélection avant utilisation.",
        "Export ne convient pas à ce scénario : Hard Delete contourne Recycle Bin ; vérifie la sélection avant utilisation.",
        "Upsert ne convient pas à ce scénario : Hard Delete contourne Recycle Bin ; vérifie la sélection avant utilisation."
      ]
    }
  },
  {
    "id": "hard4-q40",
    "domain": "data-analytics",
    "lessonId": "lesson-06",
    "topicId": "data-quality",
    "type": "single",
    "question": {
      "en": "Potential duplicate Contacts should trigger a warning but users may proceed. What setup?",
      "fr": "Les Contacts potentiellement dupliqués doivent déclencher un avertissement sans bloquer l’enregistrement. Quel paramétrage ?"
    },
    "options": [
      {
        "en": "Matching Rule plus Duplicate Rule set to alert",
        "fr": "Matching Rule et Duplicate Rule en alerte"
      },
      {
        "en": "Blocking Validation Rule",
        "fr": "Validation Rule bloquante"
      },
      {
        "en": "Required field",
        "fr": "Champ obligatoire"
      },
      {
        "en": "Sharing Rule",
        "fr": "Sharing Rule"
      }
    ],
    "answer": 0,
    "explanation": {
      "en": "Matching Rules identify candidates; Duplicate Rules decide whether to alert or block.",
      "fr": "Matching Rules identifient les doublons possibles ; Duplicate Rules décident d’alerter ou bloquer."
    },
    "distractorExplanations": {
      "en": [
        "",
        "Blocking Validation Rule does not fit this scenario: Matching Rules identify candidates; Duplicate Rules decide whether to alert or block.",
        "Required field does not fit this scenario: Matching Rules identify candidates; Duplicate Rules decide whether to alert or block.",
        "Sharing Rule does not fit this scenario: Matching Rules identify candidates; Duplicate Rules decide whether to alert or block."
      ],
      "fr": [
        "",
        "Validation Rule bloquante ne convient pas à ce scénario : Matching Rules identifient les doublons possibles ; Duplicate Rules décident d’alerter ou bloquer.",
        "Champ obligatoire ne convient pas à ce scénario : Matching Rules identifient les doublons possibles ; Duplicate Rules décident d’alerter ou bloquer.",
        "Sharing Rule ne convient pas à ce scénario : Matching Rules identifient les doublons possibles ; Duplicate Rules décident d’alerter ou bloquer."
      ]
    }
  },
  {
    "id": "hard4-q41",
    "domain": "data-analytics",
    "lessonId": "lesson-06",
    "topicId": "export-backup",
    "type": "single",
    "question": {
      "en": "An admin needs recurring weekly exports for backup. Which native feature is designed for scheduled exports?",
      "fr": "Un admin veut des exports hebdomadaires pour sauvegarde. Quelle fonctionnalité native gère leur planification ?"
    },
    "options": [
      {
        "en": "Data Export Service",
        "fr": "Data Export Service"
      },
      {
        "en": "Data Import Wizard",
        "fr": "Data Import Wizard"
      },
      {
        "en": "Mass Transfer",
        "fr": "Mass Transfer"
      },
      {
        "en": "Report subscription",
        "fr": "Subscription de rapport"
      }
    ],
    "answer": 0,
    "explanation": {
      "en": "Data Export Service supports recurring data exports for backup.",
      "fr": "Data Export Service prend en charge les exports récurrents de sauvegarde."
    },
    "distractorExplanations": {
      "en": [
        "",
        "Data Import Wizard does not fit this scenario: Data Export Service supports recurring data exports for backup.",
        "Mass Transfer does not fit this scenario: Data Export Service supports recurring data exports for backup.",
        "Report subscription does not fit this scenario: Data Export Service supports recurring data exports for backup."
      ],
      "fr": [
        "",
        "Data Import Wizard ne convient pas à ce scénario : Data Export Service prend en charge les exports récurrents de sauvegarde.",
        "Mass Transfer ne convient pas à ce scénario : Data Export Service prend en charge les exports récurrents de sauvegarde.",
        "Subscription de rapport ne convient pas à ce scénario : Data Export Service prend en charge les exports récurrents de sauvegarde."
      ]
    }
  },
  {
    "id": "hard4-q42",
    "domain": "data-analytics",
    "lessonId": "lesson-07",
    "topicId": "report-types",
    "type": "single",
    "question": {
      "en": "Accounts without Opportunities must remain in a report. The report type currently requires an Opportunity. What should change?",
      "fr": "Les Accounts sans Opportunity doivent rester dans le rapport. Le report type exige une Opportunity. Que changer ?"
    },
    "options": [
      {
        "en": "Allow Accounts with or without Opportunities",
        "fr": "Autoriser les Accounts avec ou sans Opportunity"
      },
      {
        "en": "Add dashboard filter",
        "fr": "Ajouter un filtre de Dashboard"
      },
      {
        "en": "Change Account OWD",
        "fr": "Modifier l’OWD Account"
      },
      {
        "en": "Use joined report",
        "fr": "Utiliser un Joined Report"
      }
    ],
    "answer": 0,
    "explanation": {
      "en": "The report type relationship setting controls whether parent records without children appear.",
      "fr": "Le réglage du report type détermine si les parents sans enfants apparaissent."
    },
    "distractorExplanations": {
      "en": [
        "",
        "Add dashboard filter does not fit this scenario: The report type relationship setting controls whether parent records without children appear.",
        "Change Account OWD does not fit this scenario: The report type relationship setting controls whether parent records without children appear.",
        "Use joined report does not fit this scenario: The report type relationship setting controls whether parent records without children appear."
      ],
      "fr": [
        "",
        "Ajouter un filtre de Dashboard ne convient pas à ce scénario : Le réglage du report type détermine si les parents sans enfants apparaissent.",
        "Modifier l’OWD Account ne convient pas à ce scénario : Le réglage du report type détermine si les parents sans enfants apparaissent.",
        "Utiliser un Joined Report ne convient pas à ce scénario : Le réglage du report type détermine si les parents sans enfants apparaissent."
      ]
    }
  },
  {
    "id": "hard4-q43",
    "domain": "data-analytics",
    "lessonId": "lesson-07",
    "topicId": "folder-sharing",
    "type": "single",
    "question": {
      "en": "A user can run a report but cannot open its folder; record access is correct. What should be checked?",
      "fr": "Un utilisateur peut exécuter un rapport mais pas ouvrir son dossier ; l’accès aux records est correct. Que vérifier ?"
    },
    "options": [
      {
        "en": "Report folder sharing",
        "fr": "Partage du dossier de rapports"
      },
      {
        "en": "Field-Level Security on every field",
        "fr": "Field-Level Security de tous les champs"
      },
      {
        "en": "Role hierarchy",
        "fr": "Hiérarchie des rôles"
      },
      {
        "en": "Refresh schedule",
        "fr": "Planification d’actualisation"
      }
    ],
    "answer": 0,
    "explanation": {
      "en": "Folder access is managed separately from access to records returned by the report.",
      "fr": "L’accès au dossier est distinct de l’accès aux records renvoyés par le rapport."
    },
    "distractorExplanations": {
      "en": [
        "",
        "Field-Level Security on every field does not fit this scenario: Folder access is managed separately from access to records returned by the report.",
        "Role hierarchy does not fit this scenario: Folder access is managed separately from access to records returned by the report.",
        "Refresh schedule does not fit this scenario: Folder access is managed separately from access to records returned by the report."
      ],
      "fr": [
        "",
        "Field-Level Security de tous les champs ne convient pas à ce scénario : L’accès au dossier est distinct de l’accès aux records renvoyés par le rapport.",
        "Hiérarchie des rôles ne convient pas à ce scénario : L’accès au dossier est distinct de l’accès aux records renvoyés par le rapport.",
        "Planification d’actualisation ne convient pas à ce scénario : L’accès au dossier est distinct de l’accès aux records renvoyés par le rapport."
      ]
    }
  },
  {
    "id": "hard4-q44",
    "domain": "data-analytics",
    "lessonId": "lesson-07",
    "topicId": "dashboards",
    "type": "single",
    "question": {
      "en": "Each manager should see results according to their own team access without a separate dashboard. Which setting?",
      "fr": "Chaque manager doit voir les résultats selon ses accès, sans créer un Dashboard par personne. Quel réglage ?"
    },
    "options": [
      {
        "en": "Run as logged-in user",
        "fr": "Exécuter en tant qu’utilisateur connecté"
      },
      {
        "en": "Run as one fixed broad-access user",
        "fr": "Exécuter en tant qu’utilisateur fixe permissif"
      },
      {
        "en": "Make public",
        "fr": "Rendre public"
      },
      {
        "en": "Use joined report",
        "fr": "Utiliser un Joined Report"
      }
    ],
    "answer": 0,
    "explanation": {
      "en": "A dynamic dashboard uses the viewing user’s access, within configured platform limits.",
      "fr": "Un Dashboard dynamique utilise les accès de l’utilisateur connecté, dans les limites de la plateforme."
    },
    "distractorExplanations": {
      "en": [
        "",
        "Run as one fixed broad-access user does not fit this scenario: A dynamic dashboard uses the viewing user’s access, within configured platform limits.",
        "Make public does not fit this scenario: A dynamic dashboard uses the viewing user’s access, within configured platform limits.",
        "Use joined report does not fit this scenario: A dynamic dashboard uses the viewing user’s access, within configured platform limits."
      ],
      "fr": [
        "",
        "Exécuter en tant qu’utilisateur fixe permissif ne convient pas à ce scénario : Un Dashboard dynamique utilise les accès de l’utilisateur connecté, dans les limites de la plateforme.",
        "Rendre public ne convient pas à ce scénario : Un Dashboard dynamique utilise les accès de l’utilisateur connecté, dans les limites de la plateforme.",
        "Utiliser un Joined Report ne convient pas à ce scénario : Un Dashboard dynamique utilise les accès de l’utilisateur connecté, dans les limites de la plateforme."
      ]
    }
  },
  {
    "id": "hard4-q45",
    "domain": "data-analytics",
    "lessonId": "lesson-07",
    "topicId": "subscriptions",
    "type": "single",
    "question": {
      "en": "A manager wants an email when report conditions are met, not only at a fixed time. What should they evaluate?",
      "fr": "Un manager veut un email lorsque les critères du rapport sont atteints, pas seulement à heure fixe. Que vérifier ?"
    },
    "options": [
      {
        "en": "Report subscription with conditions",
        "fr": "Subscription de rapport avec conditions"
      },
      {
        "en": "Dashboard folder sharing",
        "fr": "Partage du dossier Dashboard"
      },
      {
        "en": "Data Export Service",
        "fr": "Data Export Service"
      },
      {
        "en": "Joined report block",
        "fr": "Bloc de Joined Report"
      }
    ],
    "answer": 0,
    "explanation": {
      "en": "A report subscription can notify recipients based on configured report conditions.",
      "fr": "Une subscription peut avertir selon les conditions de rapport configurées."
    },
    "distractorExplanations": {
      "en": [
        "",
        "Dashboard folder sharing does not fit this scenario: A report subscription can notify recipients based on configured report conditions.",
        "Data Export Service does not fit this scenario: A report subscription can notify recipients based on configured report conditions.",
        "Joined report block does not fit this scenario: A report subscription can notify recipients based on configured report conditions."
      ],
      "fr": [
        "",
        "Partage du dossier Dashboard ne convient pas à ce scénario : Une subscription peut avertir selon les conditions de rapport configurées.",
        "Data Export Service ne convient pas à ce scénario : Une subscription peut avertir selon les conditions de rapport configurées.",
        "Bloc de Joined Report ne convient pas à ce scénario : Une subscription peut avertir selon les conditions de rapport configurées."
      ]
    }
  },
  {
    "id": "hard4-q46",
    "domain": "data-analytics",
    "lessonId": "lesson-07",
    "topicId": "report-filters",
    "type": "single",
    "question": {
      "en": "A report needs one row per Account and a count of related Contacts, including zero-contact Accounts. What must be true?",
      "fr": "Un rapport affiche une ligne par Account et compte les Contacts liés, même zéro. Quelle condition est nécessaire ?"
    },
    "options": [
      {
        "en": "Report type includes Accounts with or without Contacts",
        "fr": "Report type inclut les Accounts avec ou sans Contacts"
      },
      {
        "en": "Report only on Contacts",
        "fr": "Rapport sur Contacts uniquement"
      },
      {
        "en": "Use unrelated joined blocks",
        "fr": "Blocs joints sans relation"
      },
      {
        "en": "Dashboard formula only",
        "fr": "Formule de Dashboard uniquement"
      }
    ],
    "answer": 0,
    "explanation": {
      "en": "The report type must preserve parent records without children before grouping and counting.",
      "fr": "Le report type doit conserver les parents sans enfants avant regroupement et comptage."
    },
    "distractorExplanations": {
      "en": [
        "",
        "Report only on Contacts does not fit this scenario: The report type must preserve parent records without children before grouping and counting.",
        "Use unrelated joined blocks does not fit this scenario: The report type must preserve parent records without children before grouping and counting.",
        "Dashboard formula only does not fit this scenario: The report type must preserve parent records without children before grouping and counting."
      ],
      "fr": [
        "",
        "Rapport sur Contacts uniquement ne convient pas à ce scénario : Le report type doit conserver les parents sans enfants avant regroupement et comptage.",
        "Blocs joints sans relation ne convient pas à ce scénario : Le report type doit conserver les parents sans enfants avant regroupement et comptage.",
        "Formule de Dashboard uniquement ne convient pas à ce scénario : Le report type doit conserver les parents sans enfants avant regroupement et comptage."
      ]
    }
  },
  {
    "id": "hard4-q47",
    "domain": "agentforce",
    "lessonId": "lesson-09",
    "topicId": "agent-builder",
    "type": "single",
    "question": {
      "en": "Two agent topics overlap. What should an admin refine to improve routing?",
      "fr": "Deux topics d’agent se chevauchent. Que doit préciser l’admin pour améliorer le routage ?"
    },
    "options": [
      {
        "en": "Topic scope and classification instructions",
        "fr": "Périmètre du Topic et consignes de classification"
      },
      {
        "en": "Dashboard folder access",
        "fr": "Accès au dossier Dashboard"
      },
      {
        "en": "Fiscal year settings",
        "fr": "Réglages de l’exercice"
      },
      {
        "en": "Campaign influence",
        "fr": "Campaign Influence"
      }
    ],
    "answer": 0,
    "explanation": {
      "en": "Specific topic scope and classification instructions help distinguish similar requests.",
      "fr": "Un périmètre et des consignes précis aident à distinguer les demandes proches."
    },
    "distractorExplanations": {
      "en": [
        "",
        "Dashboard folder access does not fit this scenario: Specific topic scope and classification instructions help distinguish similar requests.",
        "Fiscal year settings does not fit this scenario: Specific topic scope and classification instructions help distinguish similar requests.",
        "Campaign influence does not fit this scenario: Specific topic scope and classification instructions help distinguish similar requests."
      ],
      "fr": [
        "",
        "Accès au dossier Dashboard ne convient pas à ce scénario : Un périmètre et des consignes précis aident à distinguer les demandes proches.",
        "Réglages de l’exercice ne convient pas à ce scénario : Un périmètre et des consignes précis aident à distinguer les demandes proches.",
        "Campaign Influence ne convient pas à ce scénario : Un périmètre et des consignes précis aident à distinguer les demandes proches."
      ]
    }
  },
  {
    "id": "hard4-q48",
    "domain": "agentforce",
    "lessonId": "lesson-09",
    "topicId": "agent-builder",
    "type": "single",
    "question": {
      "en": "An agent should create a Case only after confirming required details with the user. What should the admin configure?",
      "fr": "Un agent ne crée un Case qu’après avoir confirmé les informations requises avec l’utilisateur. Que configurer ?"
    },
    "options": [
      {
        "en": "Action inputs, instructions, and confirmation behavior",
        "fr": "Entrées, consignes d’action et confirmation"
      },
      {
        "en": "A broader OWD",
        "fr": "Un OWD plus ouvert"
      },
      {
        "en": "A new report type",
        "fr": "Un nouveau report type"
      },
      {
        "en": "A different fiscal year",
        "fr": "Un autre exercice"
      }
    ],
    "answer": 0,
    "explanation": {
      "en": "The action design should define required inputs and when execution is appropriate.",
      "fr": "La conception de l’action définit les entrées requises et les conditions d’exécution."
    },
    "distractorExplanations": {
      "en": [
        "",
        "A broader OWD does not fit this scenario: The action design should define required inputs and when execution is appropriate.",
        "A new report type does not fit this scenario: The action design should define required inputs and when execution is appropriate.",
        "A different fiscal year does not fit this scenario: The action design should define required inputs and when execution is appropriate."
      ],
      "fr": [
        "",
        "Un OWD plus ouvert ne convient pas à ce scénario : La conception de l’action définit les entrées requises et les conditions d’exécution.",
        "Un nouveau report type ne convient pas à ce scénario : La conception de l’action définit les entrées requises et les conditions d’exécution.",
        "Un autre exercice ne convient pas à ce scénario : La conception de l’action définit les entrées requises et les conditions d’exécution."
      ]
    }
  },
  {
    "id": "hard4-q49",
    "domain": "agentforce",
    "lessonId": "lesson-09",
    "topicId": "trust-layer",
    "type": "single",
    "question": {
      "en": "A grounded answer includes CRM information. Which access context should the admin verify?",
      "fr": "Une réponse ancrée inclut des informations CRM. Quel contexte d’accès l’admin doit-il vérifier ?"
    },
    "options": [
      {
        "en": "The user or configured execution context for retrieval",
        "fr": "L’utilisateur ou le contexte configuré pour la récupération"
      },
      {
        "en": "The dashboard running user only",
        "fr": "Uniquement l’utilisateur du Dashboard"
      },
      {
        "en": "The campaign owner",
        "fr": "Le propriétaire de Campaign"
      },
      {
        "en": "The record type label",
        "fr": "Le libellé du Record Type"
      }
    ],
    "answer": 0,
    "explanation": {
      "en": "Retrieval behavior must be checked against the Salesforce permissions of its execution context.",
      "fr": "La récupération doit être vérifiée selon les permissions Salesforce de son contexte d’exécution."
    },
    "distractorExplanations": {
      "en": [
        "",
        "The dashboard running user only does not fit this scenario: Retrieval behavior must be checked against the Salesforce permissions of its execution context.",
        "The campaign owner does not fit this scenario: Retrieval behavior must be checked against the Salesforce permissions of its execution context.",
        "The record type label does not fit this scenario: Retrieval behavior must be checked against the Salesforce permissions of its execution context."
      ],
      "fr": [
        "",
        "Uniquement l’utilisateur du Dashboard ne convient pas à ce scénario : La récupération doit être vérifiée selon les permissions Salesforce de son contexte d’exécution.",
        "Le propriétaire de Campaign ne convient pas à ce scénario : La récupération doit être vérifiée selon les permissions Salesforce de son contexte d’exécution.",
        "Le libellé du Record Type ne convient pas à ce scénario : La récupération doit être vérifiée selon les permissions Salesforce de son contexte d’exécution."
      ]
    }
  },
  {
    "id": "hard4-q50",
    "domain": "agentforce",
    "lessonId": "lesson-09",
    "topicId": "agentforce-governance",
    "type": "single",
    "question": {
      "en": "Before releasing a changed agent, a team wants to catch regressions in common and edge requests. What is the best preparation?",
      "fr": "Avant une mise à jour d’agent, une équipe veut détecter les régressions sur des demandes courantes et limites. Quelle préparation convient ?"
    },
    "options": [
      {
        "en": "A repeatable set of test utterances and expected outcomes",
        "fr": "Un jeu reproductible de demandes et résultats attendus"
      },
      {
        "en": "A more permissive Profile",
        "fr": "Un Profile plus permissif"
      },
      {
        "en": "A dashboard subscription",
        "fr": "Une subscription de Dashboard"
      },
      {
        "en": "A new matching rule",
        "fr": "Une nouvelle Matching Rule"
      }
    ],
    "answer": 0,
    "explanation": {
      "en": "Representative tests help validate routing, answers, and actions after changes.",
      "fr": "Des tests représentatifs valident le routage, les réponses et actions après modification."
    },
    "distractorExplanations": {
      "en": [
        "",
        "A more permissive Profile does not fit this scenario: Representative tests help validate routing, answers, and actions after changes.",
        "A dashboard subscription does not fit this scenario: Representative tests help validate routing, answers, and actions after changes.",
        "A new matching rule does not fit this scenario: Representative tests help validate routing, answers, and actions after changes."
      ],
      "fr": [
        "",
        "Un Profile plus permissif ne convient pas à ce scénario : Des tests représentatifs valident le routage, les réponses et actions après modification.",
        "Une subscription de Dashboard ne convient pas à ce scénario : Des tests représentatifs valident le routage, les réponses et actions après modification.",
        "Une nouvelle Matching Rule ne convient pas à ce scénario : Des tests représentatifs valident le routage, les réponses et actions après modification."
      ]
    }
  },
  {
    "id": "hard4-q51",
    "domain": "automation",
    "lessonId": "lesson-08",
    "topicId": "record-triggered-flow",
    "type": "single",
    "question": {
      "en": "An update changes only a field on the triggering record and should avoid an extra save. Which optimization?",
      "fr": "Une modification ne change qu’un champ du record déclencheur et doit éviter une sauvegarde supplémentaire. Quelle optimisation ?"
    },
    "options": [
      {
        "en": "Before-save Fast Field Updates",
        "fr": "Before-save Fast Field Updates"
      },
      {
        "en": "After-save Actions",
        "fr": "Actions after-save"
      },
      {
        "en": "Schedule-triggered Flow",
        "fr": "Flow planifié"
      },
      {
        "en": "Screen Flow",
        "fr": "Screen Flow"
      }
    ],
    "answer": 0,
    "explanation": {
      "en": "Before-save is optimized for updating the triggering record before it is saved.",
      "fr": "Before-save est optimisé pour modifier le record déclencheur avant sa sauvegarde."
    },
    "distractorExplanations": {
      "en": [
        "",
        "After-save Actions does not fit this scenario: Before-save is optimized for updating the triggering record before it is saved.",
        "Schedule-triggered Flow does not fit this scenario: Before-save is optimized for updating the triggering record before it is saved.",
        "Screen Flow does not fit this scenario: Before-save is optimized for updating the triggering record before it is saved."
      ],
      "fr": [
        "",
        "Actions after-save ne convient pas à ce scénario : Before-save est optimisé pour modifier le record déclencheur avant sa sauvegarde.",
        "Flow planifié ne convient pas à ce scénario : Before-save est optimisé pour modifier le record déclencheur avant sa sauvegarde.",
        "Screen Flow ne convient pas à ce scénario : Before-save est optimisé pour modifier le record déclencheur avant sa sauvegarde."
      ]
    }
  },
  {
    "id": "hard4-q52",
    "domain": "automation",
    "lessonId": "lesson-08",
    "topicId": "record-triggered-flow",
    "type": "single",
    "question": {
      "en": "A flow creates a related Task after saving an Opportunity and needs its record ID. Which timing?",
      "fr": "Un Flow crée une Task liée après la sauvegarde de l’Opportunity et a besoin de son ID. Quel moment ?"
    },
    "options": [
      {
        "en": "Before-save",
        "fr": "Before-save"
      },
      {
        "en": "After-save",
        "fr": "After-save"
      },
      {
        "en": "Before-delete",
        "fr": "Before-delete"
      },
      {
        "en": "Schedule-triggered only",
        "fr": "Schedule-triggered uniquement"
      }
    ],
    "answer": 1,
    "explanation": {
      "en": "After-save has the record ID and supports creating related records.",
      "fr": "After-save dispose de l’ID et permet de créer des records liés."
    },
    "distractorExplanations": {
      "en": [
        "Before-save does not fit this scenario: After-save has the record ID and supports creating related records.",
        "",
        "Before-delete does not fit this scenario: After-save has the record ID and supports creating related records.",
        "Schedule-triggered only does not fit this scenario: After-save has the record ID and supports creating related records."
      ],
      "fr": [
        "Before-save ne convient pas à ce scénario : After-save dispose de l’ID et permet de créer des records liés.",
        "",
        "Before-delete ne convient pas à ce scénario : After-save dispose de l’ID et permet de créer des records liés.",
        "Schedule-triggered uniquement ne convient pas à ce scénario : After-save dispose de l’ID et permet de créer des records liés."
      ]
    }
  },
  {
    "id": "hard4-q53",
    "domain": "automation",
    "lessonId": "lesson-08",
    "topicId": "screen-scheduled-flow",
    "type": "single",
    "question": {
      "en": "A reminder runs three days before Close Date only if the record still meets criteria then. Which design?",
      "fr": "Un rappel part trois jours avant Close Date uniquement si le record remplit encore les critères. Quelle conception ?"
    },
    "options": [
      {
        "en": "Scheduled Path based on Close Date",
        "fr": "Scheduled Path basé sur Close Date"
      },
      {
        "en": "Manual Screen Flow",
        "fr": "Screen Flow manuel"
      },
      {
        "en": "Before-save update",
        "fr": "Mise à jour before-save"
      },
      {
        "en": "Approval without criteria",
        "fr": "Approval sans critères"
      }
    ],
    "answer": 0,
    "explanation": {
      "en": "A Scheduled Path can use a date field and reevaluate entry conditions.",
      "fr": "Un Scheduled Path peut utiliser un champ date et réévaluer les critères d’entrée."
    },
    "distractorExplanations": {
      "en": [
        "",
        "Manual Screen Flow does not fit this scenario: A Scheduled Path can use a date field and reevaluate entry conditions.",
        "Before-save update does not fit this scenario: A Scheduled Path can use a date field and reevaluate entry conditions.",
        "Approval without criteria does not fit this scenario: A Scheduled Path can use a date field and reevaluate entry conditions."
      ],
      "fr": [
        "",
        "Screen Flow manuel ne convient pas à ce scénario : Un Scheduled Path peut utiliser un champ date et réévaluer les critères d’entrée.",
        "Mise à jour before-save ne convient pas à ce scénario : Un Scheduled Path peut utiliser un champ date et réévaluer les critères d’entrée.",
        "Approval sans critères ne convient pas à ce scénario : Un Scheduled Path peut utiliser un champ date et réévaluer les critères d’entrée."
      ]
    }
  },
  {
    "id": "hard4-q54",
    "domain": "automation",
    "lessonId": "lesson-08",
    "topicId": "flow-builder",
    "type": "single",
    "question": {
      "en": "A user enters information across guided screens before a Case is created. Which flow type?",
      "fr": "Un utilisateur saisit des informations dans des écrans guidés avant la création d’un Case. Quel type de Flow ?"
    },
    "options": [
      {
        "en": "Screen Flow",
        "fr": "Screen Flow"
      },
      {
        "en": "Before-save flow",
        "fr": "Flow before-save"
      },
      {
        "en": "Schedule-triggered flow",
        "fr": "Flow schedule-triggered"
      },
      {
        "en": "Platform Event flow",
        "fr": "Flow Platform Event"
      }
    ],
    "answer": 0,
    "explanation": {
      "en": "A Screen Flow supports user interaction and guided screens.",
      "fr": "Un Screen Flow permet l’interaction et les écrans guidés."
    },
    "distractorExplanations": {
      "en": [
        "",
        "Before-save flow does not fit this scenario: A Screen Flow supports user interaction and guided screens.",
        "Schedule-triggered flow does not fit this scenario: A Screen Flow supports user interaction and guided screens.",
        "Platform Event flow does not fit this scenario: A Screen Flow supports user interaction and guided screens."
      ],
      "fr": [
        "",
        "Flow before-save ne convient pas à ce scénario : Un Screen Flow permet l’interaction et les écrans guidés.",
        "Flow schedule-triggered ne convient pas à ce scénario : Un Screen Flow permet l’interaction et les écrans guidés.",
        "Flow Platform Event ne convient pas à ce scénario : Un Screen Flow permet l’interaction et les écrans guidés."
      ]
    }
  },
  {
    "id": "hard4-q55",
    "domain": "automation",
    "lessonId": "lesson-08",
    "topicId": "flow-builder",
    "type": "single",
    "question": {
      "en": "Several processes need the same logic but start from different triggers. What is reusable?",
      "fr": "Plusieurs processus ont besoin de la même logique mais des déclencheurs différents. Quelle solution réutilisable ?"
    },
    "options": [
      {
        "en": "Autolaunched Flow used as a subflow",
        "fr": "Flow Autolaunched appelé comme Subflow"
      },
      {
        "en": "One Screen Flow per record",
        "fr": "Un Screen Flow par record"
      },
      {
        "en": "Validation Rule with actions",
        "fr": "Validation Rule avec actions"
      },
      {
        "en": "Scheduled Path only",
        "fr": "Scheduled Path uniquement"
      }
    ],
    "answer": 0,
    "explanation": {
      "en": "An Autolaunched Flow can encapsulate logic and be called as a subflow.",
      "fr": "Un Flow Autolaunched peut encapsuler une logique et être appelé comme Subflow."
    },
    "distractorExplanations": {
      "en": [
        "",
        "One Screen Flow per record does not fit this scenario: An Autolaunched Flow can encapsulate logic and be called as a subflow.",
        "Validation Rule with actions does not fit this scenario: An Autolaunched Flow can encapsulate logic and be called as a subflow.",
        "Scheduled Path only does not fit this scenario: An Autolaunched Flow can encapsulate logic and be called as a subflow."
      ],
      "fr": [
        "",
        "Un Screen Flow par record ne convient pas à ce scénario : Un Flow Autolaunched peut encapsuler une logique et être appelé comme Subflow.",
        "Validation Rule avec actions ne convient pas à ce scénario : Un Flow Autolaunched peut encapsuler une logique et être appelé comme Subflow.",
        "Scheduled Path uniquement ne convient pas à ce scénario : Un Flow Autolaunched peut encapsuler une logique et être appelé comme Subflow."
      ]
    }
  },
  {
    "id": "hard4-q56",
    "domain": "automation",
    "lessonId": "lesson-08",
    "topicId": "approvals",
    "type": "single",
    "question": {
      "en": "A discount over a threshold must wait for a manager decision and retain pending status. Which tool?",
      "fr": "Une remise dépassant un seuil doit attendre la décision du manager et rester en attente. Quel outil ?"
    },
    "options": [
      {
        "en": "Approval Process",
        "fr": "Approval Process"
      },
      {
        "en": "Scheduled Path",
        "fr": "Scheduled Path"
      },
      {
        "en": "Assignment Rule",
        "fr": "Assignment Rule"
      },
      {
        "en": "Duplicate Rule",
        "fr": "Duplicate Rule"
      }
    ],
    "answer": 0,
    "explanation": {
      "en": "An Approval Process routes a record and tracks the pending approval decision.",
      "fr": "Un Approval Process route un record et suit la décision d’approbation en attente."
    },
    "distractorExplanations": {
      "en": [
        "",
        "Scheduled Path does not fit this scenario: An Approval Process routes a record and tracks the pending approval decision.",
        "Assignment Rule does not fit this scenario: An Approval Process routes a record and tracks the pending approval decision.",
        "Duplicate Rule does not fit this scenario: An Approval Process routes a record and tracks the pending approval decision."
      ],
      "fr": [
        "",
        "Scheduled Path ne convient pas à ce scénario : Un Approval Process route un record et suit la décision d’approbation en attente.",
        "Assignment Rule ne convient pas à ce scénario : Un Approval Process route un record et suit la décision d’approbation en attente.",
        "Duplicate Rule ne convient pas à ce scénario : Un Approval Process route un record et suit la décision d’approbation en attente."
      ]
    }
  },
  {
    "id": "hard4-q57",
    "domain": "automation",
    "lessonId": "lesson-08",
    "topicId": "flow-builder",
    "type": "single",
    "question": {
      "en": "A flow should run only when Status changes from Draft to Submitted, not on later edits. What should be set?",
      "fr": "Un Flow doit se lancer uniquement quand Status passe de Draft à Submitted, pas lors des modifications suivantes. Que configurer ?"
    },
    "options": [
      {
        "en": "Entry criteria and updated-to-meet-conditions behavior",
        "fr": "Critères et lancement quand les critères deviennent vrais"
      },
      {
        "en": "No entry criteria",
        "fr": "Aucun critère"
      },
      {
        "en": "Zero-offset scheduled path",
        "fr": "Scheduled Path sans délai"
      },
      {
        "en": "Formula field only",
        "fr": "Formula uniquement"
      }
    ],
    "answer": 0,
    "explanation": {
      "en": "Entry criteria plus update behavior restrict the flow to the transition into the qualifying state.",
      "fr": "Les critères et le mode de mise à jour limitent le Flow au passage vers l’état voulu."
    },
    "distractorExplanations": {
      "en": [
        "",
        "No entry criteria does not fit this scenario: Entry criteria plus update behavior restrict the flow to the transition into the qualifying state.",
        "Zero-offset scheduled path does not fit this scenario: Entry criteria plus update behavior restrict the flow to the transition into the qualifying state.",
        "Formula field only does not fit this scenario: Entry criteria plus update behavior restrict the flow to the transition into the qualifying state."
      ],
      "fr": [
        "",
        "Aucun critère ne convient pas à ce scénario : Les critères et le mode de mise à jour limitent le Flow au passage vers l’état voulu.",
        "Scheduled Path sans délai ne convient pas à ce scénario : Les critères et le mode de mise à jour limitent le Flow au passage vers l’état voulu.",
        "Formula uniquement ne convient pas à ce scénario : Les critères et le mode de mise à jour limitent le Flow au passage vers l’état voulu."
      ]
    }
  },
  {
    "id": "hard4-q58",
    "domain": "automation",
    "lessonId": "lesson-08",
    "topicId": "order-execution",
    "type": "single",
    "question": {
      "en": "Two after-save flows on one object need a defined relative order. Which setting controls this?",
      "fr": "Deux Flows after-save du même objet doivent avoir un ordre défini. Quel réglage le contrôle ?"
    },
    "options": [
      {
        "en": "Trigger Order values",
        "fr": "Valeurs Trigger Order"
      },
      {
        "en": "Label alphabetical order only",
        "fr": "Ordre alphabétique des libellés uniquement"
      },
      {
        "en": "Pause settings",
        "fr": "Réglages Pause"
      },
      {
        "en": "Page Layout",
        "fr": "Page Layout"
      }
    ],
    "answer": 0,
    "explanation": {
      "en": "Trigger Order orders same-object flows of the same trigger type within platform execution rules.",
      "fr": "Trigger Order classe les Flows du même objet et type dans les règles d’exécution Salesforce."
    },
    "distractorExplanations": {
      "en": [
        "",
        "Label alphabetical order only does not fit this scenario: Trigger Order orders same-object flows of the same trigger type within platform execution rules.",
        "Pause settings does not fit this scenario: Trigger Order orders same-object flows of the same trigger type within platform execution rules.",
        "Page Layout does not fit this scenario: Trigger Order orders same-object flows of the same trigger type within platform execution rules."
      ],
      "fr": [
        "",
        "Ordre alphabétique des libellés uniquement ne convient pas à ce scénario : Trigger Order classe les Flows du même objet et type dans les règles d’exécution Salesforce.",
        "Réglages Pause ne convient pas à ce scénario : Trigger Order classe les Flows du même objet et type dans les règles d’exécution Salesforce.",
        "Page Layout ne convient pas à ce scénario : Trigger Order classe les Flows du même objet et type dans les règles d’exécution Salesforce."
      ]
    }
  },
  {
    "id": "hard4-q59",
    "domain": "automation",
    "lessonId": "lesson-08",
    "topicId": "automation-governance",
    "type": "single",
    "question": {
      "en": "A simple rule must block saving and show an error on Amount when invalid. Which declarative tool is direct?",
      "fr": "Une règle simple doit bloquer la sauvegarde et afficher une erreur sur Amount si invalide. Quel outil déclaratif est direct ?"
    },
    "options": [
      {
        "en": "Validation Rule",
        "fr": "Validation Rule"
      },
      {
        "en": "After-save Flow",
        "fr": "Flow after-save"
      },
      {
        "en": "Scheduled Flow",
        "fr": "Flow planifié"
      },
      {
        "en": "Approval Process",
        "fr": "Approval Process"
      }
    ],
    "answer": 0,
    "explanation": {
      "en": "Validation Rules block saves when their formula evaluates true.",
      "fr": "Les Validation Rules bloquent la sauvegarde lorsque leur formule est vraie."
    },
    "distractorExplanations": {
      "en": [
        "",
        "After-save Flow does not fit this scenario: Validation Rules block saves when their formula evaluates true.",
        "Scheduled Flow does not fit this scenario: Validation Rules block saves when their formula evaluates true.",
        "Approval Process does not fit this scenario: Validation Rules block saves when their formula evaluates true."
      ],
      "fr": [
        "",
        "Flow after-save ne convient pas à ce scénario : Les Validation Rules bloquent la sauvegarde lorsque leur formule est vraie.",
        "Flow planifié ne convient pas à ce scénario : Les Validation Rules bloquent la sauvegarde lorsque leur formule est vraie.",
        "Approval Process ne convient pas à ce scénario : Les Validation Rules bloquent la sauvegarde lorsque leur formule est vraie."
      ]
    }
  },
  {
    "id": "hard4-q60",
    "domain": "agentforce",
    "lessonId": "lesson-09",
    "topicId": "trust-layer",
    "type": "multiple",
    "question": {
      "en": "A CRM-grounded agent answers for a user who cannot read a sensitive field. What must the admin verify? Choose 2.",
      "fr": "Un agent ancré au CRM répond pour un utilisateur qui ne peut pas lire un champ sensible. Que vérifier ? Choisis 2."
    },
    "options": [
      {
        "en": "Execution context and field access",
        "fr": "Contexte d’exécution et accès au champ"
      },
      {
        "en": "Grounding does not expose unauthorized data",
        "fr": "Le grounding n’expose pas de donnée non autorisée"
      },
      {
        "en": "Prompt label grants access",
        "fr": "Le libellé du prompt accorde l’accès"
      },
      {
        "en": "Use the most permissive role",
        "fr": "Utiliser le rôle le plus permissif"
      },
      {
        "en": "Remove the field from the page layout",
        "fr": "Retirer le champ de la page layout"
      }
    ],
    "answer": [
      0,
      1
    ],
    "explanation": {
      "en": "Grounded CRM retrieval must respect execution context and access controls.",
      "fr": "La récupération CRM via grounding doit respecter le contexte et les contrôles d’accès."
    },
    "distractorExplanations": {
      "en": [
        "",
        "",
        "Prompt label grants access does not fit this scenario: Grounded CRM retrieval must respect execution context and access controls.",
        "Use the most permissive role does not fit this scenario: Grounded CRM retrieval must respect execution context and access controls.",
        "A page layout only hides the field on screen; grounded retrieval depends on field access, not on layouts."
      ],
      "fr": [
        "",
        "",
        "Le libellé du prompt accorde l’accès ne convient pas à ce scénario : La récupération CRM via grounding doit respecter le contexte et les contrôles d’accès.",
        "Utiliser le rôle le plus permissif ne convient pas à ce scénario : La récupération CRM via grounding doit respecter le contexte et les contrôles d’accès.",
        "La page layout masque seulement le champ à l’écran ; le grounding dépend de l’accès au champ, pas de la mise en page."
      ]
    }
  },
  {
    "id": "hard5-q01",
    "domain": "config",
    "lessonId": "lesson-02",
    "topicId": "role-hierarchy-sharing",
    "type": "single",
    "question": {
      "en": "A sales director needs to view records owned by two peer teams but not edit them. What access design should be evaluated?",
      "fr": "Une directrice commerciale doit voir les records de deux équipes au même niveau, sans les modifier. Quelle conception d’accès évaluer ?"
    },
    "options": [
      {
        "en": "Role hierarchy alone",
        "fr": "Hiérarchie des rôles seule"
      },
      {
        "en": "Read-only sharing rules to a public group",
        "fr": "Sharing Rules en lecture vers un groupe public"
      },
      {
        "en": "Profile permission to edit all records",
        "fr": "Permission Profile de tout modifier"
      },
      {
        "en": "Change OWD to Public Read/Write",
        "fr": "Passer l’OWD en Public Read/Write"
      }
    ],
    "answer": 1,
    "explanation": {
      "en": "Sharing rules can extend record visibility to a group and grant read-only access without broadening object permissions.",
      "fr": "Les Sharing Rules peuvent ouvrir la visibilité à un groupe en lecture seule sans élargir les permissions objet."
    },
    "distractorExplanations": {
      "en": [
        "Role hierarchy alone does not fit this scenario: Sharing rules can extend record visibility to a group and grant read-only access without broadening object permissions.",
        "",
        "Profile permission to edit all records does not fit this scenario: Sharing rules can extend record visibility to a group and grant read-only access without broadening object permissions.",
        "Change OWD to Public Read/Write does not fit this scenario: Sharing rules can extend record visibility to a group and grant read-only access without broadening object permissions."
      ],
      "fr": [
        "Hiérarchie des rôles seule ne convient pas à ce scénario : Les Sharing Rules peuvent ouvrir la visibilité à un groupe en lecture seule sans élargir les permissions objet.",
        "",
        "Permission Profile de tout modifier ne convient pas à ce scénario : Les Sharing Rules peuvent ouvrir la visibilité à un groupe en lecture seule sans élargir les permissions objet.",
        "Passer l’OWD en Public Read/Write ne convient pas à ce scénario : Les Sharing Rules peuvent ouvrir la visibilité à un groupe en lecture seule sans élargir les permissions objet."
      ]
    }
  },
  {
    "id": "hard5-q02",
    "domain": "config",
    "lessonId": "lesson-02",
    "topicId": "security-layers",
    "type": "single",
    "question": {
      "en": "A user has object Read permission but cannot open a specific record because OWD is Private. Which missing layer is most likely?",
      "fr": "Un utilisateur a Read sur l’objet, mais ne peut pas ouvrir un record car l’OWD est Private. Quelle couche manque probablement ?"
    },
    "options": [
      {
        "en": "Record-level access",
        "fr": "Accès au niveau du record"
      },
      {
        "en": "Field-Level Security",
        "fr": "Field-Level Security"
      },
      {
        "en": "App visibility",
        "fr": "Visibilité de l’application"
      },
      {
        "en": "Page layout assignment",
        "fr": "Attribution du Page Layout"
      }
    ],
    "answer": 0,
    "explanation": {
      "en": "Object permission allows access to the object; sharing must grant access to the individual record.",
      "fr": "La permission objet autorise l’objet ; le partage doit autoriser l’accès au record précis."
    },
    "distractorExplanations": {
      "en": [
        "",
        "Field-Level Security does not fit this scenario: Object permission allows access to the object; sharing must grant access to the individual record.",
        "App visibility does not fit this scenario: Object permission allows access to the object; sharing must grant access to the individual record.",
        "Page layout assignment does not fit this scenario: Object permission allows access to the object; sharing must grant access to the individual record."
      ],
      "fr": [
        "",
        "Field-Level Security ne convient pas à ce scénario : La permission objet autorise l’objet ; le partage doit autoriser l’accès au record précis.",
        "Visibilité de l’application ne convient pas à ce scénario : La permission objet autorise l’objet ; le partage doit autoriser l’accès au record précis.",
        "Attribution du Page Layout ne convient pas à ce scénario : La permission objet autorise l’objet ; le partage doit autoriser l’accès au record précis."
      ]
    }
  },
  {
    "id": "hard5-q03",
    "domain": "config",
    "lessonId": "lesson-02",
    "topicId": "profiles-permissions",
    "type": "single",
    "question": {
      "en": "An admin must remove one excessive permission from a permission-set group without editing each included set. What should be evaluated?",
      "fr": "Un admin doit retirer une permission excessive d’un Permission Set Group sans modifier chaque set inclus. Que vérifier ?"
    },
    "options": [
      {
        "en": "Muting Permission Set",
        "fr": "Muting Permission Set"
      },
      {
        "en": "Role hierarchy",
        "fr": "Hiérarchie des rôles"
      },
      {
        "en": "OWD",
        "fr": "OWD"
      },
      {
        "en": "Login Hours",
        "fr": "Login Hours"
      }
    ],
    "answer": 0,
    "explanation": {
      "en": "A muting permission set can mute selected permissions within a permission-set group.",
      "fr": "Un Muting Permission Set peut neutraliser certaines permissions dans un Permission Set Group."
    },
    "distractorExplanations": {
      "en": [
        "",
        "Role hierarchy does not fit this scenario: A muting permission set can mute selected permissions within a permission-set group.",
        "OWD does not fit this scenario: A muting permission set can mute selected permissions within a permission-set group.",
        "Login Hours does not fit this scenario: A muting permission set can mute selected permissions within a permission-set group."
      ],
      "fr": [
        "",
        "Hiérarchie des rôles ne convient pas à ce scénario : Un Muting Permission Set peut neutraliser certaines permissions dans un Permission Set Group.",
        "OWD ne convient pas à ce scénario : Un Muting Permission Set peut neutraliser certaines permissions dans un Permission Set Group.",
        "Login Hours ne convient pas à ce scénario : Un Muting Permission Set peut neutraliser certaines permissions dans un Permission Set Group."
      ]
    }
  },
  {
    "id": "hard5-q04",
    "domain": "config",
    "lessonId": "lesson-02",
    "topicId": "user-management",
    "type": "single",
    "question": {
      "en": "A temporary worker needs access until a known end date. The admin wants one place to revoke the extra access. What is the cleanest approach?",
      "fr": "Un intérimaire a besoin d’un accès jusqu’à une date définie. L’admin veut un seul endroit pour retirer ce supplément. Quelle approche est la plus propre ?"
    },
    "options": [
      {
        "en": "Assign a dedicated Permission Set and remove it later",
        "fr": "Attribuer un Permission Set dédié puis le retirer"
      },
      {
        "en": "Change the user’s Profile permanently",
        "fr": "Changer définitivement le Profile"
      },
      {
        "en": "Make OWD more restrictive",
        "fr": "Rendre l’OWD plus restrictif"
      },
      {
        "en": "Create a new role",
        "fr": "Créer un nouveau Role"
      }
    ],
    "answer": 0,
    "explanation": {
      "en": "A dedicated Permission Set isolates additional access and can be unassigned at the end date.",
      "fr": "Un Permission Set dédié isole l’accès supplémentaire et peut être retiré à la date prévue."
    },
    "distractorExplanations": {
      "en": [
        "",
        "Change the user’s Profile permanently does not fit this scenario: A dedicated Permission Set isolates additional access and can be unassigned at the end date.",
        "Make OWD more restrictive does not fit this scenario: A dedicated Permission Set isolates additional access and can be unassigned at the end date.",
        "Create a new role does not fit this scenario: A dedicated Permission Set isolates additional access and can be unassigned at the end date."
      ],
      "fr": [
        "",
        "Changer définitivement le Profile ne convient pas à ce scénario : Un Permission Set dédié isole l’accès supplémentaire et peut être retiré à la date prévue.",
        "Rendre l’OWD plus restrictif ne convient pas à ce scénario : Un Permission Set dédié isole l’accès supplémentaire et peut être retiré à la date prévue.",
        "Créer un nouveau Role ne convient pas à ce scénario : Un Permission Set dédié isole l’accès supplémentaire et peut être retiré à la date prévue."
      ]
    }
  },
  {
    "id": "hard5-q05",
    "domain": "config",
    "lessonId": "lesson-02",
    "topicId": "login-security",
    "type": "single",
    "question": {
      "en": "A trusted office has a fixed public IP; logins from outside must face stricter verification. Which control should be reviewed?",
      "fr": "Le bureau a une IP publique fixe ; les connexions externes doivent subir une vérification renforcée. Quel contrôle vérifier ?"
    },
    "options": [
      {
        "en": "Login IP ranges and identity verification settings",
        "fr": "Plages IP de connexion et vérification d’identité"
      },
      {
        "en": "Fiscal year",
        "fr": "Exercice fiscal"
      },
      {
        "en": "Record types",
        "fr": "Record Types"
      },
      {
        "en": "Case assignment",
        "fr": "Attribution des Cases"
      }
    ],
    "answer": 0,
    "explanation": {
      "en": "IP ranges and identity verification policies affect login risk and verification requirements.",
      "fr": "Les plages IP et politiques de vérification influencent le risque et les contrôles de connexion."
    },
    "distractorExplanations": {
      "en": [
        "",
        "Fiscal year does not fit this scenario: IP ranges and identity verification policies affect login risk and verification requirements.",
        "Record types does not fit this scenario: IP ranges and identity verification policies affect login risk and verification requirements.",
        "Case assignment does not fit this scenario: IP ranges and identity verification policies affect login risk and verification requirements."
      ],
      "fr": [
        "",
        "Exercice fiscal ne convient pas à ce scénario : Les plages IP et politiques de vérification influencent le risque et les contrôles de connexion.",
        "Record Types ne convient pas à ce scénario : Les plages IP et politiques de vérification influencent le risque et les contrôles de connexion.",
        "Attribution des Cases ne convient pas à ce scénario : Les plages IP et politiques de vérification influencent le risque et les contrôles de connexion."
      ]
    }
  },
  {
    "id": "hard5-q06",
    "domain": "config",
    "lessonId": "lesson-02",
    "topicId": "locale-currency-fiscal",
    "type": "single",
    "question": {
      "en": "A French user needs dates displayed day/month/year, but the org’s corporate reporting currency must remain USD. What should change?",
      "fr": "Un utilisateur français veut le format jour/mois/année, mais la Corporate Currency de reporting doit rester USD. Que modifier ?"
    },
    "options": [
      {
        "en": "User locale only",
        "fr": "Locale utilisateur uniquement"
      },
      {
        "en": "Corporate Currency",
        "fr": "Corporate Currency"
      },
      {
        "en": "Fiscal year start month",
        "fr": "Mois de début de l’exercice"
      },
      {
        "en": "OWD",
        "fr": "OWD"
      }
    ],
    "answer": 0,
    "explanation": {
      "en": "The user locale affects regional display formats without changing corporate currency.",
      "fr": "Le locale utilisateur modifie les formats régionaux sans changer la devise de reporting."
    },
    "distractorExplanations": {
      "en": [
        "",
        "Corporate Currency does not fit this scenario: The user locale affects regional display formats without changing corporate currency.",
        "Fiscal year start month does not fit this scenario: The user locale affects regional display formats without changing corporate currency.",
        "OWD does not fit this scenario: The user locale affects regional display formats without changing corporate currency."
      ],
      "fr": [
        "",
        "Corporate Currency ne convient pas à ce scénario : Le locale utilisateur modifie les formats régionaux sans changer la devise de reporting.",
        "Mois de début de l’exercice ne convient pas à ce scénario : Le locale utilisateur modifie les formats régionaux sans changer la devise de reporting.",
        "OWD ne convient pas à ce scénario : Le locale utilisateur modifie les formats régionaux sans changer la devise de reporting."
      ]
    }
  },
  {
    "id": "hard5-q07",
    "domain": "config",
    "lessonId": "lesson-02",
    "topicId": "sandboxes",
    "type": "single",
    "question": {
      "en": "A release team needs a near-production copy including data for final regression testing. Which sandbox type is designed for a full copy?",
      "fr": "Une équipe de release veut une copie proche de la production, avec les données, pour la recette finale. Quel sandbox fournit une copie complète ?"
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
        "en": "Full",
        "fr": "Full"
      },
      {
        "en": "Scratch org",
        "fr": "Scratch org"
      }
    ],
    "answer": 2,
    "explanation": {
      "en": "A Full sandbox copies production metadata and data for comprehensive testing.",
      "fr": "Un Full sandbox copie les métadonnées et données de production pour des tests complets."
    },
    "distractorExplanations": {
      "en": [
        "Developer does not fit this scenario: A Full sandbox copies production metadata and data for comprehensive testing.",
        "Partial Copy does not fit this scenario: A Full sandbox copies production metadata and data for comprehensive testing.",
        "",
        "Scratch org does not fit this scenario: A Full sandbox copies production metadata and data for comprehensive testing."
      ],
      "fr": [
        "Developer ne convient pas à ce scénario : Un Full sandbox copie les métadonnées et données de production pour des tests complets.",
        "Partial Copy ne convient pas à ce scénario : Un Full sandbox copie les métadonnées et données de production pour des tests complets.",
        "",
        "Scratch org ne convient pas à ce scénario : Un Full sandbox copie les métadonnées et données de production pour des tests complets."
      ]
    }
  },
  {
    "id": "hard5-q08",
    "domain": "config",
    "lessonId": "lesson-02",
    "topicId": "company-settings",
    "type": "single",
    "question": {
      "en": "A company changes its default language for future users, but existing users can keep personal preferences. Which org setting is relevant?",
      "fr": "L’entreprise change la langue par défaut des futurs utilisateurs, mais les utilisateurs existants gardent leurs préférences. Quel réglage d’org vérifier ?"
    },
    "options": [
      {
        "en": "Default Language in Company Information",
        "fr": "Default Language dans Company Information"
      },
      {
        "en": "User Time Zone only",
        "fr": "Time Zone utilisateur uniquement"
      },
      {
        "en": "Corporate Currency",
        "fr": "Corporate Currency"
      },
      {
        "en": "Role hierarchy",
        "fr": "Hiérarchie des rôles"
      }
    ],
    "answer": 0,
    "explanation": {
      "en": "Company Information defines org-level defaults; users may have their own settings.",
      "fr": "Company Information définit les valeurs par défaut de l’org ; les utilisateurs gardent leurs réglages personnels."
    },
    "distractorExplanations": {
      "en": [
        "",
        "User Time Zone only does not fit this scenario: Company Information defines org-level defaults; users may have their own settings.",
        "Corporate Currency does not fit this scenario: Company Information defines org-level defaults; users may have their own settings.",
        "Role hierarchy does not fit this scenario: Company Information defines org-level defaults; users may have their own settings."
      ],
      "fr": [
        "",
        "Time Zone utilisateur uniquement ne convient pas à ce scénario : Company Information définit les valeurs par défaut de l’org ; les utilisateurs gardent leurs réglages personnels.",
        "Corporate Currency ne convient pas à ce scénario : Company Information définit les valeurs par défaut de l’org ; les utilisateurs gardent leurs réglages personnels.",
        "Hiérarchie des rôles ne convient pas à ce scénario : Company Information définit les valeurs par défaut de l’org ; les utilisateurs gardent leurs réglages personnels."
      ]
    }
  },
  {
    "id": "hard5-q09",
    "domain": "config",
    "lessonId": "lesson-02",
    "topicId": "licenses",
    "type": "single",
    "question": {
      "en": "A new user cannot use a feature even after receiving its Permission Set; the feature requires a separate entitlement. What should the admin verify?",
      "fr": "Un nouvel utilisateur ne peut pas utiliser une fonctionnalité malgré son Permission Set ; elle exige un entitlement distinct. Que vérifier ?"
    },
    "options": [
      {
        "en": "Assigned license or Permission Set License",
        "fr": "Licence ou Permission Set License attribuée"
      },
      {
        "en": "Report folder access",
        "fr": "Accès au dossier de rapports"
      },
      {
        "en": "Campaign Influence",
        "fr": "Campaign Influence"
      },
      {
        "en": "Compact Layout",
        "fr": "Compact Layout"
      }
    ],
    "answer": 0,
    "explanation": {
      "en": "Permission assignments cannot grant an entitlement that the user’s licenses do not provide.",
      "fr": "Les permissions ne peuvent pas fournir un entitlement absent des licences utilisateur."
    },
    "distractorExplanations": {
      "en": [
        "",
        "Report folder access does not fit this scenario: Permission assignments cannot grant an entitlement that the user’s licenses do not provide.",
        "Campaign Influence does not fit this scenario: Permission assignments cannot grant an entitlement that the user’s licenses do not provide.",
        "Compact Layout does not fit this scenario: Permission assignments cannot grant an entitlement that the user’s licenses do not provide."
      ],
      "fr": [
        "",
        "Accès au dossier de rapports ne convient pas à ce scénario : Les permissions ne peuvent pas fournir un entitlement absent des licences utilisateur.",
        "Campaign Influence ne convient pas à ce scénario : Les permissions ne peuvent pas fournir un entitlement absent des licences utilisateur.",
        "Compact Layout ne convient pas à ce scénario : Les permissions ne peuvent pas fournir un entitlement absent des licences utilisateur."
      ]
    }
  },
  {
    "id": "hard5-q10",
    "domain": "objects",
    "lessonId": "lesson-03",
    "topicId": "record-types-processes",
    "type": "multiple",
    "question": {
      "en": "Two Case teams need different status choices and support paths, but records remain the same business object. Which combination? Choose 2.",
      "fr": "Deux équipes Case veulent des statuts et processus de support distincts, tout en gardant le même objet métier. Quelle combinaison ? Choisis 2 réponses."
    },
    "options": [
      {
        "en": "Record Types",
        "fr": "Record Types"
      },
      {
        "en": "Case Business Processes",
        "fr": "Case Business Processes"
      },
      {
        "en": "Separate Case objects",
        "fr": "Objets Case séparés"
      },
      {
        "en": "Separate OWD per status",
        "fr": "OWD distinct selon le statut"
      },
      {
        "en": "A separate support queue per team",
        "fr": "Une queue de support par équipe"
      }
    ],
    "answer": [
      0,
      1
    ],
    "explanation": {
      "en": "Record Types can select the relevant Business Process and page layout for the user’s workflow.",
      "fr": "Les Record Types sélectionnent le Business Process et le Page Layout adaptés au workflow."
    },
    "distractorExplanations": {
      "en": [
        "",
        "",
        "Separate Case objects does not fit this scenario: Record Types can select the relevant Business Process and page layout for the user’s workflow.",
        "Separate OWD per status does not fit this scenario: Record Types can select the relevant Business Process and page layout for the user’s workflow.",
        "A queue shares ownership of work; it does not change the status values available to a team."
      ],
      "fr": [
        "",
        "",
        "Objets Case séparés ne convient pas à ce scénario : Les Record Types sélectionnent le Business Process et le Page Layout adaptés au workflow.",
        "OWD distinct selon le statut ne convient pas à ce scénario : Les Record Types sélectionnent le Business Process et le Page Layout adaptés au workflow.",
        "Une queue partage la propriété du travail ; elle ne change pas les valeurs de statut proposées à une équipe."
      ]
    }
  },
  {
    "id": "hard5-q11",
    "domain": "objects",
    "lessonId": "lesson-03",
    "topicId": "record-types-processes",
    "type": "single",
    "question": {
      "en": "A sales profile sees the wrong page layout for a specific record type. Where should the admin correct the mapping?",
      "fr": "Un Profile Sales voit le mauvais Page Layout pour un Record Type. Où corriger l’association ?"
    },
    "options": [
      {
        "en": "Profile and Record Type page-layout assignment",
        "fr": "Attribution Page Layout par Profile et Record Type"
      },
      {
        "en": "OWD setting",
        "fr": "Réglage OWD"
      },
      {
        "en": "Validation Rule",
        "fr": "Validation Rule"
      },
      {
        "en": "Campaign influence settings",
        "fr": "Réglages Campaign Influence"
      }
    ],
    "answer": 0,
    "explanation": {
      "en": "Page layouts are assigned by profile and record type combination.",
      "fr": "Les Page Layouts sont attribués par combinaison Profile et Record Type."
    },
    "distractorExplanations": {
      "en": [
        "",
        "OWD setting does not fit this scenario: Page layouts are assigned by profile and record type combination.",
        "Validation Rule does not fit this scenario: Page layouts are assigned by profile and record type combination.",
        "Campaign influence settings does not fit this scenario: Page layouts are assigned by profile and record type combination."
      ],
      "fr": [
        "",
        "Réglage OWD ne convient pas à ce scénario : Les Page Layouts sont attribués par combinaison Profile et Record Type.",
        "Validation Rule ne convient pas à ce scénario : Les Page Layouts sont attribués par combinaison Profile et Record Type.",
        "Réglages Campaign Influence ne convient pas à ce scénario : Les Page Layouts sont attribués par combinaison Profile et Record Type."
      ]
    }
  },
  {
    "id": "hard5-q12",
    "domain": "objects",
    "lessonId": "lesson-03",
    "topicId": "fields-data-types",
    "type": "single",
    "question": {
      "en": "Users must enter a date only when Stage = Closed Won; if entered, it cannot be earlier than Close Date. Which control enforces the condition at save?",
      "fr": "Les utilisateurs doivent saisir une date si Stage = Closed Won ; elle ne peut pas précéder Close Date. Quel contrôle impose cette règle à la sauvegarde ?"
    },
    "options": [
      {
        "en": "Validation Rule",
        "fr": "Validation Rule"
      },
      {
        "en": "Compact Layout",
        "fr": "Compact Layout"
      },
      {
        "en": "Roll-Up Summary",
        "fr": "Roll-Up Summary"
      },
      {
        "en": "Path guidance only",
        "fr": "Path uniquement"
      }
    ],
    "answer": 0,
    "explanation": {
      "en": "A Validation Rule can enforce conditional requirements and block invalid saves.",
      "fr": "Une Validation Rule peut imposer une condition et bloquer les sauvegardes invalides."
    },
    "distractorExplanations": {
      "en": [
        "",
        "Compact Layout does not fit this scenario: A Validation Rule can enforce conditional requirements and block invalid saves.",
        "Roll-Up Summary does not fit this scenario: A Validation Rule can enforce conditional requirements and block invalid saves.",
        "Path guidance only does not fit this scenario: A Validation Rule can enforce conditional requirements and block invalid saves."
      ],
      "fr": [
        "",
        "Compact Layout ne convient pas à ce scénario : Une Validation Rule peut imposer une condition et bloquer les sauvegardes invalides.",
        "Roll-Up Summary ne convient pas à ce scénario : Une Validation Rule peut imposer une condition et bloquer les sauvegardes invalides.",
        "Path uniquement ne convient pas à ce scénario : Une Validation Rule peut imposer une condition et bloquer les sauvegardes invalides."
      ]
    }
  },
  {
    "id": "hard5-q13",
    "domain": "objects",
    "lessonId": "lesson-03",
    "topicId": "fields-data-types",
    "type": "single",
    "question": {
      "en": "A dependent picklist should show only values allowed by a controlling field. Which setup is required?",
      "fr": "Une picklist dépendante doit afficher uniquement les valeurs permises par le champ contrôlant. Quel réglage faut-il ?"
    },
    "options": [
      {
        "en": "Field dependency mapping",
        "fr": "Mapping de dépendance de champs"
      },
      {
        "en": "Global value set only",
        "fr": "Global Value Set uniquement"
      },
      {
        "en": "Sharing rule",
        "fr": "Sharing Rule"
      },
      {
        "en": "Record owner queue",
        "fr": "Queue propriétaire"
      }
    ],
    "answer": 0,
    "explanation": {
      "en": "Field dependencies map allowed dependent values to each controlling value.",
      "fr": "Les dépendances associent les valeurs dépendantes permises à chaque valeur contrôlante."
    },
    "distractorExplanations": {
      "en": [
        "",
        "Global value set only does not fit this scenario: Field dependencies map allowed dependent values to each controlling value.",
        "Sharing rule does not fit this scenario: Field dependencies map allowed dependent values to each controlling value.",
        "Record owner queue does not fit this scenario: Field dependencies map allowed dependent values to each controlling value."
      ],
      "fr": [
        "",
        "Global Value Set uniquement ne convient pas à ce scénario : Les dépendances associent les valeurs dépendantes permises à chaque valeur contrôlante.",
        "Sharing Rule ne convient pas à ce scénario : Les dépendances associent les valeurs dépendantes permises à chaque valeur contrôlante.",
        "Queue propriétaire ne convient pas à ce scénario : Les dépendances associent les valeurs dépendantes permises à chaque valeur contrôlante."
      ]
    }
  },
  {
    "id": "hard5-q14",
    "domain": "objects",
    "lessonId": "lesson-03",
    "topicId": "object-relationships",
    "type": "single",
    "question": {
      "en": "A child record needs its own owner and independent sharing, but must reference a parent. Which relationship fits?",
      "fr": "Un record enfant doit avoir son propre propriétaire et son partage indépendant, tout en référençant un parent. Quelle relation convient ?"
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
        "en": "Roll-Up Summary",
        "fr": "Roll-Up Summary"
      },
      {
        "en": "Record Type",
        "fr": "Record Type"
      }
    ],
    "answer": 0,
    "explanation": {
      "en": "Lookup records retain independent ownership and sharing.",
      "fr": "Les records Lookup gardent un propriétaire et un partage indépendants."
    },
    "distractorExplanations": {
      "en": [
        "",
        "Master-Detail does not fit this scenario: Lookup records retain independent ownership and sharing.",
        "Roll-Up Summary does not fit this scenario: Lookup records retain independent ownership and sharing.",
        "Record Type does not fit this scenario: Lookup records retain independent ownership and sharing."
      ],
      "fr": [
        "",
        "Master-Detail ne convient pas à ce scénario : Les records Lookup gardent un propriétaire et un partage indépendants.",
        "Roll-Up Summary ne convient pas à ce scénario : Les records Lookup gardent un propriétaire et un partage indépendants.",
        "Record Type ne convient pas à ce scénario : Les records Lookup gardent un propriétaire et un partage indépendants."
      ]
    }
  },
  {
    "id": "hard5-q15",
    "domain": "objects",
    "lessonId": "lesson-03",
    "topicId": "object-relationships",
    "type": "single",
    "question": {
      "en": "A company wants to aggregate child values, but the child uses a Lookup relationship. What should the admin recognize?",
      "fr": "L’entreprise veut agréger les valeurs enfant, mais la relation est une Lookup. Que doit reconnaître l’admin ?"
    },
    "options": [
      {
        "en": "Native Roll-Up Summary requires a supported Master-Detail relationship",
        "fr": "Le Roll-Up Summary natif exige une relation Master-Detail prise en charge"
      },
      {
        "en": "A Compact Layout aggregates values",
        "fr": "Un Compact Layout agrège les valeurs"
      },
      {
        "en": "OWD enables rollups",
        "fr": "L’OWD active les rollups"
      },
      {
        "en": "Record Types calculate totals",
        "fr": "Les Record Types calculent les totaux"
      }
    ],
    "answer": 0,
    "explanation": {
      "en": "Native Roll-Up Summary fields depend on supported master-detail relationships; a lookup needs another solution.",
      "fr": "Les Roll-Up Summary natifs dépendent des relations Master-Detail prises en charge ; une Lookup demande une autre solution."
    },
    "distractorExplanations": {
      "en": [
        "",
        "A Compact Layout aggregates values does not fit this scenario: Native Roll-Up Summary fields depend on supported master-detail relationships; a lookup needs another solution.",
        "OWD enables rollups does not fit this scenario: Native Roll-Up Summary fields depend on supported master-detail relationships; a lookup needs another solution.",
        "Record Types calculate totals does not fit this scenario: Native Roll-Up Summary fields depend on supported master-detail relationships; a lookup needs another solution."
      ],
      "fr": [
        "",
        "Un Compact Layout agrège les valeurs ne convient pas à ce scénario : Les Roll-Up Summary natifs dépendent des relations Master-Detail prises en charge ; une Lookup demande une autre solution.",
        "L’OWD active les rollups ne convient pas à ce scénario : Les Roll-Up Summary natifs dépendent des relations Master-Detail prises en charge ; une Lookup demande une autre solution.",
        "Les Record Types calculent les totaux ne convient pas à ce scénario : Les Roll-Up Summary natifs dépendent des relations Master-Detail prises en charge ; une Lookup demande une autre solution."
      ]
    }
  },
  {
    "id": "hard5-q16",
    "domain": "objects",
    "lessonId": "lesson-03",
    "topicId": "page-layouts",
    "type": "single",
    "question": {
      "en": "A field should appear in the highlights area at the top of a record, not control the full edit form. What should be adjusted?",
      "fr": "Un champ doit apparaître dans la zone Highlights en haut du record, sans modifier tout le formulaire d’édition. Que modifier ?"
    },
    "options": [
      {
        "en": "Compact Layout",
        "fr": "Compact Layout"
      },
      {
        "en": "Page Layout only",
        "fr": "Page Layout uniquement"
      },
      {
        "en": "Record Type process",
        "fr": "Business Process du Record Type"
      },
      {
        "en": "Sharing rule",
        "fr": "Sharing Rule"
      }
    ],
    "answer": 0,
    "explanation": {
      "en": "Compact Layout determines key fields shown in the record highlights area.",
      "fr": "Le Compact Layout définit les champs clés de la zone Highlights du record."
    },
    "distractorExplanations": {
      "en": [
        "",
        "Page Layout only does not fit this scenario: Compact Layout determines key fields shown in the record highlights area.",
        "Record Type process does not fit this scenario: Compact Layout determines key fields shown in the record highlights area.",
        "Sharing rule does not fit this scenario: Compact Layout determines key fields shown in the record highlights area."
      ],
      "fr": [
        "",
        "Page Layout uniquement ne convient pas à ce scénario : Le Compact Layout définit les champs clés de la zone Highlights du record.",
        "Business Process du Record Type ne convient pas à ce scénario : Le Compact Layout définit les champs clés de la zone Highlights du record.",
        "Sharing Rule ne convient pas à ce scénario : Le Compact Layout définit les champs clés de la zone Highlights du record."
      ]
    }
  },
  {
    "id": "hard5-q17",
    "domain": "objects",
    "lessonId": "lesson-03",
    "topicId": "lightning-app-builder",
    "type": "single",
    "question": {
      "en": "A record page should hide a section for users in one department while showing it to another. Which configuration is most direct?",
      "fr": "Une page record doit masquer une section à un service et l’afficher à un autre. Quelle configuration est la plus directe ?"
    },
    "options": [
      {
        "en": "Component visibility filters using user criteria",
        "fr": "Filtres de visibilité de composant selon l’utilisateur"
      },
      {
        "en": "OWD",
        "fr": "OWD"
      },
      {
        "en": "Duplicate Rule",
        "fr": "Duplicate Rule"
      },
      {
        "en": "Flow record-triggered",
        "fr": "Flow record-triggered"
      }
    ],
    "answer": 0,
    "explanation": {
      "en": "Visibility filters can conditionally display page components using user attributes.",
      "fr": "Les filtres de visibilité peuvent afficher les composants selon les attributs utilisateur."
    },
    "distractorExplanations": {
      "en": [
        "",
        "OWD does not fit this scenario: Visibility filters can conditionally display page components using user attributes.",
        "Duplicate Rule does not fit this scenario: Visibility filters can conditionally display page components using user attributes.",
        "Flow record-triggered does not fit this scenario: Visibility filters can conditionally display page components using user attributes."
      ],
      "fr": [
        "",
        "OWD ne convient pas à ce scénario : Les filtres de visibilité peuvent afficher les composants selon les attributs utilisateur.",
        "Duplicate Rule ne convient pas à ce scénario : Les filtres de visibilité peuvent afficher les composants selon les attributs utilisateur.",
        "Flow record-triggered ne convient pas à ce scénario : Les filtres de visibilité peuvent afficher les composants selon les attributs utilisateur."
      ]
    }
  },
  {
    "id": "hard5-q18",
    "domain": "objects",
    "lessonId": "lesson-03",
    "topicId": "schema-builder",
    "type": "single",
    "question": {
      "en": "An admin needs a quick visual check of a custom object’s fields and relationships before designing a report. Which tool?",
      "fr": "Un admin veut vérifier visuellement champs et relations d’un objet custom avant de concevoir un rapport. Quel outil ?"
    },
    "options": [
      {
        "en": "Schema Builder",
        "fr": "Schema Builder"
      },
      {
        "en": "Data Loader",
        "fr": "Data Loader"
      },
      {
        "en": "Path",
        "fr": "Path"
      },
      {
        "en": "Chatter",
        "fr": "Chatter"
      }
    ],
    "answer": 0,
    "explanation": {
      "en": "Schema Builder visualizes object structure and relationships.",
      "fr": "Schema Builder visualise la structure des objets et leurs relations."
    },
    "distractorExplanations": {
      "en": [
        "",
        "Data Loader does not fit this scenario: Schema Builder visualizes object structure and relationships.",
        "Path does not fit this scenario: Schema Builder visualizes object structure and relationships.",
        "Chatter does not fit this scenario: Schema Builder visualizes object structure and relationships."
      ],
      "fr": [
        "",
        "Data Loader ne convient pas à ce scénario : Schema Builder visualise la structure des objets et leurs relations.",
        "Path ne convient pas à ce scénario : Schema Builder visualise la structure des objets et leurs relations.",
        "Chatter ne convient pas à ce scénario : Schema Builder visualise la structure des objets et leurs relations."
      ]
    }
  },
  {
    "id": "hard5-q19",
    "domain": "sales",
    "lessonId": "lesson-04",
    "topicId": "lead-management",
    "type": "single",
    "question": {
      "en": "A Lead must enter a review queue when Industry = Healthcare, then be reassigned manually after qualification. What routes it initially?",
      "fr": "Un Lead doit arriver dans une queue de contrôle si Industry = Healthcare, puis être réattribué après qualification. Qu’est-ce qui le route initialement ?"
    },
    "options": [
      {
        "en": "Lead Assignment Rule",
        "fr": "Lead Assignment Rule"
      },
      {
        "en": "Opportunity Splits",
        "fr": "Opportunity Splits"
      },
      {
        "en": "Case escalation",
        "fr": "Escalation de Case"
      },
      {
        "en": "Campaign Influence",
        "fr": "Campaign Influence"
      }
    ],
    "answer": 0,
    "explanation": {
      "en": "Lead Assignment Rules route new Leads to owners or queues based on criteria.",
      "fr": "Lead Assignment Rules route les nouveaux Leads vers un propriétaire ou une queue selon des critères."
    },
    "distractorExplanations": {
      "en": [
        "",
        "Opportunity Splits does not fit this scenario: Lead Assignment Rules route new Leads to owners or queues based on criteria.",
        "Case escalation does not fit this scenario: Lead Assignment Rules route new Leads to owners or queues based on criteria.",
        "Campaign Influence does not fit this scenario: Lead Assignment Rules route new Leads to owners or queues based on criteria."
      ],
      "fr": [
        "",
        "Opportunity Splits ne convient pas à ce scénario : Lead Assignment Rules route les nouveaux Leads vers un propriétaire ou une queue selon des critères.",
        "Escalation de Case ne convient pas à ce scénario : Lead Assignment Rules route les nouveaux Leads vers un propriétaire ou une queue selon des critères.",
        "Campaign Influence ne convient pas à ce scénario : Lead Assignment Rules route les nouveaux Leads vers un propriétaire ou une queue selon des critères."
      ]
    }
  },
  {
    "id": "hard5-q20",
    "domain": "sales",
    "lessonId": "lesson-04",
    "topicId": "campaign-management",
    "type": "single",
    "question": {
      "en": "Marketing measures responses by campaign and needs a campaign member record for each prospect. Which relationship is central?",
      "fr": "Marketing mesure les réponses par campagne et veut un membre pour chaque prospect. Quelle relation est centrale ?"
    },
    "options": [
      {
        "en": "Campaign Member linking a Lead or Contact to a Campaign",
        "fr": "Campaign Member reliant Lead ou Contact à Campaign"
      },
      {
        "en": "Opportunity Split",
        "fr": "Opportunity Split"
      },
      {
        "en": "Case Contact Role",
        "fr": "Case Contact Role"
      },
      {
        "en": "Queue membership",
        "fr": "Membre de queue"
      }
    ],
    "answer": 0,
    "explanation": {
      "en": "Campaign Members associate Leads or Contacts with a Campaign and track their status.",
      "fr": "Campaign Member associe Leads ou Contacts à une Campaign et suit leur statut."
    },
    "distractorExplanations": {
      "en": [
        "",
        "Opportunity Split does not fit this scenario: Campaign Members associate Leads or Contacts with a Campaign and track their status.",
        "Case Contact Role does not fit this scenario: Campaign Members associate Leads or Contacts with a Campaign and track their status.",
        "Queue membership does not fit this scenario: Campaign Members associate Leads or Contacts with a Campaign and track their status."
      ],
      "fr": [
        "",
        "Opportunity Split ne convient pas à ce scénario : Campaign Member associe Leads ou Contacts à une Campaign et suit leur statut.",
        "Case Contact Role ne convient pas à ce scénario : Campaign Member associe Leads ou Contacts à une Campaign et suit leur statut.",
        "Membre de queue ne convient pas à ce scénario : Campaign Member associe Leads ou Contacts à une Campaign et suit leur statut."
      ]
    }
  },
  {
    "id": "hard5-q21",
    "domain": "sales",
    "lessonId": "lesson-04",
    "topicId": "opportunity-management",
    "type": "single",
    "question": {
      "en": "A won Opportunity must give quota credit to several sellers by percentage. Which feature records the split?",
      "fr": "Une Opportunity gagnée doit créditer plusieurs vendeurs en pourcentage. Quelle fonctionnalité enregistre la répartition ?"
    },
    "options": [
      {
        "en": "Opportunity Splits",
        "fr": "Opportunity Splits"
      },
      {
        "en": "Campaign Influence",
        "fr": "Campaign Influence"
      },
      {
        "en": "Account sharing",
        "fr": "Partage Account"
      },
      {
        "en": "Case Teams",
        "fr": "Case Teams"
      }
    ],
    "answer": 0,
    "explanation": {
      "en": "Opportunity Splits distribute revenue or overlay credit among team members.",
      "fr": "Opportunity Splits répartit le revenu ou crédit overlay entre membres."
    },
    "distractorExplanations": {
      "en": [
        "",
        "Campaign Influence does not fit this scenario: Opportunity Splits distribute revenue or overlay credit among team members.",
        "Account sharing does not fit this scenario: Opportunity Splits distribute revenue or overlay credit among team members.",
        "Case Teams does not fit this scenario: Opportunity Splits distribute revenue or overlay credit among team members."
      ],
      "fr": [
        "",
        "Campaign Influence ne convient pas à ce scénario : Opportunity Splits répartit le revenu ou crédit overlay entre membres.",
        "Partage Account ne convient pas à ce scénario : Opportunity Splits répartit le revenu ou crédit overlay entre membres.",
        "Case Teams ne convient pas à ce scénario : Opportunity Splits répartit le revenu ou crédit overlay entre membres."
      ]
    }
  },
  {
    "id": "hard5-q22",
    "domain": "sales",
    "lessonId": "lesson-04",
    "topicId": "sales-productivity",
    "type": "single",
    "question": {
      "en": "New reps forget required information at each sales stage. The company wants on-record guidance and key fields. Which feature?",
      "fr": "Les nouveaux commerciaux oublient des informations à chaque étape. L’entreprise veut conseils et champs clés sur le record. Quelle fonctionnalité ?"
    },
    "options": [
      {
        "en": "Path",
        "fr": "Path"
      },
      {
        "en": "Kanban list view",
        "fr": "List View Kanban"
      },
      {
        "en": "Forecast category",
        "fr": "Forecast Category"
      },
      {
        "en": "Quote sync",
        "fr": "Quote Sync"
      }
    ],
    "answer": 0,
    "explanation": {
      "en": "Path guides users through stages with key fields and guidance.",
      "fr": "Path guide l’utilisateur dans les étapes avec champs clés et conseils."
    },
    "distractorExplanations": {
      "en": [
        "",
        "Kanban list view does not fit this scenario: Path guides users through stages with key fields and guidance.",
        "Forecast category does not fit this scenario: Path guides users through stages with key fields and guidance.",
        "Quote sync does not fit this scenario: Path guides users through stages with key fields and guidance."
      ],
      "fr": [
        "",
        "List View Kanban ne convient pas à ce scénario : Path guide l’utilisateur dans les étapes avec champs clés et conseils.",
        "Forecast Category ne convient pas à ce scénario : Path guide l’utilisateur dans les étapes avec champs clés et conseils.",
        "Quote Sync ne convient pas à ce scénario : Path guide l’utilisateur dans les étapes avec champs clés et conseils."
      ]
    }
  },
  {
    "id": "hard5-q23",
    "domain": "sales",
    "lessonId": "lesson-04",
    "topicId": "sales-productivity",
    "type": "single",
    "question": {
      "en": "A forecast owner wants to adjust a subordinate’s forecast while preserving opportunity records. Which workspace is designed for forecast review?",
      "fr": "Un manager veut ajuster la prévision d’un subordonné sans modifier les records Opportunity. Quel espace est prévu ?"
    },
    "options": [
      {
        "en": "Collaborative Forecasts",
        "fr": "Collaborative Forecasts"
      },
      {
        "en": "Campaign Influence",
        "fr": "Campaign Influence"
      },
      {
        "en": "Lead queue",
        "fr": "Lead Queue"
      },
      {
        "en": "Report subscription",
        "fr": "Subscription de rapport"
      }
    ],
    "answer": 0,
    "explanation": {
      "en": "Collaborative Forecasts supports forecast review and adjustments in the hierarchy.",
      "fr": "Collaborative Forecasts permet de consulter et ajuster les prévisions dans la hiérarchie."
    },
    "distractorExplanations": {
      "en": [
        "",
        "Campaign Influence does not fit this scenario: Collaborative Forecasts supports forecast review and adjustments in the hierarchy.",
        "Lead queue does not fit this scenario: Collaborative Forecasts supports forecast review and adjustments in the hierarchy.",
        "Report subscription does not fit this scenario: Collaborative Forecasts supports forecast review and adjustments in the hierarchy."
      ],
      "fr": [
        "",
        "Campaign Influence ne convient pas à ce scénario : Collaborative Forecasts permet de consulter et ajuster les prévisions dans la hiérarchie.",
        "Lead Queue ne convient pas à ce scénario : Collaborative Forecasts permet de consulter et ajuster les prévisions dans la hiérarchie.",
        "Subscription de rapport ne convient pas à ce scénario : Collaborative Forecasts permet de consulter et ajuster les prévisions dans la hiérarchie."
      ]
    }
  },
  {
    "id": "hard5-q24",
    "domain": "sales",
    "lessonId": "lesson-04",
    "topicId": "campaign-management",
    "type": "single",
    "question": {
      "en": "Several campaigns influenced a deal, but only the primary campaign should receive the Opportunity amount in campaign statistics. What should be maintained?",
      "fr": "Plusieurs campagnes ont influencé une vente, mais seule la campagne principale reçoit le montant dans les statistiques. Que maintenir ?"
    },
    "options": [
      {
        "en": "Primary Campaign designation",
        "fr": "Désignation Primary Campaign"
      },
      {
        "en": "Lead queue assignment",
        "fr": "Attribution de Lead Queue"
      },
      {
        "en": "Case assignment rule",
        "fr": "Case Assignment Rule"
      },
      {
        "en": "Opportunity record type",
        "fr": "Record Type Opportunity"
      }
    ],
    "answer": 0,
    "explanation": {
      "en": "Campaign Influence supports multiple associations and identifies the primary campaign.",
      "fr": "Campaign Influence permet plusieurs associations et identifie la campagne principale."
    },
    "distractorExplanations": {
      "en": [
        "",
        "Lead queue assignment does not fit this scenario: Campaign Influence supports multiple associations and identifies the primary campaign.",
        "Case assignment rule does not fit this scenario: Campaign Influence supports multiple associations and identifies the primary campaign.",
        "Opportunity record type does not fit this scenario: Campaign Influence supports multiple associations and identifies the primary campaign."
      ],
      "fr": [
        "",
        "Attribution de Lead Queue ne convient pas à ce scénario : Campaign Influence permet plusieurs associations et identifie la campagne principale.",
        "Case Assignment Rule ne convient pas à ce scénario : Campaign Influence permet plusieurs associations et identifie la campagne principale.",
        "Record Type Opportunity ne convient pas à ce scénario : Campaign Influence permet plusieurs associations et identifie la campagne principale."
      ]
    }
  },
  {
    "id": "hard5-q25",
    "domain": "service",
    "lessonId": "lesson-04",
    "topicId": "case-management",
    "type": "single",
    "question": {
      "en": "A new Case should go to a queue based on Product and Severity. Which feature should assign the owner?",
      "fr": "Un nouveau Case va dans une queue selon Product et Severity. Quelle fonctionnalité attribue le propriétaire ?"
    },
    "options": [
      {
        "en": "Case Assignment Rule",
        "fr": "Case Assignment Rule"
      },
      {
        "en": "Auto-Response Rule",
        "fr": "Auto-Response Rule"
      },
      {
        "en": "Entitlement Milestone",
        "fr": "Entitlement Milestone"
      },
      {
        "en": "Macro",
        "fr": "Macro"
      }
    ],
    "answer": 0,
    "explanation": {
      "en": "Case Assignment Rules route cases based on configured criteria.",
      "fr": "Case Assignment Rules routent les Cases selon les critères configurés."
    },
    "distractorExplanations": {
      "en": [
        "",
        "Auto-Response Rule does not fit this scenario: Case Assignment Rules route cases based on configured criteria.",
        "Entitlement Milestone does not fit this scenario: Case Assignment Rules route cases based on configured criteria.",
        "Macro does not fit this scenario: Case Assignment Rules route cases based on configured criteria."
      ],
      "fr": [
        "",
        "Auto-Response Rule ne convient pas à ce scénario : Case Assignment Rules routent les Cases selon les critères configurés.",
        "Entitlement Milestone ne convient pas à ce scénario : Case Assignment Rules routent les Cases selon les critères configurés.",
        "Macro ne convient pas à ce scénario : Case Assignment Rules routent les Cases selon les critères configurés."
      ]
    }
  },
  {
    "id": "hard5-q26",
    "domain": "service",
    "lessonId": "lesson-04",
    "topicId": "case-management",
    "type": "multiple",
    "question": {
      "en": "A customer submits Web-to-Case. The system must acknowledge receipt immediately and route the Case separately. Which setup pair? Choose 2.",
      "fr": "Un client soumet un Web-to-Case. Il faut confirmer la réception immédiatement et router le Case séparément. Quel duo ? Choisis 2."
    },
    "options": [
      {
        "en": "Auto-Response Rule",
        "fr": "Auto-Response Rule"
      },
      {
        "en": "Case Assignment Rule",
        "fr": "Case Assignment Rule"
      },
      {
        "en": "Escalation Rule only",
        "fr": "Escalation Rule uniquement"
      },
      {
        "en": "Campaign Influence",
        "fr": "Campaign Influence"
      },
      {
        "en": "Web-to-Lead",
        "fr": "Web-to-Lead"
      }
    ],
    "answer": [
      0,
      1
    ],
    "explanation": {
      "en": "Auto-response acknowledges the customer; assignment determines the case owner or queue.",
      "fr": "Auto-Response confirme au client ; Assignment détermine le propriétaire ou la queue."
    },
    "distractorExplanations": {
      "en": [
        "",
        "",
        "Escalation Rule only does not fit this scenario: Auto-response acknowledges the customer; assignment determines the case owner or queue.",
        "Campaign Influence does not fit this scenario: Auto-response acknowledges the customer; assignment determines the case owner or queue.",
        "Web-to-Lead creates Leads, not Cases; it neither acknowledges nor routes a Case."
      ],
      "fr": [
        "",
        "",
        "Escalation Rule uniquement ne convient pas à ce scénario : Auto-Response confirme au client ; Assignment détermine le propriétaire ou la queue.",
        "Campaign Influence ne convient pas à ce scénario : Auto-Response confirme au client ; Assignment détermine le propriétaire ou la queue.",
        "Web-to-Lead crée des Leads, pas des Cases ; il n’accuse pas réception d’un Case et ne le route pas."
      ]
    }
  },
  {
    "id": "hard5-q27",
    "domain": "service",
    "lessonId": "lesson-04",
    "topicId": "service-automation",
    "type": "single",
    "question": {
      "en": "A case remains open past a response deadline and must be reassigned. Which mechanism is time-based?",
      "fr": "Un Case reste ouvert après le délai de réponse et doit être réattribué. Quel mécanisme dépend du temps ?"
    },
    "options": [
      {
        "en": "Escalation Rule",
        "fr": "Escalation Rule"
      },
      {
        "en": "Auto-Response Rule",
        "fr": "Auto-Response Rule"
      },
      {
        "en": "Lead Assignment",
        "fr": "Lead Assignment"
      },
      {
        "en": "Duplicate Rule",
        "fr": "Duplicate Rule"
      }
    ],
    "answer": 0,
    "explanation": {
      "en": "Escalation Rules respond to cases open beyond specified time criteria.",
      "fr": "Escalation Rules agissent sur les Cases ouverts au-delà d’un délai défini."
    },
    "distractorExplanations": {
      "en": [
        "",
        "Auto-Response Rule does not fit this scenario: Escalation Rules respond to cases open beyond specified time criteria.",
        "Lead Assignment does not fit this scenario: Escalation Rules respond to cases open beyond specified time criteria.",
        "Duplicate Rule does not fit this scenario: Escalation Rules respond to cases open beyond specified time criteria."
      ],
      "fr": [
        "",
        "Auto-Response Rule ne convient pas à ce scénario : Escalation Rules agissent sur les Cases ouverts au-delà d’un délai défini.",
        "Lead Assignment ne convient pas à ce scénario : Escalation Rules agissent sur les Cases ouverts au-delà d’un délai défini.",
        "Duplicate Rule ne convient pas à ce scénario : Escalation Rules agissent sur les Cases ouverts au-delà d’un délai défini."
      ]
    }
  },
  {
    "id": "hard5-q28",
    "domain": "service",
    "lessonId": "lesson-04",
    "topicId": "service-automation",
    "type": "single",
    "question": {
      "en": "Support promises first response within a defined service window and wants to track elapsed time on each Case. What should be configured?",
      "fr": "Le support promet une première réponse dans un délai et veut suivre le temps écoulé sur chaque Case. Que configurer ?"
    },
    "options": [
      {
        "en": "Entitlement process with milestones",
        "fr": "Entitlement Process avec Milestones"
      },
      {
        "en": "Case queue only",
        "fr": "Case Queue uniquement"
      },
      {
        "en": "Campaign Member status",
        "fr": "Campaign Member Status"
      },
      {
        "en": "Lead scoring",
        "fr": "Lead Scoring"
      }
    ],
    "answer": 0,
    "explanation": {
      "en": "Entitlements and milestones track service commitments against time-based criteria.",
      "fr": "Entitlements et Milestones suivent les engagements de service selon des délais."
    },
    "distractorExplanations": {
      "en": [
        "",
        "Case queue only does not fit this scenario: Entitlements and milestones track service commitments against time-based criteria.",
        "Campaign Member status does not fit this scenario: Entitlements and milestones track service commitments against time-based criteria.",
        "Lead scoring does not fit this scenario: Entitlements and milestones track service commitments against time-based criteria."
      ],
      "fr": [
        "",
        "Case Queue uniquement ne convient pas à ce scénario : Entitlements et Milestones suivent les engagements de service selon des délais.",
        "Campaign Member Status ne convient pas à ce scénario : Entitlements et Milestones suivent les engagements de service selon des délais.",
        "Lead Scoring ne convient pas à ce scénario : Entitlements et Milestones suivent les engagements de service selon des délais."
      ]
    }
  },
  {
    "id": "hard5-q29",
    "domain": "service",
    "lessonId": "lesson-04",
    "topicId": "service-automation",
    "type": "single",
    "question": {
      "en": "A customer-facing Case form is being abused by automated submissions. Which control adds a verification challenge?",
      "fr": "Un formulaire Case public est abusé par des envois automatisés. Quel contrôle ajoute une vérification ?"
    },
    "options": [
      {
        "en": "reCAPTCHA on Web-to-Case",
        "fr": "reCAPTCHA sur Web-to-Case"
      },
      {
        "en": "Case auto-response",
        "fr": "Auto-Response Case"
      },
      {
        "en": "Escalation rule",
        "fr": "Escalation Rule"
      },
      {
        "en": "Case team",
        "fr": "Case Team"
      }
    ],
    "answer": 0,
    "explanation": {
      "en": "Web-to-Case reCAPTCHA helps prevent automated spam submissions.",
      "fr": "reCAPTCHA Web-to-Case aide à empêcher les envois automatisés indésirables."
    },
    "distractorExplanations": {
      "en": [
        "",
        "Case auto-response does not fit this scenario: Web-to-Case reCAPTCHA helps prevent automated spam submissions.",
        "Escalation rule does not fit this scenario: Web-to-Case reCAPTCHA helps prevent automated spam submissions.",
        "Case team does not fit this scenario: Web-to-Case reCAPTCHA helps prevent automated spam submissions."
      ],
      "fr": [
        "",
        "Auto-Response Case ne convient pas à ce scénario : reCAPTCHA Web-to-Case aide à empêcher les envois automatisés indésirables.",
        "Escalation Rule ne convient pas à ce scénario : reCAPTCHA Web-to-Case aide à empêcher les envois automatisés indésirables.",
        "Case Team ne convient pas à ce scénario : reCAPTCHA Web-to-Case aide à empêcher les envois automatisés indésirables."
      ]
    }
  },
  {
    "id": "hard5-q30",
    "domain": "service",
    "lessonId": "lesson-04",
    "topicId": "service-automation",
    "type": "single",
    "question": {
      "en": "Agents need a repeatable console action that updates fields and sends a standard response. What should they evaluate?",
      "fr": "Les agents veulent une action console répétable qui modifie des champs et envoie une réponse standard. Que choisir ?"
    },
    "options": [
      {
        "en": "Macro",
        "fr": "Macro"
      },
      {
        "en": "Milestone",
        "fr": "Milestone"
      },
      {
        "en": "Assignment Rule",
        "fr": "Assignment Rule"
      },
      {
        "en": "Campaign Influence",
        "fr": "Campaign Influence"
      }
    ],
    "answer": 0,
    "explanation": {
      "en": "Macros automate a defined sequence of supported user actions.",
      "fr": "Les Macros automatisent une séquence définie d’actions utilisateur prises en charge."
    },
    "distractorExplanations": {
      "en": [
        "",
        "Milestone does not fit this scenario: Macros automate a defined sequence of supported user actions.",
        "Assignment Rule does not fit this scenario: Macros automate a defined sequence of supported user actions.",
        "Campaign Influence does not fit this scenario: Macros automate a defined sequence of supported user actions."
      ],
      "fr": [
        "",
        "Milestone ne convient pas à ce scénario : Les Macros automatisent une séquence définie d’actions utilisateur prises en charge.",
        "Assignment Rule ne convient pas à ce scénario : Les Macros automatisent une séquence définie d’actions utilisateur prises en charge.",
        "Campaign Influence ne convient pas à ce scénario : Les Macros automatisent une séquence définie d’actions utilisateur prises en charge."
      ]
    }
  },
  {
    "id": "hard5-q31",
    "domain": "productivity",
    "lessonId": "lesson-05",
    "topicId": "activities",
    "type": "multiple",
    "question": {
      "en": "A customer visit has a scheduled start/end time; a call-back reminder is a to-do due Friday. Which activity types? Choose 2.",
      "fr": "Une visite client a un début et une fin planifiés ; le rappel d’appel est une tâche due vendredi. Quels types ? Choisis 2."
    },
    "options": [
      {
        "en": "Event for visit",
        "fr": "Event pour la visite"
      },
      {
        "en": "Task for callback",
        "fr": "Task pour le rappel"
      },
      {
        "en": "Campaign for visit",
        "fr": "Campaign pour la visite"
      },
      {
        "en": "Note for callback",
        "fr": "Note pour le rappel"
      },
      {
        "en": "Case for the visit",
        "fr": "Case pour la visite"
      }
    ],
    "answer": [
      0,
      1
    ],
    "explanation": {
      "en": "Events have scheduled duration; Tasks track to-dos and may have due dates.",
      "fr": "Les Events ont une durée planifiée ; les Tasks suivent les actions et peuvent avoir une échéance."
    },
    "distractorExplanations": {
      "en": [
        "",
        "",
        "Campaign for visit does not fit this scenario: Events have scheduled duration; Tasks track to-dos and may have due dates.",
        "Note for callback does not fit this scenario: Events have scheduled duration; Tasks track to-dos and may have due dates.",
        "A Case records a customer issue; it is not a scheduled visit with a start and end time."
      ],
      "fr": [
        "",
        "",
        "Campaign pour la visite ne convient pas à ce scénario : Les Events ont une durée planifiée ; les Tasks suivent les actions et peuvent avoir une échéance.",
        "Note pour le rappel ne convient pas à ce scénario : Les Events ont une durée planifiée ; les Tasks suivent les actions et peuvent avoir une échéance.",
        "Un Case enregistre un problème client ; ce n’est pas une visite planifiée avec un début et une fin."
      ]
    }
  },
  {
    "id": "hard5-q32",
    "domain": "productivity",
    "lessonId": "lesson-05",
    "topicId": "chatter",
    "type": "single",
    "question": {
      "en": "A project group should be discoverable but only members may view its posts. Which group setting?",
      "fr": "Un groupe projet doit être trouvable, mais seuls ses membres lisent les publications. Quel réglage ?"
    },
    "options": [
      {
        "en": "Private group",
        "fr": "Groupe privé"
      },
      {
        "en": "Public group",
        "fr": "Groupe public"
      },
      {
        "en": "Unlisted dashboard",
        "fr": "Dashboard non répertorié"
      },
      {
        "en": "Shared list view",
        "fr": "List View partagée"
      }
    ],
    "answer": 0,
    "explanation": {
      "en": "Private Chatter groups limit post visibility to members.",
      "fr": "Les groupes Chatter privés limitent la visibilité des publications aux membres."
    },
    "distractorExplanations": {
      "en": [
        "",
        "Public group does not fit this scenario: Private Chatter groups limit post visibility to members.",
        "Unlisted dashboard does not fit this scenario: Private Chatter groups limit post visibility to members.",
        "Shared list view does not fit this scenario: Private Chatter groups limit post visibility to members."
      ],
      "fr": [
        "",
        "Groupe public ne convient pas à ce scénario : Les groupes Chatter privés limitent la visibilité des publications aux membres.",
        "Dashboard non répertorié ne convient pas à ce scénario : Les groupes Chatter privés limitent la visibilité des publications aux membres.",
        "List View partagée ne convient pas à ce scénario : Les groupes Chatter privés limitent la visibilité des publications aux membres."
      ]
    }
  },
  {
    "id": "hard5-q33",
    "domain": "productivity",
    "lessonId": "lesson-05",
    "topicId": "mobile-app",
    "type": "multiple",
    "question": {
      "en": "Reps need to read cached records offline and create or edit selected records offline. Which options cover both needs? Choose 2.",
      "fr": "Les commerciaux veulent consulter les records en cache hors ligne et créer ou modifier certains records. Quelles options couvrent les deux besoins ? Choisis 2."
    },
    "options": [
      {
        "en": "Enable caching",
        "fr": "Activer le caching"
      },
      {
        "en": "Enable offline create/edit/delete",
        "fr": "Activer create/edit/delete hors ligne"
      },
      {
        "en": "Enable report subscriptions",
        "fr": "Activer les subscriptions"
      },
      {
        "en": "Change fiscal year",
        "fr": "Modifier l’exercice fiscal"
      },
      {
        "en": "Change the app navigation items",
        "fr": "Modifier les éléments de navigation de l’application"
      }
    ],
    "answer": [
      0,
      1
    ],
    "explanation": {
      "en": "Caching supports offline access; the offline editing setting enables record changes.",
      "fr": "Le caching permet l’accès hors ligne ; le réglage d’édition permet les modifications."
    },
    "distractorExplanations": {
      "en": [
        "",
        "",
        "Enable report subscriptions does not fit this scenario: Caching supports offline access; the offline editing setting enables record changes.",
        "Change fiscal year does not fit this scenario: Caching supports offline access; the offline editing setting enables record changes.",
        "Navigation items decide what users see in the menu; they do not enable offline reading or editing."
      ],
      "fr": [
        "",
        "",
        "Activer les subscriptions ne convient pas à ce scénario : Le caching permet l’accès hors ligne ; le réglage d’édition permet les modifications.",
        "Modifier l’exercice fiscal ne convient pas à ce scénario : Le caching permet l’accès hors ligne ; le réglage d’édition permet les modifications.",
        "Les éléments de navigation décident de ce que l’utilisateur voit dans le menu ; ils n’activent ni la lecture ni la modification hors ligne."
      ]
    }
  },
  {
    "id": "hard5-q34",
    "domain": "productivity",
    "lessonId": "lesson-05",
    "topicId": "slack",
    "type": "single",
    "question": {
      "en": "A Slack user sees a Salesforce record link but gets an access error when opening it. What governs the record access?",
      "fr": "Un utilisateur Slack voit un lien Salesforce mais obtient une erreur d’accès. Qu’est-ce qui gouverne l’accès au record ?"
    },
    "options": [
      {
        "en": "Salesforce permissions and sharing",
        "fr": "Permissions et partage Salesforce"
      },
      {
        "en": "Slack channel name",
        "fr": "Nom du canal Slack"
      },
      {
        "en": "Campaign membership",
        "fr": "Membership Campaign"
      },
      {
        "en": "Dashboard subscription",
        "fr": "Subscription Dashboard"
      }
    ],
    "answer": 0,
    "explanation": {
      "en": "A Slack link does not bypass the Salesforce user’s record and object permissions.",
      "fr": "Un lien Slack ne contourne pas les permissions objet et record de l’utilisateur Salesforce."
    },
    "distractorExplanations": {
      "en": [
        "",
        "Slack channel name does not fit this scenario: A Slack link does not bypass the Salesforce user’s record and object permissions.",
        "Campaign membership does not fit this scenario: A Slack link does not bypass the Salesforce user’s record and object permissions.",
        "Dashboard subscription does not fit this scenario: A Slack link does not bypass the Salesforce user’s record and object permissions."
      ],
      "fr": [
        "",
        "Nom du canal Slack ne convient pas à ce scénario : Un lien Slack ne contourne pas les permissions objet et record de l’utilisateur Salesforce.",
        "Membership Campaign ne convient pas à ce scénario : Un lien Slack ne contourne pas les permissions objet et record de l’utilisateur Salesforce.",
        "Subscription Dashboard ne convient pas à ce scénario : Un lien Slack ne contourne pas les permissions objet et record de l’utilisateur Salesforce."
      ]
    }
  },
  {
    "id": "hard5-q35",
    "domain": "productivity",
    "lessonId": "lesson-05",
    "topicId": "appexchange",
    "type": "single",
    "question": {
      "en": "A package needs access to custom objects for a pilot group only. What is the safer rollout?",
      "fr": "Un package nécessite des accès à des objets custom pour un groupe pilote uniquement. Quel déploiement est plus sûr ?"
    },
    "options": [
      {
        "en": "Review package permissions and assign them only to pilot users",
        "fr": "Vérifier les permissions et les attribuer au groupe pilote"
      },
      {
        "en": "Grant Modify All to all users",
        "fr": "Accorder Modify All à tous"
      },
      {
        "en": "Change org-wide defaults to public",
        "fr": "Rendre les OWD publics"
      },
      {
        "en": "Disable field security",
        "fr": "Désactiver la sécurité des champs"
      }
    ],
    "answer": 0,
    "explanation": {
      "en": "Review required package access and assign it narrowly to the pilot group.",
      "fr": "Vérifie les accès requis et attribue-les uniquement au groupe pilote."
    },
    "distractorExplanations": {
      "en": [
        "",
        "Grant Modify All to all users does not fit this scenario: Review required package access and assign it narrowly to the pilot group.",
        "Change org-wide defaults to public does not fit this scenario: Review required package access and assign it narrowly to the pilot group.",
        "Disable field security does not fit this scenario: Review required package access and assign it narrowly to the pilot group."
      ],
      "fr": [
        "",
        "Accorder Modify All à tous ne convient pas à ce scénario : Vérifie les accès requis et attribue-les uniquement au groupe pilote.",
        "Rendre les OWD publics ne convient pas à ce scénario : Vérifie les accès requis et attribue-les uniquement au groupe pilote.",
        "Désactiver la sécurité des champs ne convient pas à ce scénario : Vérifie les accès requis et attribue-les uniquement au groupe pilote."
      ]
    }
  },
  {
    "id": "hard5-q36",
    "domain": "productivity",
    "lessonId": "lesson-05",
    "topicId": "activities",
    "type": "single",
    "question": {
      "en": "A rep logs a completed customer call and wants it on the Account activity timeline. Which action?",
      "fr": "Un commercial enregistre un appel client terminé et veut le voir dans la timeline Account. Quelle action ?"
    },
    "options": [
      {
        "en": "Log a Call",
        "fr": "Log a Call"
      },
      {
        "en": "Create a future Event",
        "fr": "Créer un Event futur"
      },
      {
        "en": "Create a Campaign",
        "fr": "Créer une Campaign"
      },
      {
        "en": "Change Account record type",
        "fr": "Changer le Record Type Account"
      }
    ],
    "answer": 0,
    "explanation": {
      "en": "Log a Call creates a completed activity related to the record.",
      "fr": "Log a Call crée une activité terminée liée au record."
    },
    "distractorExplanations": {
      "en": [
        "",
        "Create a future Event does not fit this scenario: Log a Call creates a completed activity related to the record.",
        "Create a Campaign does not fit this scenario: Log a Call creates a completed activity related to the record.",
        "Change Account record type does not fit this scenario: Log a Call creates a completed activity related to the record."
      ],
      "fr": [
        "",
        "Créer un Event futur ne convient pas à ce scénario : Log a Call crée une activité terminée liée au record.",
        "Créer une Campaign ne convient pas à ce scénario : Log a Call crée une activité terminée liée au record.",
        "Changer le Record Type Account ne convient pas à ce scénario : Log a Call crée une activité terminée liée au record."
      ]
    }
  },
  {
    "id": "hard5-q37",
    "domain": "data-analytics",
    "lessonId": "lesson-06",
    "topicId": "data-loader",
    "type": "single",
    "question": {
      "en": "A CSV contains both existing and new rows. The source key is stored in a Salesforce External ID field. Which load action handles both?",
      "fr": "Un CSV contient des lignes existantes et nouvelles. La clé source est stockée dans un champ External ID. Quelle action traite les deux ?"
    },
    "options": [
      {
        "en": "Upsert",
        "fr": "Upsert"
      },
      {
        "en": "Insert",
        "fr": "Insert"
      },
      {
        "en": "Export",
        "fr": "Export"
      },
      {
        "en": "Delete",
        "fr": "Delete"
      }
    ],
    "answer": 0,
    "explanation": {
      "en": "Upsert updates matching records and inserts nonmatches.",
      "fr": "Upsert met à jour les records correspondants et insère les autres."
    },
    "distractorExplanations": {
      "en": [
        "",
        "Insert does not fit this scenario: Upsert updates matching records and inserts nonmatches.",
        "Export does not fit this scenario: Upsert updates matching records and inserts nonmatches.",
        "Delete does not fit this scenario: Upsert updates matching records and inserts nonmatches."
      ],
      "fr": [
        "",
        "Insert ne convient pas à ce scénario : Upsert met à jour les records correspondants et insère les autres.",
        "Export ne convient pas à ce scénario : Upsert met à jour les records correspondants et insère les autres.",
        "Delete ne convient pas à ce scénario : Upsert met à jour les records correspondants et insère les autres."
      ]
    }
  },
  {
    "id": "hard5-q38",
    "domain": "data-analytics",
    "lessonId": "lesson-06",
    "topicId": "data-quality",
    "type": "multiple",
    "question": {
      "en": "A customer file has duplicate emails. Admins want to identify likely matches and decide whether to warn or block. Which pair? Choose 2.",
      "fr": "Un fichier client contient des emails dupliqués. Les admins veulent détecter les correspondances et choisir alerte ou blocage. Quel duo ? Choisis 2."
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
        "en": "Sharing Rule",
        "fr": "Sharing Rule"
      },
      {
        "en": "Assignment Rule",
        "fr": "Assignment Rule"
      },
      {
        "en": "Validation Rule",
        "fr": "Validation Rule"
      }
    ],
    "answer": [
      0,
      1
    ],
    "explanation": {
      "en": "Matching Rules identify duplicates; Duplicate Rules define alerting or blocking behavior.",
      "fr": "Matching Rules détectent les doublons ; Duplicate Rules définissent alerte ou blocage."
    },
    "distractorExplanations": {
      "en": [
        "",
        "",
        "Sharing Rule does not fit this scenario: Matching Rules identify duplicates; Duplicate Rules define alerting or blocking behavior.",
        "Assignment Rule does not fit this scenario: Matching Rules identify duplicates; Duplicate Rules define alerting or blocking behavior.",
        "A Validation Rule checks values on one record; it cannot compare records to find likely duplicates."
      ],
      "fr": [
        "",
        "",
        "Sharing Rule ne convient pas à ce scénario : Matching Rules détectent les doublons ; Duplicate Rules définissent alerte ou blocage.",
        "Assignment Rule ne convient pas à ce scénario : Matching Rules détectent les doublons ; Duplicate Rules définissent alerte ou blocage.",
        "Une Validation Rule vérifie les valeurs d’un seul record ; elle ne compare pas les records pour trouver des doublons."
      ]
    }
  },
  {
    "id": "hard5-q39",
    "domain": "data-analytics",
    "lessonId": "lesson-06",
    "topicId": "data-loader",
    "type": "single",
    "question": {
      "en": "A migration must update only records with a matching source key and leave all unmatched rows untouched. Which operation?",
      "fr": "Une migration ne met à jour que les records correspondant à la clé source et ignore les lignes sans correspondance. Quelle opération ?"
    },
    "options": [
      {
        "en": "Update using External ID matching",
        "fr": "Update avec correspondance External ID"
      },
      {
        "en": "Upsert",
        "fr": "Upsert"
      },
      {
        "en": "Insert",
        "fr": "Insert"
      },
      {
        "en": "Export All",
        "fr": "Export All"
      }
    ],
    "answer": 0,
    "explanation": {
      "en": "Update changes matching existing records; Upsert would also insert unmatched rows.",
      "fr": "Update modifie les records existants correspondants ; Upsert insérerait aussi les autres lignes."
    },
    "distractorExplanations": {
      "en": [
        "",
        "Upsert does not fit this scenario: Update changes matching existing records; Upsert would also insert unmatched rows.",
        "Insert does not fit this scenario: Update changes matching existing records; Upsert would also insert unmatched rows.",
        "Export All does not fit this scenario: Update changes matching existing records; Upsert would also insert unmatched rows."
      ],
      "fr": [
        "",
        "Upsert ne convient pas à ce scénario : Update modifie les records existants correspondants ; Upsert insérerait aussi les autres lignes.",
        "Insert ne convient pas à ce scénario : Update modifie les records existants correspondants ; Upsert insérerait aussi les autres lignes.",
        "Export All ne convient pas à ce scénario : Update modifie les records existants correspondants ; Upsert insérerait aussi les autres lignes."
      ]
    }
  },
  {
    "id": "hard5-q40",
    "domain": "data-analytics",
    "lessonId": "lesson-06",
    "topicId": "mass-transfer-delete",
    "type": "single",
    "question": {
      "en": "A departing owner has thousands of Accounts to reassign, and the new owner should receive all selected records. Which tool?",
      "fr": "Un propriétaire part et des milliers d’Accounts doivent être réattribués à un nouvel owner. Quel outil utiliser ?"
    },
    "options": [
      {
        "en": "Mass Transfer Records",
        "fr": "Mass Transfer Records"
      },
      {
        "en": "Data Export Service",
        "fr": "Data Export Service"
      },
      {
        "en": "Duplicate Rule",
        "fr": "Duplicate Rule"
      },
      {
        "en": "Report subscription",
        "fr": "Subscription de rapport"
      }
    ],
    "answer": 0,
    "explanation": {
      "en": "Mass Transfer Records supports reassignment of many records of supported objects.",
      "fr": "Mass Transfer Records permet la réattribution en masse pour les objets pris en charge."
    },
    "distractorExplanations": {
      "en": [
        "",
        "Data Export Service does not fit this scenario: Mass Transfer Records supports reassignment of many records of supported objects.",
        "Duplicate Rule does not fit this scenario: Mass Transfer Records supports reassignment of many records of supported objects.",
        "Report subscription does not fit this scenario: Mass Transfer Records supports reassignment of many records of supported objects."
      ],
      "fr": [
        "",
        "Data Export Service ne convient pas à ce scénario : Mass Transfer Records permet la réattribution en masse pour les objets pris en charge.",
        "Duplicate Rule ne convient pas à ce scénario : Mass Transfer Records permet la réattribution en masse pour les objets pris en charge.",
        "Subscription de rapport ne convient pas à ce scénario : Mass Transfer Records permet la réattribution en masse pour les objets pris en charge."
      ]
    }
  },
  {
    "id": "hard5-q41",
    "domain": "data-analytics",
    "lessonId": "lesson-06",
    "topicId": "export-backup",
    "type": "single",
    "question": {
      "en": "An admin wants a scheduled backup export, not a one-time filtered report. Which feature is the better fit?",
      "fr": "Un admin veut une sauvegarde planifiée, pas un rapport filtré ponctuel. Quelle fonctionnalité convient ?"
    },
    "options": [
      {
        "en": "Data Export Service",
        "fr": "Data Export Service"
      },
      {
        "en": "Report subscription",
        "fr": "Subscription de rapport"
      },
      {
        "en": "Data Import Wizard",
        "fr": "Data Import Wizard"
      },
      {
        "en": "Schema Builder",
        "fr": "Schema Builder"
      }
    ],
    "answer": 0,
    "explanation": {
      "en": "Data Export Service is intended for recurring org data exports.",
      "fr": "Data Export Service est prévu pour les exports récurrents des données d’org."
    },
    "distractorExplanations": {
      "en": [
        "",
        "Report subscription does not fit this scenario: Data Export Service is intended for recurring org data exports.",
        "Data Import Wizard does not fit this scenario: Data Export Service is intended for recurring org data exports.",
        "Schema Builder does not fit this scenario: Data Export Service is intended for recurring org data exports."
      ],
      "fr": [
        "",
        "Subscription de rapport ne convient pas à ce scénario : Data Export Service est prévu pour les exports récurrents des données d’org.",
        "Data Import Wizard ne convient pas à ce scénario : Data Export Service est prévu pour les exports récurrents des données d’org.",
        "Schema Builder ne convient pas à ce scénario : Data Export Service est prévu pour les exports récurrents des données d’org."
      ]
    }
  },
  {
    "id": "hard5-q42",
    "domain": "data-analytics",
    "lessonId": "lesson-06",
    "topicId": "data-loader",
    "type": "single",
    "question": {
      "en": "A CSV import fails on several rows while other rows succeed. What should the admin inspect to isolate the problem records?",
      "fr": "Un import CSV échoue sur certaines lignes mais les autres réussissent. Que consulter pour isoler les erreurs ?"
    },
    "options": [
      {
        "en": "Error results file and row-level messages",
        "fr": "Fichier de résultats d’erreur et messages par ligne"
      },
      {
        "en": "Dashboard running user",
        "fr": "Utilisateur du Dashboard"
      },
      {
        "en": "Role hierarchy",
        "fr": "Hiérarchie des rôles"
      },
      {
        "en": "Campaign Influence report",
        "fr": "Rapport Campaign Influence"
      }
    ],
    "answer": 0,
    "explanation": {
      "en": "Import tools provide error output that identifies rejected rows and causes.",
      "fr": "Les outils d’import fournissent les erreurs permettant d’identifier lignes rejetées et causes."
    },
    "distractorExplanations": {
      "en": [
        "",
        "Dashboard running user does not fit this scenario: Import tools provide error output that identifies rejected rows and causes.",
        "Role hierarchy does not fit this scenario: Import tools provide error output that identifies rejected rows and causes.",
        "Campaign Influence report does not fit this scenario: Import tools provide error output that identifies rejected rows and causes."
      ],
      "fr": [
        "",
        "Utilisateur du Dashboard ne convient pas à ce scénario : Les outils d’import fournissent les erreurs permettant d’identifier lignes rejetées et causes.",
        "Hiérarchie des rôles ne convient pas à ce scénario : Les outils d’import fournissent les erreurs permettant d’identifier lignes rejetées et causes.",
        "Rapport Campaign Influence ne convient pas à ce scénario : Les outils d’import fournissent les erreurs permettant d’identifier lignes rejetées et causes."
      ]
    }
  },
  {
    "id": "hard5-q43",
    "domain": "data-analytics",
    "lessonId": "lesson-07",
    "topicId": "report-types",
    "type": "single",
    "question": {
      "en": "A custom report should include Accounts even when no child Cases exist. Which relationship option is needed?",
      "fr": "Un rapport custom inclut les Accounts même sans Case enfant. Quel réglage de relation faut-il ?"
    },
    "options": [
      {
        "en": "Accounts may or may not have related Cases",
        "fr": "Accounts avec ou sans Cases liés"
      },
      {
        "en": "Accounts must have Cases",
        "fr": "Accounts obligatoirement avec Cases"
      },
      {
        "en": "Cases without Accounts only",
        "fr": "Cases sans Account uniquement"
      },
      {
        "en": "Use a dashboard filter",
        "fr": "Utiliser un filtre Dashboard"
      }
    ],
    "answer": 0,
    "explanation": {
      "en": "The report type must allow primary records without related child records.",
      "fr": "Le report type doit autoriser les records principaux sans record enfant lié."
    },
    "distractorExplanations": {
      "en": [
        "",
        "Accounts must have Cases does not fit this scenario: The report type must allow primary records without related child records.",
        "Cases without Accounts only does not fit this scenario: The report type must allow primary records without related child records.",
        "Use a dashboard filter does not fit this scenario: The report type must allow primary records without related child records."
      ],
      "fr": [
        "",
        "Accounts obligatoirement avec Cases ne convient pas à ce scénario : Le report type doit autoriser les records principaux sans record enfant lié.",
        "Cases sans Account uniquement ne convient pas à ce scénario : Le report type doit autoriser les records principaux sans record enfant lié.",
        "Utiliser un filtre Dashboard ne convient pas à ce scénario : Le report type doit autoriser les records principaux sans record enfant lié."
      ]
    }
  },
  {
    "id": "hard5-q44",
    "domain": "data-analytics",
    "lessonId": "lesson-07",
    "topicId": "report-filters",
    "type": "single",
    "question": {
      "en": "An executive needs one report to compare two filtered populations side by side. Which report format should be evaluated?",
      "fr": "Une direction veut comparer côte à côte deux populations filtrées dans un rapport. Quel format évaluer ?"
    },
    "options": [
      {
        "en": "Joined Report",
        "fr": "Joined Report"
      },
      {
        "en": "Tabular report only",
        "fr": "Tabular uniquement"
      },
      {
        "en": "Dashboard subscription",
        "fr": "Subscription Dashboard"
      },
      {
        "en": "Data Export Service",
        "fr": "Data Export Service"
      }
    ],
    "answer": 0,
    "explanation": {
      "en": "Joined reports display multiple report blocks for comparison in one report.",
      "fr": "Les Joined Reports affichent plusieurs blocs pour les comparer dans un rapport."
    },
    "distractorExplanations": {
      "en": [
        "",
        "Tabular report only does not fit this scenario: Joined reports display multiple report blocks for comparison in one report.",
        "Dashboard subscription does not fit this scenario: Joined reports display multiple report blocks for comparison in one report.",
        "Data Export Service does not fit this scenario: Joined reports display multiple report blocks for comparison in one report."
      ],
      "fr": [
        "",
        "Tabular uniquement ne convient pas à ce scénario : Les Joined Reports affichent plusieurs blocs pour les comparer dans un rapport.",
        "Subscription Dashboard ne convient pas à ce scénario : Les Joined Reports affichent plusieurs blocs pour les comparer dans un rapport.",
        "Data Export Service ne convient pas à ce scénario : Les Joined Reports affichent plusieurs blocs pour les comparer dans un rapport."
      ]
    }
  },
  {
    "id": "hard5-q45",
    "domain": "data-analytics",
    "lessonId": "lesson-07",
    "topicId": "folder-sharing",
    "type": "single",
    "question": {
      "en": "A rep needs to open a dashboard but must not edit or share its folder. What should the admin grant?",
      "fr": "Un commercial doit ouvrir un Dashboard sans modifier ni partager son dossier. Quel accès accorder ?"
    },
    "options": [
      {
        "en": "Viewer access to the dashboard folder",
        "fr": "Accès Viewer au dossier Dashboard"
      },
      {
        "en": "Manager access to the folder",
        "fr": "Accès Manager au dossier"
      },
      {
        "en": "Modify All on Dashboard",
        "fr": "Modify All sur Dashboard"
      },
      {
        "en": "Public Read/Write OWD",
        "fr": "OWD Public Read/Write"
      }
    ],
    "answer": 0,
    "explanation": {
      "en": "Viewer folder access allows viewing without edit or sharing rights.",
      "fr": "L’accès Viewer permet la consultation sans droit de modification ou partage."
    },
    "distractorExplanations": {
      "en": [
        "",
        "Manager access to the folder does not fit this scenario: Viewer folder access allows viewing without edit or sharing rights.",
        "Modify All on Dashboard does not fit this scenario: Viewer folder access allows viewing without edit or sharing rights.",
        "Public Read/Write OWD does not fit this scenario: Viewer folder access allows viewing without edit or sharing rights."
      ],
      "fr": [
        "",
        "Accès Manager au dossier ne convient pas à ce scénario : L’accès Viewer permet la consultation sans droit de modification ou partage.",
        "Modify All sur Dashboard ne convient pas à ce scénario : L’accès Viewer permet la consultation sans droit de modification ou partage.",
        "OWD Public Read/Write ne convient pas à ce scénario : L’accès Viewer permet la consultation sans droit de modification ou partage."
      ]
    }
  },
  {
    "id": "hard5-q46",
    "domain": "data-analytics",
    "lessonId": "lesson-07",
    "topicId": "dashboards",
    "type": "single",
    "question": {
      "en": "A dashboard must show each user only data they can access, and the dashboard should not use a fixed admin context. Which choice?",
      "fr": "Un Dashboard doit montrer à chacun les données auxquelles il a accès, sans contexte fixe d’admin. Quel choix ?"
    },
    "options": [
      {
        "en": "Dynamic dashboard running as logged-in user",
        "fr": "Dashboard dynamique exécuté comme utilisateur connecté"
      },
      {
        "en": "Fixed running user with View All Data",
        "fr": "Utilisateur fixe avec View All Data"
      },
      {
        "en": "Public dashboard folder",
        "fr": "Dossier public"
      },
      {
        "en": "Joined report block",
        "fr": "Bloc de Joined Report"
      }
    ],
    "answer": 0,
    "explanation": {
      "en": "A dynamic dashboard uses the viewer’s access rather than a fixed running user.",
      "fr": "Un Dashboard dynamique utilise les accès du lecteur plutôt que ceux d’un utilisateur fixe."
    },
    "distractorExplanations": {
      "en": [
        "",
        "Fixed running user with View All Data does not fit this scenario: A dynamic dashboard uses the viewer’s access rather than a fixed running user.",
        "Public dashboard folder does not fit this scenario: A dynamic dashboard uses the viewer’s access rather than a fixed running user.",
        "Joined report block does not fit this scenario: A dynamic dashboard uses the viewer’s access rather than a fixed running user."
      ],
      "fr": [
        "",
        "Utilisateur fixe avec View All Data ne convient pas à ce scénario : Un Dashboard dynamique utilise les accès du lecteur plutôt que ceux d’un utilisateur fixe.",
        "Dossier public ne convient pas à ce scénario : Un Dashboard dynamique utilise les accès du lecteur plutôt que ceux d’un utilisateur fixe.",
        "Bloc de Joined Report ne convient pas à ce scénario : Un Dashboard dynamique utilise les accès du lecteur plutôt que ceux d’un utilisateur fixe."
      ]
    }
  },
  {
    "id": "hard5-q47",
    "domain": "automation",
    "lessonId": "lesson-08",
    "topicId": "record-triggered-flow",
    "type": "single",
    "question": {
      "en": "A record must receive a calculated field update before save and no related records are changed. Which flow path?",
      "fr": "Un record reçoit une mise à jour calculée avant sauvegarde et aucun record lié ne change. Quel chemin de Flow ?"
    },
    "options": [
      {
        "en": "Before-save Fast Field Updates",
        "fr": "Before-save Fast Field Updates"
      },
      {
        "en": "After-save related actions",
        "fr": "Actions liées after-save"
      },
      {
        "en": "Scheduled Path",
        "fr": "Scheduled Path"
      },
      {
        "en": "Screen Flow",
        "fr": "Screen Flow"
      }
    ],
    "answer": 0,
    "explanation": {
      "en": "Before-save efficiently changes the triggering record before its save completes.",
      "fr": "Before-save modifie efficacement le record déclencheur avant la fin de sauvegarde."
    },
    "distractorExplanations": {
      "en": [
        "",
        "After-save related actions does not fit this scenario: Before-save efficiently changes the triggering record before its save completes.",
        "Scheduled Path does not fit this scenario: Before-save efficiently changes the triggering record before its save completes.",
        "Screen Flow does not fit this scenario: Before-save efficiently changes the triggering record before its save completes."
      ],
      "fr": [
        "",
        "Actions liées after-save ne convient pas à ce scénario : Before-save modifie efficacement le record déclencheur avant la fin de sauvegarde.",
        "Scheduled Path ne convient pas à ce scénario : Before-save modifie efficacement le record déclencheur avant la fin de sauvegarde.",
        "Screen Flow ne convient pas à ce scénario : Before-save modifie efficacement le record déclencheur avant la fin de sauvegarde."
      ]
    }
  },
  {
    "id": "hard5-q48",
    "domain": "automation",
    "lessonId": "lesson-08",
    "topicId": "record-triggered-flow",
    "type": "single",
    "question": {
      "en": "A flow must create a child record and send an email after the parent commits. Which timing supports these actions?",
      "fr": "Un Flow crée un enfant et envoie un email après la validation du parent. Quel moment prend en charge ces actions ?"
    },
    "options": [
      {
        "en": "After-save",
        "fr": "After-save"
      },
      {
        "en": "Before-save",
        "fr": "Before-save"
      },
      {
        "en": "Before-delete",
        "fr": "Before-delete"
      },
      {
        "en": "Validation formula",
        "fr": "Formule de validation"
      }
    ],
    "answer": 0,
    "explanation": {
      "en": "After-save supports related-record creation and actions such as email after the record is saved.",
      "fr": "After-save permet de créer des records liés et d’envoyer des emails après sauvegarde."
    },
    "distractorExplanations": {
      "en": [
        "",
        "Before-save does not fit this scenario: After-save supports related-record creation and actions such as email after the record is saved.",
        "Before-delete does not fit this scenario: After-save supports related-record creation and actions such as email after the record is saved.",
        "Validation formula does not fit this scenario: After-save supports related-record creation and actions such as email after the record is saved."
      ],
      "fr": [
        "",
        "Before-save ne convient pas à ce scénario : After-save permet de créer des records liés et d’envoyer des emails après sauvegarde.",
        "Before-delete ne convient pas à ce scénario : After-save permet de créer des records liés et d’envoyer des emails après sauvegarde.",
        "Formule de validation ne convient pas à ce scénario : After-save permet de créer des records liés et d’envoyer des emails après sauvegarde."
      ]
    }
  },
  {
    "id": "hard5-q49",
    "domain": "automation",
    "lessonId": "lesson-08",
    "topicId": "screen-scheduled-flow",
    "type": "single",
    "question": {
      "en": "An Opportunity reminder is due one week before a date field, but should be canceled if the record no longer qualifies. What design?",
      "fr": "Un rappel Opportunity est dû une semaine avant une date, mais doit être annulé si le record n’est plus admissible. Quelle conception ?"
    },
    "options": [
      {
        "en": "Scheduled Path with entry criteria reevaluation",
        "fr": "Scheduled Path avec réévaluation des critères"
      },
      {
        "en": "Screen Flow with fixed text",
        "fr": "Screen Flow avec texte fixe"
      },
      {
        "en": "Before-save flow only",
        "fr": "Flow before-save uniquement"
      },
      {
        "en": "Approval Process without steps",
        "fr": "Approval Process sans étape"
      }
    ],
    "answer": 0,
    "explanation": {
      "en": "Scheduled paths use a time source and reevaluate whether records still meet conditions.",
      "fr": "Les Scheduled Paths utilisent une date source et réévaluent les conditions."
    },
    "distractorExplanations": {
      "en": [
        "",
        "Screen Flow with fixed text does not fit this scenario: Scheduled paths use a time source and reevaluate whether records still meet conditions.",
        "Before-save flow only does not fit this scenario: Scheduled paths use a time source and reevaluate whether records still meet conditions.",
        "Approval Process without steps does not fit this scenario: Scheduled paths use a time source and reevaluate whether records still meet conditions."
      ],
      "fr": [
        "",
        "Screen Flow avec texte fixe ne convient pas à ce scénario : Les Scheduled Paths utilisent une date source et réévaluent les conditions.",
        "Flow before-save uniquement ne convient pas à ce scénario : Les Scheduled Paths utilisent une date source et réévaluent les conditions.",
        "Approval Process sans étape ne convient pas à ce scénario : Les Scheduled Paths utilisent une date source et réévaluent les conditions."
      ]
    }
  },
  {
    "id": "hard5-q50",
    "domain": "automation",
    "lessonId": "lesson-08",
    "topicId": "flow-builder",
    "type": "single",
    "question": {
      "en": "A service rep needs a guided multi-screen intake that creates a Case only after required answers are entered. Which flow type?",
      "fr": "Un agent support suit une saisie guidée sur plusieurs écrans et crée le Case après les réponses requises. Quel Flow ?"
    },
    "options": [
      {
        "en": "Screen Flow",
        "fr": "Screen Flow"
      },
      {
        "en": "Before-save record-triggered Flow",
        "fr": "Flow record-triggered before-save"
      },
      {
        "en": "Schedule-triggered Flow",
        "fr": "Flow schedule-triggered"
      },
      {
        "en": "Platform event Flow",
        "fr": "Flow Platform Event"
      }
    ],
    "answer": 0,
    "explanation": {
      "en": "Screen Flows support interactive steps and can create records after user input.",
      "fr": "Les Screen Flows prennent en charge les étapes interactives et créent des records après saisie."
    },
    "distractorExplanations": {
      "en": [
        "",
        "Before-save record-triggered Flow does not fit this scenario: Screen Flows support interactive steps and can create records after user input.",
        "Schedule-triggered Flow does not fit this scenario: Screen Flows support interactive steps and can create records after user input.",
        "Platform event Flow does not fit this scenario: Screen Flows support interactive steps and can create records after user input."
      ],
      "fr": [
        "",
        "Flow record-triggered before-save ne convient pas à ce scénario : Les Screen Flows prennent en charge les étapes interactives et créent des records après saisie.",
        "Flow schedule-triggered ne convient pas à ce scénario : Les Screen Flows prennent en charge les étapes interactives et créent des records après saisie.",
        "Flow Platform Event ne convient pas à ce scénario : Les Screen Flows prennent en charge les étapes interactives et créent des records après saisie."
      ]
    }
  },
  {
    "id": "hard5-q51",
    "domain": "automation",
    "lessonId": "lesson-08",
    "topicId": "flow-builder",
    "type": "single",
    "question": {
      "en": "Two flows need identical sub-process logic but different start conditions. What reduces duplicated elements?",
      "fr": "Deux Flows ont besoin de la même sous-logique mais des conditions de départ différentes. Que faire pour éviter la duplication ?"
    },
    "options": [
      {
        "en": "Extract an Autolaunched subflow",
        "fr": "Extraire un Subflow Autolaunched"
      },
      {
        "en": "Copy all elements into both flows",
        "fr": "Copier tous les éléments dans les deux Flows"
      },
      {
        "en": "Use a page layout",
        "fr": "Utiliser un Page Layout"
      },
      {
        "en": "Replace with sharing rules",
        "fr": "Remplacer par des Sharing Rules"
      }
    ],
    "answer": 0,
    "explanation": {
      "en": "A reusable Autolaunched subflow centralizes logic called by multiple flows.",
      "fr": "Un Subflow Autolaunched centralise une logique appelée par plusieurs Flows."
    },
    "distractorExplanations": {
      "en": [
        "",
        "Copy all elements into both flows does not fit this scenario: A reusable Autolaunched subflow centralizes logic called by multiple flows.",
        "Use a page layout does not fit this scenario: A reusable Autolaunched subflow centralizes logic called by multiple flows.",
        "Replace with sharing rules does not fit this scenario: A reusable Autolaunched subflow centralizes logic called by multiple flows."
      ],
      "fr": [
        "",
        "Copier tous les éléments dans les deux Flows ne convient pas à ce scénario : Un Subflow Autolaunched centralise une logique appelée par plusieurs Flows.",
        "Utiliser un Page Layout ne convient pas à ce scénario : Un Subflow Autolaunched centralise une logique appelée par plusieurs Flows.",
        "Remplacer par des Sharing Rules ne convient pas à ce scénario : Un Subflow Autolaunched centralise une logique appelée par plusieurs Flows."
      ]
    }
  },
  {
    "id": "hard5-q52",
    "domain": "automation",
    "lessonId": "lesson-08",
    "topicId": "approvals",
    "type": "single",
    "question": {
      "en": "A submitted record must lock while approval is pending and unlock after a final decision. Which process handles the approval lifecycle?",
      "fr": "Un record soumis est verrouillé en attente puis déverrouillé à la décision finale. Quel processus gère le cycle d’approbation ?"
    },
    "options": [
      {
        "en": "Approval Process with appropriate actions",
        "fr": "Approval Process avec actions adaptées"
      },
      {
        "en": "Assignment Rule",
        "fr": "Assignment Rule"
      },
      {
        "en": "Duplicate Rule",
        "fr": "Duplicate Rule"
      },
      {
        "en": "Scheduled Path alone",
        "fr": "Scheduled Path seul"
      }
    ],
    "answer": 0,
    "explanation": {
      "en": "Approval Processes manage submission, approver routing, and approval actions.",
      "fr": "Les Approval Processes gèrent la soumission, le routage aux approbateurs et les actions."
    },
    "distractorExplanations": {
      "en": [
        "",
        "Assignment Rule does not fit this scenario: Approval Processes manage submission, approver routing, and approval actions.",
        "Duplicate Rule does not fit this scenario: Approval Processes manage submission, approver routing, and approval actions.",
        "Scheduled Path alone does not fit this scenario: Approval Processes manage submission, approver routing, and approval actions."
      ],
      "fr": [
        "",
        "Assignment Rule ne convient pas à ce scénario : Les Approval Processes gèrent la soumission, le routage aux approbateurs et les actions.",
        "Duplicate Rule ne convient pas à ce scénario : Les Approval Processes gèrent la soumission, le routage aux approbateurs et les actions.",
        "Scheduled Path seul ne convient pas à ce scénario : Les Approval Processes gèrent la soumission, le routage aux approbateurs et les actions."
      ]
    }
  },
  {
    "id": "hard5-q53",
    "domain": "automation",
    "lessonId": "lesson-08",
    "topicId": "automation-governance",
    "type": "single",
    "question": {
      "en": "A field must be required only when a specific status is selected, for every save route. Which control is most reliable?",
      "fr": "Un champ est requis uniquement pour un statut donné, quel que soit le chemin de sauvegarde. Quel contrôle est le plus fiable ?"
    },
    "options": [
      {
        "en": "Validation Rule",
        "fr": "Validation Rule"
      },
      {
        "en": "Page Layout required marker only",
        "fr": "Indicateur requis du Page Layout uniquement"
      },
      {
        "en": "Path guidance only",
        "fr": "Path uniquement"
      },
      {
        "en": "Dashboard filter",
        "fr": "Filtre Dashboard"
      }
    ],
    "answer": 0,
    "explanation": {
      "en": "A Validation Rule enforces the condition on saves from supported entry points.",
      "fr": "Une Validation Rule impose la condition lors des sauvegardes depuis les points d’entrée pris en charge."
    },
    "distractorExplanations": {
      "en": [
        "",
        "Page Layout required marker only does not fit this scenario: A Validation Rule enforces the condition on saves from supported entry points.",
        "Path guidance only does not fit this scenario: A Validation Rule enforces the condition on saves from supported entry points.",
        "Dashboard filter does not fit this scenario: A Validation Rule enforces the condition on saves from supported entry points."
      ],
      "fr": [
        "",
        "Indicateur requis du Page Layout uniquement ne convient pas à ce scénario : Une Validation Rule impose la condition lors des sauvegardes depuis les points d’entrée pris en charge.",
        "Path uniquement ne convient pas à ce scénario : Une Validation Rule impose la condition lors des sauvegardes depuis les points d’entrée pris en charge.",
        "Filtre Dashboard ne convient pas à ce scénario : Une Validation Rule impose la condition lors des sauvegardes depuis les points d’entrée pris en charge."
      ]
    }
  },
  {
    "id": "hard5-q54",
    "domain": "automation",
    "lessonId": "lesson-08",
    "topicId": "order-execution",
    "type": "single",
    "question": {
      "en": "Several same-object before-save flows should run in a deliberate sequence. What can control their relative order?",
      "fr": "Plusieurs Flows before-save du même objet doivent suivre une séquence déterminée. Qu’est-ce qui règle leur ordre ?"
    },
    "options": [
      {
        "en": "Trigger Order values",
        "fr": "Valeurs Trigger Order"
      },
      {
        "en": "Approval step order",
        "fr": "Ordre des étapes d’approbation"
      },
      {
        "en": "Page layout order",
        "fr": "Ordre du Page Layout"
      },
      {
        "en": "Assignment rule order only",
        "fr": "Ordre des Assignment Rules uniquement"
      }
    ],
    "answer": 0,
    "explanation": {
      "en": "Trigger Order values order same-object flows of the same trigger type within execution rules.",
      "fr": "Les Trigger Order ordonnent les Flows du même objet et type dans les règles d’exécution."
    },
    "distractorExplanations": {
      "en": [
        "",
        "Approval step order does not fit this scenario: Trigger Order values order same-object flows of the same trigger type within execution rules.",
        "Page layout order does not fit this scenario: Trigger Order values order same-object flows of the same trigger type within execution rules.",
        "Assignment rule order only does not fit this scenario: Trigger Order values order same-object flows of the same trigger type within execution rules."
      ],
      "fr": [
        "",
        "Ordre des étapes d’approbation ne convient pas à ce scénario : Les Trigger Order ordonnent les Flows du même objet et type dans les règles d’exécution.",
        "Ordre du Page Layout ne convient pas à ce scénario : Les Trigger Order ordonnent les Flows du même objet et type dans les règles d’exécution.",
        "Ordre des Assignment Rules uniquement ne convient pas à ce scénario : Les Trigger Order ordonnent les Flows du même objet et type dans les règles d’exécution."
      ]
    }
  },
  {
    "id": "hard5-q55",
    "domain": "automation",
    "lessonId": "lesson-08",
    "topicId": "screen-scheduled-flow",
    "type": "single",
    "question": {
      "en": "A user must manually start a process, answer questions, then receive a guided next step. Which trigger type fits?",
      "fr": "Un utilisateur lance manuellement un processus, répond à des questions, puis reçoit une étape guidée. Quel type de déclenchement convient ?"
    },
    "options": [
      {
        "en": "Screen Flow launched by a supported entry point",
        "fr": "Screen Flow lancé depuis un point d’entrée pris en charge"
      },
      {
        "en": "Before-save record trigger",
        "fr": "Déclenchement record before-save"
      },
      {
        "en": "Scheduled Path",
        "fr": "Scheduled Path"
      },
      {
        "en": "Apex trigger order",
        "fr": "Ordre de trigger Apex"
      }
    ],
    "answer": 0,
    "explanation": {
      "en": "Screen Flows start through user interaction and can guide a process.",
      "fr": "Les Screen Flows démarrent par interaction et guident un processus."
    },
    "distractorExplanations": {
      "en": [
        "",
        "Before-save record trigger does not fit this scenario: Screen Flows start through user interaction and can guide a process.",
        "Scheduled Path does not fit this scenario: Screen Flows start through user interaction and can guide a process.",
        "Apex trigger order does not fit this scenario: Screen Flows start through user interaction and can guide a process."
      ],
      "fr": [
        "",
        "Déclenchement record before-save ne convient pas à ce scénario : Les Screen Flows démarrent par interaction et guident un processus.",
        "Scheduled Path ne convient pas à ce scénario : Les Screen Flows démarrent par interaction et guident un processus.",
        "Ordre de trigger Apex ne convient pas à ce scénario : Les Screen Flows démarrent par interaction et guident un processus."
      ]
    }
  },
  {
    "id": "hard5-q56",
    "domain": "agentforce",
    "lessonId": "lesson-09",
    "topicId": "agent-builder",
    "type": "multiple",
    "question": {
      "en": "An agent must answer from approved policy content and avoid using an unrelated CRM field. What should the design constrain? Choose 2.",
      "fr": "Un agent répond à partir des politiques approuvées et ne doit pas utiliser un champ CRM sans rapport. Que limiter dans la conception ? Choisis 2."
    },
    "options": [
      {
        "en": "Grounding sources and selected data context",
        "fr": "Sources de grounding et contexte de données sélectionné"
      },
      {
        "en": "Instructions for relevance and fallback",
        "fr": "Consignes de pertinence et de repli"
      },
      {
        "en": "Grant Modify All to the agent",
        "fr": "Accorder Modify All à l’agent"
      },
      {
        "en": "Remove all user access controls",
        "fr": "Supprimer les contrôles d’accès"
      },
      {
        "en": "Add more CRM objects to the agent’s data",
        "fr": "Ajouter plus d’objets CRM aux données de l’agent"
      }
    ],
    "answer": [
      0,
      1
    ],
    "explanation": {
      "en": "Source selection and instructions constrain the context; broad permissions are not a substitute for grounding design.",
      "fr": "Le choix des sources et les consignes limitent le contexte ; des permissions larges ne remplacent pas le grounding."
    },
    "distractorExplanations": {
      "en": [
        "",
        "",
        "Grant Modify All to the agent does not fit this scenario: Source selection and instructions constrain the context; broad permissions are not a substitute for grounding design.",
        "Remove all user access controls does not fit this scenario: Source selection and instructions constrain the context; broad permissions are not a substitute for grounding design.",
        "More data widens the context; the need is to keep the agent on approved policy content only."
      ],
      "fr": [
        "",
        "",
        "Accorder Modify All à l’agent ne convient pas à ce scénario : Le choix des sources et les consignes limitent le contexte ; des permissions larges ne remplacent pas le grounding.",
        "Supprimer les contrôles d’accès ne convient pas à ce scénario : Le choix des sources et les consignes limitent le contexte ; des permissions larges ne remplacent pas le grounding.",
        "Plus de données élargit le contexte ; le besoin est de limiter l’agent au contenu de politique approuvé."
      ]
    }
  },
  {
    "id": "hard5-q57",
    "domain": "agentforce",
    "lessonId": "lesson-09",
    "topicId": "prompt-builder",
    "type": "single",
    "question": {
      "en": "A prompt must summarize the current record and related data at runtime, not a saved static example. Which design fits?",
      "fr": "Un prompt résume le record actuel et ses données liées à l’exécution, pas un exemple statique. Quelle conception convient ?"
    },
    "options": [
      {
        "en": "Use template inputs and grounded record resources",
        "fr": "Utiliser des entrées de template et ressources record ancrées"
      },
      {
        "en": "Hard-code sample values",
        "fr": "Coder en dur des valeurs exemples"
      },
      {
        "en": "Use a list view as prompt text",
        "fr": "Utiliser une List View comme texte"
      },
      {
        "en": "Set OWD to Public Read/Write",
        "fr": "Définir OWD Public Read/Write"
      }
    ],
    "answer": 0,
    "explanation": {
      "en": "Runtime inputs and grounded resources supply the current context to a reusable prompt.",
      "fr": "Les entrées et ressources de grounding fournissent le contexte courant au prompt réutilisable."
    },
    "distractorExplanations": {
      "en": [
        "",
        "Hard-code sample values does not fit this scenario: Runtime inputs and grounded resources supply the current context to a reusable prompt.",
        "Use a list view as prompt text does not fit this scenario: Runtime inputs and grounded resources supply the current context to a reusable prompt.",
        "Set OWD to Public Read/Write does not fit this scenario: Runtime inputs and grounded resources supply the current context to a reusable prompt."
      ],
      "fr": [
        "",
        "Coder en dur des valeurs exemples ne convient pas à ce scénario : Les entrées et ressources de grounding fournissent le contexte courant au prompt réutilisable.",
        "Utiliser une List View comme texte ne convient pas à ce scénario : Les entrées et ressources de grounding fournissent le contexte courant au prompt réutilisable.",
        "Définir OWD Public Read/Write ne convient pas à ce scénario : Les entrées et ressources de grounding fournissent le contexte courant au prompt réutilisable."
      ]
    }
  },
  {
    "id": "hard5-q58",
    "domain": "agentforce",
    "lessonId": "lesson-09",
    "topicId": "agent-builder",
    "type": "multiple",
    "question": {
      "en": "An agent can take a consequential action. The admin wants to ensure it only acts within defined business rules. What should be configured and tested? Choose 2.",
      "fr": "Un agent peut exécuter une action sensible. L’admin veut limiter son action aux règles métier définies. Que configurer et tester ? Choisis 2."
    },
    "options": [
      {
        "en": "Action instructions and available inputs",
        "fr": "Consignes d’action et entrées disponibles"
      },
      {
        "en": "Expected outcomes and failure paths",
        "fr": "Résultats attendus et chemins d’échec"
      },
      {
        "en": "Grant broad access without review",
        "fr": "Accès large sans revue"
      },
      {
        "en": "Disable logging and testing",
        "fr": "Désactiver journalisation et tests"
      },
      {
        "en": "Rename the agent to describe its role",
        "fr": "Renommer l’agent pour décrire son rôle"
      }
    ],
    "answer": [
      0,
      1
    ],
    "explanation": {
      "en": "Defined action instructions and tests verify intended behavior and guard failure cases.",
      "fr": "Des consignes et tests vérifient le comportement attendu et les cas d’échec."
    },
    "distractorExplanations": {
      "en": [
        "",
        "",
        "Grant broad access without review does not fit this scenario: Defined action instructions and tests verify intended behavior and guard failure cases.",
        "Disable logging and testing does not fit this scenario: Defined action instructions and tests verify intended behavior and guard failure cases.",
        "A name describes the agent; it does not limit which actions it takes or how they are tested."
      ],
      "fr": [
        "",
        "",
        "Accès large sans revue ne convient pas à ce scénario : Des consignes et tests vérifient le comportement attendu et les cas d’échec.",
        "Désactiver journalisation et tests ne convient pas à ce scénario : Des consignes et tests vérifient le comportement attendu et les cas d’échec.",
        "Un nom décrit l’agent ; il ne limite pas les actions qu’il exécute ni la façon de les tester."
      ]
    }
  },
  {
    "id": "hard5-q59",
    "domain": "agentforce",
    "lessonId": "lesson-09",
    "topicId": "trust-layer",
    "type": "single",
    "question": {
      "en": "Grounded CRM content contains a field the requesting user cannot access. What is the key security question?",
      "fr": "Le contexte CRM contient un champ inaccessible à l’utilisateur demandeur. Quelle question de sécurité est essentielle ?"
    },
    "options": [
      {
        "en": "Which execution context governs retrieval?",
        "fr": "Quel contexte d’exécution gouverne la récupération ?"
      },
      {
        "en": "Which dashboard color is selected?",
        "fr": "Quelle couleur de Dashboard est choisie ?"
      },
      {
        "en": "Which Campaign is primary?",
        "fr": "Quelle Campaign est principale ?"
      },
      {
        "en": "Which fiscal year is active?",
        "fr": "Quel exercice fiscal est actif ?"
      }
    ],
    "answer": 0,
    "explanation": {
      "en": "Verify the execution context and its Salesforce permissions before trusting retrieved data.",
      "fr": "Vérifie le contexte d’exécution et ses permissions Salesforce avant de faire confiance aux données récupérées."
    },
    "distractorExplanations": {
      "en": [
        "",
        "Which dashboard color is selected? does not fit this scenario: Verify the execution context and its Salesforce permissions before trusting retrieved data.",
        "Which Campaign is primary? does not fit this scenario: Verify the execution context and its Salesforce permissions before trusting retrieved data.",
        "Which fiscal year is active? does not fit this scenario: Verify the execution context and its Salesforce permissions before trusting retrieved data."
      ],
      "fr": [
        "",
        "Quelle couleur de Dashboard est choisie ? ne convient pas à ce scénario : Vérifie le contexte d’exécution et ses permissions Salesforce avant de faire confiance aux données récupérées.",
        "Quelle Campaign est principale ? ne convient pas à ce scénario : Vérifie le contexte d’exécution et ses permissions Salesforce avant de faire confiance aux données récupérées.",
        "Quel exercice fiscal est actif ? ne convient pas à ce scénario : Vérifie le contexte d’exécution et ses permissions Salesforce avant de faire confiance aux données récupérées."
      ]
    }
  },
  {
    "id": "hard5-q60",
    "domain": "agentforce",
    "lessonId": "lesson-09",
    "topicId": "agentforce-governance",
    "type": "single",
    "question": {
      "en": "Before releasing a new agent topic, reviewers need repeatable tests for common and edge requests. What should they prepare?",
      "fr": "Avant de publier un topic d’agent, les réviseurs veulent tester des demandes courantes et limites. Que préparer ?"
    },
    "options": [
      {
        "en": "Representative test utterances and expected behavior",
        "fr": "Exemples de demandes et comportements attendus"
      },
      {
        "en": "A broader org-wide default",
        "fr": "Un OWD plus ouvert"
      },
      {
        "en": "A new report folder",
        "fr": "Un nouveau dossier de rapports"
      },
      {
        "en": "A larger Campaign budget",
        "fr": "Un budget Campaign plus élevé"
      }
    ],
    "answer": 0,
    "explanation": {
      "en": "Representative tests help validate topic routing, responses, and actions before release.",
      "fr": "Des tests représentatifs valident le routage, les réponses et actions avant publication."
    },
    "distractorExplanations": {
      "en": [
        "",
        "A broader org-wide default does not fit this scenario: Representative tests help validate topic routing, responses, and actions before release.",
        "A new report folder does not fit this scenario: Representative tests help validate topic routing, responses, and actions before release.",
        "A larger Campaign budget does not fit this scenario: Representative tests help validate topic routing, responses, and actions before release."
      ],
      "fr": [
        "",
        "Un OWD plus ouvert ne convient pas à ce scénario : Des tests représentatifs valident le routage, les réponses et actions avant publication.",
        "Un nouveau dossier de rapports ne convient pas à ce scénario : Des tests représentatifs valident le routage, les réponses et actions avant publication.",
        "Un budget Campaign plus élevé ne convient pas à ce scénario : Des tests représentatifs valident le routage, les réponses et actions avant publication."
      ]
    }
  },
  {
    "id": "hard6-q01",
    "domain": "config",
    "lessonId": "lesson-02",
    "topicId": "security-layers",
    "type": "multiple",
    "question": {
      "en": "A contractor should create and edit Cases but must not delete them; record visibility stays private. Which access combination is appropriate? Choose 2.",
      "fr": "Un prestataire doit créer et modifier des Cases sans les supprimer ; la visibilité reste privée. Quelle combinaison convient ? Choisis 2."
    },
    "options": [
      {
        "en": "Grant object Create and Edit only",
        "fr": "Accorder Create et Edit sur l’objet uniquement"
      },
      {
        "en": "Keep record sharing restrictive",
        "fr": "Garder le partage des records restrictif"
      },
      {
        "en": "Grant Modify All",
        "fr": "Accorder Modify All"
      },
      {
        "en": "Set OWD to Public Read/Write",
        "fr": "OWD Public Read/Write"
      },
      {
        "en": "Grant View All on Cases",
        "fr": "Accorder View All sur les Cases"
      }
    ],
    "answer": [
      0,
      1
    ],
    "explanation": {
      "en": "Object permissions govern actions; OWD governs the baseline visibility of records.",
      "fr": "Les permissions objet contrôlent les actions ; l’OWD contrôle la visibilité de base des records."
    },
    "distractorExplanations": {
      "en": [
        "",
        "",
        "Grant Modify All does not fit this scenario: Object permissions govern actions; OWD governs the baseline visibility of records.",
        "Set OWD to Public Read/Write does not fit this scenario: Object permissions govern actions; OWD governs the baseline visibility of records.",
        "View All opens every Case to the contractor, which breaks the private visibility requirement."
      ],
      "fr": [
        "",
        "",
        "Accorder Modify All ne convient pas à ce scénario : Les permissions objet contrôlent les actions ; l’OWD contrôle la visibilité de base des records.",
        "OWD Public Read/Write ne convient pas à ce scénario : Les permissions objet contrôlent les actions ; l’OWD contrôle la visibilité de base des records.",
        "View All ouvre tous les Cases au prestataire, ce qui casse l’exigence de visibilité privée."
      ]
    }
  },
  {
    "id": "hard6-q02",
    "domain": "config",
    "lessonId": "lesson-02",
    "topicId": "profiles-permissions",
    "type": "single",
    "question": {
      "en": "A team needs a new app assigned to a group without granting access to every object in the org. What should the admin distinguish?",
      "fr": "Une équipe doit recevoir une nouvelle app sans accéder à tous les objets de l’org. Quelle distinction faire ?"
    },
    "options": [
      {
        "en": "App visibility from object permissions",
        "fr": "Visibilité de l’app et permissions objet"
      },
      {
        "en": "OWD from locale",
        "fr": "OWD et locale"
      },
      {
        "en": "Fiscal year from currency",
        "fr": "Exercice fiscal et devise"
      },
      {
        "en": "Campaign from Opportunity",
        "fr": "Campaign et Opportunity"
      }
    ],
    "answer": 0,
    "explanation": {
      "en": "App access and object permissions are separate; granting one does not automatically grant the other.",
      "fr": "L’accès à l’app et les permissions objet sont distincts ; l’un n’accorde pas l’autre."
    },
    "distractorExplanations": {
      "en": [
        "",
        "OWD from locale does not fit this scenario: App access and object permissions are separate; granting one does not automatically grant the other.",
        "Fiscal year from currency does not fit this scenario: App access and object permissions are separate; granting one does not automatically grant the other.",
        "Campaign from Opportunity does not fit this scenario: App access and object permissions are separate; granting one does not automatically grant the other."
      ],
      "fr": [
        "",
        "OWD et locale ne convient pas à ce scénario : L’accès à l’app et les permissions objet sont distincts ; l’un n’accorde pas l’autre.",
        "Exercice fiscal et devise ne convient pas à ce scénario : L’accès à l’app et les permissions objet sont distincts ; l’un n’accorde pas l’autre.",
        "Campaign et Opportunity ne convient pas à ce scénario : L’accès à l’app et les permissions objet sont distincts ; l’un n’accorde pas l’autre."
      ]
    }
  },
  {
    "id": "hard6-q03",
    "domain": "config",
    "lessonId": "lesson-02",
    "topicId": "role-hierarchy-sharing",
    "type": "single",
    "question": {
      "en": "A manager above a record owner can see the record, but a peer cannot. Which mechanism most likely explains the manager’s access?",
      "fr": "Un manager au-dessus du propriétaire voit le record, mais pas son pair. Quel mécanisme explique probablement l’accès du manager ?"
    },
    "options": [
      {
        "en": "Role hierarchy",
        "fr": "Hiérarchie des rôles"
      },
      {
        "en": "Field-Level Security",
        "fr": "Field-Level Security"
      },
      {
        "en": "Record Type",
        "fr": "Record Type"
      },
      {
        "en": "Page Layout",
        "fr": "Page Layout"
      }
    ],
    "answer": 0,
    "explanation": {
      "en": "The role hierarchy can open record access to users above the owner, subject to object settings.",
      "fr": "La hiérarchie peut ouvrir l’accès aux utilisateurs au-dessus du propriétaire, selon les réglages objet."
    },
    "distractorExplanations": {
      "en": [
        "",
        "Field-Level Security does not fit this scenario: The role hierarchy can open record access to users above the owner, subject to object settings.",
        "Record Type does not fit this scenario: The role hierarchy can open record access to users above the owner, subject to object settings.",
        "Page Layout does not fit this scenario: The role hierarchy can open record access to users above the owner, subject to object settings."
      ],
      "fr": [
        "",
        "Field-Level Security ne convient pas à ce scénario : La hiérarchie peut ouvrir l’accès aux utilisateurs au-dessus du propriétaire, selon les réglages objet.",
        "Record Type ne convient pas à ce scénario : La hiérarchie peut ouvrir l’accès aux utilisateurs au-dessus du propriétaire, selon les réglages objet.",
        "Page Layout ne convient pas à ce scénario : La hiérarchie peut ouvrir l’accès aux utilisateurs au-dessus du propriétaire, selon les réglages objet."
      ]
    }
  },
  {
    "id": "hard6-q04",
    "domain": "config",
    "lessonId": "lesson-02",
    "topicId": "org-wide-defaults",
    "type": "single",
    "question": {
      "en": "A team needs to share only records meeting a territory condition with another group, while leaving unrelated records private. What is the best fit?",
      "fr": "Une équipe partage uniquement les records répondant à une condition de territoire, tout en gardant les autres privés. Quel outil convient ?"
    },
    "options": [
      {
        "en": "Criteria-based sharing rule",
        "fr": "Criteria-Based Sharing Rule"
      },
      {
        "en": "Public Read/Write OWD",
        "fr": "OWD Public Read/Write"
      },
      {
        "en": "Permission Set",
        "fr": "Permission Set"
      },
      {
        "en": "Login Hours",
        "fr": "Login Hours"
      }
    ],
    "answer": 0,
    "explanation": {
      "en": "Criteria-based sharing opens access only for records that meet specified criteria.",
      "fr": "Une Criteria-Based Sharing Rule ouvre l’accès uniquement aux records répondant aux critères."
    },
    "distractorExplanations": {
      "en": [
        "",
        "Public Read/Write OWD does not fit this scenario: Criteria-based sharing opens access only for records that meet specified criteria.",
        "Permission Set does not fit this scenario: Criteria-based sharing opens access only for records that meet specified criteria.",
        "Login Hours does not fit this scenario: Criteria-based sharing opens access only for records that meet specified criteria."
      ],
      "fr": [
        "",
        "OWD Public Read/Write ne convient pas à ce scénario : Une Criteria-Based Sharing Rule ouvre l’accès uniquement aux records répondant aux critères.",
        "Permission Set ne convient pas à ce scénario : Une Criteria-Based Sharing Rule ouvre l’accès uniquement aux records répondant aux critères.",
        "Login Hours ne convient pas à ce scénario : Une Criteria-Based Sharing Rule ouvre l’accès uniquement aux records répondant aux critères."
      ]
    }
  },
  {
    "id": "hard6-q05",
    "domain": "config",
    "lessonId": "lesson-02",
    "topicId": "login-security",
    "type": "single",
    "question": {
      "en": "A user is blocked only from an untrusted network, regardless of time of day. What should the admin inspect first?",
      "fr": "Un utilisateur est bloqué uniquement depuis un réseau non approuvé, quelle que soit l’heure. Que vérifier en premier ?"
    },
    "options": [
      {
        "en": "Login IP ranges or network verification controls",
        "fr": "Plages IP ou contrôles de vérification réseau"
      },
      {
        "en": "Profile Login Hours",
        "fr": "Login Hours du Profile"
      },
      {
        "en": "Fiscal year",
        "fr": "Exercice fiscal"
      },
      {
        "en": "Record Type assignment",
        "fr": "Attribution du Record Type"
      }
    ],
    "answer": 0,
    "explanation": {
      "en": "IP restrictions affect the network from which users may log in; Login Hours control time windows.",
      "fr": "Les restrictions IP contrôlent le réseau de connexion ; Login Hours contrôlent les horaires."
    },
    "distractorExplanations": {
      "en": [
        "",
        "Profile Login Hours does not fit this scenario: IP restrictions affect the network from which users may log in; Login Hours control time windows.",
        "Fiscal year does not fit this scenario: IP restrictions affect the network from which users may log in; Login Hours control time windows.",
        "Record Type assignment does not fit this scenario: IP restrictions affect the network from which users may log in; Login Hours control time windows."
      ],
      "fr": [
        "",
        "Login Hours du Profile ne convient pas à ce scénario : Les restrictions IP contrôlent le réseau de connexion ; Login Hours contrôlent les horaires.",
        "Exercice fiscal ne convient pas à ce scénario : Les restrictions IP contrôlent le réseau de connexion ; Login Hours contrôlent les horaires.",
        "Attribution du Record Type ne convient pas à ce scénario : Les restrictions IP contrôlent le réseau de connexion ; Login Hours contrôlent les horaires."
      ]
    }
  },
  {
    "id": "hard6-q06",
    "domain": "config",
    "lessonId": "lesson-02",
    "topicId": "sandboxes",
    "type": "single",
    "question": {
      "en": "A tester needs a recent but limited subset of production records chosen by a template. Which environment?",
      "fr": "Un testeur veut un échantillon récent mais limité des records de production, choisi avec un template. Quel environnement ?"
    },
    "options": [
      {
        "en": "Partial Copy sandbox",
        "fr": "Partial Copy sandbox"
      },
      {
        "en": "Developer sandbox",
        "fr": "Developer sandbox"
      },
      {
        "en": "Full sandbox",
        "fr": "Full sandbox"
      },
      {
        "en": "Production org",
        "fr": "Org de production"
      }
    ],
    "answer": 0,
    "explanation": {
      "en": "Partial Copy uses a Sandbox Template to include a selected sample of production data.",
      "fr": "Partial Copy utilise un Sandbox Template pour inclure un échantillon de données de production."
    },
    "distractorExplanations": {
      "en": [
        "",
        "Developer sandbox does not fit this scenario: Partial Copy uses a Sandbox Template to include a selected sample of production data.",
        "Full sandbox does not fit this scenario: Partial Copy uses a Sandbox Template to include a selected sample of production data.",
        "Production org does not fit this scenario: Partial Copy uses a Sandbox Template to include a selected sample of production data."
      ],
      "fr": [
        "",
        "Developer sandbox ne convient pas à ce scénario : Partial Copy utilise un Sandbox Template pour inclure un échantillon de données de production.",
        "Full sandbox ne convient pas à ce scénario : Partial Copy utilise un Sandbox Template pour inclure un échantillon de données de production.",
        "Org de production ne convient pas à ce scénario : Partial Copy utilise un Sandbox Template pour inclure un échantillon de données de production."
      ]
    }
  },
  {
    "id": "hard6-q07",
    "domain": "config",
    "lessonId": "lesson-02",
    "topicId": "locale-currency-fiscal",
    "type": "single",
    "question": {
      "en": "Users need a nonstandard fiscal period structure that cannot be represented by the standard fiscal year. What should the admin evaluate?",
      "fr": "Les utilisateurs ont besoin de périodes fiscales non standard incompatibles avec l’exercice standard. Que doit évaluer l’admin ?"
    },
    "options": [
      {
        "en": "Custom Fiscal Year",
        "fr": "Custom Fiscal Year"
      },
      {
        "en": "User locale",
        "fr": "Locale utilisateur"
      },
      {
        "en": "Session timeout",
        "fr": "Session timeout"
      },
      {
        "en": "Profile Login Hours",
        "fr": "Login Hours du Profile"
      }
    ],
    "answer": 0,
    "explanation": {
      "en": "A Custom Fiscal Year supports a fiscal structure that differs from the standard calendar pattern.",
      "fr": "Un Custom Fiscal Year prend en charge une structure différente de l’exercice standard."
    },
    "distractorExplanations": {
      "en": [
        "",
        "User locale does not fit this scenario: A Custom Fiscal Year supports a fiscal structure that differs from the standard calendar pattern.",
        "Session timeout does not fit this scenario: A Custom Fiscal Year supports a fiscal structure that differs from the standard calendar pattern.",
        "Profile Login Hours does not fit this scenario: A Custom Fiscal Year supports a fiscal structure that differs from the standard calendar pattern."
      ],
      "fr": [
        "",
        "Locale utilisateur ne convient pas à ce scénario : Un Custom Fiscal Year prend en charge une structure différente de l’exercice standard.",
        "Session timeout ne convient pas à ce scénario : Un Custom Fiscal Year prend en charge une structure différente de l’exercice standard.",
        "Login Hours du Profile ne convient pas à ce scénario : Un Custom Fiscal Year prend en charge une structure différente de l’exercice standard."
      ]
    }
  },
  {
    "id": "hard6-q08",
    "domain": "config",
    "lessonId": "lesson-02",
    "topicId": "user-management",
    "type": "single",
    "question": {
      "en": "An employee leaves permanently. Their user must no longer log in and their records must be transferred. What is the correct lifecycle approach?",
      "fr": "Un employé quitte définitivement l’entreprise ; il ne doit plus se connecter et ses records doivent être transférés. Quelle démarche suivre ?"
    },
    "options": [
      {
        "en": "Deactivate the user and reassign records",
        "fr": "Désactiver l’utilisateur et réattribuer ses records"
      },
      {
        "en": "Delete the user record",
        "fr": "Supprimer l’utilisateur"
      },
      {
        "en": "Change only the locale",
        "fr": "Changer uniquement le locale"
      },
      {
        "en": "Remove field permissions only",
        "fr": "Retirer uniquement les permissions de champ"
      }
    ],
    "answer": 0,
    "explanation": {
      "en": "Deactivation prevents future login while preserving the audit trail; reassign records separately.",
      "fr": "La désactivation empêche les connexions et conserve la traçabilité ; les records se réattribuent séparément."
    },
    "distractorExplanations": {
      "en": [
        "",
        "Delete the user record does not fit this scenario: Deactivation prevents future login while preserving the audit trail; reassign records separately.",
        "Change only the locale does not fit this scenario: Deactivation prevents future login while preserving the audit trail; reassign records separately.",
        "Remove field permissions only does not fit this scenario: Deactivation prevents future login while preserving the audit trail; reassign records separately."
      ],
      "fr": [
        "",
        "Supprimer l’utilisateur ne convient pas à ce scénario : La désactivation empêche les connexions et conserve la traçabilité ; les records se réattribuent séparément.",
        "Changer uniquement le locale ne convient pas à ce scénario : La désactivation empêche les connexions et conserve la traçabilité ; les records se réattribuent séparément.",
        "Retirer uniquement les permissions de champ ne convient pas à ce scénario : La désactivation empêche les connexions et conserve la traçabilité ; les records se réattribuent séparément."
      ]
    }
  },
  {
    "id": "hard6-q09",
    "domain": "config",
    "lessonId": "lesson-02",
    "topicId": "licenses",
    "type": "single",
    "question": {
      "en": "A permission is visible in Setup but cannot be assigned because the org has no available feature entitlement. What should be checked?",
      "fr": "Une permission apparaît dans Setup mais ne peut pas être attribuée faute d’entitlement disponible. Que vérifier ?"
    },
    "options": [
      {
        "en": "User license and feature license availability",
        "fr": "Disponibilité de la User License et Feature License"
      },
      {
        "en": "Report folder",
        "fr": "Dossier de rapport"
      },
      {
        "en": "Dashboard refresh",
        "fr": "Actualisation du Dashboard"
      },
      {
        "en": "Campaign Member status",
        "fr": "Statut Campaign Member"
      }
    ],
    "answer": 0,
    "explanation": {
      "en": "Licenses determine which feature entitlements can be assigned to users.",
      "fr": "Les licences déterminent quels entitlements de fonctionnalité peuvent être attribués."
    },
    "distractorExplanations": {
      "en": [
        "",
        "Report folder does not fit this scenario: Licenses determine which feature entitlements can be assigned to users.",
        "Dashboard refresh does not fit this scenario: Licenses determine which feature entitlements can be assigned to users.",
        "Campaign Member status does not fit this scenario: Licenses determine which feature entitlements can be assigned to users."
      ],
      "fr": [
        "",
        "Dossier de rapport ne convient pas à ce scénario : Les licences déterminent quels entitlements de fonctionnalité peuvent être attribués.",
        "Actualisation du Dashboard ne convient pas à ce scénario : Les licences déterminent quels entitlements de fonctionnalité peuvent être attribués.",
        "Statut Campaign Member ne convient pas à ce scénario : Les licences déterminent quels entitlements de fonctionnalité peuvent être attribués."
      ]
    }
  },
  {
    "id": "hard6-q10",
    "domain": "objects",
    "lessonId": "lesson-03",
    "topicId": "object-relationships",
    "type": "single",
    "question": {
      "en": "A custom object needs a many-to-many relationship between Projects and Skills, with fields on the association itself. What design fits?",
      "fr": "Un objet custom doit créer une relation plusieurs-à-plusieurs entre Projects et Skills, avec des champs sur l’association. Quelle conception convient ?"
    },
    "options": [
      {
        "en": "Junction object with two Master-Detail relationships",
        "fr": "Junction Object avec deux Master-Detail"
      },
      {
        "en": "Formula field on Project",
        "fr": "Formula sur Project"
      },
      {
        "en": "One lookup on Skill only",
        "fr": "Une Lookup sur Skill uniquement"
      },
      {
        "en": "Record Type on Account",
        "fr": "Record Type sur Account"
      }
    ],
    "answer": 0,
    "explanation": {
      "en": "A junction object represents the association and can store attributes of that relationship.",
      "fr": "Un Junction Object représente l’association et peut stocker les attributs de cette relation."
    },
    "distractorExplanations": {
      "en": [
        "",
        "Formula field on Project does not fit this scenario: A junction object represents the association and can store attributes of that relationship.",
        "One lookup on Skill only does not fit this scenario: A junction object represents the association and can store attributes of that relationship.",
        "Record Type on Account does not fit this scenario: A junction object represents the association and can store attributes of that relationship."
      ],
      "fr": [
        "",
        "Formula sur Project ne convient pas à ce scénario : Un Junction Object représente l’association et peut stocker les attributs de cette relation.",
        "Une Lookup sur Skill uniquement ne convient pas à ce scénario : Un Junction Object représente l’association et peut stocker les attributs de cette relation.",
        "Record Type sur Account ne convient pas à ce scénario : Un Junction Object représente l’association et peut stocker les attributs de cette relation."
      ]
    }
  },
  {
    "id": "hard6-q11",
    "domain": "objects",
    "lessonId": "lesson-03",
    "topicId": "object-relationships",
    "type": "single",
    "question": {
      "en": "A child record must keep its own owner and sharing, and deleting the parent must not force its deletion. Which relationship?",
      "fr": "Un enfant garde son propriétaire et son partage ; supprimer le parent ne doit pas imposer sa suppression. Quelle relation ?"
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
        "en": "Roll-Up Summary",
        "fr": "Roll-Up Summary"
      },
      {
        "en": "Record Type",
        "fr": "Record Type"
      }
    ],
    "answer": 0,
    "explanation": {
      "en": "Lookup preserves independent ownership and does not inherently cascade-delete the child.",
      "fr": "Lookup préserve un propriétaire indépendant et n’impose pas la suppression en cascade."
    },
    "distractorExplanations": {
      "en": [
        "",
        "Master-Detail does not fit this scenario: Lookup preserves independent ownership and does not inherently cascade-delete the child.",
        "Roll-Up Summary does not fit this scenario: Lookup preserves independent ownership and does not inherently cascade-delete the child.",
        "Record Type does not fit this scenario: Lookup preserves independent ownership and does not inherently cascade-delete the child."
      ],
      "fr": [
        "",
        "Master-Detail ne convient pas à ce scénario : Lookup préserve un propriétaire indépendant et n’impose pas la suppression en cascade.",
        "Roll-Up Summary ne convient pas à ce scénario : Lookup préserve un propriétaire indépendant et n’impose pas la suppression en cascade.",
        "Record Type ne convient pas à ce scénario : Lookup préserve un propriétaire indépendant et n’impose pas la suppression en cascade."
      ]
    }
  },
  {
    "id": "hard6-q12",
    "domain": "objects",
    "lessonId": "lesson-03",
    "topicId": "fields-data-types",
    "type": "single",
    "question": {
      "en": "The external system uses a unique customer code to match records during imports. Which field configuration is most useful?",
      "fr": "Le système externe utilise un code client unique pour faire correspondre les records à l’import. Quel réglage de champ est le plus utile ?"
    },
    "options": [
      {
        "en": "External ID and unique where appropriate",
        "fr": "External ID et unique si nécessaire"
      },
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
      }
    ],
    "answer": 0,
    "explanation": {
      "en": "An External ID stores an external key and can be marked unique to support reliable matching.",
      "fr": "Un External ID stocke une clé externe et peut être unique pour fiabiliser le matching."
    },
    "distractorExplanations": {
      "en": [
        "",
        "Long Text Area does not fit this scenario: An External ID stores an external key and can be marked unique to support reliable matching.",
        "Formula does not fit this scenario: An External ID stores an external key and can be marked unique to support reliable matching.",
        "Roll-Up Summary does not fit this scenario: An External ID stores an external key and can be marked unique to support reliable matching."
      ],
      "fr": [
        "",
        "Long Text Area ne convient pas à ce scénario : Un External ID stocke une clé externe et peut être unique pour fiabiliser le matching.",
        "Formula ne convient pas à ce scénario : Un External ID stocke une clé externe et peut être unique pour fiabiliser le matching.",
        "Roll-Up Summary ne convient pas à ce scénario : Un External ID stocke une clé externe et peut être unique pour fiabiliser le matching."
      ]
    }
  },
  {
    "id": "hard6-q13",
    "domain": "objects",
    "lessonId": "lesson-03",
    "topicId": "fields-data-types",
    "type": "single",
    "question": {
      "en": "A custom field conversion may discard values, and the admin must preserve existing data. What should happen first?",
      "fr": "Une conversion de type de champ peut perdre des valeurs ; l’admin doit préserver les données existantes. Que faire d’abord ?"
    },
    "options": [
      {
        "en": "Review Salesforce conversion warnings and back up/export the data",
        "fr": "Lire les avertissements et sauvegarder/exporter les données"
      },
      {
        "en": "Change the field directly in production",
        "fr": "Modifier directement en production"
      },
      {
        "en": "Delete records that fail",
        "fr": "Supprimer les records en erreur"
      },
      {
        "en": "Change OWD",
        "fr": "Modifier l’OWD"
      }
    ],
    "answer": 0,
    "explanation": {
      "en": "Field type changes can affect stored values; assess warnings and preserve a backup before changing.",
      "fr": "Un changement de type peut affecter les valeurs ; vérifie les avertissements et sauvegarde avant modification."
    },
    "distractorExplanations": {
      "en": [
        "",
        "Change the field directly in production does not fit this scenario: Field type changes can affect stored values; assess warnings and preserve a backup before changing.",
        "Delete records that fail does not fit this scenario: Field type changes can affect stored values; assess warnings and preserve a backup before changing.",
        "Change OWD does not fit this scenario: Field type changes can affect stored values; assess warnings and preserve a backup before changing."
      ],
      "fr": [
        "",
        "Modifier directement en production ne convient pas à ce scénario : Un changement de type peut affecter les valeurs ; vérifie les avertissements et sauvegarde avant modification.",
        "Supprimer les records en erreur ne convient pas à ce scénario : Un changement de type peut affecter les valeurs ; vérifie les avertissements et sauvegarde avant modification.",
        "Modifier l’OWD ne convient pas à ce scénario : Un changement de type peut affecter les valeurs ; vérifie les avertissements et sauvegarde avant modification."
      ]
    }
  },
  {
    "id": "hard6-q14",
    "domain": "objects",
    "lessonId": "lesson-03",
    "topicId": "record-types-processes",
    "type": "single",
    "question": {
      "en": "A support team needs different Case Status values, but the org should keep one Case object. What is the intended configuration?",
      "fr": "Le support a besoin de valeurs Case Status différentes, mais l’org garde un seul objet Case. Quel paramétrage est prévu ?"
    },
    "options": [
      {
        "en": "Record Types mapped to Business Processes",
        "fr": "Record Types associés aux Business Processes"
      },
      {
        "en": "Separate OWD for each status",
        "fr": "OWD par statut"
      },
      {
        "en": "A new Case object per team",
        "fr": "Un objet Case par équipe"
      },
      {
        "en": "A formula for each status",
        "fr": "Une Formula par statut"
      }
    ],
    "answer": 0,
    "explanation": {
      "en": "Record Types can select different Case Business Processes and their available statuses.",
      "fr": "Les Record Types peuvent sélectionner des Business Processes Case et leurs statuts disponibles."
    },
    "distractorExplanations": {
      "en": [
        "",
        "Separate OWD for each status does not fit this scenario: Record Types can select different Case Business Processes and their available statuses.",
        "A new Case object per team does not fit this scenario: Record Types can select different Case Business Processes and their available statuses.",
        "A formula for each status does not fit this scenario: Record Types can select different Case Business Processes and their available statuses."
      ],
      "fr": [
        "",
        "OWD par statut ne convient pas à ce scénario : Les Record Types peuvent sélectionner des Business Processes Case et leurs statuts disponibles.",
        "Un objet Case par équipe ne convient pas à ce scénario : Les Record Types peuvent sélectionner des Business Processes Case et leurs statuts disponibles.",
        "Une Formula par statut ne convient pas à ce scénario : Les Record Types peuvent sélectionner des Business Processes Case et leurs statuts disponibles."
      ]
    }
  },
  {
    "id": "hard6-q15",
    "domain": "objects",
    "lessonId": "lesson-03",
    "topicId": "record-types-processes",
    "type": "single",
    "question": {
      "en": "A user can select the correct record type but sees an irrelevant picklist value. What mapping should be reviewed?",
      "fr": "Un utilisateur choisit le bon Record Type mais voit une valeur de picklist inadaptée. Quel mapping vérifier ?"
    },
    "options": [
      {
        "en": "Picklist values assigned to the Record Type",
        "fr": "Valeurs de picklist attribuées au Record Type"
      },
      {
        "en": "Dashboard folder sharing",
        "fr": "Partage du dossier Dashboard"
      },
      {
        "en": "Case queue membership",
        "fr": "Membre de Case Queue"
      },
      {
        "en": "Session timeout",
        "fr": "Session timeout"
      }
    ],
    "answer": 0,
    "explanation": {
      "en": "Record Types can restrict the picklist values available to users.",
      "fr": "Les Record Types peuvent restreindre les valeurs de picklist disponibles."
    },
    "distractorExplanations": {
      "en": [
        "",
        "Dashboard folder sharing does not fit this scenario: Record Types can restrict the picklist values available to users.",
        "Case queue membership does not fit this scenario: Record Types can restrict the picklist values available to users.",
        "Session timeout does not fit this scenario: Record Types can restrict the picklist values available to users."
      ],
      "fr": [
        "",
        "Partage du dossier Dashboard ne convient pas à ce scénario : Les Record Types peuvent restreindre les valeurs de picklist disponibles.",
        "Membre de Case Queue ne convient pas à ce scénario : Les Record Types peuvent restreindre les valeurs de picklist disponibles.",
        "Session timeout ne convient pas à ce scénario : Les Record Types peuvent restreindre les valeurs de picklist disponibles."
      ]
    }
  },
  {
    "id": "hard6-q16",
    "domain": "objects",
    "lessonId": "lesson-03",
    "topicId": "page-layouts",
    "type": "single",
    "question": {
      "en": "A field should be visible on a record edit form only for one profile. What should be configured?",
      "fr": "Un champ doit apparaître sur le formulaire d’édition uniquement pour un Profile. Que configurer ?"
    },
    "options": [
      {
        "en": "Profile-specific Page Layout assignment and field access",
        "fr": "Attribution Page Layout par Profile et accès au champ"
      },
      {
        "en": "OWD",
        "fr": "OWD"
      },
      {
        "en": "Campaign Influence",
        "fr": "Campaign Influence"
      },
      {
        "en": "Sharing Rule",
        "fr": "Sharing Rule"
      }
    ],
    "answer": 0,
    "explanation": {
      "en": "Page Layout assignment controls presentation; field permissions still determine whether it is accessible.",
      "fr": "L’attribution Page Layout contrôle la présentation ; les permissions déterminent toujours l’accès au champ."
    },
    "distractorExplanations": {
      "en": [
        "",
        "OWD does not fit this scenario: Page Layout assignment controls presentation; field permissions still determine whether it is accessible.",
        "Campaign Influence does not fit this scenario: Page Layout assignment controls presentation; field permissions still determine whether it is accessible.",
        "Sharing Rule does not fit this scenario: Page Layout assignment controls presentation; field permissions still determine whether it is accessible."
      ],
      "fr": [
        "",
        "OWD ne convient pas à ce scénario : L’attribution Page Layout contrôle la présentation ; les permissions déterminent toujours l’accès au champ.",
        "Campaign Influence ne convient pas à ce scénario : L’attribution Page Layout contrôle la présentation ; les permissions déterminent toujours l’accès au champ.",
        "Sharing Rule ne convient pas à ce scénario : L’attribution Page Layout contrôle la présentation ; les permissions déterminent toujours l’accès au champ."
      ]
    }
  },
  {
    "id": "hard6-q17",
    "domain": "objects",
    "lessonId": "lesson-03",
    "topicId": "lightning-app-builder",
    "type": "single",
    "question": {
      "en": "A Lightning page should show a region only when a record has a particular status and the viewer has a specified permission. What should be used?",
      "fr": "Une Lightning Page affiche une zone si le statut du record et une permission du lecteur correspondent. Que configurer ?"
    },
    "options": [
      {
        "en": "Component visibility filters using record and permission criteria",
        "fr": "Filtres de visibilité selon record et permission"
      },
      {
        "en": "OWD",
        "fr": "OWD"
      },
      {
        "en": "Record ownership only",
        "fr": "Propriétaire uniquement"
      },
      {
        "en": "A campaign rule",
        "fr": "Règle Campaign"
      }
    ],
    "answer": 0,
    "explanation": {
      "en": "Component visibility can combine supported record-field and user-permission criteria.",
      "fr": "La visibilité de composant peut combiner des critères de champ et de permission utilisateur pris en charge."
    },
    "distractorExplanations": {
      "en": [
        "",
        "OWD does not fit this scenario: Component visibility can combine supported record-field and user-permission criteria.",
        "Record ownership only does not fit this scenario: Component visibility can combine supported record-field and user-permission criteria.",
        "A campaign rule does not fit this scenario: Component visibility can combine supported record-field and user-permission criteria."
      ],
      "fr": [
        "",
        "OWD ne convient pas à ce scénario : La visibilité de composant peut combiner des critères de champ et de permission utilisateur pris en charge.",
        "Propriétaire uniquement ne convient pas à ce scénario : La visibilité de composant peut combiner des critères de champ et de permission utilisateur pris en charge.",
        "Règle Campaign ne convient pas à ce scénario : La visibilité de composant peut combiner des critères de champ et de permission utilisateur pris en charge."
      ]
    }
  },
  {
    "id": "hard6-q18",
    "domain": "objects",
    "lessonId": "lesson-03",
    "topicId": "fields-data-types",
    "type": "single",
    "question": {
      "en": "A manager wants the first visible field values prioritized at the top of a record for quick scanning. Which layout is relevant?",
      "fr": "Un manager veut prioriser certains champs en haut du record pour les consulter rapidement. Quel layout convient ?"
    },
    "options": [
      {
        "en": "Compact Layout",
        "fr": "Compact Layout"
      },
      {
        "en": "Page Layout only",
        "fr": "Page Layout uniquement"
      },
      {
        "en": "Schema Builder",
        "fr": "Schema Builder"
      },
      {
        "en": "Business Process",
        "fr": "Business Process"
      }
    ],
    "answer": 0,
    "explanation": {
      "en": "Compact Layout highlights selected key fields near the top of a record.",
      "fr": "Le Compact Layout met en évidence les champs clés en haut du record."
    },
    "distractorExplanations": {
      "en": [
        "",
        "Page Layout only does not fit this scenario: Compact Layout highlights selected key fields near the top of a record.",
        "Schema Builder does not fit this scenario: Compact Layout highlights selected key fields near the top of a record.",
        "Business Process does not fit this scenario: Compact Layout highlights selected key fields near the top of a record."
      ],
      "fr": [
        "",
        "Page Layout uniquement ne convient pas à ce scénario : Le Compact Layout met en évidence les champs clés en haut du record.",
        "Schema Builder ne convient pas à ce scénario : Le Compact Layout met en évidence les champs clés en haut du record.",
        "Business Process ne convient pas à ce scénario : Le Compact Layout met en évidence les champs clés en haut du record."
      ]
    }
  },
  {
    "id": "hard6-q19",
    "domain": "sales",
    "lessonId": "lesson-04",
    "topicId": "lead-management",
    "type": "single",
    "question": {
      "en": "A qualified Lead becomes an Account and Contact, and the seller may optionally create an Opportunity. Which action performs this transition?",
      "fr": "Un Lead qualifié devient Account et Contact ; le commercial peut créer une Opportunity. Quelle action effectue cette transition ?"
    },
    "options": [
      {
        "en": "Convert Lead",
        "fr": "Convert Lead"
      },
      {
        "en": "Campaign Influence",
        "fr": "Campaign Influence"
      },
      {
        "en": "Case assignment",
        "fr": "Attribution de Case"
      },
      {
        "en": "Opportunity Split",
        "fr": "Opportunity Split"
      }
    ],
    "answer": 0,
    "explanation": {
      "en": "Lead conversion creates or associates an Account and Contact, and can optionally create an Opportunity.",
      "fr": "La conversion crée ou associe un Account et un Contact, et peut créer une Opportunity."
    },
    "distractorExplanations": {
      "en": [
        "",
        "Campaign Influence does not fit this scenario: Lead conversion creates or associates an Account and Contact, and can optionally create an Opportunity.",
        "Case assignment does not fit this scenario: Lead conversion creates or associates an Account and Contact, and can optionally create an Opportunity.",
        "Opportunity Split does not fit this scenario: Lead conversion creates or associates an Account and Contact, and can optionally create an Opportunity."
      ],
      "fr": [
        "",
        "Campaign Influence ne convient pas à ce scénario : La conversion crée ou associe un Account et un Contact, et peut créer une Opportunity.",
        "Attribution de Case ne convient pas à ce scénario : La conversion crée ou associe un Account et un Contact, et peut créer une Opportunity.",
        "Opportunity Split ne convient pas à ce scénario : La conversion crée ou associe un Account et un Contact, et peut créer une Opportunity."
      ]
    }
  },
  {
    "id": "hard6-q20",
    "domain": "sales",
    "lessonId": "lesson-04",
    "topicId": "campaign-management",
    "type": "single",
    "question": {
      "en": "A campaign manager wants to record whether each Lead or Contact responded to a specific Campaign. Which record tracks that participation?",
      "fr": "Un manager veut suivre si chaque Lead ou Contact a répondu à une Campaign. Quel record suit cette participation ?"
    },
    "options": [
      {
        "en": "Campaign Member",
        "fr": "Campaign Member"
      },
      {
        "en": "Opportunity Team Member",
        "fr": "Opportunity Team Member"
      },
      {
        "en": "Case Team Member",
        "fr": "Case Team Member"
      },
      {
        "en": "Queue item",
        "fr": "Élément de queue"
      }
    ],
    "answer": 0,
    "explanation": {
      "en": "Campaign Members link Leads or Contacts to a Campaign and track member status.",
      "fr": "Campaign Member relie un Lead ou Contact à la Campaign et suit son statut."
    },
    "distractorExplanations": {
      "en": [
        "",
        "Opportunity Team Member does not fit this scenario: Campaign Members link Leads or Contacts to a Campaign and track member status.",
        "Case Team Member does not fit this scenario: Campaign Members link Leads or Contacts to a Campaign and track member status.",
        "Queue item does not fit this scenario: Campaign Members link Leads or Contacts to a Campaign and track member status."
      ],
      "fr": [
        "",
        "Opportunity Team Member ne convient pas à ce scénario : Campaign Member relie un Lead ou Contact à la Campaign et suit son statut.",
        "Case Team Member ne convient pas à ce scénario : Campaign Member relie un Lead ou Contact à la Campaign et suit son statut.",
        "Élément de queue ne convient pas à ce scénario : Campaign Member relie un Lead ou Contact à la Campaign et suit son statut."
      ]
    }
  },
  {
    "id": "hard6-q21",
    "domain": "sales",
    "lessonId": "lesson-04",
    "topicId": "opportunity-management",
    "type": "single",
    "question": {
      "en": "Two sellers deserve separate revenue credit on a single Opportunity, while record ownership stays with one rep. What feature fits?",
      "fr": "Deux commerciaux méritent un crédit de revenu distinct sur une Opportunity, dont le propriétaire reste unique. Quelle fonction ?"
    },
    "options": [
      {
        "en": "Opportunity Splits",
        "fr": "Opportunity Splits"
      },
      {
        "en": "Campaign Influence",
        "fr": "Campaign Influence"
      },
      {
        "en": "Lead Assignment",
        "fr": "Lead Assignment"
      },
      {
        "en": "Case queue",
        "fr": "Case Queue"
      }
    ],
    "answer": 0,
    "explanation": {
      "en": "Opportunity Splits allocate credit without changing the opportunity owner.",
      "fr": "Opportunity Splits répartit le crédit sans modifier le propriétaire de l’opportunité."
    },
    "distractorExplanations": {
      "en": [
        "",
        "Campaign Influence does not fit this scenario: Opportunity Splits allocate credit without changing the opportunity owner.",
        "Lead Assignment does not fit this scenario: Opportunity Splits allocate credit without changing the opportunity owner.",
        "Case queue does not fit this scenario: Opportunity Splits allocate credit without changing the opportunity owner."
      ],
      "fr": [
        "",
        "Campaign Influence ne convient pas à ce scénario : Opportunity Splits répartit le crédit sans modifier le propriétaire de l’opportunité.",
        "Lead Assignment ne convient pas à ce scénario : Opportunity Splits répartit le crédit sans modifier le propriétaire de l’opportunité.",
        "Case Queue ne convient pas à ce scénario : Opportunity Splits répartit le crédit sans modifier le propriétaire de l’opportunité."
      ]
    }
  },
  {
    "id": "hard6-q22",
    "domain": "sales",
    "lessonId": "lesson-04",
    "topicId": "sales-productivity",
    "type": "single",
    "question": {
      "en": "A manager wants forecast rollups through the sales hierarchy, while reps categorize their opportunities. Which capability?",
      "fr": "Un manager veut consolider les prévisions selon la hiérarchie, avec des catégories définies par les commerciaux. Quelle capacité ?"
    },
    "options": [
      {
        "en": "Collaborative Forecasts",
        "fr": "Collaborative Forecasts"
      },
      {
        "en": "Campaign Members",
        "fr": "Campaign Members"
      },
      {
        "en": "Escalation Rules",
        "fr": "Escalation Rules"
      },
      {
        "en": "Web-to-Case",
        "fr": "Web-to-Case"
      }
    ],
    "answer": 0,
    "explanation": {
      "en": "Collaborative Forecasts roll up opportunity amounts through forecast categories and hierarchy.",
      "fr": "Collaborative Forecasts consolident les montants selon catégories et hiérarchie."
    },
    "distractorExplanations": {
      "en": [
        "",
        "Campaign Members does not fit this scenario: Collaborative Forecasts roll up opportunity amounts through forecast categories and hierarchy.",
        "Escalation Rules does not fit this scenario: Collaborative Forecasts roll up opportunity amounts through forecast categories and hierarchy.",
        "Web-to-Case does not fit this scenario: Collaborative Forecasts roll up opportunity amounts through forecast categories and hierarchy."
      ],
      "fr": [
        "",
        "Campaign Members ne convient pas à ce scénario : Collaborative Forecasts consolident les montants selon catégories et hiérarchie.",
        "Escalation Rules ne convient pas à ce scénario : Collaborative Forecasts consolident les montants selon catégories et hiérarchie.",
        "Web-to-Case ne convient pas à ce scénario : Collaborative Forecasts consolident les montants selon catégories et hiérarchie."
      ]
    }
  },
  {
    "id": "hard6-q23",
    "domain": "sales",
    "lessonId": "lesson-04",
    "topicId": "opportunity-management",
    "type": "single",
    "question": {
      "en": "A synced Quote changes its line items and the team expects the related Opportunity Products to reflect them. Which native concept matters?",
      "fr": "Les lignes d’une Quote synchronisée changent et l’équipe veut répercuter le changement sur Opportunity Products. Quel concept compte ?"
    },
    "options": [
      {
        "en": "Quote Sync",
        "fr": "Quote Sync"
      },
      {
        "en": "Campaign Influence",
        "fr": "Campaign Influence"
      },
      {
        "en": "Lead conversion",
        "fr": "Conversion Lead"
      },
      {
        "en": "Case milestone",
        "fr": "Case Milestone"
      }
    ],
    "answer": 0,
    "explanation": {
      "en": "Quote Sync keeps quote line items and opportunity products synchronized for the synced quote.",
      "fr": "Quote Sync synchronise les lignes de devis et les produits de l’opportunité."
    },
    "distractorExplanations": {
      "en": [
        "",
        "Campaign Influence does not fit this scenario: Quote Sync keeps quote line items and opportunity products synchronized for the synced quote.",
        "Lead conversion does not fit this scenario: Quote Sync keeps quote line items and opportunity products synchronized for the synced quote.",
        "Case milestone does not fit this scenario: Quote Sync keeps quote line items and opportunity products synchronized for the synced quote."
      ],
      "fr": [
        "",
        "Campaign Influence ne convient pas à ce scénario : Quote Sync synchronise les lignes de devis et les produits de l’opportunité.",
        "Conversion Lead ne convient pas à ce scénario : Quote Sync synchronise les lignes de devis et les produits de l’opportunité.",
        "Case Milestone ne convient pas à ce scénario : Quote Sync synchronise les lignes de devis et les produits de l’opportunité."
      ]
    }
  },
  {
    "id": "hard6-q24",
    "domain": "sales",
    "lessonId": "lesson-04",
    "topicId": "campaign-management",
    "type": "single",
    "question": {
      "en": "An Opportunity is associated with several campaigns, but reporting needs one campaign marked primary. What should be maintained?",
      "fr": "Une Opportunity est associée à plusieurs campagnes, mais le reporting exige une campagne principale. Que maintenir ?"
    },
    "options": [
      {
        "en": "Primary Campaign Source or primary influence designation",
        "fr": "Primary Campaign Source ou désignation principale"
      },
      {
        "en": "Lead queue",
        "fr": "Lead Queue"
      },
      {
        "en": "Case entitlement",
        "fr": "Entitlement Case"
      },
      {
        "en": "Task due date",
        "fr": "Échéance Task"
      }
    ],
    "answer": 0,
    "explanation": {
      "en": "Campaign influence reporting distinguishes the primary campaign from other influencing campaigns.",
      "fr": "Le reporting Campaign Influence distingue la campagne principale des autres campagnes influentes."
    },
    "distractorExplanations": {
      "en": [
        "",
        "Lead queue does not fit this scenario: Campaign influence reporting distinguishes the primary campaign from other influencing campaigns.",
        "Case entitlement does not fit this scenario: Campaign influence reporting distinguishes the primary campaign from other influencing campaigns.",
        "Task due date does not fit this scenario: Campaign influence reporting distinguishes the primary campaign from other influencing campaigns."
      ],
      "fr": [
        "",
        "Lead Queue ne convient pas à ce scénario : Le reporting Campaign Influence distingue la campagne principale des autres campagnes influentes.",
        "Entitlement Case ne convient pas à ce scénario : Le reporting Campaign Influence distingue la campagne principale des autres campagnes influentes.",
        "Échéance Task ne convient pas à ce scénario : Le reporting Campaign Influence distingue la campagne principale des autres campagnes influentes."
      ]
    }
  },
  {
    "id": "hard6-q25",
    "domain": "service",
    "lessonId": "lesson-04",
    "topicId": "case-management",
    "type": "single",
    "question": {
      "en": "New Cases from a product portal must be owned by a specialist queue based on product. Which tool routes them?",
      "fr": "Les nouveaux Cases du portail produit doivent appartenir à une queue spécialisée selon le produit. Quel outil les route ?"
    },
    "options": [
      {
        "en": "Case Assignment Rule",
        "fr": "Case Assignment Rule"
      },
      {
        "en": "Auto-Response Rule",
        "fr": "Auto-Response Rule"
      },
      {
        "en": "Approval Process",
        "fr": "Approval Process"
      },
      {
        "en": "Campaign Influence",
        "fr": "Campaign Influence"
      }
    ],
    "answer": 0,
    "explanation": {
      "en": "Case Assignment Rules can route Cases to queues based on criteria.",
      "fr": "Case Assignment Rules peuvent router les Cases vers des queues selon des critères."
    },
    "distractorExplanations": {
      "en": [
        "",
        "Auto-Response Rule does not fit this scenario: Case Assignment Rules can route Cases to queues based on criteria.",
        "Approval Process does not fit this scenario: Case Assignment Rules can route Cases to queues based on criteria.",
        "Campaign Influence does not fit this scenario: Case Assignment Rules can route Cases to queues based on criteria."
      ],
      "fr": [
        "",
        "Auto-Response Rule ne convient pas à ce scénario : Case Assignment Rules peuvent router les Cases vers des queues selon des critères.",
        "Approval Process ne convient pas à ce scénario : Case Assignment Rules peuvent router les Cases vers des queues selon des critères.",
        "Campaign Influence ne convient pas à ce scénario : Case Assignment Rules peuvent router les Cases vers des queues selon des critères."
      ]
    }
  },
  {
    "id": "hard6-q26",
    "domain": "service",
    "lessonId": "lesson-04",
    "topicId": "service-automation",
    "type": "single",
    "question": {
      "en": "The customer should receive a confirmation email immediately, but an agent will be assigned later. Which feature sends the confirmation?",
      "fr": "Le client reçoit tout de suite une confirmation email, mais l’agent sera attribué ensuite. Quelle fonction envoie la confirmation ?"
    },
    "options": [
      {
        "en": "Case Auto-Response Rule",
        "fr": "Case Auto-Response Rule"
      },
      {
        "en": "Case Assignment Rule",
        "fr": "Case Assignment Rule"
      },
      {
        "en": "Escalation Rule",
        "fr": "Escalation Rule"
      },
      {
        "en": "Queue",
        "fr": "Queue"
      }
    ],
    "answer": 0,
    "explanation": {
      "en": "Auto-Response Rules send customer acknowledgements independently of case ownership routing.",
      "fr": "Auto-Response Rules envoient l’accusé client indépendamment du routage du propriétaire."
    },
    "distractorExplanations": {
      "en": [
        "",
        "Case Assignment Rule does not fit this scenario: Auto-Response Rules send customer acknowledgements independently of case ownership routing.",
        "Escalation Rule does not fit this scenario: Auto-Response Rules send customer acknowledgements independently of case ownership routing.",
        "Queue does not fit this scenario: Auto-Response Rules send customer acknowledgements independently of case ownership routing."
      ],
      "fr": [
        "",
        "Case Assignment Rule ne convient pas à ce scénario : Auto-Response Rules envoient l’accusé client indépendamment du routage du propriétaire.",
        "Escalation Rule ne convient pas à ce scénario : Auto-Response Rules envoient l’accusé client indépendamment du routage du propriétaire.",
        "Queue ne convient pas à ce scénario : Auto-Response Rules envoient l’accusé client indépendamment du routage du propriétaire."
      ]
    }
  },
  {
    "id": "hard6-q27",
    "domain": "service",
    "lessonId": "lesson-04",
    "topicId": "service-automation",
    "type": "single",
    "question": {
      "en": "A Case has missed its target response time and must alert a manager. Which mechanism evaluates elapsed open time?",
      "fr": "Un Case a dépassé son délai de réponse et doit prévenir un manager. Quel mécanisme évalue le temps écoulé ?"
    },
    "options": [
      {
        "en": "Escalation Rule",
        "fr": "Escalation Rule"
      },
      {
        "en": "Auto-Response Rule",
        "fr": "Auto-Response Rule"
      },
      {
        "en": "Lead Assignment Rule",
        "fr": "Lead Assignment Rule"
      },
      {
        "en": "Campaign Rule",
        "fr": "Campaign Rule"
      }
    ],
    "answer": 0,
    "explanation": {
      "en": "Escalation Rules use time criteria for qualifying open cases.",
      "fr": "Les Escalation Rules utilisent des critères de temps pour les Cases ouverts admissibles."
    },
    "distractorExplanations": {
      "en": [
        "",
        "Auto-Response Rule does not fit this scenario: Escalation Rules use time criteria for qualifying open cases.",
        "Lead Assignment Rule does not fit this scenario: Escalation Rules use time criteria for qualifying open cases.",
        "Campaign Rule does not fit this scenario: Escalation Rules use time criteria for qualifying open cases."
      ],
      "fr": [
        "",
        "Auto-Response Rule ne convient pas à ce scénario : Les Escalation Rules utilisent des critères de temps pour les Cases ouverts admissibles.",
        "Lead Assignment Rule ne convient pas à ce scénario : Les Escalation Rules utilisent des critères de temps pour les Cases ouverts admissibles.",
        "Campaign Rule ne convient pas à ce scénario : Les Escalation Rules utilisent des critères de temps pour les Cases ouverts admissibles."
      ]
    }
  },
  {
    "id": "hard6-q28",
    "domain": "service",
    "lessonId": "lesson-04",
    "topicId": "service-automation",
    "type": "single",
    "question": {
      "en": "Agents use several repetitive Case actions and want to execute them consistently from the console. What should they build?",
      "fr": "Les agents répètent plusieurs actions sur les Cases et veulent les lancer de façon cohérente dans la console. Que créer ?"
    },
    "options": [
      {
        "en": "Macro",
        "fr": "Macro"
      },
      {
        "en": "Milestone",
        "fr": "Milestone"
      },
      {
        "en": "Sharing Rule",
        "fr": "Sharing Rule"
      },
      {
        "en": "Report Type",
        "fr": "Report Type"
      }
    ],
    "answer": 0,
    "explanation": {
      "en": "Macros automate repeatable sequences of supported actions.",
      "fr": "Les Macros automatisent des séquences d’actions prises en charge et répétitives."
    },
    "distractorExplanations": {
      "en": [
        "",
        "Milestone does not fit this scenario: Macros automate repeatable sequences of supported actions.",
        "Sharing Rule does not fit this scenario: Macros automate repeatable sequences of supported actions.",
        "Report Type does not fit this scenario: Macros automate repeatable sequences of supported actions."
      ],
      "fr": [
        "",
        "Milestone ne convient pas à ce scénario : Les Macros automatisent des séquences d’actions prises en charge et répétitives.",
        "Sharing Rule ne convient pas à ce scénario : Les Macros automatisent des séquences d’actions prises en charge et répétitives.",
        "Report Type ne convient pas à ce scénario : Les Macros automatisent des séquences d’actions prises en charge et répétitives."
      ]
    }
  },
  {
    "id": "hard6-q29",
    "domain": "service",
    "lessonId": "lesson-04",
    "topicId": "case-management",
    "type": "single",
    "question": {
      "en": "A public support form receives automated spam, but real customers must still submit Cases. Which control adds a human verification step?",
      "fr": "Un formulaire public reçoit du spam automatisé, mais les vrais clients doivent continuer à créer des Cases. Quel contrôle ajoute une vérification ?"
    },
    "options": [
      {
        "en": "Require reCAPTCHA Verification",
        "fr": "Require reCAPTCHA Verification"
      },
      {
        "en": "Close the Case queue",
        "fr": "Fermer la Case Queue"
      },
      {
        "en": "Disable Web-to-Case",
        "fr": "Désactiver Web-to-Case"
      },
      {
        "en": "Add an approval step",
        "fr": "Ajouter une étape d’approbation"
      }
    ],
    "answer": 0,
    "explanation": {
      "en": "reCAPTCHA challenges automated submissions while preserving the Web-to-Case intake.",
      "fr": "reCAPTCHA limite les envois automatisés tout en conservant l’entrée Web-to-Case."
    },
    "distractorExplanations": {
      "en": [
        "",
        "Close the Case queue does not fit this scenario: reCAPTCHA challenges automated submissions while preserving the Web-to-Case intake.",
        "Disable Web-to-Case does not fit this scenario: reCAPTCHA challenges automated submissions while preserving the Web-to-Case intake.",
        "Add an approval step does not fit this scenario: reCAPTCHA challenges automated submissions while preserving the Web-to-Case intake."
      ],
      "fr": [
        "",
        "Fermer la Case Queue ne convient pas à ce scénario : reCAPTCHA limite les envois automatisés tout en conservant l’entrée Web-to-Case.",
        "Désactiver Web-to-Case ne convient pas à ce scénario : reCAPTCHA limite les envois automatisés tout en conservant l’entrée Web-to-Case.",
        "Ajouter une étape d’approbation ne convient pas à ce scénario : reCAPTCHA limite les envois automatisés tout en conservant l’entrée Web-to-Case."
      ]
    }
  },
  {
    "id": "hard6-q30",
    "domain": "service",
    "lessonId": "lesson-04",
    "topicId": "service-automation",
    "type": "multiple",
    "question": {
      "en": "A support contract requires service targets, with checkpoints for initial response and resolution. What should be modeled? Choose 2.",
      "fr": "Un contrat de support définit des objectifs et étapes de réponse et résolution. Que modéliser ? Choisis 2."
    },
    "options": [
      {
        "en": "Entitlement",
        "fr": "Entitlement"
      },
      {
        "en": "Milestones",
        "fr": "Milestones"
      },
      {
        "en": "Campaign",
        "fr": "Campaign"
      },
      {
        "en": "Opportunity Split",
        "fr": "Opportunity Split"
      },
      {
        "en": "Auto-Response Rule",
        "fr": "Auto-Response Rule"
      }
    ],
    "answer": [
      0,
      1
    ],
    "explanation": {
      "en": "Entitlements establish service coverage and milestones track time-based service targets.",
      "fr": "Les Entitlements définissent la couverture et les Milestones suivent les délais de service."
    },
    "distractorExplanations": {
      "en": [
        "",
        "",
        "Campaign does not fit this scenario: Entitlements establish service coverage and milestones track time-based service targets.",
        "Opportunity Split does not fit this scenario: Entitlements establish service coverage and milestones track time-based service targets.",
        "An Auto-Response Rule sends an acknowledgement; it does not track response and resolution checkpoints."
      ],
      "fr": [
        "",
        "",
        "Campaign ne convient pas à ce scénario : Les Entitlements définissent la couverture et les Milestones suivent les délais de service.",
        "Opportunity Split ne convient pas à ce scénario : Les Entitlements définissent la couverture et les Milestones suivent les délais de service.",
        "Une Auto-Response Rule envoie un accusé de réception ; elle ne suit pas les étapes de réponse et de résolution."
      ]
    }
  },
  {
    "id": "hard6-q31",
    "domain": "productivity",
    "lessonId": "lesson-05",
    "topicId": "activities",
    "type": "multiple",
    "question": {
      "en": "A rep records an unplanned call as completed and schedules a separate meeting for next week. Which two records? Choose 2.",
      "fr": "Un commercial consigne un appel terminé et planifie un rendez-vous la semaine prochaine. Quels records ? Choisis 2."
    },
    "options": [
      {
        "en": "Log a Call Task",
        "fr": "Task Log a Call"
      },
      {
        "en": "Event for the future meeting",
        "fr": "Event pour le rendez-vous futur"
      },
      {
        "en": "Campaign Member",
        "fr": "Campaign Member"
      },
      {
        "en": "Case Milestone",
        "fr": "Case Milestone"
      },
      {
        "en": "Open Task due next week for the meeting",
        "fr": "Task ouverte à échéance la semaine prochaine pour le rendez-vous"
      }
    ],
    "answer": [
      0,
      1
    ],
    "explanation": {
      "en": "A logged call is a completed activity; an Event represents a scheduled appointment.",
      "fr": "Un appel enregistré est une activité terminée ; un Event représente un rendez-vous planifié."
    },
    "distractorExplanations": {
      "en": [
        "",
        "",
        "Campaign Member does not fit this scenario: A logged call is a completed activity; an Event represents a scheduled appointment.",
        "Case Milestone does not fit this scenario: A logged call is a completed activity; an Event represents a scheduled appointment.",
        "A Task tracks a to-do with a due date; a meeting at a set time is an Event."
      ],
      "fr": [
        "",
        "",
        "Campaign Member ne convient pas à ce scénario : Un appel enregistré est une activité terminée ; un Event représente un rendez-vous planifié.",
        "Case Milestone ne convient pas à ce scénario : Un appel enregistré est une activité terminée ; un Event représente un rendez-vous planifié.",
        "Une Task suit une action avec une échéance ; un rendez-vous à heure fixe est un Event."
      ]
    }
  },
  {
    "id": "hard6-q32",
    "domain": "productivity",
    "lessonId": "lesson-05",
    "topicId": "chatter",
    "type": "single",
    "question": {
      "en": "A project team needs conversation and file sharing with membership restricted to invited users. Which option?",
      "fr": "Une équipe projet veut partager conversations et fichiers avec des membres invités uniquement. Quelle option ?"
    },
    "options": [
      {
        "en": "Private Chatter Group",
        "fr": "Groupe Chatter privé"
      },
      {
        "en": "Public Chatter Group",
        "fr": "Groupe Chatter public"
      },
      {
        "en": "Public Dashboard",
        "fr": "Dashboard public"
      },
      {
        "en": "Campaign",
        "fr": "Campaign"
      }
    ],
    "answer": 0,
    "explanation": {
      "en": "Private Chatter Groups restrict access to members.",
      "fr": "Les groupes Chatter privés limitent l’accès à leurs membres."
    },
    "distractorExplanations": {
      "en": [
        "",
        "Public Chatter Group does not fit this scenario: Private Chatter Groups restrict access to members.",
        "Public Dashboard does not fit this scenario: Private Chatter Groups restrict access to members.",
        "Campaign does not fit this scenario: Private Chatter Groups restrict access to members."
      ],
      "fr": [
        "",
        "Groupe Chatter public ne convient pas à ce scénario : Les groupes Chatter privés limitent l’accès à leurs membres.",
        "Dashboard public ne convient pas à ce scénario : Les groupes Chatter privés limitent l’accès à leurs membres.",
        "Campaign ne convient pas à ce scénario : Les groupes Chatter privés limitent l’accès à leurs membres."
      ]
    }
  },
  {
    "id": "hard6-q33",
    "domain": "productivity",
    "lessonId": "lesson-05",
    "topicId": "mobile-app",
    "type": "single",
    "question": {
      "en": "A rep needs to view cached Salesforce data while offline, but should not edit records offline. What should be enabled?",
      "fr": "Un commercial consulte les données Salesforce en cache hors ligne, sans modifier de records. Que faut-il activer ?"
    },
    "options": [
      {
        "en": "Caching only",
        "fr": "Caching uniquement"
      },
      {
        "en": "Offline create, edit, and delete only",
        "fr": "Create, edit, delete hors ligne uniquement"
      },
      {
        "en": "Data Export Service",
        "fr": "Data Export Service"
      },
      {
        "en": "A report subscription",
        "fr": "Une subscription de rapport"
      }
    ],
    "answer": 0,
    "explanation": {
      "en": "Caching supports offline viewing; offline editing is a separate capability.",
      "fr": "Le caching permet la consultation hors ligne ; l’édition hors ligne est une capacité distincte."
    },
    "distractorExplanations": {
      "en": [
        "",
        "Offline create, edit, and delete only does not fit this scenario: Caching supports offline viewing; offline editing is a separate capability.",
        "Data Export Service does not fit this scenario: Caching supports offline viewing; offline editing is a separate capability.",
        "A report subscription does not fit this scenario: Caching supports offline viewing; offline editing is a separate capability."
      ],
      "fr": [
        "",
        "Create, edit, delete hors ligne uniquement ne convient pas à ce scénario : Le caching permet la consultation hors ligne ; l’édition hors ligne est une capacité distincte.",
        "Data Export Service ne convient pas à ce scénario : Le caching permet la consultation hors ligne ; l’édition hors ligne est une capacité distincte.",
        "Une subscription de rapport ne convient pas à ce scénario : Le caching permet la consultation hors ligne ; l’édition hors ligne est une capacité distincte."
      ]
    }
  },
  {
    "id": "hard6-q34",
    "domain": "productivity",
    "lessonId": "lesson-05",
    "topicId": "slack",
    "type": "single",
    "question": {
      "en": "A Slack message includes a Salesforce record link, but a colleague cannot view the record. What should the admin check?",
      "fr": "Un message Slack contient un lien Salesforce, mais un collègue ne peut pas consulter le record. Que vérifier ?"
    },
    "options": [
      {
        "en": "The colleague’s Salesforce record and object access",
        "fr": "Accès objet et record du collègue dans Salesforce"
      },
      {
        "en": "Slack emoji permissions",
        "fr": "Permissions des emojis Slack"
      },
      {
        "en": "Campaign status",
        "fr": "Statut Campaign"
      },
      {
        "en": "Dashboard refresh schedule",
        "fr": "Planification Dashboard"
      }
    ],
    "answer": 0,
    "explanation": {
      "en": "The integration does not bypass Salesforce access controls on the linked record.",
      "fr": "L’intégration ne contourne pas les contrôles Salesforce sur le record lié."
    },
    "distractorExplanations": {
      "en": [
        "",
        "Slack emoji permissions does not fit this scenario: The integration does not bypass Salesforce access controls on the linked record.",
        "Campaign status does not fit this scenario: The integration does not bypass Salesforce access controls on the linked record.",
        "Dashboard refresh schedule does not fit this scenario: The integration does not bypass Salesforce access controls on the linked record."
      ],
      "fr": [
        "",
        "Permissions des emojis Slack ne convient pas à ce scénario : L’intégration ne contourne pas les contrôles Salesforce sur le record lié.",
        "Statut Campaign ne convient pas à ce scénario : L’intégration ne contourne pas les contrôles Salesforce sur le record lié.",
        "Planification Dashboard ne convient pas à ce scénario : L’intégration ne contourne pas les contrôles Salesforce sur le record lié."
      ]
    }
  },
  {
    "id": "hard6-q35",
    "domain": "productivity",
    "lessonId": "lesson-05",
    "topicId": "appexchange",
    "type": "single",
    "question": {
      "en": "A managed package is approved for a small pilot group. How should the admin limit initial access?",
      "fr": "Un managed package est approuvé pour un petit groupe pilote. Comment limiter l’accès initial ?"
    },
    "options": [
      {
        "en": "Assign package access permissions only to pilot users",
        "fr": "Attribuer les permissions package uniquement au groupe pilote"
      },
      {
        "en": "Grant Modify All to the org",
        "fr": "Accorder Modify All à l’org"
      },
      {
        "en": "Set every object to Public Read/Write",
        "fr": "Rendre tous les objets Public Read/Write"
      },
      {
        "en": "Disable Login Hours",
        "fr": "Désactiver Login Hours"
      }
    ],
    "answer": 0,
    "explanation": {
      "en": "Narrow assignment limits exposure while the package is evaluated.",
      "fr": "Une attribution restreinte limite l’exposition pendant l’évaluation du package."
    },
    "distractorExplanations": {
      "en": [
        "",
        "Grant Modify All to the org does not fit this scenario: Narrow assignment limits exposure while the package is evaluated.",
        "Set every object to Public Read/Write does not fit this scenario: Narrow assignment limits exposure while the package is evaluated.",
        "Disable Login Hours does not fit this scenario: Narrow assignment limits exposure while the package is evaluated."
      ],
      "fr": [
        "",
        "Accorder Modify All à l’org ne convient pas à ce scénario : Une attribution restreinte limite l’exposition pendant l’évaluation du package.",
        "Rendre tous les objets Public Read/Write ne convient pas à ce scénario : Une attribution restreinte limite l’exposition pendant l’évaluation du package.",
        "Désactiver Login Hours ne convient pas à ce scénario : Une attribution restreinte limite l’exposition pendant l’évaluation du package."
      ]
    }
  },
  {
    "id": "hard6-q36",
    "domain": "productivity",
    "lessonId": "lesson-05",
    "topicId": "activities",
    "type": "single",
    "question": {
      "en": "A task is overdue but the related meeting has not occurred. Which Salesforce activity should be updated?",
      "fr": "Une tâche est en retard, mais le rendez-vous lié n’a pas eu lieu. Quelle activité modifier ?"
    },
    "options": [
      {
        "en": "Task due date or status",
        "fr": "Échéance ou statut de la Task"
      },
      {
        "en": "Event duration",
        "fr": "Durée de l’Event"
      },
      {
        "en": "Campaign member status",
        "fr": "Statut Campaign Member"
      },
      {
        "en": "Opportunity forecast category",
        "fr": "Forecast Category Opportunity"
      }
    ],
    "answer": 0,
    "explanation": {
      "en": "Tasks track to-dos and their due dates or completion status.",
      "fr": "Les Tasks suivent les actions à faire, leur échéance et leur statut."
    },
    "distractorExplanations": {
      "en": [
        "",
        "Event duration does not fit this scenario: Tasks track to-dos and their due dates or completion status.",
        "Campaign member status does not fit this scenario: Tasks track to-dos and their due dates or completion status.",
        "Opportunity forecast category does not fit this scenario: Tasks track to-dos and their due dates or completion status."
      ],
      "fr": [
        "",
        "Durée de l’Event ne convient pas à ce scénario : Les Tasks suivent les actions à faire, leur échéance et leur statut.",
        "Statut Campaign Member ne convient pas à ce scénario : Les Tasks suivent les actions à faire, leur échéance et leur statut.",
        "Forecast Category Opportunity ne convient pas à ce scénario : Les Tasks suivent les actions à faire, leur échéance et leur statut."
      ]
    }
  },
  {
    "id": "hard6-q37",
    "domain": "data-analytics",
    "lessonId": "lesson-06",
    "topicId": "data-loader",
    "type": "multiple",
    "question": {
      "en": "A source system’s keys identify parent and child records, but Salesforce IDs are unknown. Which strategy best preserves links? Choose 2.",
      "fr": "Les clés du système source identifient parents et enfants, mais les IDs Salesforce sont inconnus. Quelle stratégie préserve les liens ? Choisis 2."
    },
    "options": [
      {
        "en": "External IDs on both objects",
        "fr": "External IDs sur les deux objets"
      },
      {
        "en": "Upsert with relationship mapping through the parent key",
        "fr": "Upsert avec mapping relationnel via la clé parent"
      },
      {
        "en": "Use owner names as unique IDs",
        "fr": "Utiliser les noms des owners comme IDs"
      },
      {
        "en": "Import children before resolving any parent key",
        "fr": "Importer les enfants sans résoudre les clés parent"
      },
      {
        "en": "Data Import Wizard matching on record name",
        "fr": "Data Import Wizard avec correspondance sur le nom"
      }
    ],
    "answer": [
      0,
      1
    ],
    "explanation": {
      "en": "External IDs allow matching records and mapping relationships without prior Salesforce IDs.",
      "fr": "Les External IDs permettent le matching et le mapping des relations sans IDs Salesforce préalables."
    },
    "distractorExplanations": {
      "en": [
        "",
        "",
        "Use owner names as unique IDs does not fit this scenario: External IDs allow matching records and mapping relationships without prior Salesforce IDs.",
        "Import children before resolving any parent key does not fit this scenario: External IDs allow matching records and mapping relationships without prior Salesforce IDs.",
        "Names are not unique keys; matching on name can link children to the wrong parent."
      ],
      "fr": [
        "",
        "",
        "Utiliser les noms des owners comme IDs ne convient pas à ce scénario : Les External IDs permettent le matching et le mapping des relations sans IDs Salesforce préalables.",
        "Importer les enfants sans résoudre les clés parent ne convient pas à ce scénario : Les External IDs permettent le matching et le mapping des relations sans IDs Salesforce préalables.",
        "Un nom n’est pas une clé unique ; la correspondance sur le nom peut lier un enfant au mauvais parent."
      ]
    }
  },
  {
    "id": "hard6-q38",
    "domain": "data-analytics",
    "lessonId": "lesson-06",
    "topicId": "data-loader",
    "type": "single",
    "question": {
      "en": "An admin needs a CSV of records they can read and wants to include soft-deleted records too. Which Data Loader option?",
      "fr": "Un admin exporte en CSV des records lisibles et veut inclure les records supprimés logiquement. Quelle option Data Loader ?"
    },
    "options": [
      {
        "en": "Export All",
        "fr": "Export All"
      },
      {
        "en": "Export only",
        "fr": "Export uniquement"
      },
      {
        "en": "Insert",
        "fr": "Insert"
      },
      {
        "en": "Upsert",
        "fr": "Upsert"
      }
    ],
    "answer": 0,
    "explanation": {
      "en": "Export All can include archived and soft-deleted records, subject to access and object support.",
      "fr": "Export All peut inclure des records archivés ou supprimés logiquement selon accès et objet."
    },
    "distractorExplanations": {
      "en": [
        "",
        "Export only does not fit this scenario: Export All can include archived and soft-deleted records, subject to access and object support.",
        "Insert does not fit this scenario: Export All can include archived and soft-deleted records, subject to access and object support.",
        "Upsert does not fit this scenario: Export All can include archived and soft-deleted records, subject to access and object support."
      ],
      "fr": [
        "",
        "Export uniquement ne convient pas à ce scénario : Export All peut inclure des records archivés ou supprimés logiquement selon accès et objet.",
        "Insert ne convient pas à ce scénario : Export All peut inclure des records archivés ou supprimés logiquement selon accès et objet.",
        "Upsert ne convient pas à ce scénario : Export All peut inclure des records archivés ou supprimés logiquement selon accès et objet."
      ]
    }
  },
  {
    "id": "hard6-q39",
    "domain": "data-analytics",
    "lessonId": "lesson-06",
    "topicId": "mass-transfer-delete",
    "type": "single",
    "question": {
      "en": "The company needs to move ownership of many records from a departing user to a replacement. Which tool is purpose-built?",
      "fr": "L’entreprise doit transférer beaucoup de records d’un utilisateur partant vers son remplaçant. Quel outil est prévu ?"
    },
    "options": [
      {
        "en": "Mass Transfer Records",
        "fr": "Mass Transfer Records"
      },
      {
        "en": "Data Export Service",
        "fr": "Data Export Service"
      },
      {
        "en": "Duplicate Rule",
        "fr": "Duplicate Rule"
      },
      {
        "en": "Report subscription",
        "fr": "Subscription de rapport"
      }
    ],
    "answer": 0,
    "explanation": {
      "en": "Mass Transfer supports reassignment of multiple records for supported objects.",
      "fr": "Mass Transfer réattribue plusieurs records pour les objets pris en charge."
    },
    "distractorExplanations": {
      "en": [
        "",
        "Data Export Service does not fit this scenario: Mass Transfer supports reassignment of multiple records for supported objects.",
        "Duplicate Rule does not fit this scenario: Mass Transfer supports reassignment of multiple records for supported objects.",
        "Report subscription does not fit this scenario: Mass Transfer supports reassignment of multiple records for supported objects."
      ],
      "fr": [
        "",
        "Data Export Service ne convient pas à ce scénario : Mass Transfer réattribue plusieurs records pour les objets pris en charge.",
        "Duplicate Rule ne convient pas à ce scénario : Mass Transfer réattribue plusieurs records pour les objets pris en charge.",
        "Subscription de rapport ne convient pas à ce scénario : Mass Transfer réattribue plusieurs records pour les objets pris en charge."
      ]
    }
  },
  {
    "id": "hard6-q40",
    "domain": "data-analytics",
    "lessonId": "lesson-06",
    "topicId": "export-backup",
    "type": "single",
    "question": {
      "en": "A backup must run periodically without an admin manually launching an export each time. Which feature?",
      "fr": "Une sauvegarde doit s’exécuter périodiquement sans lancement manuel de l’export. Quelle fonctionnalité ?"
    },
    "options": [
      {
        "en": "Data Export Service scheduled export",
        "fr": "Export planifié de Data Export Service"
      },
      {
        "en": "Data Import Wizard",
        "fr": "Data Import Wizard"
      },
      {
        "en": "Report Builder",
        "fr": "Report Builder"
      },
      {
        "en": "Schema Builder",
        "fr": "Schema Builder"
      }
    ],
    "answer": 0,
    "explanation": {
      "en": "Data Export Service supports scheduled recurring exports.",
      "fr": "Data Export Service prend en charge les exports récurrents planifiés."
    },
    "distractorExplanations": {
      "en": [
        "",
        "Data Import Wizard does not fit this scenario: Data Export Service supports scheduled recurring exports.",
        "Report Builder does not fit this scenario: Data Export Service supports scheduled recurring exports.",
        "Schema Builder does not fit this scenario: Data Export Service supports scheduled recurring exports."
      ],
      "fr": [
        "",
        "Data Import Wizard ne convient pas à ce scénario : Data Export Service prend en charge les exports récurrents planifiés.",
        "Report Builder ne convient pas à ce scénario : Data Export Service prend en charge les exports récurrents planifiés.",
        "Schema Builder ne convient pas à ce scénario : Data Export Service prend en charge les exports récurrents planifiés."
      ]
    }
  },
  {
    "id": "hard6-q41",
    "domain": "data-analytics",
    "lessonId": "lesson-06",
    "topicId": "data-quality",
    "type": "single",
    "question": {
      "en": "A data load fails because some values violate a Validation Rule. What should the team do to complete the load safely?",
      "fr": "Un import échoue car certaines valeurs enfreignent une Validation Rule. Comment terminer l’import sans risque inutile ?"
    },
    "options": [
      {
        "en": "Correct invalid source values and rerun failed rows",
        "fr": "Corriger la source et relancer les lignes en erreur"
      },
      {
        "en": "Disable every validation rule permanently",
        "fr": "Désactiver définitivement toutes les règles"
      },
      {
        "en": "Set OWD to Public",
        "fr": "Définir OWD Public"
      },
      {
        "en": "Delete all failed records",
        "fr": "Supprimer tous les records en erreur"
      }
    ],
    "answer": 0,
    "explanation": {
      "en": "Correcting the source preserves data-quality controls and avoids bypassing them broadly.",
      "fr": "Corriger la source conserve les contrôles de qualité sans les contourner globalement."
    },
    "distractorExplanations": {
      "en": [
        "",
        "Disable every validation rule permanently does not fit this scenario: Correcting the source preserves data-quality controls and avoids bypassing them broadly.",
        "Set OWD to Public does not fit this scenario: Correcting the source preserves data-quality controls and avoids bypassing them broadly.",
        "Delete all failed records does not fit this scenario: Correcting the source preserves data-quality controls and avoids bypassing them broadly."
      ],
      "fr": [
        "",
        "Désactiver définitivement toutes les règles ne convient pas à ce scénario : Corriger la source conserve les contrôles de qualité sans les contourner globalement.",
        "Définir OWD Public ne convient pas à ce scénario : Corriger la source conserve les contrôles de qualité sans les contourner globalement.",
        "Supprimer tous les records en erreur ne convient pas à ce scénario : Corriger la source conserve les contrôles de qualité sans les contourner globalement."
      ]
    }
  },
  {
    "id": "hard6-q42",
    "domain": "data-analytics",
    "lessonId": "lesson-06",
    "topicId": "data-loader",
    "type": "single",
    "question": {
      "en": "A team must export only a filtered group of accessible Contacts for a one-time analysis. Which approach is suitable?",
      "fr": "Une équipe exporte une sélection filtrée de Contacts accessibles pour une analyse ponctuelle. Quelle approche convient ?"
    },
    "options": [
      {
        "en": "Run a filtered Contacts report and export it",
        "fr": "Exécuter un rapport Contacts filtré et l’exporter"
      },
      {
        "en": "Hard Delete",
        "fr": "Hard Delete"
      },
      {
        "en": "Upsert",
        "fr": "Upsert"
      },
      {
        "en": "Mass Transfer",
        "fr": "Mass Transfer"
      }
    ],
    "answer": 0,
    "explanation": {
      "en": "A filtered report is suitable for a one-time, criteria-based selection of accessible records.",
      "fr": "Un rapport filtré convient à une sélection ponctuelle selon des critères de records accessibles."
    },
    "distractorExplanations": {
      "en": [
        "",
        "Hard Delete does not fit this scenario: A filtered report is suitable for a one-time, criteria-based selection of accessible records.",
        "Upsert does not fit this scenario: A filtered report is suitable for a one-time, criteria-based selection of accessible records.",
        "Mass Transfer does not fit this scenario: A filtered report is suitable for a one-time, criteria-based selection of accessible records."
      ],
      "fr": [
        "",
        "Hard Delete ne convient pas à ce scénario : Un rapport filtré convient à une sélection ponctuelle selon des critères de records accessibles.",
        "Upsert ne convient pas à ce scénario : Un rapport filtré convient à une sélection ponctuelle selon des critères de records accessibles.",
        "Mass Transfer ne convient pas à ce scénario : Un rapport filtré convient à une sélection ponctuelle selon des critères de records accessibles."
      ]
    }
  },
  {
    "id": "hard6-q43",
    "domain": "data-analytics",
    "lessonId": "lesson-07",
    "topicId": "report-types",
    "type": "single",
    "question": {
      "en": "A report needs parent Accounts even when no child Opportunities exist. Which custom report type relationship setting?",
      "fr": "Un rapport inclut les Accounts même sans Opportunity enfant. Quel réglage de relation du report type ?"
    },
    "options": [
      {
        "en": "Accounts may or may not have Opportunities",
        "fr": "Accounts avec ou sans Opportunities"
      },
      {
        "en": "Accounts must have Opportunities",
        "fr": "Accounts obligatoirement avec Opportunities"
      },
      {
        "en": "Opportunities without Accounts only",
        "fr": "Opportunities sans Accounts uniquement"
      },
      {
        "en": "Use a dashboard filter",
        "fr": "Utiliser un filtre Dashboard"
      }
    ],
    "answer": 0,
    "explanation": {
      "en": "The relationship setting determines whether records without related children are included.",
      "fr": "Le réglage détermine si les records sans enfants liés sont inclus."
    },
    "distractorExplanations": {
      "en": [
        "",
        "Accounts must have Opportunities does not fit this scenario: The relationship setting determines whether records without related children are included.",
        "Opportunities without Accounts only does not fit this scenario: The relationship setting determines whether records without related children are included.",
        "Use a dashboard filter does not fit this scenario: The relationship setting determines whether records without related children are included."
      ],
      "fr": [
        "",
        "Accounts obligatoirement avec Opportunities ne convient pas à ce scénario : Le réglage détermine si les records sans enfants liés sont inclus.",
        "Opportunities sans Accounts uniquement ne convient pas à ce scénario : Le réglage détermine si les records sans enfants liés sont inclus.",
        "Utiliser un filtre Dashboard ne convient pas à ce scénario : Le réglage détermine si les records sans enfants liés sont inclus."
      ]
    }
  },
  {
    "id": "hard6-q44",
    "domain": "data-analytics",
    "lessonId": "lesson-07",
    "topicId": "report-filters",
    "type": "single",
    "question": {
      "en": "A user needs to compare pipeline by region and close month in one report view. Which feature adds grouped summaries?",
      "fr": "Un utilisateur compare le pipeline par région et mois de clôture dans un rapport. Quelle fonction ajoute des synthèses groupées ?"
    },
    "options": [
      {
        "en": "Group rows and columns in a summary or matrix report",
        "fr": "Grouper lignes et colonnes dans un Summary ou Matrix Report"
      },
      {
        "en": "Change record OWD",
        "fr": "Modifier l’OWD"
      },
      {
        "en": "Add a permission set",
        "fr": "Ajouter un Permission Set"
      },
      {
        "en": "Schedule Data Loader",
        "fr": "Planifier Data Loader"
      }
    ],
    "answer": 0,
    "explanation": {
      "en": "Summary and matrix reports group data for aggregate comparisons.",
      "fr": "Les Summary et Matrix Reports regroupent les données pour les comparaisons agrégées."
    },
    "distractorExplanations": {
      "en": [
        "",
        "Change record OWD does not fit this scenario: Summary and matrix reports group data for aggregate comparisons.",
        "Add a permission set does not fit this scenario: Summary and matrix reports group data for aggregate comparisons.",
        "Schedule Data Loader does not fit this scenario: Summary and matrix reports group data for aggregate comparisons."
      ],
      "fr": [
        "",
        "Modifier l’OWD ne convient pas à ce scénario : Les Summary et Matrix Reports regroupent les données pour les comparaisons agrégées.",
        "Ajouter un Permission Set ne convient pas à ce scénario : Les Summary et Matrix Reports regroupent les données pour les comparaisons agrégées.",
        "Planifier Data Loader ne convient pas à ce scénario : Les Summary et Matrix Reports regroupent les données pour les comparaisons agrégées."
      ]
    }
  },
  {
    "id": "hard6-q45",
    "domain": "data-analytics",
    "lessonId": "lesson-07",
    "topicId": "folder-sharing",
    "type": "single",
    "question": {
      "en": "A user should see dashboard contents but not manage folder membership. Which folder permission is appropriate?",
      "fr": "Un utilisateur doit consulter le Dashboard sans gérer les membres du dossier. Quelle permission de dossier convient ?"
    },
    "options": [
      {
        "en": "Viewer",
        "fr": "Viewer"
      },
      {
        "en": "Manager",
        "fr": "Manager"
      },
      {
        "en": "Editor",
        "fr": "Editor"
      },
      {
        "en": "Modify All",
        "fr": "Modify All"
      }
    ],
    "answer": 0,
    "explanation": {
      "en": "Viewer permits viewing without editing or managing sharing.",
      "fr": "Viewer permet la consultation sans modification ni gestion du partage."
    },
    "distractorExplanations": {
      "en": [
        "",
        "Manager does not fit this scenario: Viewer permits viewing without editing or managing sharing.",
        "Editor does not fit this scenario: Viewer permits viewing without editing or managing sharing.",
        "Modify All does not fit this scenario: Viewer permits viewing without editing or managing sharing."
      ],
      "fr": [
        "",
        "Manager ne convient pas à ce scénario : Viewer permet la consultation sans modification ni gestion du partage.",
        "Editor ne convient pas à ce scénario : Viewer permet la consultation sans modification ni gestion du partage.",
        "Modify All ne convient pas à ce scénario : Viewer permet la consultation sans modification ni gestion du partage."
      ]
    }
  },
  {
    "id": "hard6-q46",
    "domain": "data-analytics",
    "lessonId": "lesson-07",
    "topicId": "dashboards",
    "type": "single",
    "question": {
      "en": "A dashboard must respect each viewer’s own data access. Which running context avoids a fixed user’s visibility?",
      "fr": "Un Dashboard respecte les accès de chaque lecteur. Quel contexte évite la visibilité d’un utilisateur fixe ?"
    },
    "options": [
      {
        "en": "Dynamic dashboard running as logged-in user",
        "fr": "Dashboard dynamique en tant qu’utilisateur connecté"
      },
      {
        "en": "Fixed admin running user",
        "fr": "Utilisateur fixe administrateur"
      },
      {
        "en": "Public folder only",
        "fr": "Dossier public uniquement"
      },
      {
        "en": "Dashboard subscription",
        "fr": "Subscription Dashboard"
      }
    ],
    "answer": 0,
    "explanation": {
      "en": "Dynamic dashboards evaluate data using the current viewer’s access.",
      "fr": "Les Dashboards dynamiques évaluent les données selon les accès du lecteur."
    },
    "distractorExplanations": {
      "en": [
        "",
        "Fixed admin running user does not fit this scenario: Dynamic dashboards evaluate data using the current viewer’s access.",
        "Public folder only does not fit this scenario: Dynamic dashboards evaluate data using the current viewer’s access.",
        "Dashboard subscription does not fit this scenario: Dynamic dashboards evaluate data using the current viewer’s access."
      ],
      "fr": [
        "",
        "Utilisateur fixe administrateur ne convient pas à ce scénario : Les Dashboards dynamiques évaluent les données selon les accès du lecteur.",
        "Dossier public uniquement ne convient pas à ce scénario : Les Dashboards dynamiques évaluent les données selon les accès du lecteur.",
        "Subscription Dashboard ne convient pas à ce scénario : Les Dashboards dynamiques évaluent les données selon les accès du lecteur."
      ]
    }
  },
  {
    "id": "hard6-q47",
    "domain": "agentforce",
    "lessonId": "lesson-09",
    "topicId": "agent-builder",
    "type": "single",
    "question": {
      "en": "An agent selects an overly broad topic for a request. What should the admin refine first?",
      "fr": "Un agent sélectionne un topic trop large pour une demande. Que doit préciser l’admin en premier ?"
    },
    "options": [
      {
        "en": "Classification instructions and topic scope",
        "fr": "Consignes de classification et périmètre du Topic"
      },
      {
        "en": "Dashboard filters",
        "fr": "Filtres du Dashboard"
      },
      {
        "en": "Record ownership",
        "fr": "Propriété du record"
      },
      {
        "en": "Fiscal year settings",
        "fr": "Réglages de l’exercice"
      }
    ],
    "answer": 0,
    "explanation": {
      "en": "Clear scope and classification instructions improve topic selection.",
      "fr": "Un périmètre et des consignes clairs améliorent le choix du Topic."
    },
    "distractorExplanations": {
      "en": [
        "",
        "Dashboard filters does not fit this scenario: Clear scope and classification instructions improve topic selection.",
        "Record ownership does not fit this scenario: Clear scope and classification instructions improve topic selection.",
        "Fiscal year settings does not fit this scenario: Clear scope and classification instructions improve topic selection."
      ],
      "fr": [
        "",
        "Filtres du Dashboard ne convient pas à ce scénario : Un périmètre et des consignes clairs améliorent le choix du Topic.",
        "Propriété du record ne convient pas à ce scénario : Un périmètre et des consignes clairs améliorent le choix du Topic.",
        "Réglages de l’exercice ne convient pas à ce scénario : Un périmètre et des consignes clairs améliorent le choix du Topic."
      ]
    }
  },
  {
    "id": "hard6-q48",
    "domain": "agentforce",
    "lessonId": "lesson-09",
    "topicId": "prompt-builder",
    "type": "single",
    "question": {
      "en": "A reusable prompt must summarize the current Case and its related Contact at runtime. What should it use?",
      "fr": "Un prompt réutilisable résume le Case courant et son Contact lié à l’exécution. Que doit-il utiliser ?"
    },
    "options": [
      {
        "en": "Grounded record resources and template inputs",
        "fr": "Ressources record ancrées et entrées du template"
      },
      {
        "en": "A static copied example",
        "fr": "Un exemple copié statique"
      },
      {
        "en": "A list view name",
        "fr": "Le nom d’une List View"
      },
      {
        "en": "An OWD change",
        "fr": "Un changement OWD"
      }
    ],
    "answer": 0,
    "explanation": {
      "en": "Runtime resources provide current record context to the prompt template.",
      "fr": "Les ressources runtime fournissent au prompt le contexte du record actuel."
    },
    "distractorExplanations": {
      "en": [
        "",
        "A static copied example does not fit this scenario: Runtime resources provide current record context to the prompt template.",
        "A list view name does not fit this scenario: Runtime resources provide current record context to the prompt template.",
        "An OWD change does not fit this scenario: Runtime resources provide current record context to the prompt template."
      ],
      "fr": [
        "",
        "Un exemple copié statique ne convient pas à ce scénario : Les ressources runtime fournissent au prompt le contexte du record actuel.",
        "Le nom d’une List View ne convient pas à ce scénario : Les ressources runtime fournissent au prompt le contexte du record actuel.",
        "Un changement OWD ne convient pas à ce scénario : Les ressources runtime fournissent au prompt le contexte du record actuel."
      ]
    }
  },
  {
    "id": "hard6-q49",
    "domain": "agentforce",
    "lessonId": "lesson-09",
    "topicId": "trust-layer",
    "type": "single",
    "question": {
      "en": "An agent action runs with a configured execution context. Which security check is essential before release?",
      "fr": "Une action d’agent utilise un contexte d’exécution configuré. Quel contrôle de sécurité est essentiel avant publication ?"
    },
    "options": [
      {
        "en": "Confirm the context has only the intended Salesforce access",
        "fr": "Vérifier que le contexte a seulement les accès Salesforce prévus"
      },
      {
        "en": "Grant Modify All as a precaution",
        "fr": "Accorder Modify All par précaution"
      },
      {
        "en": "Make all records public",
        "fr": "Rendre tous les records publics"
      },
      {
        "en": "Remove field security",
        "fr": "Retirer la sécurité des champs"
      }
    ],
    "answer": 0,
    "explanation": {
      "en": "Review the execution context permissions so the action operates within intended access.",
      "fr": "Vérifie les permissions du contexte pour limiter l’action aux accès prévus."
    },
    "distractorExplanations": {
      "en": [
        "",
        "Grant Modify All as a precaution does not fit this scenario: Review the execution context permissions so the action operates within intended access.",
        "Make all records public does not fit this scenario: Review the execution context permissions so the action operates within intended access.",
        "Remove field security does not fit this scenario: Review the execution context permissions so the action operates within intended access."
      ],
      "fr": [
        "",
        "Accorder Modify All par précaution ne convient pas à ce scénario : Vérifie les permissions du contexte pour limiter l’action aux accès prévus.",
        "Rendre tous les records publics ne convient pas à ce scénario : Vérifie les permissions du contexte pour limiter l’action aux accès prévus.",
        "Retirer la sécurité des champs ne convient pas à ce scénario : Vérifie les permissions du contexte pour limiter l’action aux accès prévus."
      ]
    }
  },
  {
    "id": "hard6-q50",
    "domain": "agentforce",
    "lessonId": "lesson-09",
    "topicId": "agentforce-governance",
    "type": "single",
    "question": {
      "en": "A new agent version passes common requests but fails an ambiguous edge case. What should the team do next?",
      "fr": "Une nouvelle version réussit les demandes courantes, mais échoue sur un cas limite ambigu. Que faire ensuite ?"
    },
    "options": [
      {
        "en": "Add the edge case to repeatable tests and refine instructions",
        "fr": "Ajouter le cas limite aux tests et préciser les consignes"
      },
      {
        "en": "Increase all user permissions",
        "fr": "Augmenter toutes les permissions"
      },
      {
        "en": "Change report folder access",
        "fr": "Modifier l’accès au dossier"
      },
      {
        "en": "Disable all topic boundaries",
        "fr": "Désactiver les limites des Topics"
      }
    ],
    "answer": 0,
    "explanation": {
      "en": "Testing edge requests exposes routing gaps and supports safer iteration.",
      "fr": "Tester les cas limites révèle les lacunes de routage et guide les corrections."
    },
    "distractorExplanations": {
      "en": [
        "",
        "Increase all user permissions does not fit this scenario: Testing edge requests exposes routing gaps and supports safer iteration.",
        "Change report folder access does not fit this scenario: Testing edge requests exposes routing gaps and supports safer iteration.",
        "Disable all topic boundaries does not fit this scenario: Testing edge requests exposes routing gaps and supports safer iteration."
      ],
      "fr": [
        "",
        "Augmenter toutes les permissions ne convient pas à ce scénario : Tester les cas limites révèle les lacunes de routage et guide les corrections.",
        "Modifier l’accès au dossier ne convient pas à ce scénario : Tester les cas limites révèle les lacunes de routage et guide les corrections.",
        "Désactiver les limites des Topics ne convient pas à ce scénario : Tester les cas limites révèle les lacunes de routage et guide les corrections."
      ]
    }
  },
  {
    "id": "hard6-q51",
    "domain": "automation",
    "lessonId": "lesson-08",
    "topicId": "record-triggered-flow",
    "type": "single",
    "question": {
      "en": "A record’s own field must be normalized before it is saved; no related records or emails are needed. Which path is most efficient?",
      "fr": "Un champ du record doit être normalisé avant sauvegarde ; aucun record lié ni email n’est requis. Quel chemin est le plus efficace ?"
    },
    "options": [
      {
        "en": "Before-save Fast Field Updates",
        "fr": "Before-save Fast Field Updates"
      },
      {
        "en": "After-save actions",
        "fr": "Actions after-save"
      },
      {
        "en": "Scheduled Path",
        "fr": "Scheduled Path"
      },
      {
        "en": "Screen Flow",
        "fr": "Screen Flow"
      }
    ],
    "answer": 0,
    "explanation": {
      "en": "Before-save updates the triggering record without an additional save cycle.",
      "fr": "Before-save modifie le record déclencheur sans cycle de sauvegarde supplémentaire."
    },
    "distractorExplanations": {
      "en": [
        "",
        "After-save actions does not fit this scenario: Before-save updates the triggering record without an additional save cycle.",
        "Scheduled Path does not fit this scenario: Before-save updates the triggering record without an additional save cycle.",
        "Screen Flow does not fit this scenario: Before-save updates the triggering record without an additional save cycle."
      ],
      "fr": [
        "",
        "Actions after-save ne convient pas à ce scénario : Before-save modifie le record déclencheur sans cycle de sauvegarde supplémentaire.",
        "Scheduled Path ne convient pas à ce scénario : Before-save modifie le record déclencheur sans cycle de sauvegarde supplémentaire.",
        "Screen Flow ne convient pas à ce scénario : Before-save modifie le record déclencheur sans cycle de sauvegarde supplémentaire."
      ]
    }
  },
  {
    "id": "hard6-q52",
    "domain": "automation",
    "lessonId": "lesson-08",
    "topicId": "record-triggered-flow",
    "type": "single",
    "question": {
      "en": "A flow needs the new record ID to create a related follow-up record. Which timing?",
      "fr": "Un Flow a besoin de l’ID du nouveau record pour créer un suivi lié. Quel moment ?"
    },
    "options": [
      {
        "en": "After-save",
        "fr": "After-save"
      },
      {
        "en": "Before-save",
        "fr": "Before-save"
      },
      {
        "en": "Before-delete",
        "fr": "Before-delete"
      },
      {
        "en": "Validation Rule",
        "fr": "Validation Rule"
      }
    ],
    "answer": 0,
    "explanation": {
      "en": "After-save runs after the record has an ID and supports related-record creation.",
      "fr": "After-save s’exécute après attribution de l’ID et permet de créer un record lié."
    },
    "distractorExplanations": {
      "en": [
        "",
        "Before-save does not fit this scenario: After-save runs after the record has an ID and supports related-record creation.",
        "Before-delete does not fit this scenario: After-save runs after the record has an ID and supports related-record creation.",
        "Validation Rule does not fit this scenario: After-save runs after the record has an ID and supports related-record creation."
      ],
      "fr": [
        "",
        "Before-save ne convient pas à ce scénario : After-save s’exécute après attribution de l’ID et permet de créer un record lié.",
        "Before-delete ne convient pas à ce scénario : After-save s’exécute après attribution de l’ID et permet de créer un record lié.",
        "Validation Rule ne convient pas à ce scénario : After-save s’exécute après attribution de l’ID et permet de créer un record lié."
      ]
    }
  },
  {
    "id": "hard6-q53",
    "domain": "automation",
    "lessonId": "lesson-08",
    "topicId": "order-execution",
    "type": "single",
    "question": {
      "en": "An admin assigns different trigger order values to same-object after-save flows. What do these values control?",
      "fr": "Un admin attribue des Trigger Order différents aux Flows after-save du même objet. Que règlent-ils ?"
    },
    "options": [
      {
        "en": "Relative order among eligible flows of the same trigger type",
        "fr": "Ordre relatif entre Flows admissibles du même type"
      },
      {
        "en": "Order before all Apex and validation logic",
        "fr": "Ordre avant tout Apex et Validation Rule"
      },
      {
        "en": "Which user owns records",
        "fr": "Propriétaire des records"
      },
      {
        "en": "Field visibility",
        "fr": "Visibilité des champs"
      }
    ],
    "answer": 0,
    "explanation": {
      "en": "Trigger Order affects eligible same-object flows but does not override platform order-of-execution rules.",
      "fr": "Trigger Order règle les Flows admissibles sans dépasser l’ordre d’exécution de la plateforme."
    },
    "distractorExplanations": {
      "en": [
        "",
        "Order before all Apex and validation logic does not fit this scenario: Trigger Order affects eligible same-object flows but does not override platform order-of-execution rules.",
        "Which user owns records does not fit this scenario: Trigger Order affects eligible same-object flows but does not override platform order-of-execution rules.",
        "Field visibility does not fit this scenario: Trigger Order affects eligible same-object flows but does not override platform order-of-execution rules."
      ],
      "fr": [
        "",
        "Ordre avant tout Apex et Validation Rule ne convient pas à ce scénario : Trigger Order règle les Flows admissibles sans dépasser l’ordre d’exécution de la plateforme.",
        "Propriétaire des records ne convient pas à ce scénario : Trigger Order règle les Flows admissibles sans dépasser l’ordre d’exécution de la plateforme.",
        "Visibilité des champs ne convient pas à ce scénario : Trigger Order règle les Flows admissibles sans dépasser l’ordre d’exécution de la plateforme."
      ]
    }
  },
  {
    "id": "hard6-q54",
    "domain": "automation",
    "lessonId": "lesson-08",
    "topicId": "screen-scheduled-flow",
    "type": "single",
    "question": {
      "en": "A process runs nightly for every record meeting criteria and requires no user interaction. Which flow type?",
      "fr": "Un processus s’exécute chaque nuit pour les records répondant aux critères, sans interaction utilisateur. Quel type de Flow ?"
    },
    "options": [
      {
        "en": "Schedule-Triggered Flow",
        "fr": "Schedule-Triggered Flow"
      },
      {
        "en": "Screen Flow",
        "fr": "Screen Flow"
      },
      {
        "en": "Before-save Flow",
        "fr": "Flow before-save"
      },
      {
        "en": "Approval Process",
        "fr": "Approval Process"
      }
    ],
    "answer": 0,
    "explanation": {
      "en": "A Schedule-Triggered Flow runs at a defined time and frequency for qualifying records.",
      "fr": "Un Schedule-Triggered Flow s’exécute à une fréquence définie pour les records admissibles."
    },
    "distractorExplanations": {
      "en": [
        "",
        "Screen Flow does not fit this scenario: A Schedule-Triggered Flow runs at a defined time and frequency for qualifying records.",
        "Before-save Flow does not fit this scenario: A Schedule-Triggered Flow runs at a defined time and frequency for qualifying records.",
        "Approval Process does not fit this scenario: A Schedule-Triggered Flow runs at a defined time and frequency for qualifying records."
      ],
      "fr": [
        "",
        "Screen Flow ne convient pas à ce scénario : Un Schedule-Triggered Flow s’exécute à une fréquence définie pour les records admissibles.",
        "Flow before-save ne convient pas à ce scénario : Un Schedule-Triggered Flow s’exécute à une fréquence définie pour les records admissibles.",
        "Approval Process ne convient pas à ce scénario : Un Schedule-Triggered Flow s’exécute à une fréquence définie pour les records admissibles."
      ]
    }
  },
  {
    "id": "hard6-q55",
    "domain": "automation",
    "lessonId": "lesson-08",
    "topicId": "flow-builder",
    "type": "single",
    "question": {
      "en": "A process must show screens to a user; an autolaunched flow cannot provide that interaction. Which flow starts the process?",
      "fr": "Le processus affiche des écrans à un utilisateur ; un Flow Autolaunched ne fournit pas cette interaction. Quel Flow démarre le processus ?"
    },
    "options": [
      {
        "en": "Screen Flow",
        "fr": "Screen Flow"
      },
      {
        "en": "Autolaunched Flow",
        "fr": "Autolaunched Flow"
      },
      {
        "en": "Before-save Flow",
        "fr": "Flow before-save"
      },
      {
        "en": "Scheduled Flow",
        "fr": "Flow planifié"
      }
    ],
    "answer": 0,
    "explanation": {
      "en": "Screen Flow is designed for guided user interaction.",
      "fr": "Screen Flow est conçu pour une interaction guidée avec l’utilisateur."
    },
    "distractorExplanations": {
      "en": [
        "",
        "Autolaunched Flow does not fit this scenario: Screen Flow is designed for guided user interaction.",
        "Before-save Flow does not fit this scenario: Screen Flow is designed for guided user interaction.",
        "Scheduled Flow does not fit this scenario: Screen Flow is designed for guided user interaction."
      ],
      "fr": [
        "",
        "Autolaunched Flow ne convient pas à ce scénario : Screen Flow est conçu pour une interaction guidée avec l’utilisateur.",
        "Flow before-save ne convient pas à ce scénario : Screen Flow est conçu pour une interaction guidée avec l’utilisateur.",
        "Flow planifié ne convient pas à ce scénario : Screen Flow est conçu pour une interaction guidée avec l’utilisateur."
      ]
    }
  },
  {
    "id": "hard6-q56",
    "domain": "automation",
    "lessonId": "lesson-08",
    "topicId": "approvals",
    "type": "single",
    "question": {
      "en": "A record must be submitted to one or more approvers and then follow approve or reject actions. Which feature?",
      "fr": "Un record est soumis à un ou plusieurs approbateurs puis suit des actions d’approbation ou de rejet. Quelle fonctionnalité ?"
    },
    "options": [
      {
        "en": "Approval Process",
        "fr": "Approval Process"
      },
      {
        "en": "Assignment Rule",
        "fr": "Assignment Rule"
      },
      {
        "en": "Scheduled Path",
        "fr": "Scheduled Path"
      },
      {
        "en": "Duplicate Rule",
        "fr": "Duplicate Rule"
      }
    ],
    "answer": 0,
    "explanation": {
      "en": "Approval Processes manage submission, approver assignment, and outcome actions.",
      "fr": "Les Approval Processes gèrent soumission, attribution des approbateurs et actions de résultat."
    },
    "distractorExplanations": {
      "en": [
        "",
        "Assignment Rule does not fit this scenario: Approval Processes manage submission, approver assignment, and outcome actions.",
        "Scheduled Path does not fit this scenario: Approval Processes manage submission, approver assignment, and outcome actions.",
        "Duplicate Rule does not fit this scenario: Approval Processes manage submission, approver assignment, and outcome actions."
      ],
      "fr": [
        "",
        "Assignment Rule ne convient pas à ce scénario : Les Approval Processes gèrent soumission, attribution des approbateurs et actions de résultat.",
        "Scheduled Path ne convient pas à ce scénario : Les Approval Processes gèrent soumission, attribution des approbateurs et actions de résultat.",
        "Duplicate Rule ne convient pas à ce scénario : Les Approval Processes gèrent soumission, attribution des approbateurs et actions de résultat."
      ]
    }
  },
  {
    "id": "hard6-q57",
    "domain": "automation",
    "lessonId": "lesson-08",
    "topicId": "automation-governance",
    "type": "single",
    "question": {
      "en": "A save must be blocked when two fields conflict, regardless of whether the edit came from UI or API. Which control?",
      "fr": "Une sauvegarde est bloquée si deux champs sont incompatibles, depuis l’interface ou l’API. Quel contrôle ?"
    },
    "options": [
      {
        "en": "Validation Rule",
        "fr": "Validation Rule"
      },
      {
        "en": "Page Layout instruction",
        "fr": "Instruction Page Layout"
      },
      {
        "en": "Path guidance",
        "fr": "Conseil Path"
      },
      {
        "en": "Dashboard filter",
        "fr": "Filtre Dashboard"
      }
    ],
    "answer": 0,
    "explanation": {
      "en": "Validation Rules apply to record saves across supported entry channels.",
      "fr": "Les Validation Rules s’appliquent aux sauvegardes de record sur les canaux pris en charge."
    },
    "distractorExplanations": {
      "en": [
        "",
        "Page Layout instruction does not fit this scenario: Validation Rules apply to record saves across supported entry channels.",
        "Path guidance does not fit this scenario: Validation Rules apply to record saves across supported entry channels.",
        "Dashboard filter does not fit this scenario: Validation Rules apply to record saves across supported entry channels."
      ],
      "fr": [
        "",
        "Instruction Page Layout ne convient pas à ce scénario : Les Validation Rules s’appliquent aux sauvegardes de record sur les canaux pris en charge.",
        "Conseil Path ne convient pas à ce scénario : Les Validation Rules s’appliquent aux sauvegardes de record sur les canaux pris en charge.",
        "Filtre Dashboard ne convient pas à ce scénario : Les Validation Rules s’appliquent aux sauvegardes de record sur les canaux pris en charge."
      ]
    }
  },
  {
    "id": "hard6-q58",
    "domain": "automation",
    "lessonId": "lesson-08",
    "topicId": "flow-builder",
    "type": "single",
    "question": {
      "en": "A record-triggered flow should run when a record changes from not qualifying to qualifying, but not on unrelated edits. Which setting?",
      "fr": "Un Flow record-triggered se lance quand un record devient admissible, pas sur les modifications sans rapport. Quel réglage ?"
    },
    "options": [
      {
        "en": "Only when updated to meet the condition requirements",
        "fr": "Uniquement quand la mise à jour satisfait les critères"
      },
      {
        "en": "Run every time it is edited",
        "fr": "À chaque modification"
      },
      {
        "en": "No entry conditions",
        "fr": "Aucun critère"
      },
      {
        "en": "Pause flow interview",
        "fr": "Mettre en pause l’interview"
      }
    ],
    "answer": 0,
    "explanation": {
      "en": "This update behavior fires on the transition into qualifying conditions.",
      "fr": "Ce comportement déclenche le Flow lors du passage vers les critères admissibles."
    },
    "distractorExplanations": {
      "en": [
        "",
        "Run every time it is edited does not fit this scenario: This update behavior fires on the transition into qualifying conditions.",
        "No entry conditions does not fit this scenario: This update behavior fires on the transition into qualifying conditions.",
        "Pause flow interview does not fit this scenario: This update behavior fires on the transition into qualifying conditions."
      ],
      "fr": [
        "",
        "À chaque modification ne convient pas à ce scénario : Ce comportement déclenche le Flow lors du passage vers les critères admissibles.",
        "Aucun critère ne convient pas à ce scénario : Ce comportement déclenche le Flow lors du passage vers les critères admissibles.",
        "Mettre en pause l’interview ne convient pas à ce scénario : Ce comportement déclenche le Flow lors du passage vers les critères admissibles."
      ]
    }
  },
  {
    "id": "hard6-q59",
    "domain": "automation",
    "lessonId": "lesson-08",
    "topicId": "flow-builder",
    "type": "single",
    "question": {
      "en": "An automation must call external or related-record actions after the record is saved. Which record-triggered path is appropriate?",
      "fr": "Une automatisation appelle des actions externes ou sur records liés après sauvegarde. Quel chemin record-triggered convient ?"
    },
    "options": [
      {
        "en": "After-save path",
        "fr": "Chemin after-save"
      },
      {
        "en": "Before-save path only",
        "fr": "Chemin before-save uniquement"
      },
      {
        "en": "Validation Rule",
        "fr": "Validation Rule"
      },
      {
        "en": "Compact Layout",
        "fr": "Compact Layout"
      }
    ],
    "answer": 0,
    "explanation": {
      "en": "After-save paths support actions beyond updating the triggering record.",
      "fr": "Les chemins after-save prennent en charge les actions au-delà de la mise à jour du record déclencheur."
    },
    "distractorExplanations": {
      "en": [
        "",
        "Before-save path only does not fit this scenario: After-save paths support actions beyond updating the triggering record.",
        "Validation Rule does not fit this scenario: After-save paths support actions beyond updating the triggering record.",
        "Compact Layout does not fit this scenario: After-save paths support actions beyond updating the triggering record."
      ],
      "fr": [
        "",
        "Chemin before-save uniquement ne convient pas à ce scénario : Les chemins after-save prennent en charge les actions au-delà de la mise à jour du record déclencheur.",
        "Validation Rule ne convient pas à ce scénario : Les chemins after-save prennent en charge les actions au-delà de la mise à jour du record déclencheur.",
        "Compact Layout ne convient pas à ce scénario : Les chemins after-save prennent en charge les actions au-delà de la mise à jour du record déclencheur."
      ]
    }
  },
  {
    "id": "hard6-q60",
    "domain": "agentforce",
    "lessonId": "lesson-09",
    "topicId": "agent-builder",
    "type": "single",
    "question": {
      "en": "An agent gives a wrong answer because two topics appear relevant. What should the admin inspect first?",
      "fr": "Un agent donne une mauvaise réponse car deux topics semblent pertinents. Que doit vérifier l’admin en premier ?"
    },
    "options": [
      {
        "en": "Topic scope, classification instructions, and action boundaries",
        "fr": "Périmètre du Topic, consignes de classification et limites d’action"
      },
      {
        "en": "Corporate Currency",
        "fr": "Corporate Currency"
      },
      {
        "en": "Case assignment rules",
        "fr": "Case Assignment Rules"
      },
      {
        "en": "Dashboard folder access",
        "fr": "Accès au dossier Dashboard"
      }
    ],
    "answer": 0,
    "explanation": {
      "en": "Clear topic scope and instructions help routing distinguish similar requests.",
      "fr": "Un périmètre et des consignes clairs aident à distinguer les demandes proches."
    },
    "distractorExplanations": {
      "en": [
        "",
        "Corporate Currency does not fit this scenario: Clear topic scope and instructions help routing distinguish similar requests.",
        "Case assignment rules does not fit this scenario: Clear topic scope and instructions help routing distinguish similar requests.",
        "Dashboard folder access does not fit this scenario: Clear topic scope and instructions help routing distinguish similar requests."
      ],
      "fr": [
        "",
        "Corporate Currency ne convient pas à ce scénario : Un périmètre et des consignes clairs aident à distinguer les demandes proches.",
        "Case Assignment Rules ne convient pas à ce scénario : Un périmètre et des consignes clairs aident à distinguer les demandes proches.",
        "Accès au dossier Dashboard ne convient pas à ce scénario : Un périmètre et des consignes clairs aident à distinguer les demandes proches."
      ]
    }
  },
  {
    "id": "hard7-q01",
    "domain": "config",
    "lessonId": "lesson-02",
    "topicId": "user-management",
    "type": "single",
    "question": {
      "en": "A sales rep leaves on Friday. On Thursday the admin tries to deactivate her, but Salesforce blocks it because she is selected in a custom hierarchy field. She must not be able to log in from now on while the admin cleans up. What should the admin do?",
      "fr": "Une commerciale part vendredi. Jeudi, l’admin essaie de la désactiver, mais Salesforce bloque car elle est sélectionnée dans un champ de hiérarchie personnalisé. Elle ne doit plus pouvoir se connecter pendant que l’admin fait le ménage. Que doit faire l’admin ?"
    },
    "options": [
      {
        "en": "Freeze the user",
        "fr": "Geler (Freeze) l’utilisateur"
      },
      {
        "en": "Reset her password",
        "fr": "Réinitialiser son mot de passe"
      },
      {
        "en": "Remove all login hours from her profile",
        "fr": "Supprimer toutes les heures de connexion de son profil"
      },
      {
        "en": "Transfer her records first, then deactivate",
        "fr": "Transférer d’abord ses records, puis désactiver"
      }
    ],
    "answer": 0,
    "explanation": {
      "en": "Freezing stops logins immediately when deactivation is blocked by references such as a custom hierarchy field. The admin then removes the references and deactivates.",
      "fr": "Le gel bloque la connexion immédiatement quand la désactivation est empêchée par des références comme un champ de hiérarchie personnalisé. L’admin retire ensuite ces références puis désactive."
    },
    "distractorExplanations": {
      "en": [
        "",
        "A reset sends her a link to choose a new password: she can still get back in. It fits a forgotten password, not an offboarding.",
        "Login hours are set on the profile, so every user sharing that profile would be locked out too. Use it to restrict a whole group by time of day.",
        "Transferring records does not remove her from the custom hierarchy field, so deactivation stays blocked, and she can log in meanwhile."
      ],
      "fr": [
        "",
        "Une réinitialisation lui envoie un lien pour choisir un nouveau mot de passe : elle peut revenir. Utile pour un oubli, pas pour un départ.",
        "Les heures de connexion sont définies sur le profil : tous les utilisateurs de ce profil seraient bloqués. Sert à restreindre un groupe entier selon l’heure.",
        "Transférer ses records ne la retire pas du champ de hiérarchie : la désactivation reste bloquée et elle peut se connecter entre-temps."
      ]
    }
  },
  {
    "id": "hard7-q02",
    "domain": "config",
    "lessonId": "lesson-02",
    "topicId": "licenses",
    "type": "multiple",
    "question": {
      "en": "Finance asks whether freezing 12 departed users will lower this month’s license count. The admin explains what freezing does and does not do. Which two statements are correct? Choose 2.",
      "fr": "La Finance demande si geler 12 utilisateurs partis va réduire le nombre de licences ce mois-ci. L’admin explique ce que le gel fait ou non. Quelles deux affirmations sont correctes ? Choisis 2."
    },
    "options": [
      {
        "en": "Frozen users still consume their license",
        "fr": "Un utilisateur gelé consomme toujours sa licence"
      },
      {
        "en": "Frozen users can no longer log in",
        "fr": "Un utilisateur gelé ne peut plus se connecter"
      },
      {
        "en": "Freezing releases the license to the pool",
        "fr": "Le gel libère la licence"
      },
      {
        "en": "Freezing transfers the user’s records to their manager",
        "fr": "Le gel transfère les records à son manager"
      },
      {
        "en": "Freezing removes the user from public groups and queues",
        "fr": "Le gel retire l’utilisateur des groupes publics et des files"
      }
    ],
    "answer": [
      0,
      1
    ],
    "explanation": {
      "en": "Freezing only blocks login. The user record stays active, so the license is still used until the user is deactivated.",
      "fr": "Le gel bloque seulement la connexion. L’utilisateur reste actif, donc la licence reste consommée jusqu’à la désactivation."
    },
    "distractorExplanations": {
      "en": [
        "",
        "",
        "Only deactivation releases a license. Freezing keeps the user active in licensing terms.",
        "Nothing is transferred automatically. Use Mass Transfer or Data Loader to change ownership.",
        "Group and queue memberships are kept. The admin must remove them manually if needed."
      ],
      "fr": [
        "",
        "",
        "Seule la désactivation libère une licence. Le gel garde l’utilisateur actif côté licences.",
        "Rien n’est transféré automatiquement. On utilise Mass Transfer ou Data Loader pour changer le propriétaire.",
        "Les appartenances aux groupes et files sont conservées. L’admin doit les retirer à la main si besoin."
      ]
    }
  },
  {
    "id": "hard7-q03",
    "domain": "config",
    "lessonId": "lesson-02",
    "topicId": "profiles-permissions",
    "type": "single",
    "question": {
      "en": "40 support agents receive the \"Support Agent\" permission set group (4 permission sets, including Delete on Cases). 5 contractors need exactly the same access except deleting Cases. The admin wants the least maintenance when the 4 permission sets evolve. What should the admin do?",
      "fr": "40 agents support reçoivent le permission set group « Support Agent » (4 permission sets, dont Delete sur Case). 5 prestataires ont besoin du même accès, sauf la suppression des Cases. L’admin veut le moins de maintenance possible quand les 4 permission sets évoluent. Que faire ?"
    },
    "options": [
      {
        "en": "Add a muting permission set that removes Delete on Cases to the existing group",
        "fr": "Ajouter au groupe existant un muting permission set qui retire Delete sur Case"
      },
      {
        "en": "A second group: same 4 sets plus a muting set without Case Delete",
        "fr": "Un second groupe : les 4 sets plus un muting set sans Delete sur Case"
      },
      {
        "en": "Assign the contractors a profile without Delete on Cases",
        "fr": "Donner aux prestataires un profil sans Delete sur Case"
      },
      {
        "en": "Create a permission set with Delete unchecked and assign it to the contractors",
        "fr": "Créer un permission set avec Delete décoché et l’assigner aux prestataires"
      }
    ],
    "answer": 1,
    "explanation": {
      "en": "Muting works per group. A dedicated group reuses the same permission sets (changes flow to both groups) and mutes Delete only for its members.",
      "fr": "Le muting agit par groupe. Un groupe dédié réutilise les mêmes permission sets (les évolutions profitent aux deux groupes) et retire Delete uniquement pour ses membres."
    },
    "distractorExplanations": {
      "en": [
        "A muting permission set mutes the permission for everyone in that group, so the 40 agents would lose Delete too.",
        "",
        "Permissions are additive: the group would still grant Delete. A profile cannot take away what a permission set grants.",
        "An unchecked box in a permission set grants nothing and removes nothing. Only a muting permission set inside a group can subtract."
      ],
      "fr": [
        "Un muting permission set retire la permission à tous les membres du groupe : les 40 agents la perdraient aussi.",
        "",
        "Les permissions s’additionnent : le groupe accorderait quand même Delete. Un profil ne peut pas retirer ce qu’un permission set donne.",
        "Une case décochée dans un permission set n’accorde ni ne retire rien. Seul un muting permission set dans un groupe peut retirer."
      ]
    }
  },
  {
    "id": "hard7-q04",
    "domain": "config",
    "lessonId": "lesson-02",
    "topicId": "role-hierarchy-sharing",
    "type": "single",
    "question": {
      "en": "Account OWD is Private. Healthcare specialists sit in different regional roles and must read every Account whose Industry is Healthcare, whoever owns it. Owners change often. What is the most scalable solution?",
      "fr": "L’OWD des Accounts est Private. Les spécialistes santé sont dans différents rôles régionaux et doivent lire tous les Accounts dont l’Industry est Healthcare, quel que soit le propriétaire. Les propriétaires changent souvent. Quelle est la solution la plus évolutive ?"
    },
    "options": [
      {
        "en": "An owner-based sharing rule",
        "fr": "Une sharing rule basée sur le propriétaire"
      },
      {
        "en": "A criteria-based sharing rule shared with a public group of specialists",
        "fr": "Une sharing rule basée sur des critères, partagée avec un groupe public de spécialistes"
      },
      {
        "en": "Move the specialists above the regional roles in the hierarchy",
        "fr": "Placer les spécialistes au-dessus des rôles régionaux dans la hiérarchie"
      },
      {
        "en": "Manual sharing on each Healthcare Account",
        "fr": "Un partage manuel sur chaque Account Healthcare"
      }
    ],
    "answer": 1,
    "explanation": {
      "en": "Criteria-based sharing rules open access based on field values, independently of the owner. Sharing with a public group covers users across roles.",
      "fr": "Les sharing rules à critères ouvrent l’accès selon des valeurs de champ, indépendamment du propriétaire. Un groupe public couvre des utilisateurs de rôles différents."
    },
    "distractorExplanations": {
      "en": [
        "It shares records based on who owns them. Here the need depends on a field value and owners change often.",
        "",
        "They would see all records of those regions, not only Healthcare, and the hierarchy should reflect reporting lines.",
        "Manual shares do not scale and are removed when the owner changes, which happens often here."
      ],
      "fr": [
        "Elle partage selon le propriétaire. Ici le besoin dépend d’une valeur de champ et les propriétaires changent souvent.",
        "",
        "Ils verraient tous les records de ces régions, pas seulement Healthcare, et la hiérarchie doit refléter l’organigramme.",
        "Le partage manuel n’est pas évolutif et disparaît quand le propriétaire change, ce qui arrive souvent ici."
      ]
    }
  },
  {
    "id": "hard7-q05",
    "domain": "config",
    "lessonId": "lesson-02",
    "topicId": "org-wide-defaults",
    "type": "single",
    "question": {
      "en": "A custom object Salary_Review__c has a Private OWD. HR requires that managers do NOT see their team members’ reviews, even though the role hierarchy matches the org chart. What should the admin change?",
      "fr": "L’objet personnalisé Salary_Review__c a un OWD Private. Les RH exigent que les managers ne voient PAS les revues de leur équipe, même si la hiérarchie des rôles suit l’organigramme. Que doit changer l’admin ?"
    },
    "options": [
      {
        "en": "Uncheck Grant Access Using Hierarchies",
        "fr": "Décocher Grant Access Using Hierarchies"
      },
      {
        "en": "Set the OWD to Private (it is already enough)",
        "fr": "Mettre l’OWD en Private (cela suffit déjà)"
      },
      {
        "en": "Remove the managers’ roles",
        "fr": "Retirer les rôles des managers"
      },
      {
        "en": "Remove \"View All\" from the managers’ profile",
        "fr": "Retirer « View All » du profil des managers"
      }
    ],
    "answer": 0,
    "explanation": {
      "en": "For custom objects, the hierarchy grant can be switched off in the OWD settings. Standard objects always grant access through the hierarchy.",
      "fr": "Pour les objets personnalisés, l’accès via la hiérarchie peut être désactivé dans les OWD. Les objets standards l’accordent toujours."
    },
    "distractorExplanations": {
      "en": [
        "",
        "Private alone still lets managers see subordinates’ records through the hierarchy.",
        "This would break their access to every other object that relies on the hierarchy.",
        "They do not see the records through View All but through the role hierarchy, so nothing changes."
      ],
      "fr": [
        "",
        "Private seul laisse encore les managers voir les records de leurs subordonnés via la hiérarchie.",
        "Cela casserait leur accès à tous les autres objets qui dépendent de la hiérarchie.",
        "Ils ne voient pas les records via View All mais via la hiérarchie, donc rien ne change."
      ]
    }
  },
  {
    "id": "hard7-q06",
    "domain": "config",
    "lessonId": "lesson-02",
    "topicId": "sandboxes",
    "type": "single",
    "question": {
      "en": "A QA team needs about 3 GB of production sample data for selected objects and wants to refresh the environment every week. Which sandbox fits?",
      "fr": "Une équipe QA a besoin d’environ 3 Go de données de production pour certains objets et veut rafraîchir l’environnement chaque semaine. Quelle sandbox convient ?"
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
    "answer": 2,
    "explanation": {
      "en": "Partial Copy includes metadata plus a template-defined sample of data (5 GB) and can be refreshed every 5 days.",
      "fr": "Partial Copy contient les métadonnées et un échantillon défini par template (5 Go) et peut être rafraîchie tous les 5 jours."
    },
    "distractorExplanations": {
      "en": [
        "200 MB and no production data copied: too small, and no sample data.",
        "1 GB of storage and no production data copied. Good for larger dev work without real data.",
        "",
        "A Full sandbox can only be refreshed every 29 days, so a weekly refresh is impossible."
      ],
      "fr": [
        "200 Mo et aucune donnée de production copiée : trop petit, sans échantillon.",
        "1 Go de stockage et aucune donnée copiée. Bien pour du développement plus volumineux sans vraies données.",
        "",
        "Une Full sandbox ne peut être rafraîchie que tous les 29 jours : un rafraîchissement hebdomadaire est impossible."
      ]
    }
  },
  {
    "id": "hard7-q07",
    "domain": "config",
    "lessonId": "lesson-02",
    "topicId": "login-security",
    "type": "single",
    "question": {
      "en": "Finance users must be completely unable to log in from outside the office network. Other users outside the office should only be asked to verify their identity. What should the admin configure for Finance?",
      "fr": "Les utilisateurs Finance ne doivent pas pouvoir se connecter hors du réseau du bureau. Les autres, hors du bureau, doivent seulement confirmer leur identité. Que configurer pour la Finance ?"
    },
    "options": [
      {
        "en": "Trusted IP ranges in Network Access",
        "fr": "Des plages IP de confiance dans Network Access"
      },
      {
        "en": "Login IP Ranges on the Finance profile",
        "fr": "Des Login IP Ranges sur le profil Finance"
      },
      {
        "en": "Login hours on the Finance profile",
        "fr": "Des heures de connexion sur le profil Finance"
      },
      {
        "en": "\"Lock sessions to the IP address from which they originated\"",
        "fr": "« Lock sessions to the IP address from which they originated »"
      }
    ],
    "answer": 1,
    "explanation": {
      "en": "Profile Login IP Ranges deny logins from any IP outside the range for users of that profile.",
      "fr": "Les Login IP Ranges du profil refusent toute connexion hors plage pour les utilisateurs de ce profil."
    },
    "distractorExplanations": {
      "en": [
        "Trusted IP ranges only skip identity verification from those IPs. They never block a login.",
        "",
        "Login hours restrict when users log in, not from where.",
        "This stops a session being reused from another IP. It does not prevent logging in from outside."
      ],
      "fr": [
        "Les plages de confiance évitent seulement la vérification d’identité. Elles ne bloquent jamais une connexion.",
        "",
        "Les heures limitent quand on se connecte, pas d’où.",
        "Empêche de réutiliser une session depuis une autre IP. N’empêche pas de se connecter de l’extérieur."
      ]
    }
  },
  {
    "id": "hard7-q08",
    "domain": "config",
    "lessonId": "lesson-02",
    "topicId": "security-controls-audit",
    "type": "single",
    "question": {
      "en": "Last month someone removed a value from the Opportunity Stage picklist. The admin must find who did it and when. Where should the admin look?",
      "fr": "Le mois dernier, quelqu’un a retiré une valeur de la picklist Stage des Opportunities. L’admin doit savoir qui et quand. Où chercher ?"
    },
    "options": [
      {
        "en": "Field History Tracking on Opportunity",
        "fr": "Field History Tracking sur Opportunity"
      },
      {
        "en": "Setup Audit Trail",
        "fr": "Setup Audit Trail"
      },
      {
        "en": "Login History",
        "fr": "Login History"
      },
      {
        "en": "Debug logs",
        "fr": "Debug logs"
      }
    ],
    "answer": 1,
    "explanation": {
      "en": "Setup Audit Trail records Setup changes (who, what, when) for the last 180 days.",
      "fr": "Setup Audit Trail enregistre les changements Setup (qui, quoi, quand) sur les 180 derniers jours."
    },
    "distractorExplanations": {
      "en": [
        "It tracks changes to field values on records, not changes to the field’s definition in Setup.",
        "",
        "It lists logins only, not configuration changes.",
        "Debug logs capture execution of transactions while active. They are not a history of Setup changes."
      ],
      "fr": [
        "Suit les changements de valeurs sur les records, pas la définition du champ dans Setup.",
        "",
        "Liste uniquement les connexions, pas les changements de configuration.",
        "Les debug logs capturent l’exécution des transactions quand ils sont actifs. Pas un historique des changements Setup."
      ]
    }
  },
  {
    "id": "hard7-q09",
    "domain": "config",
    "lessonId": "lesson-02",
    "topicId": "locale-currency-fiscal",
    "type": "multiple",
    "question": {
      "en": "The company plans to move from a standard fiscal year to a 4-4-5 custom fiscal year. Which two statements should the admin share before enabling it? Choose 2.",
      "fr": "L’entreprise prévoit de passer d’un exercice fiscal standard à un exercice personnalisé 4-4-5. Quelles deux affirmations l’admin doit-il partager avant l’activation ? Choisis 2."
    },
    "options": [
      {
        "en": "Enabling custom fiscal years cannot be undone",
        "fr": "L’activation des exercices personnalisés est irréversible"
      },
      {
        "en": "Each custom fiscal year must be defined by the admin",
        "fr": "Chaque exercice personnalisé doit être défini par l’admin"
      },
      {
        "en": "A standard fiscal year can only start in January",
        "fr": "Un exercice standard ne peut commencer qu’en janvier"
      },
      {
        "en": "Existing forecasts and quotas are kept unchanged",
        "fr": "Les prévisions et quotas existants sont conservés tels quels"
      },
      {
        "en": "Custom fiscal years only support 4-4-5 patterns",
        "fr": "Les exercices personnalisés ne gèrent que le 4-4-5"
      }
    ],
    "answer": [
      0,
      1
    ],
    "explanation": {
      "en": "Custom fiscal years are permanent once enabled, and each year has to be created, usually from a template.",
      "fr": "Les exercices personnalisés sont définitifs une fois activés, et chaque année doit être créée, en général à partir d’un modèle."
    },
    "distractorExplanations": {
      "en": [
        "",
        "",
        "False: a standard fiscal year can start on the first day of any month.",
        "Defining custom fiscal years impacts forecasts and quotas, which may need to be re-entered.",
        "Several templates exist (4-4-5, 4-5-4, 5-4-4, 13 periods…) and can be customized."
      ],
      "fr": [
        "",
        "",
        "Faux : un exercice standard peut commencer le premier jour de n’importe quel mois.",
        "Définir des exercices personnalisés impacte les prévisions et quotas, qui peuvent devoir être ressaisis.",
        "Plusieurs modèles existent (4-4-5, 4-5-4, 5-4-4, 13 périodes…) et sont personnalisables."
      ]
    }
  },
  {
    "id": "hard7-q10",
    "domain": "objects",
    "lessonId": "lesson-03",
    "topicId": "object-relationships",
    "type": "single",
    "question": {
      "en": "Expense__c has a lookup to Project__c. The business now wants a roll-up of total expenses on Project and wants expenses deleted with their project. What must be true before the admin converts the lookup to master-detail?",
      "fr": "Expense__c a un lookup vers Project__c. Le métier veut un cumul des dépenses sur Project et que les dépenses soient supprimées avec leur projet. Que faut-il vérifier avant de convertir le lookup en master-detail ?"
    },
    "options": [
      {
        "en": "Every existing Expense record has a Project value",
        "fr": "Chaque Expense existante a une valeur de Project"
      },
      {
        "en": "Expense__c must contain no records",
        "fr": "Expense__c ne doit contenir aucun record"
      },
      {
        "en": "Project__c OWD must be Public Read/Write",
        "fr": "L’OWD de Project__c doit être Public Read/Write"
      },
      {
        "en": "The lookup must be marked required on the page layout",
        "fr": "Le lookup doit être obligatoire sur la page layout"
      }
    ],
    "answer": 0,
    "explanation": {
      "en": "Master-detail requires a parent on every detail record, so blank lookups block the conversion.",
      "fr": "Le master-detail exige un parent sur chaque détail : un lookup vide bloque la conversion."
    },
    "distractorExplanations": {
      "en": [
        "",
        "Conversion works with existing records as long as the lookup is filled on all of them.",
        "No OWD prerequisite on the master. After conversion the detail simply inherits the master’s sharing.",
        "Layout requirement only affects the UI. What matters is that the data is filled on every record."
      ],
      "fr": [
        "",
        "La conversion fonctionne avec des records existants si le lookup est rempli sur tous.",
        "Aucun prérequis d’OWD sur le maître. Après conversion, le détail hérite du partage du maître.",
        "L’obligation sur la layout ne concerne que l’interface. Ce qui compte, c’est que la donnée soit remplie partout."
      ]
    }
  },
  {
    "id": "hard7-q11",
    "domain": "objects",
    "lessonId": "lesson-03",
    "topicId": "object-relationships",
    "type": "multiple",
    "question": {
      "en": "After converting Expense__c to a detail of Project__c, which two behaviors will users notice? Choose 2.",
      "fr": "Après avoir fait de Expense__c le détail de Project__c, quels deux comportements les utilisateurs vont-ils constater ? Choisis 2."
    },
    "options": [
      {
        "en": "Access to an Expense follows access to its Project",
        "fr": "L’accès à une Expense suit l’accès à son Project"
      },
      {
        "en": "Deleting a Project deletes its Expenses",
        "fr": "Supprimer un Project supprime ses Expenses"
      },
      {
        "en": "Expenses keep their own owner field",
        "fr": "Les Expenses gardent leur propre propriétaire"
      },
      {
        "en": "The Expense OWD can still be set separately",
        "fr": "L’OWD des Expenses reste réglable à part"
      },
      {
        "en": "Expenses can now be saved without a Project",
        "fr": "Les Expenses peuvent être enregistrées sans Project"
      }
    ],
    "answer": [
      0,
      1
    ],
    "explanation": {
      "en": "In master-detail, the detail inherits sharing and ownership from the master and is cascade-deleted with it.",
      "fr": "En master-detail, le détail hérite du partage et du propriétaire du maître et est supprimé en cascade avec lui."
    },
    "distractorExplanations": {
      "en": [
        "",
        "",
        "Detail records have no owner: the master’s owner applies.",
        "The detail’s OWD becomes \"Controlled by Parent\".",
        "The master field becomes required on every detail record."
      ],
      "fr": [
        "",
        "",
        "Les détails n’ont pas de propriétaire : c’est celui du maître qui s’applique.",
        "L’OWD du détail devient « Controlled by Parent ».",
        "Le champ maître devient obligatoire sur chaque détail."
      ]
    }
  },
  {
    "id": "hard7-q12",
    "domain": "objects",
    "lessonId": "lesson-03",
    "topicId": "fields-data-types",
    "type": "single",
    "question": {
      "en": "Support wants the number of open Cases displayed on each Account record. Which approach works without code?",
      "fr": "Le support veut afficher le nombre de Cases ouverts sur chaque Account. Quelle approche fonctionne sans code ?"
    },
    "options": [
      {
        "en": "A roll-up summary field on Account counting Cases",
        "fr": "Un champ roll-up summary sur Account qui compte les Cases"
      },
      {
        "en": "A cross-object formula on Account",
        "fr": "Une formule cross-object sur Account"
      },
      {
        "en": "A record-triggered flow on Case updating Account",
        "fr": "Un record-triggered flow sur Case qui met à jour l’Account"
      },
      {
        "en": "A summary formula in a Case report",
        "fr": "Une formule de synthèse dans un rapport Case"
      }
    ],
    "answer": 2,
    "explanation": {
      "en": "Without a master-detail roll-up available, a flow on the child recalculates and stores the count on the parent.",
      "fr": "Sans roll-up master-detail disponible, un flow sur l’enfant recalcule et stocke le total sur le parent."
    },
    "distractorExplanations": {
      "en": [
        "Case is linked to Account by a lookup, and standard roll-ups on Account only cover objects like Opportunity.",
        "Cross-object formulas read parent fields from a child, never children from a parent.",
        "",
        "It shows a count in a report, not a field on the Account record."
      ],
      "fr": [
        "Case est lié à Account par un lookup, et les roll-ups standards sur Account ne couvrent que des objets comme Opportunity.",
        "Une formule cross-object lit les champs du parent depuis l’enfant, jamais les enfants depuis le parent.",
        "",
        "Affiche un total dans un rapport, pas un champ sur l’Account."
      ]
    }
  },
  {
    "id": "hard7-q13",
    "domain": "objects",
    "lessonId": "lesson-03",
    "topicId": "fields-data-types",
    "type": "multiple",
    "question": {
      "en": "The admin designs dependent picklists on Case. Which two configurations are supported? Choose 2.",
      "fr": "L’admin conçoit des picklists dépendantes sur Case. Quelles deux configurations sont possibles ? Choisis 2."
    },
    "options": [
      {
        "en": "A checkbox controlling a picklist",
        "fr": "Une case à cocher qui contrôle une picklist"
      },
      {
        "en": "A standard picklist controlling a custom picklist",
        "fr": "Une picklist standard qui contrôle une picklist personnalisée"
      },
      {
        "en": "A multi-select picklist as the controlling field",
        "fr": "Une picklist multi-sélection comme champ de contrôle"
      },
      {
        "en": "A formula field as the dependent field",
        "fr": "Un champ formule comme champ dépendant"
      },
      {
        "en": "A text field as the controlling field",
        "fr": "Un champ texte comme champ de contrôle"
      }
    ],
    "answer": [
      0,
      1
    ],
    "explanation": {
      "en": "Controlling fields: standard or custom picklist, or checkbox. Dependent fields: custom picklist or multi-select picklist.",
      "fr": "Champs de contrôle : picklist standard ou personnalisée, ou case à cocher. Champs dépendants : picklist ou multi-sélection personnalisée."
    },
    "distractorExplanations": {
      "en": [
        "",
        "",
        "Multi-select picklists can be dependent fields but never controlling fields.",
        "Dependent fields must be picklists or multi-select picklists that users choose from.",
        "Controlling fields must be a picklist or a checkbox."
      ],
      "fr": [
        "",
        "",
        "Une multi-sélection peut être dépendante, jamais contrôlante.",
        "Un champ dépendant doit être une picklist ou multi-sélection que l’utilisateur choisit.",
        "Un champ de contrôle doit être une picklist ou une case à cocher."
      ]
    }
  },
  {
    "id": "hard7-q14",
    "domain": "objects",
    "lessonId": "lesson-03",
    "topicId": "record-types-processes",
    "type": "multiple",
    "question": {
      "en": "Two sales teams sell different offers. Team A uses 5 opportunity stages, Team B uses 8, and each team needs its own layout. Which two items must the admin create? Choose 2.",
      "fr": "Deux équipes vendent des offres différentes. L’équipe A utilise 5 étapes d’opportunité, l’équipe B en utilise 8, et chacune a sa propre layout. Quels deux éléments créer ? Choisis 2."
    },
    "options": [
      {
        "en": "Two sales processes",
        "fr": "Deux sales processes"
      },
      {
        "en": "Two Opportunity record types, each linked to one sales process",
        "fr": "Deux record types d’Opportunity, chacun lié à un sales process"
      },
      {
        "en": "Two separate Stage picklist fields",
        "fr": "Deux champs Stage séparés"
      },
      {
        "en": "A validation rule restricting stages by profile",
        "fr": "Une validation rule qui limite les étapes par profil"
      },
      {
        "en": "A Path for each team",
        "fr": "Un Path par équipe"
      }
    ],
    "answer": [
      0,
      1
    ],
    "explanation": {
      "en": "A sales process defines the available Stage values; a record type links that process to a layout and to the profiles allowed to use it.",
      "fr": "Un sales process définit les valeurs de Stage ; un record type relie ce process à une layout et aux profils autorisés."
    },
    "distractorExplanations": {
      "en": [
        "",
        "",
        "Stage is a standard field: the sales process filters its values. A second field would break forecasting and reports.",
        "It blocks bad values after the fact instead of only offering the right ones.",
        "Path is an optional visual guide. It does not define which stages are available."
      ],
      "fr": [
        "",
        "",
        "Stage est un champ standard : le sales process filtre ses valeurs. Un second champ casserait prévisions et rapports.",
        "Elle bloque après coup au lieu de proposer seulement les bonnes valeurs.",
        "Path est un guide visuel optionnel. Il ne définit pas les étapes disponibles."
      ]
    }
  },
  {
    "id": "hard7-q15",
    "domain": "objects",
    "lessonId": "lesson-03",
    "topicId": "page-layouts",
    "type": "single",
    "question": {
      "en": "On the Lightning Opportunity record page, \"Discount Reason\" must only appear when Discount is above 10%. No new record type should be created. What should the admin use?",
      "fr": "Sur la page Lightning d’Opportunity, « Discount Reason » ne doit apparaître que si Discount dépasse 10 %. Aucun nouveau record type ne doit être créé. Que doit utiliser l’admin ?"
    },
    "options": [
      {
        "en": "Dynamic Forms with a visibility rule on the field",
        "fr": "Dynamic Forms avec une règle de visibilité sur le champ"
      },
      {
        "en": "A second page layout",
        "fr": "Une seconde page layout"
      },
      {
        "en": "Field-level security on Discount Reason",
        "fr": "La Field-Level Security sur Discount Reason"
      },
      {
        "en": "The compact layout",
        "fr": "La compact layout"
      }
    ],
    "answer": 0,
    "explanation": {
      "en": "Dynamic Forms places fields as individual components on the Lightning page, each with its own visibility filter.",
      "fr": "Dynamic Forms place les champs comme composants individuels sur la page Lightning, chacun avec son filtre de visibilité."
    },
    "distractorExplanations": {
      "en": [
        "",
        "Layouts are assigned by profile and record type. They cannot react to a field value.",
        "FLS hides a field per profile or permission set, always, whatever the record data.",
        "It controls the highlights panel fields, not conditional display in the details."
      ],
      "fr": [
        "",
        "Les layouts sont assignées par profil et record type. Elles ne réagissent pas à une valeur de champ.",
        "La FLS masque un champ par profil ou permission set, toujours, quelles que soient les données.",
        "Elle contrôle les champs du panneau en-tête, pas l’affichage conditionnel du détail."
      ]
    }
  },
  {
    "id": "hard7-q16",
    "domain": "objects",
    "lessonId": "lesson-03",
    "topicId": "lightning-app-builder",
    "type": "single",
    "question": {
      "en": "In the Sales app, users of the \"Partner Manager\" profile must see a dedicated Account page only for the Partner record type. Everyone else keeps the current page. Which assignment should the admin use?",
      "fr": "Dans l’app Sales, les utilisateurs du profil « Partner Manager » doivent voir une page Account dédiée uniquement pour le record type Partner. Les autres gardent la page actuelle. Quelle assignation utiliser ?"
    },
    "options": [
      {
        "en": "Org default",
        "fr": "Org default"
      },
      {
        "en": "App default for the Sales app",
        "fr": "App default pour l’app Sales"
      },
      {
        "en": "App, record type and profile",
        "fr": "App, record type et profil"
      },
      {
        "en": "A new page layout assigned to the profile",
        "fr": "Une nouvelle page layout assignée au profil"
      }
    ],
    "answer": 2,
    "explanation": {
      "en": "The most specific assignment (app + record type + profile) wins over app and org defaults.",
      "fr": "L’assignation la plus précise (app + record type + profil) l’emporte sur les défauts app et org."
    },
    "distractorExplanations": {
      "en": [
        "It changes the page for everyone, in every app.",
        "Every user of the Sales app would get the page, for all record types.",
        "",
        "A page layout controls fields and related lists, not which Lightning page is shown."
      ],
      "fr": [
        "Change la page pour tout le monde, dans toutes les apps.",
        "Tous les utilisateurs de l’app Sales auraient la page, pour tous les record types.",
        "",
        "Une page layout gère champs et listes associées, pas la page Lightning affichée."
      ]
    }
  },
  {
    "id": "hard7-q17",
    "domain": "objects",
    "lessonId": "lesson-03",
    "topicId": "standard-custom-objects",
    "type": "multiple",
    "question": {
      "en": "An admin deleted a custom field by mistake 3 days ago. Which two statements are true? Choose 2.",
      "fr": "Un admin a supprimé un champ personnalisé par erreur il y a 3 jours. Quelles deux affirmations sont vraies ? Choisis 2."
    },
    "options": [
      {
        "en": "The field and its data can still be undeleted",
        "fr": "Le champ et ses données peuvent encore être restaurés"
      },
      {
        "en": "The deleted field still counts toward the object’s field limit",
        "fr": "Le champ supprimé compte encore dans la limite de champs de l’objet"
      },
      {
        "en": "Its data was erased immediately",
        "fr": "Ses données ont été effacées immédiatement"
      },
      {
        "en": "Reports using the field were deleted too",
        "fr": "Les rapports qui utilisaient le champ ont été supprimés"
      },
      {
        "en": "Undeleting restores every reference automatically",
        "fr": "La restauration rétablit toutes les références automatiquement"
      }
    ],
    "answer": [
      0,
      1
    ],
    "explanation": {
      "en": "Deleted custom fields stay recoverable for 15 days and keep counting against the limit until permanently erased.",
      "fr": "Les champs supprimés restent récupérables 15 jours et comptent dans la limite jusqu’à effacement définitif."
    },
    "distractorExplanations": {
      "en": [
        "",
        "",
        "Deleted fields are kept for 15 days before being permanently erased.",
        "Reports are not deleted; the field disappears from them and some may need fixing.",
        "Some references are not restored, for example the field is not put back on page layouts."
      ],
      "fr": [
        "",
        "",
        "Les champs supprimés sont conservés 15 jours avant effacement définitif.",
        "Les rapports ne sont pas supprimés ; le champ en disparaît et certains peuvent être à corriger.",
        "Certaines références ne reviennent pas, par exemple le champ n’est pas remis sur les layouts."
      ]
    }
  },
  {
    "id": "hard7-q18",
    "domain": "objects",
    "lessonId": "lesson-03",
    "topicId": "page-layouts",
    "type": "single",
    "question": {
      "en": "Field reps say that, in the Salesforce mobile app, the key fields shown at the top of an Opportunity are not the ones they need. What should the admin edit?",
      "fr": "Des commerciaux terrain disent que, dans l’app mobile, les champs clés en haut d’une Opportunity ne sont pas ceux dont ils ont besoin. Que doit modifier l’admin ?"
    },
    "options": [
      {
        "en": "The page layout",
        "fr": "La page layout"
      },
      {
        "en": "The compact layout",
        "fr": "La compact layout"
      },
      {
        "en": "The search layout",
        "fr": "La search layout"
      },
      {
        "en": "A list view",
        "fr": "Une list view"
      }
    ],
    "answer": 1,
    "explanation": {
      "en": "The compact layout defines the highlights panel fields on desktop and the key fields at the top of records in the mobile app.",
      "fr": "La compact layout définit les champs du panneau en-tête sur ordinateur et en haut des records dans l’app mobile."
    },
    "distractorExplanations": {
      "en": [
        "It controls the record detail section, not the header fields.",
        "",
        "It controls columns in search results and lookups.",
        "It controls columns of list views, not the record header."
      ],
      "fr": [
        "Elle contrôle la section détail, pas les champs de l’en-tête.",
        "",
        "Elle contrôle les colonnes des résultats de recherche et des lookups.",
        "Elle contrôle les colonnes des listes, pas l’en-tête du record."
      ]
    }
  },
  {
    "id": "hard7-q19",
    "domain": "sales",
    "lessonId": "lesson-04",
    "topicId": "lead-management",
    "type": "multiple",
    "question": {
      "en": "After lead conversion, the custom Lead field \"Budget\" never reaches the Opportunity. Which two statements about lead field mapping are true? Choose 2.",
      "fr": "Après conversion, le champ Lead personnalisé « Budget » n’arrive jamais sur l’Opportunity. Quelles deux affirmations sur le mapping sont vraies ? Choisis 2."
    },
    "options": [
      {
        "en": "Custom Lead fields can be mapped to Account, Contact or Opportunity fields",
        "fr": "Un champ Lead personnalisé peut être mappé vers un champ Account, Contact ou Opportunity"
      },
      {
        "en": "Mapped fields must have compatible data types",
        "fr": "Les champs mappés doivent avoir des types compatibles"
      },
      {
        "en": "Standard Lead field mappings can be edited",
        "fr": "Le mapping des champs Lead standards est modifiable"
      },
      {
        "en": "Opportunity creation cannot be skipped during conversion",
        "fr": "La création d’Opportunity est obligatoire à la conversion"
      },
      {
        "en": "All users can edit converted Leads by default",
        "fr": "Tous les utilisateurs peuvent modifier les Leads convertis"
      }
    ],
    "answer": [
      0,
      1
    ],
    "explanation": {
      "en": "Custom fields only flow at conversion if mapped in Lead field mapping, to a field of a compatible type.",
      "fr": "Les champs personnalisés ne passent à la conversion que s’ils sont mappés vers un champ de type compatible."
    },
    "distractorExplanations": {
      "en": [
        "",
        "",
        "Standard fields are mapped by Salesforce and cannot be changed.",
        "Users can choose not to create an Opportunity when converting.",
        "Editing converted Leads requires the \"View and Edit Converted Leads\" permission."
      ],
      "fr": [
        "",
        "",
        "Les champs standards sont mappés par Salesforce et non modifiables.",
        "L’utilisateur peut choisir de ne pas créer d’Opportunity.",
        "Il faut la permission « View and Edit Converted Leads »."
      ]
    }
  },
  {
    "id": "hard7-q20",
    "domain": "sales",
    "lessonId": "lesson-04",
    "topicId": "lead-management",
    "type": "single",
    "question": {
      "en": "The active lead assignment rule has two entries: 1) Country = France → French queue; 2) Industry = Healthcare → Healthcare queue. Marketing wants every Healthcare lead, including French ones, to reach the Healthcare queue. What should the admin do?",
      "fr": "La règle d’assignation active a deux entrées : 1) Country = France → file FR ; 2) Industry = Healthcare → file Santé. Le marketing veut que tous les leads santé, y compris français, aillent en file Santé. Que faire ?"
    },
    "options": [
      {
        "en": "Activate a second assignment rule for Healthcare",
        "fr": "Activer une deuxième règle d’assignation pour la santé"
      },
      {
        "en": "Move the Healthcare entry above the France entry",
        "fr": "Placer l’entrée Healthcare au-dessus de l’entrée France"
      },
      {
        "en": "Add Industry ≠ Healthcare to the Healthcare entry",
        "fr": "Ajouter Industry ≠ Healthcare à l’entrée Healthcare"
      },
      {
        "en": "Create an escalation rule for Healthcare leads",
        "fr": "Créer une règle d’escalade pour les leads santé"
      }
    ],
    "answer": 1,
    "explanation": {
      "en": "Entries are evaluated in order and the first match wins, so the more specific need must come first.",
      "fr": "Les entrées sont évaluées dans l’ordre et la première correspondance gagne : le besoin prioritaire doit être en premier."
    },
    "distractorExplanations": {
      "en": [
        "Only one lead assignment rule can be active at a time.",
        "",
        "That would make the Healthcare entry never match.",
        "Escalation rules apply to Cases, not Leads."
      ],
      "fr": [
        "Une seule règle d’assignation de leads peut être active à la fois.",
        "",
        "L’entrée Healthcare ne correspondrait alors jamais.",
        "Les règles d’escalade concernent les Cases, pas les Leads."
      ]
    }
  },
  {
    "id": "hard7-q21",
    "domain": "sales",
    "lessonId": "lesson-04",
    "topicId": "campaign-management",
    "type": "single",
    "question": {
      "en": "Marketing runs a 2026 parent campaign with 6 child campaigns. Leadership wants the total value of opportunities from all child campaigns on the parent, without code. What should the admin use?",
      "fr": "Le marketing a une campagne parente 2026 avec 6 campagnes enfants. La direction veut la valeur totale des opportunités de toutes les enfants sur la parente, sans code. Que doit utiliser l’admin ?"
    },
    "options": [
      {
        "en": "Campaign hierarchy statistics",
        "fr": "Les statistiques de hiérarchie"
      },
      {
        "en": "A roll-up summary field on Campaign",
        "fr": "Un champ roll-up summary sur Campaign"
      },
      {
        "en": "Customizable Campaign Influence",
        "fr": "Customizable Campaign Influence"
      },
      {
        "en": "A Campaign Member report by status",
        "fr": "Un rapport Campaign Member par statut"
      }
    ],
    "answer": 0,
    "explanation": {
      "en": "Campaign hierarchies automatically aggregate statistics such as \"Value Opportunities in Hierarchy\" on parent campaigns.",
      "fr": "Les hiérarchies de campagnes agrègent automatiquement des statistiques comme « Value Opportunities in Hierarchy » sur la parente."
    },
    "distractorExplanations": {
      "en": [
        "",
        "Campaign and Opportunity are not in a master-detail relationship, so no custom roll-up is possible.",
        "It attributes revenue across several campaigns per opportunity. It does not total child campaigns on a parent.",
        "It lists members and statuses, not opportunity value aggregated by hierarchy."
      ],
      "fr": [
        "",
        "Campaign et Opportunity ne sont pas en master-detail : pas de roll-up personnalisé possible.",
        "Répartit le revenu entre plusieurs campagnes par opportunité. Ne totalise pas les enfants sur la parente.",
        "Liste les membres et statuts, pas la valeur des opportunités par hiérarchie."
      ]
    }
  },
  {
    "id": "hard7-q22",
    "domain": "sales",
    "lessonId": "lesson-04",
    "topicId": "opportunity-management",
    "type": "single",
    "question": {
      "en": "The admin creates a custom price book \"Partners 2026\" but cannot add a new product to it. What is the most likely cause?",
      "fr": "L’admin crée un price book personnalisé « Partners 2026 » mais ne peut pas y ajouter un nouveau produit. Cause la plus probable ?"
    },
    "options": [
      {
        "en": "The product has no price in the standard price book",
        "fr": "Le produit n’a pas de prix dans le price book standard"
      },
      {
        "en": "The price book is not marked as the standard price book",
        "fr": "Le price book n’est pas marqué comme standard"
      },
      {
        "en": "Products can only be in one price book",
        "fr": "Un produit ne peut être que dans un price book"
      },
      {
        "en": "Opportunity Splits must be enabled",
        "fr": "Opportunity Splits doit être activé"
      }
    ],
    "answer": 0,
    "explanation": {
      "en": "A product needs a standard price before it can get a list price in any custom price book.",
      "fr": "Un produit doit avoir un prix standard avant de recevoir un prix dans un price book personnalisé."
    },
    "distractorExplanations": {
      "en": [
        "",
        "There is only one standard price book. Custom price books never need to become standard.",
        "A product can appear in many price books with different prices.",
        "Splits share credit between team members and are unrelated to price books."
      ],
      "fr": [
        "",
        "Il n’existe qu’un price book standard. Les price books personnalisés n’ont pas à le devenir.",
        "Un produit peut figurer dans plusieurs price books avec des prix différents.",
        "Les splits répartissent le crédit entre membres d’équipe, sans lien avec les price books."
      ]
    }
  },
  {
    "id": "hard7-q23",
    "domain": "sales",
    "lessonId": "lesson-04",
    "topicId": "sales-productivity",
    "type": "multiple",
    "question": {
      "en": "Two reps close a deal together and must receive 60% and 40% of the revenue credit, which should show in forecasts. Which two features must the admin enable? Choose 2.",
      "fr": "Deux commerciaux signent ensemble et doivent recevoir 60 % et 40 % du crédit de revenu, visible dans les prévisions. Quelles deux fonctionnalités activer ? Choisis 2."
    },
    "options": [
      {
        "en": "Team Selling (Opportunity Teams)",
        "fr": "Team Selling (Opportunity Teams)"
      },
      {
        "en": "Opportunity Splits",
        "fr": "Opportunity Splits"
      },
      {
        "en": "Account Teams",
        "fr": "Account Teams"
      },
      {
        "en": "Enterprise Territory Management",
        "fr": "Enterprise Territory Management"
      },
      {
        "en": "Customizable Campaign Influence",
        "fr": "Customizable Campaign Influence"
      }
    ],
    "answer": [
      0,
      1
    ],
    "explanation": {
      "en": "Opportunity Splits require Team Selling: splits are given to opportunity team members and can feed forecasts.",
      "fr": "Les Opportunity Splits exigent Team Selling : les splits sont donnés aux membres de l’équipe et peuvent alimenter les prévisions."
    },
    "distractorExplanations": {
      "en": [
        "",
        "",
        "Account Teams describe who works on an account. They do not split opportunity revenue.",
        "Territories organize accounts and forecasting by territory, not credit per rep on one deal.",
        "It splits credit between campaigns, not between sales reps."
      ],
      "fr": [
        "",
        "",
        "Les Account Teams décrivent qui travaille sur un compte. Elles ne partagent pas le revenu.",
        "Les territoires organisent comptes et prévisions par territoire, pas le crédit par commercial.",
        "Elle répartit le crédit entre campagnes, pas entre commerciaux."
      ]
    }
  },
  {
    "id": "hard7-q24",
    "domain": "sales",
    "lessonId": "lesson-04",
    "topicId": "sales-productivity",
    "type": "single",
    "question": {
      "en": "A manager sees a deal in \"Best Case\" although the rep believes it should be \"Commit\". In Collaborative Forecasts, which field decides the forecast column of the opportunity?",
      "fr": "Un manager voit une affaire en « Best Case » alors que le commercial pense qu’elle devrait être en « Commit ». Dans Collaborative Forecasts, quel champ détermine la colonne de l’opportunité ?"
    },
    "options": [
      {
        "en": "Probability %",
        "fr": "Probability (%)"
      },
      {
        "en": "Forecast Category",
        "fr": "Forecast Category"
      },
      {
        "en": "Close Date",
        "fr": "Close Date"
      },
      {
        "en": "Amount",
        "fr": "Amount"
      }
    ],
    "answer": 1,
    "explanation": {
      "en": "Each stage has a default Forecast Category, which can be adjusted on the opportunity; that category decides the column.",
      "fr": "Chaque étape a une Forecast Category par défaut, ajustable sur l’opportunité ; c’est elle qui décide de la colonne."
    },
    "distractorExplanations": {
      "en": [
        "Probability is a percentage linked to the stage. Forecasts do not use it to choose the column.",
        "",
        "Close Date decides the forecast period (month or quarter), not the category.",
        "Amount is the value forecasted, not where it is counted."
      ],
      "fr": [
        "La probabilité est liée à l’étape. Les prévisions ne l’utilisent pas pour choisir la colonne.",
        "",
        "La Close Date détermine la période (mois ou trimestre), pas la catégorie.",
        "Amount est la valeur prévue, pas l’endroit où elle est comptée."
      ]
    }
  },
  {
    "id": "hard7-q25",
    "domain": "service",
    "lessonId": "lesson-04",
    "topicId": "service-automation",
    "type": "single",
    "question": {
      "en": "Support wants emails to create Cases automatically. IT refuses to install any software behind the firewall. Which option should the admin choose?",
      "fr": "Le support veut que les emails créent des Cases automatiquement. L’IT refuse d’installer un logiciel derrière le pare-feu. Quelle option choisir ?"
    },
    "options": [
      {
        "en": "Email-to-Case with the Email-to-Case agent",
        "fr": "Email-to-Case avec l’agent Email-to-Case"
      },
      {
        "en": "On-Demand Email-to-Case",
        "fr": "On-Demand Email-to-Case"
      },
      {
        "en": "Web-to-Case",
        "fr": "Web-to-Case"
      },
      {
        "en": "Case auto-response rules",
        "fr": "Les règles d’auto-réponse"
      }
    ],
    "answer": 1,
    "explanation": {
      "en": "On-Demand Email-to-Case uses Salesforce email services, so nothing is installed behind the firewall.",
      "fr": "On-Demand Email-to-Case utilise les services email de Salesforce : rien à installer derrière le pare-feu."
    },
    "distractorExplanations": {
      "en": [
        "The classic option requires installing the agent locally, which IT refuses.",
        "",
        "Web-to-Case captures a website form, not inbound emails.",
        "They reply to customers after case creation. They do not create Cases."
      ],
      "fr": [
        "L’option classique exige d’installer l’agent en local, ce que l’IT refuse.",
        "",
        "Web-to-Case capte un formulaire web, pas des emails entrants.",
        "Elles répondent au client après création. Elles ne créent pas de Case."
      ]
    }
  },
  {
    "id": "hard7-q26",
    "domain": "service",
    "lessonId": "lesson-04",
    "topicId": "service-automation",
    "type": "single",
    "question": {
      "en": "Business hours are Monday to Friday, 9:00 to 18:00. An escalation rule escalates cases not closed after 4 business hours. A case is created on Friday at 17:00. When will it be escalated if still open?",
      "fr": "Les heures ouvrées sont du lundi au vendredi, 9 h à 18 h. Une règle d’escalade s’applique aux cases non fermés après 4 heures ouvrées. Un case est créé vendredi à 17 h. Quand sera-t-il escaladé s’il reste ouvert ?"
    },
    "options": [
      {
        "en": "Friday at 21:00",
        "fr": "Vendredi à 21 h"
      },
      {
        "en": "Monday at 12:00",
        "fr": "Lundi à 12 h"
      },
      {
        "en": "Monday at 13:00",
        "fr": "Lundi à 13 h"
      },
      {
        "en": "Saturday at 9:00",
        "fr": "Samedi à 9 h"
      }
    ],
    "answer": 1,
    "explanation": {
      "en": "Friday 17:00 to 18:00 counts 1 hour; the remaining 3 hours run Monday from 9:00 to 12:00.",
      "fr": "Vendredi de 17 h à 18 h compte 1 h ; les 3 h restantes vont de lundi 9 h à 12 h."
    },
    "distractorExplanations": {
      "en": [
        "That ignores business hours: the rule only counts time within 9:00 to 18:00.",
        "",
        "That counts 4 hours from Monday 9:00 and forgets the hour already spent on Friday.",
        "Saturday is outside business hours, so no time is counted."
      ],
      "fr": [
        "Ignore les heures ouvrées : la règle ne compte que 9 h à 18 h.",
        "",
        "Compte 4 h à partir de lundi 9 h et oublie l’heure déjà écoulée vendredi.",
        "Le samedi est hors heures ouvrées : aucun temps n’est compté."
      ]
    }
  },
  {
    "id": "hard7-q27",
    "domain": "service",
    "lessonId": "lesson-04",
    "topicId": "case-management",
    "type": "single",
    "question": {
      "en": "Agents create Cases manually from phone calls. The Cases stay with the agent instead of going to the right queue, although an active case assignment rule exists. What should the admin change?",
      "fr": "Les agents créent des Cases à la main après des appels. Les Cases restent à l’agent au lieu d’aller dans la bonne file, malgré une règle d’assignation active. Que changer ?"
    },
    "options": [
      {
        "en": "Activate a second case assignment rule for phone cases",
        "fr": "Activer une deuxième règle d’assignation pour le téléphone"
      },
      {
        "en": "Show the assignment checkbox on the Case layout and set it checked by default",
        "fr": "Afficher la case d’assignation sur la layout Case, cochée par défaut"
      },
      {
        "en": "Create an escalation rule",
        "fr": "Créer une règle d’escalade"
      },
      {
        "en": "Give agents the \"Transfer Cases\" permission",
        "fr": "Donner aux agents la permission « Transfer Cases »"
      }
    ],
    "answer": 1,
    "explanation": {
      "en": "Manually created cases only run assignment rules when \"Assign using active assignment rule\" is checked. The layout can show it and default it to checked.",
      "fr": "Les cases créés à la main ne passent par les règles que si « Assign using active assignment rule » est coché. La layout peut l’afficher et le cocher par défaut."
    },
    "distractorExplanations": {
      "en": [
        "Only one case assignment rule can be active.",
        "",
        "Escalation reacts to cases left open too long. It does not route new cases.",
        "This lets agents change owners manually; it does not trigger assignment rules."
      ],
      "fr": [
        "Une seule règle d’assignation de cases peut être active.",
        "",
        "L’escalade réagit aux cases ouverts trop longtemps. Elle ne route pas les nouveaux cases.",
        "Permet de changer de propriétaire à la main ; ne déclenche pas les règles."
      ]
    }
  },
  {
    "id": "hard7-q28",
    "domain": "service",
    "lessonId": "lesson-04",
    "topicId": "case-management",
    "type": "single",
    "question": {
      "en": "A Lightning Knowledge article explains an internal workaround. Agents must see it, but it must never appear on the customer Experience Cloud site. What should the admin set?",
      "fr": "Un article Lightning Knowledge décrit un contournement interne. Les agents doivent le voir, mais il ne doit jamais apparaître sur le site client Experience Cloud. Que régler ?"
    },
    "options": [
      {
        "en": "Channels: Internal App only",
        "fr": "Canaux : Internal App seulement"
      },
      {
        "en": "A dedicated article record type",
        "fr": "Un record type d’article dédié"
      },
      {
        "en": "Field-level security on the article body",
        "fr": "La FLS sur le corps de l’article"
      },
      {
        "en": "Case Feed settings",
        "fr": "Les réglages Case Feed"
      }
    ],
    "answer": 0,
    "explanation": {
      "en": "Knowledge channels (Internal App, Customer, Partner, Public Knowledge Base) decide where a published article is visible.",
      "fr": "Les canaux Knowledge (Internal App, Customer, Partner, Public Knowledge Base) décident où un article publié est visible."
    },
    "distractorExplanations": {
      "en": [
        "",
        "Record types change fields and layout of articles, not the audience.",
        "Customers could still see the article in the site, just with an empty body.",
        "Case Feed configures the agent case console, not article visibility."
      ],
      "fr": [
        "",
        "Les record types changent champs et layout des articles, pas l’audience.",
        "Les clients verraient encore l’article sur le site, avec un corps vide.",
        "Case Feed configure la console agent, pas la visibilité des articles."
      ]
    }
  },
  {
    "id": "hard7-q29",
    "domain": "service",
    "lessonId": "lesson-04",
    "topicId": "service-automation",
    "type": "single",
    "question": {
      "en": "Gold support contracts promise a first response within 1 hour. Agents need a countdown on the case and managers need a record of met or missed targets. What should the admin configure?",
      "fr": "Les contrats Gold promettent une première réponse sous 1 h. Les agents veulent un compte à rebours sur le case et les managers un suivi des objectifs tenus ou ratés. Que configurer ?"
    },
    "options": [
      {
        "en": "An escalation rule",
        "fr": "Une règle d’escalade"
      },
      {
        "en": "An entitlement process with milestones",
        "fr": "Un entitlement process avec des milestones"
      },
      {
        "en": "Case auto-response rules",
        "fr": "Des règles d’auto-réponse"
      },
      {
        "en": "Business hours on the support queue",
        "fr": "Des business hours sur la file support"
      }
    ],
    "answer": 1,
    "explanation": {
      "en": "Entitlement processes apply milestones (such as First Response) with timers and success or violation tracking.",
      "fr": "Les entitlement processes appliquent des milestones (comme First Response) avec minuteur et suivi de réussite ou violation."
    },
    "distractorExplanations": {
      "en": [
        "It can reassign or notify after a delay but does not track compliance with a timer per step.",
        "",
        "An automatic email is not a real first response, and nothing is tracked.",
        "Business hours define when time counts but do not create targets."
      ],
      "fr": [
        "Elle réassigne ou notifie après un délai, sans suivi de conformité ni minuteur par étape.",
        "",
        "Un email automatique n’est pas une vraie première réponse, et rien n’est suivi.",
        "Les heures ouvrées définissent quand le temps compte, sans créer d’objectif."
      ]
    }
  },
  {
    "id": "hard7-q30",
    "domain": "service",
    "lessonId": "lesson-04",
    "topicId": "service-automation",
    "type": "single",
    "question": {
      "en": "Cases must be pushed to agents who are online and have available capacity, instead of agents picking cases from a queue list. What should the admin use?",
      "fr": "Les cases doivent être poussés aux agents en ligne qui ont de la capacité disponible, plutôt que pris par les agents dans une liste de file. Que doit utiliser l’admin ?"
    },
    "options": [
      {
        "en": "Case assignment rules to a queue",
        "fr": "Des règles d’assignation vers une file"
      },
      {
        "en": "Omni-Channel routing",
        "fr": "Le routage Omni-Channel"
      },
      {
        "en": "Escalation rules",
        "fr": "Des règles d’escalade"
      },
      {
        "en": "Case Teams",
        "fr": "Des Case Teams"
      }
    ],
    "answer": 1,
    "explanation": {
      "en": "Omni-Channel routes work items to available agents based on presence status and capacity.",
      "fr": "Omni-Channel route le travail vers les agents disponibles selon leur statut et leur capacité."
    },
    "distractorExplanations": {
      "en": [
        "They set an owner or queue but do not consider agent presence or capacity.",
        "",
        "They react to time thresholds, not to agent availability.",
        "Case Teams add collaborators to a case; they do not route work."
      ],
      "fr": [
        "Elles définissent un propriétaire ou une file, sans tenir compte de la présence ou de la capacité.",
        "",
        "Elles réagissent à des délais, pas à la disponibilité.",
        "Ajoutent des collaborateurs à un case ; ne routent pas le travail."
      ]
    }
  },
  {
    "id": "hard7-q31",
    "domain": "productivity",
    "lessonId": "lesson-05",
    "topicId": "activities",
    "type": "single",
    "question": {
      "en": "A rep meets three contacts from the same customer and wants to log one event that appears on each contact’s timeline. What should be enabled?",
      "fr": "Un commercial rencontre trois contacts d’un même client et veut créer un seul événement visible sur le fil d’activité de chacun. Que faut-il activer ?"
    },
    "options": [
      {
        "en": "Shared Activities",
        "fr": "Shared Activities"
      },
      {
        "en": "Public calendars",
        "fr": "Les calendriers publics"
      },
      {
        "en": "Multiday events",
        "fr": "Les événements sur plusieurs jours"
      },
      {
        "en": "Recurring events",
        "fr": "Les événements récurrents"
      }
    ],
    "answer": 0,
    "explanation": {
      "en": "Shared Activities lets one task or event relate to up to 50 contacts.",
      "fr": "Shared Activities permet de lier une tâche ou un événement à 50 contacts maximum."
    },
    "distractorExplanations": {
      "en": [
        "",
        "They share a calendar between users, not one event across contacts.",
        "They allow long events, not several related contacts.",
        "They repeat an event over time; they do not relate one event to several contacts."
      ],
      "fr": [
        "",
        "Partagent un calendrier entre utilisateurs, pas un événement entre contacts.",
        "Permettent des événements longs, pas plusieurs contacts liés.",
        "Répètent un événement dans le temps ; ne lient pas un événement à plusieurs contacts."
      ]
    }
  },
  {
    "id": "hard7-q32",
    "domain": "productivity",
    "lessonId": "lesson-05",
    "topicId": "activities",
    "type": "multiple",
    "question": {
      "en": "A rep logs a call on a Contact. Which two statements are true? Choose 2.",
      "fr": "Un commercial enregistre un appel sur un Contact. Quelles deux affirmations sont vraies ? Choisis 2."
    },
    "options": [
      {
        "en": "The call also appears on the Contact’s Account",
        "fr": "L’appel apparaît aussi sur l’Account du Contact"
      },
      {
        "en": "A logged call is saved as a completed task",
        "fr": "Un appel enregistré est sauvegardé comme tâche terminée"
      },
      {
        "en": "Activity OWD can be set to Public Read Only",
        "fr": "L’OWD des activités peut être Public Read Only"
      },
      {
        "en": "The task can be related to two Accounts at once",
        "fr": "La tâche peut être liée à deux Accounts à la fois"
      },
      {
        "en": "The logged call is saved as an Event",
        "fr": "L’appel enregistré est sauvegardé comme Event"
      }
    ],
    "answer": [
      0,
      1
    ],
    "explanation": {
      "en": "Activities roll up from a contact to its account, and \"Log a Call\" creates a task with status completed.",
      "fr": "Les activités remontent du contact vers son compte, et « Log a Call » crée une tâche terminée."
    },
    "distractorExplanations": {
      "en": [
        "",
        "",
        "Activity OWD options are Private or Controlled by Parent only.",
        "\"Related To\" holds a single record; only contacts can be multiple with Shared Activities.",
        "Log a Call creates a Task with status Completed, not an Event."
      ],
      "fr": [
        "",
        "",
        "Les options sont uniquement Private ou Controlled by Parent.",
        "« Related To » ne contient qu’un record ; seuls les contacts peuvent être multiples.",
        "Log a Call crée une Task au statut Completed, pas un Event."
      ]
    }
  },
  {
    "id": "hard7-q33",
    "domain": "productivity",
    "lessonId": "lesson-05",
    "topicId": "chatter",
    "type": "single",
    "question": {
      "en": "A confidential acquisition project needs a Chatter group that non-members cannot find in search or group lists. Which group type fits?",
      "fr": "Un projet d’acquisition confidentiel a besoin d’un groupe Chatter introuvable pour les non-membres, ni en recherche ni dans les listes. Quel type de groupe ?"
    },
    "options": [
      {
        "en": "Public",
        "fr": "Public"
      },
      {
        "en": "Private",
        "fr": "Private"
      },
      {
        "en": "Unlisted",
        "fr": "Unlisted"
      },
      {
        "en": "Archived",
        "fr": "Archived"
      }
    ],
    "answer": 2,
    "explanation": {
      "en": "Unlisted groups are only visible to members and users with the right permissions.",
      "fr": "Les groupes Unlisted ne sont visibles que des membres et des utilisateurs autorisés."
    },
    "distractorExplanations": {
      "en": [
        "Anyone can see and join a public group and its posts.",
        "Its posts are hidden, but the group name still appears in lists and search.",
        "",
        "Archiving is a state for inactive groups, not a privacy level."
      ],
      "fr": [
        "Tout le monde voit et rejoint un groupe public et ses posts.",
        "Les posts sont masqués, mais le nom du groupe apparaît encore dans les listes et la recherche.",
        "",
        "L’archivage concerne les groupes inactifs, pas la confidentialité."
      ]
    }
  },
  {
    "id": "hard7-q34",
    "domain": "productivity",
    "lessonId": "lesson-05",
    "topicId": "slack",
    "type": "single",
    "question": {
      "en": "When an Opportunity is Closed Won, a message must be posted in a Slack sales channel, without code. What should the admin use, after connecting Salesforce and Slack?",
      "fr": "Quand une Opportunity passe Closed Won, un message doit être posté dans un canal Slack, sans code. Que doit utiliser l’admin, une fois Salesforce et Slack connectés ?"
    },
    "options": [
      {
        "en": "A Chatter post on the record",
        "fr": "Un post Chatter sur le record"
      },
      {
        "en": "A flow with a Slack message action",
        "fr": "Un flow avec une action de message Slack"
      },
      {
        "en": "An email alert to the channel address",
        "fr": "Une alerte email vers l’adresse du canal"
      },
      {
        "en": "An outbound message to Slack",
        "fr": "Un outbound message vers Slack"
      }
    ],
    "answer": 1,
    "explanation": {
      "en": "Once Salesforce and Slack are connected, Flow offers Slack actions to post messages declaratively.",
      "fr": "Une fois Salesforce et Slack connectés, Flow propose des actions Slack pour poster sans code."
    },
    "distractorExplanations": {
      "en": [
        "Chatter stays inside Salesforce; it does not post to Slack.",
        "",
        "It depends on an email-forwarding setup and is not the native integration.",
        "An outbound message sends a SOAP message to an external endpoint; it does not post in a Slack channel."
      ],
      "fr": [
        "Chatter reste dans Salesforce ; il ne poste pas dans Slack.",
        "",
        "Dépend d’une configuration de transfert d’email, ce n’est pas l’intégration native.",
        "Un outbound message envoie un message SOAP vers un endpoint externe ; il ne poste pas dans un canal Slack."
      ]
    }
  },
  {
    "id": "hard7-q35",
    "domain": "productivity",
    "lessonId": "lesson-05",
    "topicId": "mobile-app",
    "type": "single",
    "question": {
      "en": "Field technicians lose network in basements and need specific Accounts and their open Cases available offline in the Salesforce mobile app. What should the admin configure?",
      "fr": "Des techniciens perdent le réseau en sous-sol et ont besoin de certains Accounts et de leurs Cases ouverts hors ligne dans l’app mobile. Que configurer ?"
    },
    "options": [
      {
        "en": "Briefcase Builder",
        "fr": "Briefcase Builder"
      },
      {
        "en": "The compact layout",
        "fr": "La compact layout"
      },
      {
        "en": "A mobile-only Lightning page",
        "fr": "Une page Lightning mobile"
      },
      {
        "en": "Data Export Service",
        "fr": "Data Export Service"
      }
    ],
    "answer": 0,
    "explanation": {
      "en": "Briefcase Builder defines which records are primed for offline use in the Salesforce mobile app.",
      "fr": "Briefcase Builder définit quels records sont préchargés pour l’usage hors ligne dans l’app mobile."
    },
    "distractorExplanations": {
      "en": [
        "",
        "It chooses header fields; it does not decide which records are available offline.",
        "It changes the layout, not offline data availability.",
        "It exports CSV backups; it does not prime the mobile app."
      ],
      "fr": [
        "",
        "Choisit les champs d’en-tête ; ne décide pas des records hors ligne.",
        "Change la mise en page, pas la disponibilité hors ligne.",
        "Exporte des sauvegardes CSV ; ne prépare pas l’app mobile."
      ]
    }
  },
  {
    "id": "hard7-q36",
    "domain": "productivity",
    "lessonId": "lesson-05",
    "topicId": "appexchange",
    "type": "multiple",
    "question": {
      "en": "The admin evaluates a managed package from AppExchange. Which two statements are true? Choose 2.",
      "fr": "L’admin évalue un managed package sur AppExchange. Quelles deux affirmations sont vraies ? Choisis 2."
    },
    "options": [
      {
        "en": "It should be installed and tested in a sandbox first",
        "fr": "Il faut l’installer et le tester d’abord en sandbox"
      },
      {
        "en": "Its code and many components cannot be edited by the admin",
        "fr": "Son code et de nombreux composants ne sont pas modifiables"
      },
      {
        "en": "Unmanaged packages receive automatic upgrades",
        "fr": "Les packages unmanaged reçoivent des mises à jour automatiques"
      },
      {
        "en": "Installing it gives the publisher admin access to the org",
        "fr": "L’installer donne à l’éditeur un accès admin à l’org"
      },
      {
        "en": "Managed packages never use custom fields",
        "fr": "Un managed package n’utilise jamais de champs personnalisés"
      }
    ],
    "answer": [
      0,
      1
    ],
    "explanation": {
      "en": "Managed packages are upgradeable and protected, so code is hidden and many components are locked. Testing in a sandbox limits risk.",
      "fr": "Les managed packages sont protégés et évolutifs : code masqué et composants verrouillés. Tester en sandbox limite le risque."
    },
    "distractorExplanations": {
      "en": [
        "",
        "",
        "Unmanaged packages are copied into the org and are not upgraded by the publisher.",
        "Installation does not grant org access; vendor support access must be granted explicitly.",
        "They often add custom objects and fields with a namespace prefix."
      ],
      "fr": [
        "",
        "",
        "Les unmanaged sont copiés dans l’org et ne sont pas mis à jour par l’éditeur.",
        "L’installation ne donne pas d’accès ; l’accès support doit être accordé explicitement.",
        "Ils ajoutent souvent objets et champs avec un préfixe de namespace."
      ]
    }
  },
  {
    "id": "hard7-q37",
    "domain": "data-analytics",
    "lessonId": "lesson-06",
    "topicId": "import-wizard",
    "type": "single",
    "question": {
      "en": "The admin must import 30,000 historical Opportunities from a CSV file. Which tool should be used?",
      "fr": "L’admin doit importer 30 000 Opportunities historiques depuis un CSV. Quel outil utiliser ?"
    },
    "options": [
      {
        "en": "Data Import Wizard, since it handles up to 50,000 records",
        "fr": "Data Import Wizard, car il gère jusqu’à 50 000 records"
      },
      {
        "en": "Data Loader",
        "fr": "Data Loader"
      },
      {
        "en": "Mass Update Addresses",
        "fr": "Mass Update Addresses"
      },
      {
        "en": "Data Export Service",
        "fr": "Data Export Service"
      }
    ],
    "answer": 1,
    "explanation": {
      "en": "Data Import Wizard supports Accounts, Contacts, Leads, Solutions, Campaign Members and custom objects, but not Opportunities.",
      "fr": "Data Import Wizard gère Accounts, Contacts, Leads, Solutions, Campaign Members et objets personnalisés, pas les Opportunities."
    },
    "distractorExplanations": {
      "en": [
        "The volume fits, but the wizard does not support the Opportunity object.",
        "",
        "It updates country and state values on existing records only.",
        "It exports data; it cannot import."
      ],
      "fr": [
        "Le volume convient, mais l’assistant ne gère pas l’objet Opportunity.",
        "",
        "Met à jour pays et états sur des records existants uniquement.",
        "Exporte des données ; n’importe pas."
      ]
    }
  },
  {
    "id": "hard7-q38",
    "domain": "data-analytics",
    "lessonId": "lesson-06",
    "topicId": "data-loader",
    "type": "single",
    "question": {
      "en": "Every night an ERP sends customers that may or may not already exist in Salesforce. The ERP has its own IDs but no Salesforce IDs. Which operation avoids duplicates?",
      "fr": "Chaque nuit, un ERP envoie des clients qui existent ou non déjà dans Salesforce. L’ERP a ses propres IDs mais pas les IDs Salesforce. Quelle opération évite les doublons ?"
    },
    "options": [
      {
        "en": "Insert with a duplicate rule",
        "fr": "Insert avec une duplicate rule"
      },
      {
        "en": "Update using Salesforce IDs",
        "fr": "Update avec les IDs Salesforce"
      },
      {
        "en": "Upsert matching on an External ID field",
        "fr": "Upsert sur un champ External ID"
      },
      {
        "en": "Delete then insert all records",
        "fr": "Supprimer puis tout réinsérer"
      }
    ],
    "answer": 2,
    "explanation": {
      "en": "Upsert matches on an External ID: it updates existing records and inserts the new ones.",
      "fr": "L’upsert compare sur un External ID : il met à jour l’existant et insère le nouveau."
    },
    "distractorExplanations": {
      "en": [
        "Duplicate rules alert or block; they do not update the existing record with new values.",
        "The ERP does not know the Salesforce IDs, and update cannot create new records.",
        "",
        "Records get new IDs, so related records, history and activities are lost."
      ],
      "fr": [
        "Les duplicate rules alertent ou bloquent ; elles ne mettent pas à jour le record existant.",
        "L’ERP ne connaît pas les IDs Salesforce et un update ne crée pas de records.",
        "",
        "Les records changent d’ID : liens, historique et activités sont perdus."
      ]
    }
  },
  {
    "id": "hard7-q39",
    "domain": "data-analytics",
    "lessonId": "lesson-06",
    "topicId": "data-quality",
    "type": "multiple",
    "question": {
      "en": "Sales must be blocked from saving a Lead when another Lead already has the same email. Which two components are needed? Choose 2.",
      "fr": "Les commerciaux doivent être bloqués s’ils enregistrent un Lead dont l’email existe déjà sur un autre Lead. Quels deux composants faut-il ? Choisis 2."
    },
    "options": [
      {
        "en": "A matching rule",
        "fr": "Une matching rule"
      },
      {
        "en": "A duplicate rule with the action Block",
        "fr": "Une duplicate rule avec l’action Block"
      },
      {
        "en": "A validation rule",
        "fr": "Une validation rule"
      },
      {
        "en": "Marking the standard Email field as unique",
        "fr": "Rendre unique le champ Email standard"
      },
      {
        "en": "A lead assignment rule",
        "fr": "Une règle d’assignation de leads"
      }
    ],
    "answer": [
      0,
      1
    ],
    "explanation": {
      "en": "The matching rule defines how records are compared; the duplicate rule decides what happens (alert or block).",
      "fr": "La matching rule définit comment comparer ; la duplicate rule décide de l’action (alerte ou blocage)."
    },
    "distractorExplanations": {
      "en": [
        "",
        "",
        "Validation rules check the record being saved; they cannot compare it with other records.",
        "Standard fields cannot be set to unique; only custom fields offer this option.",
        "It sets the owner; it does not detect duplicates."
      ],
      "fr": [
        "",
        "",
        "Une validation rule vérifie le record enregistré ; elle ne compare pas aux autres records.",
        "Un champ standard ne peut pas être rendu unique ; seuls les champs personnalisés le permettent.",
        "Elle définit le propriétaire ; elle ne détecte pas les doublons."
      ]
    }
  },
  {
    "id": "hard7-q40",
    "domain": "data-analytics",
    "lessonId": "lesson-06",
    "topicId": "mass-transfer-delete",
    "type": "single",
    "question": {
      "en": "A rep leaves. The admin must give her Accounts to a new rep, including the open Opportunities she owns on those Accounts, in one step. What should the admin use?",
      "fr": "Une commerciale part. L’admin doit donner ses Accounts à un nouveau commercial, avec les Opportunities ouvertes qu’elle possède sur ces Accounts, en une seule étape. Que faire ?"
    },
    "options": [
      {
        "en": "Data Loader: update the owner of her Opportunities",
        "fr": "Data Loader : mettre à jour le propriétaire de ses Opportunities"
      },
      {
        "en": "Deactivate her: records go to her manager",
        "fr": "La désactiver : les records vont à son manager"
      },
      {
        "en": "The Mass Transfer Accounts tool",
        "fr": "L’outil Mass Transfer Accounts"
      },
      {
        "en": "Change her role to the new rep’s role",
        "fr": "Mettre son rôle à celui du nouveau commercial"
      }
    ],
    "answer": 2,
    "explanation": {
      "en": "Mass Transfer Accounts moves the accounts and, with them, the open opportunities owned by the previous owner; options cover other related items such as cases.",
      "fr": "Mass Transfer Accounts déplace les comptes et, avec eux, les opportunités ouvertes de l’ancien propriétaire ; des options couvrent d’autres éléments comme les cases."
    },
    "distractorExplanations": {
      "en": [
        "This moves the Opportunities only; the Accounts would need a second load, so it is not one step.",
        "Deactivation never transfers ownership automatically.",
        "",
        "Roles affect visibility, not ownership."
      ],
      "fr": [
        "Cela ne déplace que les Opportunities ; les Accounts demandent un second chargement, ce n’est pas une seule étape.",
        "La désactivation ne transfère jamais automatiquement.",
        "",
        "Les rôles affectent la visibilité, pas la propriété."
      ]
    }
  },
  {
    "id": "hard7-q41",
    "domain": "data-analytics",
    "lessonId": "lesson-06",
    "topicId": "export-backup",
    "type": "multiple",
    "question": {
      "en": "An Enterprise Edition org wants an automatic weekly backup of its data. Which two statements about Data Export Service are true? Choose 2.",
      "fr": "Une org Enterprise Edition veut une sauvegarde hebdomadaire automatique. Quelles deux affirmations sur Data Export Service sont vraies ? Choisis 2."
    },
    "options": [
      {
        "en": "Exports can be scheduled weekly",
        "fr": "Les exports peuvent être planifiés chaque semaine"
      },
      {
        "en": "Export files must be downloaded within 48 hours",
        "fr": "Les fichiers doivent être téléchargés sous 48 heures"
      },
      {
        "en": "The export includes metadata such as page layouts",
        "fr": "L’export contient des métadonnées comme les layouts"
      },
      {
        "en": "Data Loader exports can be scheduled from the Data Loader UI",
        "fr": "Les exports Data Loader se planifient depuis son interface"
      },
      {
        "en": "The export restores data automatically after a deletion",
        "fr": "L’export restaure automatiquement les données supprimées"
      }
    ],
    "answer": [
      0,
      1
    ],
    "explanation": {
      "en": "Data Export Service can run weekly (in editions that allow it) or monthly, and files are available for 48 hours.",
      "fr": "Data Export Service tourne chaque semaine (selon l’édition) ou chaque mois, et les fichiers restent disponibles 48 heures."
    },
    "distractorExplanations": {
      "en": [
        "",
        "",
        "It exports data as CSV files; metadata needs other tools such as change sets or the Metadata API.",
        "Scheduling Data Loader needs its command-line mode, not the interface.",
        "It only produces files; restoring means re-importing them."
      ],
      "fr": [
        "",
        "",
        "Il exporte des données en CSV ; les métadonnées demandent d’autres outils.",
        "Planifier Data Loader exige son mode ligne de commande, pas l’interface.",
        "Il produit seulement des fichiers ; restaurer implique de les réimporter."
      ]
    }
  },
  {
    "id": "hard7-q42",
    "domain": "data-analytics",
    "lessonId": "lesson-07",
    "topicId": "report-filters",
    "type": "single",
    "question": {
      "en": "A manager wants a list of Accounts that have no Opportunities at all. What is the simplest solution?",
      "fr": "Un manager veut la liste des Accounts qui n’ont aucune Opportunity. Solution la plus simple ?"
    },
    "options": [
      {
        "en": "A custom report type \"Accounts with Opportunities\"",
        "fr": "Un custom report type « Accounts with Opportunities »"
      },
      {
        "en": "A cross filter Accounts without Opportunities",
        "fr": "Un cross filter Accounts sans Opportunities"
      },
      {
        "en": "A bucket field on Account Type",
        "fr": "Un bucket field sur Account Type"
      },
      {
        "en": "A row-level formula",
        "fr": "Une row-level formula"
      }
    ],
    "answer": 1,
    "explanation": {
      "en": "Cross filters \"with\" or \"without\" filter on related records directly from a standard report.",
      "fr": "Les cross filters « with » ou « without » filtrent sur les records liés directement depuis un rapport standard."
    },
    "distractorExplanations": {
      "en": [
        "\"With\" keeps only accounts that have at least one opportunity: the opposite of the need.",
        "",
        "Buckets group values of a field; they cannot test whether related records exist.",
        "A row formula calculates per row with fields of the report, not the absence of child records."
      ],
      "fr": [
        "« With » ne garde que les comptes avec au moins une opportunité : l’inverse du besoin.",
        "",
        "Les buckets regroupent des valeurs ; ils ne testent pas l’existence de records liés.",
        "Calcule par ligne avec les champs du rapport, pas l’absence d’enfants."
      ]
    }
  },
  {
    "id": "hard7-q43",
    "domain": "data-analytics",
    "lessonId": "lesson-07",
    "topicId": "dashboards",
    "type": "multiple",
    "question": {
      "en": "Each sales manager must see the same dashboard filled with only the data they can access. Which two statements about this dynamic dashboard are true? Choose 2.",
      "fr": "Chaque manager doit voir le même dashboard rempli uniquement avec les données auxquelles il a accès. Quelles deux affirmations sur ce dashboard dynamique sont vraies ? Choisis 2."
    },
    "options": [
      {
        "en": "It runs as the logged-in user",
        "fr": "Il s’exécute en tant qu’utilisateur connecté"
      },
      {
        "en": "It cannot be scheduled for automatic refresh",
        "fr": "Il ne peut pas être planifié pour un rafraîchissement automatique"
      },
      {
        "en": "An org can create an unlimited number of them",
        "fr": "Une org peut en créer un nombre illimité"
      },
      {
        "en": "Its running user must be a system administrator",
        "fr": "Son utilisateur d’exécution doit être un administrateur"
      },
      {
        "en": "Managers will see their whole team’s data even without access",
        "fr": "Les managers verront les données de toute l’équipe même sans accès"
      }
    ],
    "answer": [
      0,
      1
    ],
    "explanation": {
      "en": "A dynamic dashboard uses each viewer’s access; it cannot be refreshed on a schedule and counts against an edition limit.",
      "fr": "Un dashboard dynamique utilise l’accès de chaque lecteur ; il ne se rafraîchit pas sur planning et est limité par édition."
    },
    "distractorExplanations": {
      "en": [
        "",
        "",
        "Dynamic dashboards are limited per edition.",
        "That describes a static dashboard with a fixed running user, which is the opposite.",
        "Dynamic dashboards show only data visible to the viewer."
      ],
      "fr": [
        "",
        "",
        "Les dashboards dynamiques sont limités selon l’édition.",
        "Cela décrit un dashboard statique à utilisateur fixe, l’inverse.",
        "Un dashboard dynamique ne montre que ce que le lecteur peut voir."
      ]
    }
  },
  {
    "id": "hard7-q44",
    "domain": "data-analytics",
    "lessonId": "lesson-07",
    "topicId": "folder-sharing",
    "type": "single",
    "question": {
      "en": "A team lead must be able to create and edit reports in the \"Sales Ops\" folder, but must not change who the folder is shared with. Which access level?",
      "fr": "Un chef d’équipe doit pouvoir créer et modifier des rapports dans le dossier « Sales Ops », sans changer avec qui le dossier est partagé. Quel niveau d’accès ?"
    },
    "options": [
      {
        "en": "Viewer",
        "fr": "Viewer"
      },
      {
        "en": "Editor",
        "fr": "Editor"
      },
      {
        "en": "Manager",
        "fr": "Manager"
      },
      {
        "en": "\"Manage All Private Reports and Dashboards\" permission",
        "fr": "La permission « Manage All Private Reports and Dashboards »"
      }
    ],
    "answer": 1,
    "explanation": {
      "en": "Editor can view and modify the folder’s reports; only Manager can also manage the folder’s sharing.",
      "fr": "Editor peut voir et modifier les rapports du dossier ; seul Manager gère aussi le partage."
    },
    "distractorExplanations": {
      "en": [
        "Viewers can only run reports, not save changes in the folder.",
        "",
        "Manager can also share and rename the folder, which goes beyond the need.",
        "Far too broad: it gives access to everyone’s private reports."
      ],
      "fr": [
        "Viewer peut seulement exécuter les rapports, pas enregistrer dans le dossier.",
        "",
        "Manager peut aussi partager et renommer le dossier, au-delà du besoin.",
        "Bien trop large : accès aux rapports privés de tous."
      ]
    }
  },
  {
    "id": "hard7-q45",
    "domain": "data-analytics",
    "lessonId": "lesson-07",
    "topicId": "subscriptions",
    "type": "single",
    "question": {
      "en": "A director wants an email only on days when the total open pipeline drops below 100,000. What should the admin set up?",
      "fr": "Un directeur veut un email uniquement les jours où le pipeline ouvert total passe sous 100 000. Que mettre en place ?"
    },
    "options": [
      {
        "en": "A report subscription with a condition",
        "fr": "Un abonnement au rapport avec une condition"
      },
      {
        "en": "A scheduled dashboard refresh",
        "fr": "Un rafraîchissement planifié du dashboard"
      },
      {
        "en": "A reporting snapshot",
        "fr": "Un reporting snapshot"
      },
      {
        "en": "A joined report",
        "fr": "Un joined report"
      }
    ],
    "answer": 0,
    "explanation": {
      "en": "Report subscriptions can include conditions on aggregates, so the email is sent only when the condition is met.",
      "fr": "Les abonnements aux rapports peuvent inclure des conditions sur des totaux : l’email part seulement si la condition est remplie."
    },
    "distractorExplanations": {
      "en": [
        "",
        "It refreshes and can email the dashboard every time, without a threshold condition.",
        "It stores historical data in a custom object; it does not notify.",
        "It combines several report blocks; it has nothing to do with alerts."
      ],
      "fr": [
        "",
        "Il rafraîchit et envoie le dashboard à chaque fois, sans condition de seuil.",
        "Stocke des données historiques dans un objet ; ne notifie pas.",
        "Combine plusieurs blocs ; aucun lien avec les alertes."
      ]
    }
  },
  {
    "id": "hard7-q46",
    "domain": "data-analytics",
    "lessonId": "lesson-07",
    "topicId": "analytics-limits",
    "type": "single",
    "question": {
      "en": "Support wants a chart of the number of open Cases measured every day for the last 12 months. What is needed?",
      "fr": "Le support veut un graphique du nombre de Cases ouverts mesuré chaque jour sur les 12 derniers mois. Que faut-il ?"
    },
    "options": [
      {
        "en": "Historical Trend Reporting",
        "fr": "Historical Trend Reporting"
      },
      {
        "en": "A reporting snapshot scheduled daily",
        "fr": "Un reporting snapshot planifié chaque jour"
      },
      {
        "en": "A dashboard with a line chart on the current Cases report",
        "fr": "Un dashboard en courbe sur le rapport actuel des Cases"
      },
      {
        "en": "Field History Tracking on Case Status",
        "fr": "Field History Tracking sur Case Status"
      }
    ],
    "answer": 1,
    "explanation": {
      "en": "A reporting snapshot saves a report’s results into a custom object on a schedule, building a long-term history to chart.",
      "fr": "Un reporting snapshot enregistre les résultats d’un rapport dans un objet selon un planning, ce qui construit un historique."
    },
    "distractorExplanations": {
      "en": [
        "It only keeps a short history (the current month plus a few previous months), not 12 months.",
        "",
        "A report shows today’s data; past daily counts are not stored anywhere.",
        "It logs status changes per record, not a daily total."
      ],
      "fr": [
        "Il ne garde qu’un court historique (le mois en cours et quelques mois précédents), pas 12 mois.",
        "",
        "Un rapport montre les données du jour ; les comptes passés ne sont stockés nulle part.",
        "Trace les changements de statut par record, pas un total quotidien."
      ]
    }
  },
  {
    "id": "hard7-q47",
    "domain": "automation",
    "lessonId": "lesson-08",
    "topicId": "record-triggered-flow",
    "type": "single",
    "question": {
      "en": "When an Opportunity amount exceeds 100,000, the admin must set the field Review_Level__c on the same record AND create a Task for the finance manager. What is the best design?",
      "fr": "Quand le montant d’une Opportunity dépasse 100 000, l’admin doit renseigner Review_Level__c sur le même record ET créer une tâche pour le responsable finance. Meilleure conception ?"
    },
    "options": [
      {
        "en": "One before-save flow doing both updates",
        "fr": "Un seul flow before-save qui fait les deux"
      },
      {
        "en": "Before-save for the field, after-save for the Task",
        "fr": "Before-save pour le champ, after-save pour la tâche"
      },
      {
        "en": "A schedule-triggered flow that runs every night",
        "fr": "Un schedule-triggered flow chaque nuit"
      },
      {
        "en": "A Process Builder process",
        "fr": "Un processus Process Builder"
      }
    ],
    "answer": 1,
    "explanation": {
      "en": "Same-record field updates are fastest before save; creating other records requires after save.",
      "fr": "Les mises à jour du même record sont plus rapides en before-save ; créer d’autres records exige l’after-save."
    },
    "distractorExplanations": {
      "en": [
        "Before-save flows can only update the triggering record; they cannot create a Task.",
        "",
        "The update must happen when the record is saved, not hours later.",
        "Process Builder is retired; new automation is built in Flow."
      ],
      "fr": [
        "Un flow before-save ne peut que modifier le record déclencheur ; il ne crée pas de tâche.",
        "",
        "La mise à jour doit se faire à l’enregistrement, pas des heures après.",
        "Process Builder est retiré ; on construit en Flow."
      ]
    }
  },
  {
    "id": "hard7-q48",
    "domain": "automation",
    "lessonId": "lesson-08",
    "topicId": "record-triggered-flow",
    "type": "single",
    "question": {
      "en": "An email must go to the owner when an Opportunity becomes Closed Won, but not on every later edit of that won opportunity. How should the record-triggered flow be configured?",
      "fr": "Un email doit partir au propriétaire quand une Opportunity devient Closed Won, mais pas à chaque modification ultérieure. Comment configurer le record-triggered flow ?"
    },
    "options": [
      {
        "en": "Run \"Every time a record is updated and meets the condition requirements\"",
        "fr": "Exécuter « Every time a record is updated and meets the condition requirements »"
      },
      {
        "en": "Run \"Only when a record is updated to meet the condition requirements\"",
        "fr": "Exécuter « Only when a record is updated to meet the condition requirements »"
      },
      {
        "en": "Trigger only when a record is created",
        "fr": "Déclencher seulement à la création"
      },
      {
        "en": "Use a before-save flow",
        "fr": "Utiliser un flow before-save"
      }
    ],
    "answer": 1,
    "explanation": {
      "en": "This option fires only when the record changes from not meeting to meeting the conditions.",
      "fr": "Cette option ne se déclenche que quand le record passe de « ne remplit pas » à « remplit » les conditions."
    },
    "distractorExplanations": {
      "en": [
        "Every later edit of a won opportunity still meets the condition, so the email repeats.",
        "",
        "Opportunities are rarely created as Closed Won; the change happens on update.",
        "Before-save flows cannot send emails."
      ],
      "fr": [
        "Chaque modification d’une opportunité gagnée remplit encore la condition : l’email se répète.",
        "",
        "Les opportunités sont rarement créées gagnées ; le passage se fait en mise à jour.",
        "Un flow before-save ne peut pas envoyer d’email."
      ]
    }
  },
  {
    "id": "hard7-q49",
    "domain": "automation",
    "lessonId": "lesson-08",
    "topicId": "record-triggered-flow",
    "type": "single",
    "question": {
      "en": "A reminder must be sent 3 days before each Contract’s End Date, and must adapt if the End Date changes. What should the admin use?",
      "fr": "Un rappel doit partir 3 jours avant la date de fin de chaque Contract et s’adapter si la date change. Que doit utiliser l’admin ?"
    },
    "options": [
      {
        "en": "A scheduled path 3 days before End Date",
        "fr": "Un scheduled path 3 jours avant End Date"
      },
      {
        "en": "A workflow rule with a time trigger",
        "fr": "Une workflow rule avec déclencheur temporel"
      },
      {
        "en": "An approval process",
        "fr": "Un approval process"
      },
      {
        "en": "A screen flow launched by the contract owner",
        "fr": "Un screen flow lancé par le propriétaire"
      }
    ],
    "answer": 0,
    "explanation": {
      "en": "Scheduled paths run actions relative to a date field of the record and are recalculated when the record is updated.",
      "fr": "Les scheduled paths exécutent des actions relatives à une date du record et sont recalculés à la mise à jour."
    },
    "distractorExplanations": {
      "en": [
        "",
        "Workflow rules are retired; new time-based logic is built with Flow.",
        "Approvals route a record for a decision; they do not schedule reminders.",
        "It depends on a person remembering to launch it."
      ],
      "fr": [
        "",
        "Les workflow rules sont retirées ; la logique temporelle se fait en Flow.",
        "Une approbation fait valider un record ; elle ne planifie pas de rappels.",
        "Dépend d’une personne qui pense à le lancer."
      ]
    }
  },
  {
    "id": "hard7-q50",
    "domain": "automation",
    "lessonId": "lesson-08",
    "topicId": "screen-scheduled-flow",
    "type": "multiple",
    "question": {
      "en": "Agents need a guided, multi-step form to qualify a Case, launched from the Case record. Which two ways can the admin expose the screen flow? Choose 2.",
      "fr": "Les agents ont besoin d’un formulaire guidé en plusieurs étapes pour qualifier un Case, lancé depuis le record. Quelles deux façons d’exposer le screen flow ? Choisis 2."
    },
    "options": [
      {
        "en": "A Flow component on the Lightning record page",
        "fr": "Un composant Flow sur la page Lightning du record"
      },
      {
        "en": "A quick action of type Flow",
        "fr": "Une quick action de type Flow"
      },
      {
        "en": "A record-triggered flow on Case",
        "fr": "Un record-triggered flow sur Case"
      },
      {
        "en": "An email alert",
        "fr": "Une alerte email"
      },
      {
        "en": "A schedule-triggered flow",
        "fr": "Un schedule-triggered flow"
      }
    ],
    "answer": [
      0,
      1
    ],
    "explanation": {
      "en": "Screen flows need a user: they can be placed on a Lightning page or launched from a Flow quick action (among other options).",
      "fr": "Les screen flows ont besoin d’un utilisateur : on les place sur une page Lightning ou dans une quick action Flow (entre autres)."
    },
    "distractorExplanations": {
      "en": [
        "",
        "",
        "Record-triggered flows run in the background and cannot display screens.",
        "An email cannot host an interactive form.",
        "Scheduled flows have no user interface."
      ],
      "fr": [
        "",
        "",
        "Les record-triggered flows tournent en arrière-plan et n’affichent pas d’écrans.",
        "Un email ne peut pas contenir un formulaire interactif.",
        "Les flows planifiés n’ont pas d’interface."
      ]
    }
  },
  {
    "id": "hard7-q51",
    "domain": "automation",
    "lessonId": "lesson-08",
    "topicId": "screen-scheduled-flow",
    "type": "single",
    "question": {
      "en": "Every Monday at 6:00, open Opportunities whose Close Date has passed must have their Stage set to \"Needs Review\". No user action triggers this. What should the admin build?",
      "fr": "Chaque lundi à 6 h, les Opportunities ouvertes dont la Close Date est passée doivent passer en Stage « Needs Review ». Aucune action utilisateur ne déclenche cela. Que construire ?"
    },
    "options": [
      {
        "en": "A record-triggered flow with a scheduled path",
        "fr": "Un record-triggered flow avec scheduled path"
      },
      {
        "en": "A schedule-triggered flow running weekly",
        "fr": "Un schedule-triggered flow hebdomadaire"
      },
      {
        "en": "A screen flow",
        "fr": "Un screen flow"
      },
      {
        "en": "A validation rule on Close Date",
        "fr": "Une validation rule sur Close Date"
      }
    ],
    "answer": 1,
    "explanation": {
      "en": "Schedule-triggered flows run once, daily or weekly on a batch of records matching filter conditions.",
      "fr": "Les schedule-triggered flows tournent une fois, chaque jour ou semaine, sur les records filtrés."
    },
    "distractorExplanations": {
      "en": [
        "A scheduled path starts only after a record is created or updated, not on a calendar.",
        "",
        "It needs a user to run it.",
        "Validation rules block saves; they never update records."
      ],
      "fr": [
        "Un scheduled path ne démarre qu’après création ou modification, pas selon un calendrier.",
        "",
        "Il a besoin d’un utilisateur.",
        "Les validation rules bloquent ; elles ne modifient jamais de records."
      ]
    }
  },
  {
    "id": "hard7-q52",
    "domain": "automation",
    "lessonId": "lesson-08",
    "topicId": "approvals",
    "type": "multiple",
    "question": {
      "en": "The admin designs a discount approval process. Which two statements are true? Choose 2.",
      "fr": "L’admin conçoit un processus d’approbation des remises. Quelles deux affirmations sont vraies ? Choisis 2."
    },
    "options": [
      {
        "en": "The record can be locked while pending approval",
        "fr": "Le record peut être verrouillé pendant l’approbation"
      },
      {
        "en": "The approver can be the submitter’s manager from the User record",
        "fr": "L’approbateur peut être le manager du demandeur, défini sur le User"
      },
      {
        "en": "An approval process can only have one step",
        "fr": "Un approval process ne peut avoir qu’une étape"
      },
      {
        "en": "An object can only have one active approval process",
        "fr": "Un objet ne peut avoir qu’un approval process actif"
      },
      {
        "en": "Approvers must log in to Salesforce to answer",
        "fr": "Les approbateurs doivent se connecter pour répondre"
      }
    ],
    "answer": [
      0,
      1
    ],
    "explanation": {
      "en": "Submission locks the record by default, and approvers can be chosen automatically from the Manager field or another user hierarchy field.",
      "fr": "La soumission verrouille le record par défaut, et l’approbateur peut venir du champ Manager ou d’un autre champ de hiérarchie."
    },
    "distractorExplanations": {
      "en": [
        "",
        "",
        "Approval processes can have multiple steps, each with its own criteria and approvers.",
        "Several can be active; the first one whose entry criteria match (in order) applies.",
        "Email approval response lets approvers reply by email."
      ],
      "fr": [
        "",
        "",
        "Plusieurs étapes sont possibles, chacune avec ses critères et approbateurs.",
        "Plusieurs peuvent être actifs ; le premier dont les critères correspondent s’applique.",
        "La réponse par email permet d’approuver par email."
      ]
    }
  },
  {
    "id": "hard7-q53",
    "domain": "automation",
    "lessonId": "lesson-08",
    "topicId": "order-execution",
    "type": "single",
    "question": {
      "en": "A validation rule requires Region__c to be filled. A before-save flow fills Region__c from Billing Country. A user saves an Account with a Billing Country but no Region. What happens?",
      "fr": "Une validation rule exige Region__c. Un flow before-save remplit Region__c depuis Billing Country. Un utilisateur enregistre un Account avec un Billing Country mais sans Region. Que se passe-t-il ?"
    },
    "options": [
      {
        "en": "The save fails: validation rules run before before-save flows",
        "fr": "L’enregistrement échoue : les validation rules passent avant les flows before-save"
      },
      {
        "en": "The save succeeds: the flow fills Region before custom validation rules run",
        "fr": "L’enregistrement réussit : le flow remplit Region avant les validation rules"
      },
      {
        "en": "The save succeeds but Region stays empty",
        "fr": "L’enregistrement réussit mais Region reste vide"
      },
      {
        "en": "The flow runs only after the record is committed",
        "fr": "Le flow ne s’exécute qu’après l’enregistrement en base"
      }
    ],
    "answer": 1,
    "explanation": {
      "en": "Order: system validation, before-save flows, before triggers, then custom validation rules. The flow’s value is checked by the rule.",
      "fr": "Ordre : validation système, flows before-save, triggers before, puis validation rules. La valeur du flow est vérifiée par la règle."
    },
    "distractorExplanations": {
      "en": [
        "The order is the reverse: before-save flows run before custom validation rules.",
        "",
        "The validation rule would block an empty Region, so this outcome is impossible.",
        "That describes after-save flows, not before-save."
      ],
      "fr": [
        "L’ordre est inverse : les flows before-save passent avant les validation rules.",
        "",
        "La validation rule bloquerait une Region vide : impossible.",
        "Cela décrit les flows after-save, pas before-save."
      ]
    }
  },
  {
    "id": "hard7-q54",
    "domain": "automation",
    "lessonId": "lesson-08",
    "topicId": "flow-builder",
    "type": "single",
    "question": {
      "en": "An after-save flow sometimes fails when creating a related record. The admin wants an email with the error details instead of users seeing a generic error. What should be added?",
      "fr": "Un flow after-save échoue parfois en créant un record lié. L’admin veut un email avec le détail de l’erreur au lieu d’une erreur générique pour l’utilisateur. Que faut-il ajouter ?"
    },
    "options": [
      {
        "en": "A Fault path emailing $Flow.FaultMessage",
        "fr": "Un chemin Fault qui envoie $Flow.FaultMessage"
      },
      {
        "en": "A Decision element after Create Records",
        "fr": "Un élément Decision après Create Records"
      },
      {
        "en": "A validation rule on the related object",
        "fr": "Une validation rule sur l’objet lié"
      },
      {
        "en": "Debug logs left on permanently",
        "fr": "Des debug logs actifs en permanence"
      }
    ],
    "answer": 0,
    "explanation": {
      "en": "Fault connectors catch element errors; $Flow.FaultMessage holds the error text to log or email.",
      "fr": "Les connecteurs Fault interceptent les erreurs ; $Flow.FaultMessage contient le texte de l’erreur."
    },
    "distractorExplanations": {
      "en": [
        "",
        "When Create Records fails without a fault path, the flow stops: the decision is never reached.",
        "It could cause more failures; it does not report them.",
        "Debug logs are temporary diagnostics, not user-facing error handling."
      ],
      "fr": [
        "",
        "Si Create Records échoue sans chemin Fault, le flow s’arrête : la décision n’est jamais atteinte.",
        "Elle pourrait causer plus d’échecs ; elle ne les signale pas.",
        "Les debug logs sont un diagnostic temporaire, pas une gestion d’erreur."
      ]
    }
  },
  {
    "id": "hard7-q55",
    "domain": "automation",
    "lessonId": "lesson-08",
    "topicId": "automation-governance",
    "type": "single",
    "question": {
      "en": "An org still has dozens of active workflow rules and Process Builder processes. The admin wants to convert them to Flow with the least manual work. What should the admin use first?",
      "fr": "Une org a encore des dizaines de workflow rules et processus Process Builder actifs. L’admin veut les convertir en Flow avec le moins de travail manuel. Que doit-il utiliser d’abord ?"
    },
    "options": [
      {
        "en": "The Migrate to Flow tool",
        "fr": "L’outil Migrate to Flow"
      },
      {
        "en": "Change sets",
        "fr": "Les change sets"
      },
      {
        "en": "Rebuild everything manually in Apex",
        "fr": "Tout reconstruire en Apex"
      },
      {
        "en": "Deactivate them all and wait for user feedback",
        "fr": "Tout désactiver et attendre les retours"
      }
    ],
    "answer": 0,
    "explanation": {
      "en": "Migrate to Flow converts many workflow rules and processes into flows that the admin then tests and activates.",
      "fr": "Migrate to Flow convertit de nombreuses workflow rules et processus en flows que l’admin teste puis active."
    },
    "distractorExplanations": {
      "en": [
        "",
        "Change sets move metadata between orgs; they do not convert automation types.",
        "Code is unnecessary and harder to maintain for declarative logic.",
        "This breaks business processes without replacing them."
      ],
      "fr": [
        "",
        "Les change sets déplacent des métadonnées entre orgs ; ils ne convertissent pas.",
        "Le code est inutile et plus dur à maintenir pour une logique déclarative.",
        "Casse les processus métier sans les remplacer."
      ]
    }
  },
  {
    "id": "hard7-q56",
    "domain": "agentforce",
    "lessonId": "lesson-09",
    "topicId": "trust-layer",
    "type": "multiple",
    "question": {
      "en": "Legal asks how the Einstein Trust Layer protects customer data sent to large language models. Which two statements are correct? Choose 2.",
      "fr": "Le juridique demande comment l’Einstein Trust Layer protège les données envoyées aux LLM. Quelles deux affirmations sont correctes ? Choisis 2."
    },
    "options": [
      {
        "en": "Sensitive data can be masked before the prompt reaches the model",
        "fr": "Les données sensibles peuvent être masquées avant d’atteindre le modèle"
      },
      {
        "en": "Zero data retention agreements prevent model providers from keeping or training on the data",
        "fr": "Des accords de zéro rétention empêchent les fournisseurs de conserver les données ou de s’en servir pour l’entraînement"
      },
      {
        "en": "It encrypts the org’s stored records with tenant-specific keys",
        "fr": "Il chiffre les records stockés de l’org avec des clés propres au tenant"
      },
      {
        "en": "It lets the model provider fine-tune on masked prompts to improve answers for your org",
        "fr": "Il permet au fournisseur du modèle de s’entraîner sur les prompts masqués pour améliorer les réponses de ton org"
      },
      {
        "en": "It checks each response against Salesforce records for factual accuracy before display",
        "fr": "Il vérifie l’exactitude de chaque réponse par rapport aux records Salesforce avant affichage"
      }
    ],
    "answer": [
      0,
      1
    ],
    "explanation": {
      "en": "The Trust Layer includes secure retrieval, data masking, zero data retention, toxicity detection and audit trail.",
      "fr": "Le Trust Layer comprend récupération sécurisée, masquage, zéro rétention, détection de toxicité et audit."
    },
    "distractorExplanations": {
      "en": [
        "",
        "",
        "Encryption at rest with tenant keys is Shield Platform Encryption, a separate product.",
        "Zero data retention means providers neither store nor train on the data, masked or not.",
        "The Trust Layer scores toxicity and keeps an audit trail; it does not fact-check answers. Humans review outputs."
      ],
      "fr": [
        "",
        "",
        "Le chiffrement au repos avec des clés propres au tenant relève de Shield Platform Encryption, un produit distinct.",
        "La zéro rétention signifie que les fournisseurs ne stockent pas les données et ne s’en servent pas pour l’entraînement, masquées ou non.",
        "Le Trust Layer évalue la toxicité et garde un audit ; il ne vérifie pas l’exactitude des réponses. Un humain relit."
      ]
    }
  },
  {
    "id": "hard7-q57",
    "domain": "agentforce",
    "lessonId": "lesson-09",
    "topicId": "agent-builder",
    "type": "single",
    "question": {
      "en": "A service agent must answer \"Where is my order?\" using an existing autolaunched flow that looks up the order status. What should the admin do in Agent Builder?",
      "fr": "Un agent de service doit répondre à « Où est ma commande ? » avec un flow autolaunched existant qui récupère le statut. Que faire dans Agent Builder ?"
    },
    "options": [
      {
        "en": "Add the flow as an action in the topic",
        "fr": "Ajouter le flow comme action du topic"
      },
      {
        "en": "Convert the flow to a screen flow",
        "fr": "Convertir le flow en screen flow"
      },
      {
        "en": "Paste the flow’s logic into the topic instructions",
        "fr": "Copier la logique du flow dans les instructions du topic"
      },
      {
        "en": "Train a custom language model on order data",
        "fr": "Entraîner un modèle sur les données de commandes"
      }
    ],
    "answer": 0,
    "explanation": {
      "en": "Topics group instructions and actions; actions can be flows, Apex, or prompt templates that the agent calls.",
      "fr": "Les topics regroupent instructions et actions ; les actions peuvent être des flows, de l’Apex ou des prompt templates."
    },
    "distractorExplanations": {
      "en": [
        "",
        "Agents call autolaunched flows; screens need a human user in the UI.",
        "Instructions guide reasoning in natural language; they cannot query data.",
        "Not needed: the agent retrieves live data through actions."
      ],
      "fr": [
        "",
        "Les agents appellent des flows autolaunched ; les écrans exigent un utilisateur.",
        "Les instructions guident le raisonnement ; elles n’interrogent pas les données.",
        "Inutile : l’agent récupère les données en direct via les actions."
      ]
    }
  },
  {
    "id": "hard7-q58",
    "domain": "agentforce",
    "lessonId": "lesson-09",
    "topicId": "prompt-builder",
    "type": "single",
    "question": {
      "en": "Reps want a button next to the \"Account Summary\" field that generates its text with AI from the Account’s data. Which prompt template type fits?",
      "fr": "Les commerciaux veulent un bouton à côté du champ « Account Summary » qui génère son texte par IA à partir des données de l’Account. Quel type de prompt template ?"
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
        "en": "Flex",
        "fr": "Flex"
      },
      {
        "en": "A Knowledge article template",
        "fr": "Un modèle d’article Knowledge"
      }
    ],
    "answer": 1,
    "explanation": {
      "en": "Field Generation templates are linked to a field on the Lightning record page and fill it with generated text.",
      "fr": "Les templates Field Generation sont liés à un champ de la page Lightning et le remplissent avec du texte généré."
    },
    "distractorExplanations": {
      "en": [
        "It drafts emails in the email composer, not field content.",
        "",
        "Flex templates take custom inputs and are called from flows, Apex or agents; they are not tied to a field button.",
        "That is not a prompt template type."
      ],
      "fr": [
        "Rédige des emails dans l’éditeur, pas le contenu d’un champ.",
        "",
        "Les templates Flex prennent des entrées libres et sont appelés par flow, Apex ou agents ; pas liés à un bouton de champ.",
        "Ce n’est pas un type de prompt template."
      ]
    }
  },
  {
    "id": "hard7-q59",
    "domain": "agentforce",
    "lessonId": "lesson-09",
    "topicId": "prompt-builder",
    "type": "single",
    "question": {
      "en": "A prompt template must mention the customer’s three most recent open Cases, which are not reachable with simple merge fields. What is the recommended way to ground it?",
      "fr": "Un prompt template doit citer les trois derniers Cases ouverts du client, inaccessibles avec de simples merge fields. Comment l’ancrer (grounding) ?"
    },
    "options": [
      {
        "en": "Call a flow from the template that retrieves the Cases",
        "fr": "Appeler depuis le template un flow qui récupère les Cases"
      },
      {
        "en": "Ask users to paste the Cases into the prompt",
        "fr": "Demander aux utilisateurs de coller les Cases dans le prompt"
      },
      {
        "en": "Raise the model temperature",
        "fr": "Augmenter la température du modèle"
      },
      {
        "en": "Switch to a larger model",
        "fr": "Passer à un modèle plus grand"
      }
    ],
    "answer": 0,
    "explanation": {
      "en": "Templates can be grounded with merge fields, related lists, flows, Apex and retrievers; a flow handles custom queries.",
      "fr": "Les templates s’ancrent via merge fields, listes associées, flows, Apex et retrievers ; un flow gère les requêtes sur mesure."
    },
    "distractorExplanations": {
      "en": [
        "",
        "Manual and error-prone; grounding exists to fetch data automatically.",
        "Temperature changes creativity, not data access.",
        "A bigger model still cannot see records it is not given."
      ],
      "fr": [
        "",
        "Manuel et source d’erreurs ; le grounding sert à récupérer les données automatiquement.",
        "La température change la créativité, pas l’accès aux données.",
        "Un modèle plus grand ne voit toujours pas les records qu’on ne lui fournit pas."
      ]
    }
  },
  {
    "id": "hard7-q60",
    "domain": "agentforce",
    "lessonId": "lesson-09",
    "topicId": "agentforce-governance",
    "type": "single",
    "question": {
      "en": "Before activating an agent, the admin wants to run 200 sample customer utterances and check that each one is routed to the right topic and action. What should the admin use?",
      "fr": "Avant d’activer un agent, l’admin veut lancer 200 phrases clients types et vérifier que chacune va vers le bon topic et la bonne action. Que doit-il utiliser ?"
    },
    "options": [
      {
        "en": "The Agentforce Testing Center",
        "fr": "Le Testing Center d’Agentforce"
      },
      {
        "en": "Manual tests one by one in the Agent Builder preview",
        "fr": "Des tests manuels un par un dans l’aperçu Agent Builder"
      },
      {
        "en": "Debug logs on the agent user",
        "fr": "Des debug logs sur l’utilisateur de l’agent"
      },
      {
        "en": "A report on Cases created last month",
        "fr": "Un rapport sur les Cases du mois dernier"
      }
    ],
    "answer": 0,
    "explanation": {
      "en": "Testing Center runs batches of test utterances and compares expected and actual topics, actions and responses.",
      "fr": "Le Testing Center lance des lots de phrases de test et compare topics, actions et réponses attendus et obtenus."
    },
    "distractorExplanations": {
      "en": [
        "",
        "The preview is useful for spot checks, not for 200 cases with tracked results.",
        "They show technical execution, not whether the topic choice was right.",
        "Past cases do not test the agent before activation."
      ],
      "fr": [
        "",
        "L’aperçu sert aux vérifications ponctuelles, pas à 200 cas avec suivi.",
        "Montrent l’exécution technique, pas si le choix de topic est correct.",
        "Les anciens cases ne testent pas l’agent avant activation."
      ]
    }
  },
  {
    "id": "hard8-q01",
    "domain": "config",
    "lessonId": "lesson-02",
    "topicId": "company-settings",
    "type": "single",
    "question": {
      "en": "Multiple currencies are enabled. Finance wants each Opportunity converted with the exchange rate that applied on its Close Date, and the rates change every month. What should the admin enable?",
      "fr": "Le multidevise est activé. La finance veut que chaque Opportunity soit convertie avec le taux de change en vigueur à sa Close Date, et les taux changent chaque mois. Que doit activer l’admin ?"
    },
    "options": [
      {
        "en": "Advanced Currency Management with dated exchange rates",
        "fr": "Advanced Currency Management avec des taux de change datés"
      },
      {
        "en": "A currency formula field on Opportunity",
        "fr": "Un champ formule devise sur Opportunity"
      },
      {
        "en": "A new corporate currency each month",
        "fr": "Une nouvelle devise d’entreprise chaque mois"
      },
      {
        "en": "A monthly update of the conversion rates in Manage Currencies",
        "fr": "Une mise à jour mensuelle des taux dans Manage Currencies"
      }
    ],
    "answer": 0,
    "explanation": {
      "en": "Advanced Currency Management adds dated exchange rates. Opportunities, opportunity products and splits use the rate valid on the Close Date.",
      "fr": "Advanced Currency Management ajoute des taux datés. Les Opportunities, produits d’opportunité et splits utilisent le taux valable à la Close Date."
    },
    "distractorExplanations": {
      "en": [
        "",
        "A formula has no access to a table of historical rates, so it cannot pick the rate of the Close Date.",
        "The corporate currency is the reference for all rates. Changing it does not store a rate per date.",
        "Static rates have no dates: each update reconverts every record with the new rate, so older deals lose their historical rate."
      ],
      "fr": [
        "",
        "Une formule n’a pas accès à une table de taux historiques : elle ne peut pas choisir le taux de la Close Date.",
        "La devise d’entreprise sert de référence à tous les taux. La changer ne stocke pas un taux par date.",
        "Les taux statiques n’ont pas de date : chaque mise à jour reconvertit tous les records avec le nouveau taux, les anciennes affaires perdent leur taux historique."
      ]
    }
  },
  {
    "id": "hard8-q02",
    "domain": "config",
    "lessonId": "lesson-02",
    "topicId": "user-management",
    "type": "single",
    "question": {
      "en": "Each regional manager must create users, reset their passwords and assign them only to the profiles of their region, without becoming a full administrator. What should the admin set up?",
      "fr": "Chaque manager régional doit créer des utilisateurs, réinitialiser leurs mots de passe et leur attribuer seulement les profils de sa région, sans devenir administrateur complet. Que doit mettre en place l’admin ?"
    },
    "options": [
      {
        "en": "A permission set with Reset User Passwords and Unlock Users",
        "fr": "Un permission set avec Reset User Passwords and Unlock Users"
      },
      {
        "en": "A delegated administration group per region",
        "fr": "Un groupe d’administration déléguée par région"
      },
      {
        "en": "A role above each region in the role hierarchy",
        "fr": "Un rôle au-dessus de chaque région dans la hiérarchie"
      },
      {
        "en": "A permission set with Manage Users for each manager",
        "fr": "Un permission set avec Manage Users pour chaque manager"
      }
    ],
    "answer": 1,
    "explanation": {
      "en": "Delegated administration lets selected users manage users in specific roles and assign only listed profiles and permission sets, without full admin rights.",
      "fr": "L’administration déléguée permet à certains utilisateurs de gérer les utilisateurs de rôles précis et d’attribuer seulement des profils et permission sets listés, sans droits admin complets."
    },
    "distractorExplanations": {
      "en": [
        "It only resets passwords and unlocks users, for the whole org. It does not allow creating users or limit profiles.",
        "",
        "A role controls record visibility, not who can create or edit users.",
        "Manage Users applies to every user of the org and every profile, which goes well beyond one region."
      ],
      "fr": [
        "Elle ne fait que réinitialiser et débloquer, pour toute l’org. Elle ne permet pas de créer des utilisateurs ni de limiter les profils.",
        "",
        "Un rôle contrôle la visibilité des records, pas la création ou la modification d’utilisateurs.",
        "Manage Users s’applique à tous les utilisateurs de l’org et à tous les profils, bien au-delà d’une région."
      ]
    }
  },
  {
    "id": "hard8-q03",
    "domain": "config",
    "lessonId": "lesson-02",
    "topicId": "profiles-permissions",
    "type": "single",
    "question": {
      "en": "An internal auditor must read every Case in the org, including Cases owned by queues and future Cases, without changing access for anyone else. Case OWD is Private. What is the most targeted solution?",
      "fr": "Un auditeur interne doit lire tous les Cases de l’org, y compris ceux des files d’attente et les futurs Cases, sans changer l’accès des autres. L’OWD de Case est Private. Quelle est la solution la plus ciblée ?"
    },
    "options": [
      {
        "en": "The auditor’s role moved to the top of the role hierarchy",
        "fr": "Le rôle de l’auditeur placé en haut de la hiérarchie"
      },
      {
        "en": "Case OWD set to Public Read Only",
        "fr": "L’OWD de Case passé en Public Read Only"
      },
      {
        "en": "A permission set with View All on Case",
        "fr": "Un permission set avec View All sur Case"
      },
      {
        "en": "A permission set with View All Data",
        "fr": "Un permission set avec View All Data"
      }
    ],
    "answer": 2,
    "explanation": {
      "en": "View All on one object grants read access to all its records, whatever the owner or sharing, for that object only.",
      "fr": "View All sur un objet donne la lecture de tous ses records, quels que soient le propriétaire et le partage, pour cet objet seulement."
    },
    "distractorExplanations": {
      "en": [
        "The hierarchy opens records owned by users below. Queue-owned Cases have no role, so they stay hidden.",
        "The OWD applies to every user, so the whole org would read all Cases.",
        "",
        "View All Data opens every record of every object, far more than Cases."
      ],
      "fr": [
        "La hiérarchie ouvre les records des utilisateurs en dessous. Les Cases détenus par une file n’ont pas de rôle : ils restent cachés.",
        "L’OWD s’applique à tous les utilisateurs : toute l’org lirait tous les Cases.",
        "",
        "View All Data ouvre tous les records de tous les objets, bien plus que les Cases."
      ]
    }
  },
  {
    "id": "hard8-q04",
    "domain": "config",
    "lessonId": "lesson-02",
    "topicId": "org-wide-defaults",
    "type": "single",
    "question": {
      "en": "A rep owns an Opportunity on an Account owned by someone else. Account OWD is Private and no sharing rule applies. What access does the rep have to that Account?",
      "fr": "Un commercial possède une Opportunity sur un Account détenu par quelqu’un d’autre. L’OWD d’Account est Private et aucune sharing rule ne s’applique. Quel accès a-t-il à cet Account ?"
    },
    "options": [
      {
        "en": "Only the Account Name shown in the lookup, not the record",
        "fr": "Seulement le nom du compte dans le lookup, pas le record"
      },
      {
        "en": "Read/Write, because the Opportunity belongs to the Account",
        "fr": "Lecture et écriture, car l’Opportunity appartient au compte"
      },
      {
        "en": "No access: only the Account owner sees it",
        "fr": "Aucun accès : seul le propriétaire du compte le voit"
      },
      {
        "en": "Read only, through implicit sharing from the child Opportunity",
        "fr": "Lecture seule, par le partage implicite venant de l’Opportunity enfant"
      }
    ],
    "answer": 3,
    "explanation": {
      "en": "Implicit parent sharing: owners of Opportunities, Cases or Contacts get read access to the parent Account, even with a Private Account OWD.",
      "fr": "Partage implicite parent : les propriétaires d’Opportunities, de Cases ou de Contacts ont un accès en lecture au compte parent, même avec un OWD Account Private."
    },
    "distractorExplanations": {
      "en": [
        "The rep can open the Account record itself in read only, not just see its name.",
        "Implicit parent sharing is read only. Edit access needs another sharing source.",
        "Owning a child record (Opportunity, Case, Contact) gives implicit read access to the parent Account.",
        ""
      ],
      "fr": [
        "Le commercial peut ouvrir le record Account lui-même en lecture, pas seulement voir son nom.",
        "Le partage implicite vers le parent est en lecture seule. L’écriture exige une autre source de partage.",
        "Posséder un record enfant (Opportunity, Case, Contact) donne un accès implicite en lecture au compte parent.",
        ""
      ]
    }
  },
  {
    "id": "hard8-q05",
    "domain": "config",
    "lessonId": "lesson-02",
    "topicId": "role-hierarchy-sharing",
    "type": "multiple",
    "question": {
      "en": "Account OWD is Private. Which two statements about manual sharing of an Account are true? Choose 2.",
      "fr": "L’OWD d’Account est Private. Quelles deux affirmations sur le partage manuel d’un Account sont vraies ? Choisis 2."
    },
    "options": [
      {
        "en": "Manual shares are copied to every new Account of the same owner",
        "fr": "Les partages manuels sont copiés sur chaque nouvel Account du même propriétaire"
      },
      {
        "en": "Only system administrators can create manual shares",
        "fr": "Seuls les administrateurs système peuvent créer des partages manuels"
      },
      {
        "en": "A manual share can give edit access even if the user’s profile has only Read on Account",
        "fr": "Un partage manuel peut donner l’édition même si le profil n’a que Read sur Account"
      },
      {
        "en": "The Sharing button is available because the OWD is more restrictive than Public Read/Write",
        "fr": "Le bouton Sharing est disponible car l’OWD est plus restrictif que Public Read/Write"
      },
      {
        "en": "Manual shares are removed when the record owner changes",
        "fr": "Les partages manuels sont supprimés quand le propriétaire du record change"
      }
    ],
    "answer": [
      3,
      4
    ],
    "explanation": {
      "en": "Manual sharing is offered when the OWD is Private or Public Read Only, and the shares disappear when the owner changes.",
      "fr": "Le partage manuel est proposé quand l’OWD est Private ou Public Read Only, et les partages disparaissent quand le propriétaire change."
    },
    "distractorExplanations": {
      "en": [
        "A manual share applies to one record only. Repeated access needs a sharing rule.",
        "The owner, users above the owner in the role hierarchy and users with Full Access can also share the record.",
        "Sharing opens records but never exceeds object permissions: without Edit on Account the user stays in read only.",
        "",
        ""
      ],
      "fr": [
        "Un partage manuel ne concerne qu’un record. Un accès répété exige une sharing rule.",
        "Le propriétaire, les utilisateurs au-dessus de lui dans la hiérarchie et ceux qui ont Full Access peuvent aussi partager.",
        "Le partage ouvre des records mais ne dépasse jamais les permissions objet : sans Edit sur Account, l’utilisateur reste en lecture.",
        "",
        ""
      ]
    }
  },
  {
    "id": "hard8-q06",
    "domain": "config",
    "lessonId": "lesson-02",
    "topicId": "sandboxes",
    "type": "multiple",
    "question": {
      "en": "A Full sandbox has just been refreshed. Which two statements are true? Choose 2.",
      "fr": "Une sandbox Full vient d’être rafraîchie. Quelles deux affirmations sont vraies ? Choisis 2."
    },
    "options": [
      {
        "en": "Configuration built in the sandbox before the refresh is kept",
        "fr": "La configuration créée dans la sandbox avant le rafraîchissement est conservée"
      },
      {
        "en": "Usernames get the sandbox name appended",
        "fr": "Le nom de la sandbox est ajouté aux noms d’utilisateur"
      },
      {
        "en": "New production records keep syncing into the sandbox after the refresh",
        "fr": "Les nouveaux records de production continuent d’arriver dans la sandbox après le rafraîchissement"
      },
      {
        "en": "The sandbox can be refreshed again the next day",
        "fr": "La sandbox peut être rafraîchie de nouveau le lendemain"
      },
      {
        "en": "User email addresses get a suffix such as .invalid so test emails do not reach real users",
        "fr": "Les emails des utilisateurs reçoivent un suffixe comme .invalid pour que les emails de test n’atteignent pas les vrais utilisateurs"
      }
    ],
    "answer": [
      1,
      4
    ],
    "explanation": {
      "en": "Salesforce appends the sandbox name to usernames and invalidates email addresses, so the copy cannot email real users by mistake.",
      "fr": "Salesforce ajoute le nom de la sandbox aux noms d’utilisateur et invalide les emails, pour que la copie n’écrive pas aux vrais utilisateurs par erreur."
    },
    "distractorExplanations": {
      "en": [
        "A refresh replaces the sandbox with a new copy of production: unsaved work there is lost.",
        "",
        "The copy is taken once. Later production changes only arrive with the next refresh.",
        "A Full sandbox can be refreshed every 29 days. One day is the Developer sandbox interval.",
        ""
      ],
      "fr": [
        "Un rafraîchissement remplace la sandbox par une nouvelle copie de production : le travail non sauvegardé est perdu.",
        "",
        "La copie est faite une fois. Les changements suivants de production n’arrivent qu’au prochain rafraîchissement.",
        "Une sandbox Full se rafraîchit tous les 29 jours. Un jour, c’est l’intervalle d’une sandbox Developer.",
        ""
      ]
    }
  },
  {
    "id": "hard8-q07",
    "domain": "config",
    "lessonId": "lesson-02",
    "topicId": "login-security",
    "type": "single",
    "question": {
      "en": "Users of the Finance profile must change their password every 30 days. Everyone else keeps the 90-day policy. What should the admin configure?",
      "fr": "Les utilisateurs du profil Finance doivent changer leur mot de passe tous les 30 jours. Les autres gardent la règle des 90 jours. Que doit configurer l’admin ?"
    },
    "options": [
      {
        "en": "The password policies on the Finance profile",
        "fr": "Les règles de mot de passe du profil Finance"
      },
      {
        "en": "The org-wide Password Policies in Setup",
        "fr": "Les Password Policies de l’org dans Setup"
      },
      {
        "en": "Login hours on the Finance profile",
        "fr": "Les heures de connexion du profil Finance"
      },
      {
        "en": "The session timeout in Session Settings",
        "fr": "Le délai d’expiration dans Session Settings"
      }
    ],
    "answer": 0,
    "explanation": {
      "en": "Password policies can be set on a profile. They override the org-wide policies for users of that profile only.",
      "fr": "Des règles de mot de passe peuvent être définies sur un profil. Elles remplacent celles de l’org pour les utilisateurs de ce profil seulement."
    },
    "distractorExplanations": {
      "en": [
        "",
        "Org-wide policies apply to every user without a profile policy, so everyone would move to 30 days.",
        "Login hours limit when users log in, not how often they change their password.",
        "Session timeout ends inactive sessions. It does not make passwords expire."
      ],
      "fr": [
        "",
        "Les règles de l’org s’appliquent à tous ceux qui n’ont pas de règle de profil : tout le monde passerait à 30 jours.",
        "Les heures de connexion limitent quand on se connecte, pas la fréquence de changement de mot de passe.",
        "L’expiration de session ferme les sessions inactives. Elle ne fait pas expirer les mots de passe."
      ]
    }
  },
  {
    "id": "hard8-q08",
    "domain": "config",
    "lessonId": "lesson-02",
    "topicId": "security-controls-audit",
    "type": "single",
    "question": {
      "en": "Compliance requires keeping the change history of 5 Account fields for 7 years. Which solution meets this?",
      "fr": "La conformité exige de garder l’historique des changements de 5 champs d’Account pendant 7 ans. Quelle solution répond au besoin ?"
    },
    "options": [
      {
        "en": "A weekly Data Export Service file",
        "fr": "Un fichier Data Export Service hebdomadaire"
      },
      {
        "en": "Field Audit Trail with a retention policy",
        "fr": "Field Audit Trail avec une politique de rétention"
      },
      {
        "en": "Setup Audit Trail",
        "fr": "Setup Audit Trail"
      },
      {
        "en": "Field History Tracking alone",
        "fr": "Field History Tracking seul"
      }
    ],
    "answer": 1,
    "explanation": {
      "en": "Field Audit Trail, part of Salesforce Shield, extends field history retention up to 10 years with a defined retention policy.",
      "fr": "Field Audit Trail, de Salesforce Shield, prolonge la conservation de l’historique jusqu’à 10 ans avec une politique de rétention."
    },
    "distractorExplanations": {
      "en": [
        "A weekly snapshot misses changes made between two exports and shows no author or old value.",
        "",
        "Setup Audit Trail logs configuration changes in Setup, not changes to record field values.",
        "Standard field history keeps data about 18 months in the interface and 24 months through the API, far short of 7 years."
      ],
      "fr": [
        "Un export hebdomadaire rate les changements entre deux exports et ne montre ni auteur ni ancienne valeur.",
        "",
        "Setup Audit Trail journalise les changements de configuration, pas les valeurs des champs des records.",
        "L’historique standard garde les données environ 18 mois dans l’interface et 24 mois par API, loin des 7 ans."
      ]
    }
  },
  {
    "id": "hard8-q09",
    "domain": "config",
    "lessonId": "lesson-02",
    "topicId": "ui-defaults",
    "type": "single",
    "question": {
      "en": "A new Lightning app \"Partner Desk\" is active, but Partner Managers cannot find it in the App Launcher. What should the admin check first?",
      "fr": "Une nouvelle app Lightning « Partner Desk » est active, mais les Partner Managers ne la trouvent pas dans l’App Launcher. Que doit vérifier l’admin en premier ?"
    },
    "options": [
      {
        "en": "That the users have a role",
        "fr": "Que les utilisateurs ont un rôle"
      },
      {
        "en": "That the Home page of the app is activated as org default",
        "fr": "Que la page d’accueil de l’app est activée par défaut pour l’org"
      },
      {
        "en": "That the app is assigned to their profile or to a permission set they have",
        "fr": "Que l’app est attribuée à leur profil ou à un permission set qu’ils ont"
      },
      {
        "en": "That the app has a utility bar",
        "fr": "Que l’app a une barre utilitaire"
      }
    ],
    "answer": 2,
    "explanation": {
      "en": "A Lightning app appears only for users whose profile or permission set gives access to it (User Profiles step in App Manager).",
      "fr": "Une app Lightning n’apparaît que pour les utilisateurs dont le profil ou un permission set y donne accès (étape User Profiles dans App Manager)."
    },
    "distractorExplanations": {
      "en": [
        "Roles drive record visibility. App visibility comes from profiles and permission sets.",
        "Home page activation changes what users see inside the app, not access to the app.",
        "",
        "A utility bar is optional and has no effect on whether the app appears."
      ],
      "fr": [
        "Les rôles agissent sur la visibilité des records. La visibilité des apps vient des profils et permission sets.",
        "L’activation de la page d’accueil change ce qu’on voit dans l’app, pas l’accès à l’app.",
        "",
        "La barre utilitaire est facultative et n’a aucun effet sur l’apparition de l’app."
      ]
    }
  },
  {
    "id": "hard8-q10",
    "domain": "objects",
    "lessonId": "lesson-03",
    "topicId": "fields-data-types",
    "type": "single",
    "question": {
      "en": "Each Contact must display the email of its Account owner’s manager, always up to date, without code. What should the admin create?",
      "fr": "Chaque Contact doit afficher l’email du manager du propriétaire de son Account, toujours à jour, sans code. Que doit créer l’admin ?"
    },
    "options": [
      {
        "en": "A roll-up summary field on Contact",
        "fr": "Un champ roll-up summary sur Contact"
      },
      {
        "en": "An email field kept in sync by a record-triggered flow on Contact",
        "fr": "Un champ email synchronisé par un record-triggered flow sur Contact"
      },
      {
        "en": "A lookup field from Contact to User",
        "fr": "Un champ lookup de Contact vers User"
      },
      {
        "en": "A formula field on Contact referencing Account.Owner.Manager.Email",
        "fr": "Un champ formule sur Contact qui référence Account.Owner.Manager.Email"
      }
    ],
    "answer": 3,
    "explanation": {
      "en": "Cross-object formulas read fields from parent records up to 10 relationships away and are always calculated with current values.",
      "fr": "Les formules inter-objets lisent les champs des parents jusqu’à 10 relations de distance et sont toujours calculées avec les valeurs actuelles."
    },
    "distractorExplanations": {
      "en": [
        "Roll-ups summarize children on a master. Here the value comes from parent records.",
        "A flow on Contact does not run when the Account owner or the manager changes, so the value goes stale.",
        "A lookup stores one fixed user chosen at entry. It does not follow the Account owner’s manager.",
        ""
      ],
      "fr": [
        "Un roll-up résume des enfants sur un maître. Ici la valeur vient de records parents.",
        "Un flow sur Contact ne s’exécute pas quand le propriétaire du compte ou le manager change : la valeur devient fausse.",
        "Un lookup stocke un utilisateur fixe choisi à la saisie. Il ne suit pas le manager du propriétaire du compte.",
        ""
      ]
    }
  },
  {
    "id": "hard8-q11",
    "domain": "objects",
    "lessonId": "lesson-03",
    "topicId": "fields-data-types",
    "type": "single",
    "question": {
      "en": "Sales wants the total Amount of Closed Won Opportunities on each Account, without code. What should the admin do?",
      "fr": "Les ventes veulent le total des Amount des Opportunities Closed Won sur chaque Account, sans code. Que doit faire l’admin ?"
    },
    "options": [
      {
        "en": "Create a roll-up summary field on Account with the filter Stage = Closed Won",
        "fr": "Créer un champ roll-up summary sur Account avec le filtre Stage = Closed Won"
      },
      {
        "en": "Create a formula field on Account",
        "fr": "Créer un champ formule sur Account"
      },
      {
        "en": "Convert the Opportunity lookup to Account into a master-detail",
        "fr": "Convertir le lookup Opportunity vers Account en master-detail"
      },
      {
        "en": "Build a record-triggered flow, because roll-ups need master-detail",
        "fr": "Créer un record-triggered flow, car les roll-ups exigent un master-detail"
      }
    ],
    "answer": 0,
    "explanation": {
      "en": "Roll-up summary fields work on Account for Opportunities, as for master-detail children, and accept filter criteria.",
      "fr": "Les champs roll-up summary fonctionnent sur Account pour les Opportunities, comme pour des enfants en master-detail, avec des critères de filtre."
    },
    "distractorExplanations": {
      "en": [
        "",
        "A formula reads the current record and its parents, never a sum of child records.",
        "Standard relationships cannot be converted, and the conversion is not needed here.",
        "Account and Opportunity have a special relationship that supports roll-up summary fields, so no flow is needed."
      ],
      "fr": [
        "",
        "Une formule lit le record et ses parents, jamais une somme d’enfants.",
        "Les relations standard ne peuvent pas être converties, et ce n’est pas nécessaire ici.",
        "Account et Opportunity ont une relation spéciale qui accepte les roll-ups : aucun flow n’est nécessaire."
      ]
    }
  },
  {
    "id": "hard8-q12",
    "domain": "objects",
    "lessonId": "lesson-03",
    "topicId": "object-relationships",
    "type": "single",
    "question": {
      "en": "Employee__c is a custom object. Each employee record must point to another Employee__c record as its mentor. Which field should the admin create?",
      "fr": "Employee__c est un objet personnalisé. Chaque employé doit pointer vers un autre record Employee__c comme mentor. Quel champ créer ?"
    },
    "options": [
      {
        "en": "A hierarchical relationship",
        "fr": "Une relation hiérarchique"
      },
      {
        "en": "A lookup relationship from Employee__c to Employee__c",
        "fr": "Une relation lookup de Employee__c vers Employee__c"
      },
      {
        "en": "A master-detail relationship from Employee__c to itself",
        "fr": "Une relation master-detail de Employee__c vers lui-même"
      },
      {
        "en": "A junction object between two Employee__c records",
        "fr": "Un objet de jonction entre deux records Employee__c"
      }
    ],
    "answer": 1,
    "explanation": {
      "en": "A self-relationship is a lookup to the same object. Hierarchical relationships are reserved for User.",
      "fr": "Une relation vers soi-même est un lookup vers le même objet. Les relations hiérarchiques sont réservées à User."
    },
    "distractorExplanations": {
      "en": [
        "Hierarchical relationships exist only on the User object.",
        "",
        "An object cannot be the master of itself in a master-detail relationship.",
        "A junction object models many-to-many. One mentor per employee is a simple self lookup."
      ],
      "fr": [
        "Les relations hiérarchiques n’existent que sur l’objet User.",
        "",
        "Un objet ne peut pas être son propre maître en master-detail.",
        "Un objet de jonction sert au plusieurs-à-plusieurs. Un mentor par employé est un simple lookup vers soi-même."
      ]
    }
  },
  {
    "id": "hard8-q13",
    "domain": "objects",
    "lessonId": "lesson-03",
    "topicId": "object-relationships",
    "type": "multiple",
    "question": {
      "en": "Which two statements about master-detail relationships are true? Choose 2.",
      "fr": "Quelles deux affirmations sur les relations master-detail sont vraies ? Choisis 2."
    },
    "options": [
      {
        "en": "A custom object can have up to two master-detail relationships",
        "fr": "Un objet personnalisé peut avoir jusqu’à deux relations master-detail"
      },
      {
        "en": "Detail records have no Owner field: the master’s owner applies",
        "fr": "Les records détail n’ont pas de champ Owner : le propriétaire du maître s’applique"
      },
      {
        "en": "It can be added at any time, even if existing records have no parent value",
        "fr": "Elle peut être ajoutée à tout moment, même si les records existants n’ont pas de parent"
      },
      {
        "en": "A standard object can be on the detail side",
        "fr": "Un objet standard peut être du côté détail"
      },
      {
        "en": "The roll-up summary field is created on the detail object",
        "fr": "Le champ roll-up summary se crée sur l’objet détail"
      }
    ],
    "answer": [
      0,
      1
    ],
    "explanation": {
      "en": "A custom object supports two master-detail relationships, and its records inherit ownership and sharing from the master.",
      "fr": "Un objet personnalisé accepte deux relations master-detail, et ses records héritent du propriétaire et du partage du maître."
    },
    "distractorExplanations": {
      "en": [
        "",
        "",
        "Every detail must have a master. With existing records, create a lookup, fill it, then convert.",
        "Standard objects can be masters, but the detail side must be a custom object.",
        "Roll-ups are created on the master and summarize its details."
      ],
      "fr": [
        "",
        "",
        "Chaque détail doit avoir un maître. Avec des records existants : créer un lookup, le remplir, puis convertir.",
        "Les objets standard peuvent être maîtres, mais le côté détail doit être un objet personnalisé.",
        "Les roll-ups se créent sur le maître et résument ses détails."
      ]
    }
  },
  {
    "id": "hard8-q14",
    "domain": "objects",
    "lessonId": "lesson-03",
    "topicId": "record-types-processes",
    "type": "single",
    "question": {
      "en": "The admin adds the value \"Partner\" to the Account Type picklist. Users creating \"Enterprise\" record type Accounts do not see it, while others do. What is the cause?",
      "fr": "L’admin ajoute la valeur « Partner » à la picklist Type d’Account. Les utilisateurs qui créent des Accounts du record type « Enterprise » ne la voient pas, les autres oui. Quelle est la cause ?"
    },
    "options": [
      {
        "en": "The Enterprise page layout has an old version of the field",
        "fr": "La page layout Enterprise a une ancienne version du champ"
      },
      {
        "en": "New picklist values take 24 hours to appear",
        "fr": "Les nouvelles valeurs de picklist mettent 24 heures à apparaître"
      },
      {
        "en": "The value was not added to the Enterprise record type’s available values",
        "fr": "La valeur n’a pas été ajoutée aux valeurs disponibles du record type Enterprise"
      },
      {
        "en": "Field-level security hides the Type field for those users",
        "fr": "La sécurité au niveau du champ masque Type pour ces utilisateurs"
      }
    ],
    "answer": 2,
    "explanation": {
      "en": "Each record type has its own list of available picklist values. New values reach a record type only if selected for it.",
      "fr": "Chaque record type a sa liste de valeurs de picklist disponibles. Une nouvelle valeur n’y arrive que si elle est sélectionnée pour lui."
    },
    "distractorExplanations": {
      "en": [
        "Page layouts place the field but do not filter its values. Record types do.",
        "New values are available immediately where they are enabled.",
        "",
        "The users still see the field and its other values, so the field itself is visible."
      ],
      "fr": [
        "Les page layouts placent le champ mais ne filtrent pas ses valeurs. Les record types, si.",
        "Les nouvelles valeurs sont disponibles tout de suite là où elles sont activées.",
        "",
        "Les utilisateurs voient toujours le champ et ses autres valeurs : le champ lui-même est visible."
      ]
    }
  },
  {
    "id": "hard8-q15",
    "domain": "objects",
    "lessonId": "lesson-03",
    "topicId": "page-layouts",
    "type": "single",
    "question": {
      "en": "On the Account record page, managers want a related list showing only Contacts whose Role is \"Decision Maker\". What should the admin use?",
      "fr": "Sur la page d’un Account, les managers veulent une liste associée qui montre seulement les Contacts dont le rôle est « Decision Maker ». Que doit utiliser l’admin ?"
    },
    "options": [
      {
        "en": "A compact layout on Contact",
        "fr": "Une compact layout sur Contact"
      },
      {
        "en": "A Contact list view filtered on Role",
        "fr": "Une list view Contact filtrée sur le rôle"
      },
      {
        "en": "The related list properties in the page layout",
        "fr": "Les propriétés de la liste associée dans la page layout"
      },
      {
        "en": "A Dynamic Related List - Single component with a filter",
        "fr": "Un composant Dynamic Related List - Single avec un filtre"
      }
    ],
    "answer": 3,
    "explanation": {
      "en": "Dynamic Related List - Single, in Lightning App Builder, shows a related list with its own filters, fields and sort order.",
      "fr": "Dynamic Related List - Single, dans Lightning App Builder, affiche une liste associée avec ses propres filtres, champs et tri."
    },
    "distractorExplanations": {
      "en": [
        "A compact layout chooses highlight fields of a Contact. It does not filter a related list.",
        "A list view lives on the object tab and is not tied to one Account record page.",
        "Page layout related lists let you choose columns and sort order, not filter the records shown.",
        ""
      ],
      "fr": [
        "Une compact layout choisit les champs en-tête d’un Contact. Elle ne filtre pas une liste associée.",
        "Une list view vit sur l’onglet de l’objet et n’est pas liée à la page d’un Account.",
        "Les listes associées de la page layout permettent de choisir colonnes et tri, pas de filtrer les records.",
        ""
      ]
    }
  },
  {
    "id": "hard8-q16",
    "domain": "objects",
    "lessonId": "lesson-03",
    "topicId": "lightning-app-builder",
    "type": "single",
    "question": {
      "en": "Sales users want Notes, Recent Items and a call-script flow always available at the bottom of every page of the Sales app. What should the admin configure?",
      "fr": "Les commerciaux veulent les Notes, les éléments récents et un flow de script d’appel toujours accessibles en bas de chaque page de l’app Sales. Que doit configurer l’admin ?"
    },
    "options": [
      {
        "en": "Utility bar items for the Sales app in App Manager",
        "fr": "Des éléments de barre utilitaire pour l’app Sales dans App Manager"
      },
      {
        "en": "Global actions in the publisher layout",
        "fr": "Des actions globales dans la mise en page de l’éditeur"
      },
      {
        "en": "Components on the Sales Home page",
        "fr": "Des composants sur la page d’accueil Sales"
      },
      {
        "en": "Path on each object",
        "fr": "Path sur chaque objet"
      }
    ],
    "answer": 0,
    "explanation": {
      "en": "The utility bar is set per Lightning app and stays at the bottom of every page, with items such as Notes, Recent Items or a flow.",
      "fr": "La barre utilitaire se règle par app Lightning et reste en bas de chaque page, avec des éléments comme Notes, éléments récents ou un flow."
    },
    "distractorExplanations": {
      "en": [
        "",
        "Global actions create records or log calls. They cannot host Notes, Recent Items and a flow on every page.",
        "Home page components appear only on the Home tab, not on every page.",
        "Path guides users through stages of one record. It is not a persistent tool bar."
      ],
      "fr": [
        "",
        "Les actions globales créent des records ou des appels. Elles ne portent pas Notes, éléments récents et flow sur chaque page.",
        "Les composants de l’accueil n’apparaissent que sur l’onglet Accueil, pas partout.",
        "Path guide les étapes d’un record. Ce n’est pas une barre d’outils permanente."
      ]
    }
  },
  {
    "id": "hard8-q17",
    "domain": "objects",
    "lessonId": "lesson-03",
    "topicId": "schema-builder",
    "type": "single",
    "question": {
      "en": "The admin creates the field Priority__c on Project__c in Schema Builder. Users report they cannot see it on the Project record page. What is the most likely reason?",
      "fr": "L’admin crée le champ Priority__c sur Project__c dans Schema Builder. Les utilisateurs ne le voient pas sur la page des Projects. Quelle est la raison la plus probable ?"
    },
    "options": [
      {
        "en": "Schema Builder only creates fields in sandboxes",
        "fr": "Schema Builder ne crée des champs qu’en sandbox"
      },
      {
        "en": "Fields created in Schema Builder are not added to page layouts automatically",
        "fr": "Les champs créés dans Schema Builder ne sont pas ajoutés automatiquement aux page layouts"
      },
      {
        "en": "New fields stay inactive until a record type uses them",
        "fr": "Les nouveaux champs restent inactifs tant qu’un record type ne les utilise pas"
      },
      {
        "en": "Schema Builder changes must be deployed before they take effect",
        "fr": "Les changements de Schema Builder doivent être déployés pour prendre effet"
      }
    ],
    "answer": 1,
    "explanation": {
      "en": "Schema Builder creates the field but does not place it on page layouts: the admin adds it in the page layout editor.",
      "fr": "Schema Builder crée le champ sans le placer sur les page layouts : l’admin l’ajoute dans l’éditeur de page layout."
    },
    "distractorExplanations": {
      "en": [
        "Schema Builder works in production as well as in sandboxes.",
        "",
        "Fields are not activated by record types. Record types only filter picklist values.",
        "Schema Builder saves metadata directly in the org. There is no deployment step."
      ],
      "fr": [
        "Schema Builder fonctionne en production comme en sandbox.",
        "",
        "Les champs ne sont pas activés par les record types. Ceux-ci ne filtrent que les valeurs de picklist.",
        "Schema Builder enregistre les métadonnées directement dans l’org. Il n’y a pas d’étape de déploiement."
      ]
    }
  },
  {
    "id": "hard8-q18",
    "domain": "objects",
    "lessonId": "lesson-03",
    "topicId": "standard-custom-objects",
    "type": "single",
    "question": {
      "en": "Users cannot log calls or create Tasks on Project__c records, while it works on Accounts. What should the admin change?",
      "fr": "Les utilisateurs ne peuvent pas enregistrer d’appels ni créer de tâches sur les records Project__c, alors que ça marche sur les Accounts. Que doit changer l’admin ?"
    },
    "options": [
      {
        "en": "Give users Edit on the Task object in their profile",
        "fr": "Donner l’édition sur Task dans le profil"
      },
      {
        "en": "Add a lookup from Task to Project__c",
        "fr": "Ajouter un lookup de Task vers Project__c"
      },
      {
        "en": "Enable Allow Activities on the Project__c object",
        "fr": "Activer Allow Activities sur l’objet Project__c"
      },
      {
        "en": "Enable Shared Activities",
        "fr": "Activer Shared Activities"
      }
    ],
    "answer": 2,
    "explanation": {
      "en": "Activities are available on a custom object only when Allow Activities is enabled in its settings.",
      "fr": "Les activités ne sont disponibles sur un objet personnalisé que si Allow Activities est activé dans ses paramètres."
    },
    "distractorExplanations": {
      "en": [
        "The issue is on one object only: users can already create Tasks on Accounts.",
        "Tasks link to records through the standard Related To field. Custom lookups on Task are not how activities are enabled.",
        "",
        "Shared Activities relates one activity to several Contacts. It does not enable activities on a custom object."
      ],
      "fr": [
        "Le problème ne concerne qu’un objet : les utilisateurs créent déjà des tâches sur les Accounts.",
        "Les tâches se lient aux records par le champ standard Related To. Un lookup personnalisé sur Task n’active pas les activités.",
        "",
        "Shared Activities relie une activité à plusieurs Contacts. Il n’active pas les activités sur un objet personnalisé."
      ]
    }
  },
  {
    "id": "hard8-q19",
    "domain": "sales",
    "lessonId": "lesson-04",
    "topicId": "lead-management",
    "type": "multiple",
    "question": {
      "en": "Marketing uses Web-to-Lead on the company website. Which two statements are true? Choose 2.",
      "fr": "Le marketing utilise Web-to-Lead sur le site de l’entreprise. Quelles deux affirmations sont vraies ? Choisis 2."
    },
    "options": [
      {
        "en": "Each form can only fill standard Lead fields",
        "fr": "Chaque formulaire ne remplit que des champs Lead standard"
      },
      {
        "en": "Web leads always stay with the default lead creator, even with an active assignment rule",
        "fr": "Les leads web restent toujours au créateur par défaut, même avec une règle d’assignation active"
      },
      {
        "en": "The form requires an Apex class to create the lead",
        "fr": "Le formulaire exige une classe Apex pour créer le lead"
      },
      {
        "en": "A lead auto-response rule can email the person who submitted the form",
        "fr": "Une règle d’auto-réponse de leads peut envoyer un email à la personne qui a rempli le formulaire"
      },
      {
        "en": "Beyond 500 leads in a day, the extra submissions are emailed to the default lead creator",
        "fr": "Au-delà de 500 leads par jour, les envois en trop sont envoyés par email au créateur de leads par défaut"
      }
    ],
    "answer": [
      3,
      4
    ],
    "explanation": {
      "en": "Web-to-Lead accepts 500 leads per day; extras are emailed to the default lead creator. Auto-response rules can send a confirmation to the submitter.",
      "fr": "Web-to-Lead accepte 500 leads par jour ; le surplus est envoyé par email au créateur par défaut. Les règles d’auto-réponse peuvent confirmer à l’expéditeur."
    },
    "distractorExplanations": {
      "en": [
        "Custom Lead fields can be added to the generated form.",
        "An active lead assignment rule can route web leads. The default creator is only the fallback owner.",
        "Salesforce generates the HTML form. No code is needed to create leads.",
        "",
        ""
      ],
      "fr": [
        "Les champs Lead personnalisés peuvent être ajoutés au formulaire généré.",
        "Une règle d’assignation active peut router les leads web. Le créateur par défaut n’est que le propriétaire de secours.",
        "Salesforce génère le formulaire HTML. Aucun code n’est nécessaire.",
        "",
        ""
      ]
    }
  },
  {
    "id": "hard8-q20",
    "domain": "sales",
    "lessonId": "lesson-04",
    "topicId": "campaign-management",
    "type": "single",
    "question": {
      "en": "Marketing adds the campaign member status \"Attended\" to an event campaign. Attendees are not counted in the campaign’s Total Responses. What should the admin change?",
      "fr": "Le marketing ajoute le statut de membre « Attended » à une campagne événement. Les participants ne sont pas comptés dans le Total Responses de la campagne. Que doit changer l’admin ?"
    },
    "options": [
      {
        "en": "Make \"Attended\" the default status",
        "fr": "Faire d’« Attended » le statut par défaut"
      },
      {
        "en": "Add the attendees to a child campaign",
        "fr": "Ajouter les participants à une campagne enfant"
      },
      {
        "en": "Enable Customizable Campaign Influence",
        "fr": "Activer Customizable Campaign Influence"
      },
      {
        "en": "Mark the \"Attended\" status as Responded",
        "fr": "Cocher Responded sur le statut « Attended »"
      }
    ],
    "answer": 3,
    "explanation": {
      "en": "Each member status has a Responded flag. Only statuses marked Responded count in the campaign’s response statistics.",
      "fr": "Chaque statut de membre a une case Responded. Seuls les statuts cochés comptent dans les statistiques de réponse."
    },
    "distractorExplanations": {
      "en": [
        "The default status is given to new members. It does not decide what counts as a response.",
        "A child campaign has its own members and statistics. It does not change how this status is counted.",
        "Campaign influence links campaigns to opportunities. Response counts come from member statuses.",
        ""
      ],
      "fr": [
        "Le statut par défaut est donné aux nouveaux membres. Il ne décide pas de ce qui compte comme réponse.",
        "Une campagne enfant a ses propres membres et statistiques. Cela ne change pas le comptage de ce statut.",
        "L’influence de campagne relie campagnes et opportunités. Le comptage des réponses vient des statuts de membre.",
        ""
      ]
    }
  },
  {
    "id": "hard8-q21",
    "domain": "sales",
    "lessonId": "lesson-04",
    "topicId": "opportunity-management",
    "type": "single",
    "question": {
      "en": "Leadership wants an email each time any Opportunity reaches an Amount of 1,000,000 with a Probability of at least 70%, using a built-in Sales setting. What should the admin configure?",
      "fr": "La direction veut un email chaque fois qu’une Opportunity atteint un Amount de 1 000 000 avec une Probability d’au moins 70 %, via un réglage Sales intégré. Que doit configurer l’admin ?"
    },
    "options": [
      {
        "en": "A Big Deal Alert",
        "fr": "Une Big Deal Alert"
      },
      {
        "en": "A report subscription with a condition",
        "fr": "Un abonnement de rapport avec une condition"
      },
      {
        "en": "Path guidance on the Negotiation stage",
        "fr": "Les conseils Path sur l’étape Negotiation"
      },
      {
        "en": "An Opportunity Team with the leaders as members",
        "fr": "Une Opportunity Team avec la direction comme membres"
      }
    ],
    "answer": 0,
    "explanation": {
      "en": "Big Deal Alerts email chosen recipients when an opportunity reaches set Amount and Probability thresholds. An org has one alert.",
      "fr": "Les Big Deal Alerts envoient un email aux destinataires choisis quand une opportunité atteint des seuils d’Amount et de Probability. Une org en a une seule."
    },
    "distractorExplanations": {
      "en": [
        "",
        "A subscription runs on a schedule and checks a report total, not each opportunity as it changes.",
        "Path guidance shows tips to the rep on the record. It sends no email.",
        "Team members get access to the deal, not an alert when thresholds are reached."
      ],
      "fr": [
        "",
        "Un abonnement s’exécute selon un planning et teste un total de rapport, pas chaque opportunité quand elle change.",
        "Les conseils Path affichent des astuces au commercial. Ils n’envoient aucun email.",
        "Les membres de l’équipe ont accès à l’affaire, pas une alerte quand les seuils sont atteints."
      ]
    }
  },
  {
    "id": "hard8-q22",
    "domain": "sales",
    "lessonId": "lesson-04",
    "topicId": "sales-productivity",
    "type": "multiple",
    "question": {
      "en": "Reps send quotes from Opportunities. Which two statements are true? Choose 2.",
      "fr": "Les commerciaux envoient des devis depuis les Opportunities. Quelles deux affirmations sont vraies ? Choisis 2."
    },
    "options": [
      {
        "en": "Syncing one quote updates all the other quotes of the Opportunity",
        "fr": "Synchroniser un devis met à jour tous les autres devis de l’Opportunity"
      },
      {
        "en": "Quotes require Salesforce CPQ",
        "fr": "Les devis exigent Salesforce CPQ"
      },
      {
        "en": "Only one quote at a time can sync with its Opportunity",
        "fr": "Un seul devis à la fois peut se synchroniser avec son Opportunity"
      },
      {
        "en": "The quote PDF layout comes from a quote template",
        "fr": "La mise en page du PDF vient d’un modèle de devis"
      },
      {
        "en": "A quote can be created without any Opportunity",
        "fr": "Un devis peut être créé sans Opportunity"
      }
    ],
    "answer": [
      2,
      3
    ],
    "explanation": {
      "en": "A synced quote shares its line items with the opportunity, one quote at a time. Quote templates define the PDF sent to customers.",
      "fr": "Un devis synchronisé partage ses lignes avec l’opportunité, un seul à la fois. Les modèles de devis définissent le PDF envoyé au client."
    },
    "distractorExplanations": {
      "en": [
        "Sync only links the synced quote and the opportunity. Other quotes keep their own line items.",
        "Standard Quotes are part of Sales Cloud. CPQ is a separate, more advanced product.",
        "",
        "",
        "Standard quotes are always related to an opportunity."
      ],
      "fr": [
        "La synchronisation ne relie que le devis synchronisé et l’opportunité. Les autres gardent leurs lignes.",
        "Les devis standard font partie de Sales Cloud. CPQ est un produit séparé, plus avancé.",
        "",
        "",
        "Les devis standard sont toujours liés à une opportunité."
      ]
    }
  },
  {
    "id": "hard8-q23",
    "domain": "sales",
    "lessonId": "lesson-04",
    "topicId": "sales-productivity",
    "type": "single",
    "question": {
      "en": "In Collaborative Forecasts, a manager believes a rep’s Commit number is too low and wants to raise it in the forecast without editing the rep’s Opportunities. What makes this possible?",
      "fr": "Dans Collaborative Forecasts, un manager trouve le Commit d’un commercial trop bas et veut l’augmenter dans la prévision sans modifier ses Opportunities. Qu’est-ce qui le permet ?"
    },
    "options": [
      {
        "en": "Opportunity Splits with the manager at 50%",
        "fr": "Des Opportunity Splits avec le manager à 50 %"
      },
      {
        "en": "Manager adjustments enabled for the forecast type",
        "fr": "Les ajustements des managers activés pour le type de prévision"
      },
      {
        "en": "Changing the Forecast Category on the rep’s Opportunities",
        "fr": "Changer la Forecast Category des Opportunities du commercial"
      },
      {
        "en": "A forecast quota raised for the rep",
        "fr": "Un quota de prévision augmenté pour le commercial"
      }
    ],
    "answer": 1,
    "explanation": {
      "en": "When adjustments are enabled, managers can adjust their own and subordinates’ forecasts. The underlying opportunities stay unchanged.",
      "fr": "Quand les ajustements sont activés, les managers peuvent ajuster leur prévision et celle de leurs subordonnés. Les opportunités restent inchangées."
    },
    "distractorExplanations": {
      "en": [
        "Splits share credit between team members. They do not adjust a rep’s forecast.",
        "",
        "That edits the opportunities, which the manager wants to avoid.",
        "A quota is a target. Raising it does not change the forecast amount."
      ],
      "fr": [
        "Les splits partagent le crédit entre membres d’équipe. Ils n’ajustent pas la prévision d’un commercial.",
        "",
        "Cela modifie les opportunités, ce que le manager veut éviter.",
        "Un quota est un objectif. L’augmenter ne change pas le montant prévu."
      ]
    }
  },
  {
    "id": "hard8-q24",
    "domain": "sales",
    "lessonId": "lesson-04",
    "topicId": "opportunity-management",
    "type": "single",
    "question": {
      "en": "A consultant works with three client companies and must appear on each company’s Account, while keeping one Contact record. What should the admin enable?",
      "fr": "Un consultant travaille avec trois entreprises clientes et doit apparaître sur l’Account de chacune, avec un seul record Contact. Que doit activer l’admin ?"
    },
    "options": [
      {
        "en": "Shared Activities",
        "fr": "Shared Activities"
      },
      {
        "en": "A duplicate rule that allows three copies of the Contact",
        "fr": "Une duplicate rule qui autorise trois copies du Contact"
      },
      {
        "en": "Contacts to Multiple Accounts",
        "fr": "Contacts to Multiple Accounts"
      },
      {
        "en": "Account Teams",
        "fr": "Account Teams"
      }
    ],
    "answer": 2,
    "explanation": {
      "en": "Contacts to Multiple Accounts keeps one primary Account and adds indirect Account relationships for the same Contact.",
      "fr": "Contacts to Multiple Accounts garde un compte principal et ajoute des relations indirectes avec d’autres comptes pour le même Contact."
    },
    "distractorExplanations": {
      "en": [
        "Shared Activities relates one activity to several contacts, not one contact to several accounts.",
        "Three copies would split the contact’s history and break the single-record requirement.",
        "",
        "Account Teams list users who work on an account, not external contacts."
      ],
      "fr": [
        "Shared Activities relie une activité à plusieurs contacts, pas un contact à plusieurs comptes.",
        "Trois copies disperseraient l’historique du contact et cassent l’exigence d’un seul record.",
        "",
        "Les Account Teams listent des utilisateurs qui travaillent sur un compte, pas des contacts externes."
      ]
    }
  },
  {
    "id": "hard8-q25",
    "domain": "service",
    "lessonId": "lesson-04",
    "topicId": "case-management",
    "type": "single",
    "question": {
      "en": "Cases from the Web-to-Case form all end up owned by the same user, whatever their content. No case assignment rule is active. Where does this owner come from?",
      "fr": "Les Cases du formulaire Web-to-Case appartiennent tous au même utilisateur, quel que soit leur contenu. Aucune règle d’assignation de cases n’est active. D’où vient ce propriétaire ?"
    },
    "options": [
      {
        "en": "The Default Lead Creator in Web-to-Lead settings",
        "fr": "Le Default Lead Creator des réglages Web-to-Lead"
      },
      {
        "en": "The user who generated the Web-to-Case form",
        "fr": "L’utilisateur qui a généré le formulaire Web-to-Case"
      },
      {
        "en": "The Automated Case User",
        "fr": "L’Automated Case User"
      },
      {
        "en": "The Default Case Owner in Support Settings",
        "fr": "Le Default Case Owner dans Support Settings"
      }
    ],
    "answer": 3,
    "explanation": {
      "en": "When no assignment rule assigns a Case, Salesforce gives it to the Default Case Owner set in Support Settings.",
      "fr": "Quand aucune règle d’assignation n’attribue un Case, Salesforce le donne au Default Case Owner défini dans Support Settings."
    },
    "distractorExplanations": {
      "en": [
        "That setting applies to web leads, not to Cases.",
        "Generating the HTML does not make that user the owner of future Cases.",
        "The Automated Case User appears as the author of automatic case comments and changes, not as the default owner.",
        ""
      ],
      "fr": [
        "Ce réglage concerne les leads web, pas les Cases.",
        "Générer le HTML ne rend pas cet utilisateur propriétaire des futurs Cases.",
        "L’Automated Case User apparaît comme auteur des commentaires et changements automatiques, pas comme propriétaire par défaut.",
        ""
      ]
    }
  },
  {
    "id": "hard8-q26",
    "domain": "service",
    "lessonId": "lesson-04",
    "topicId": "service-automation",
    "type": "single",
    "question": {
      "en": "For each password-reset Case, agents repeat the same steps: change Status, send a standard email and post an internal note. What lets them do this in one click from the Service Console?",
      "fr": "Pour chaque Case de réinitialisation de mot de passe, les agents répètent les mêmes étapes : changer le Status, envoyer un email standard et publier une note interne. Qu’est-ce qui leur permet de le faire en un clic depuis la Service Console ?"
    },
    "options": [
      {
        "en": "A macro",
        "fr": "Une macro"
      },
      {
        "en": "Quick Text",
        "fr": "Quick Text"
      },
      {
        "en": "A case auto-response rule",
        "fr": "Une règle d’auto-réponse de cases"
      },
      {
        "en": "An escalation rule",
        "fr": "Une règle d’escalade"
      }
    ],
    "answer": 0,
    "explanation": {
      "en": "Macros record a series of actions (field updates, emails, feed posts) that an agent runs on the current Case with one click.",
      "fr": "Les macros enregistrent une suite d’actions (mises à jour, emails, posts) que l’agent lance sur le Case en cours en un clic."
    },
    "distractorExplanations": {
      "en": [
        "",
        "Quick Text inserts a prepared message into a field or email. It does not change Status or post notes.",
        "Auto-response rules email customers when Cases arrive by web or email, not on demand by an agent.",
        "Escalation rules act after a delay on open Cases. They are not launched by agents."
      ],
      "fr": [
        "",
        "Quick Text insère un message préparé dans un champ ou un email. Il ne change pas le Status et ne publie pas de note.",
        "Les règles d’auto-réponse écrivent au client quand un Case arrive par web ou email, pas à la demande d’un agent.",
        "Les règles d’escalade agissent après un délai sur les Cases ouverts. Les agents ne les lancent pas."
      ]
    }
  },
  {
    "id": "hard8-q27",
    "domain": "service",
    "lessonId": "lesson-04",
    "topicId": "case-management",
    "type": "multiple",
    "question": {
      "en": "Which two statements about editing a published Lightning Knowledge article are true? Choose 2.",
      "fr": "Quelles deux affirmations sur la modification d’un article Lightning Knowledge publié sont vraies ? Choisis 2."
    },
    "options": [
      {
        "en": "The published version stays visible until the new version is published",
        "fr": "La version publiée reste visible jusqu’à la publication de la nouvelle"
      },
      {
        "en": "The article is archived while it is being edited",
        "fr": "L’article est archivé pendant sa modification"
      },
      {
        "en": "The changes appear to agents as soon as the editor saves",
        "fr": "Les changements apparaissent aux agents dès l’enregistrement"
      },
      {
        "en": "Only the original author can edit it",
        "fr": "Seul l’auteur d’origine peut le modifier"
      },
      {
        "en": "Editing creates a new draft version of the article",
        "fr": "La modification crée une nouvelle version brouillon de l’article"
      }
    ],
    "answer": [
      0,
      4
    ],
    "explanation": {
      "en": "Knowledge keeps versions: a draft is created from the published article, which stays online until the draft is published.",
      "fr": "Knowledge gère des versions : un brouillon est créé à partir de l’article publié, qui reste en ligne jusqu’à la publication du brouillon."
    },
    "distractorExplanations": {
      "en": [
        "",
        "Archiving removes an article from use. Editing a published article does not archive it.",
        "Saving updates the draft only. Readers see changes once the draft is published.",
        "Any user with the right Knowledge permissions can create a new version.",
        ""
      ],
      "fr": [
        "",
        "L’archivage retire un article. Modifier un article publié ne l’archive pas.",
        "L’enregistrement ne met à jour que le brouillon. Les lecteurs voient les changements après publication.",
        "Tout utilisateur ayant les bonnes permissions Knowledge peut créer une nouvelle version.",
        ""
      ]
    }
  },
  {
    "id": "hard8-q28",
    "domain": "service",
    "lessonId": "lesson-04",
    "topicId": "case-management",
    "type": "single",
    "question": {
      "en": "A customer sent the same request three times, creating three Cases. Agents want one Case that keeps the emails, comments and attachments of all three. What should they do?",
      "fr": "Un client a envoyé trois fois la même demande, ce qui a créé trois Cases. Les agents veulent un seul Case qui garde les emails, commentaires et pièces jointes des trois. Que faire ?"
    },
    "options": [
      {
        "en": "Run a duplicate job on Cases",
        "fr": "Lancer un duplicate job sur les Cases"
      },
      {
        "en": "Merge the Cases",
        "fr": "Fusionner les Cases"
      },
      {
        "en": "Close two Cases as duplicates and link them in a comment",
        "fr": "Fermer deux Cases comme doublons et les citer dans un commentaire"
      },
      {
        "en": "Create a parent Case with the three as children",
        "fr": "Créer un Case parent avec les trois comme enfants"
      }
    ],
    "answer": 1,
    "explanation": {
      "en": "Merge Cases combines up to three Cases into a master Case and keeps related emails, comments and attachments.",
      "fr": "Merge Cases fusionne jusqu’à trois Cases dans un Case maître et garde les emails, commentaires et pièces jointes."
    },
    "distractorExplanations": {
      "en": [
        "Duplicate jobs find and report duplicates. Combining these three Cases is done with Merge Cases.",
        "",
        "The emails and attachments stay spread over three records instead of being combined.",
        "A case hierarchy groups related Cases but leaves their content on each child."
      ],
      "fr": [
        "Les duplicate jobs trouvent et signalent les doublons. Réunir ces trois Cases se fait avec Merge Cases.",
        "",
        "Les emails et pièces jointes restent dispersés sur trois records au lieu d’être réunis.",
        "Une hiérarchie de cases regroupe des Cases liés mais laisse leur contenu sur chaque enfant."
      ]
    }
  },
  {
    "id": "hard8-q29",
    "domain": "service",
    "lessonId": "lesson-04",
    "topicId": "case-management",
    "type": "single",
    "question": {
      "en": "Agents handle many Cases at once and want to open each Case with its Account and Contact in tabs and subtabs, without leaving the list. What should the admin provide?",
      "fr": "Les agents traitent beaucoup de Cases à la fois et veulent ouvrir chaque Case avec son Account et son Contact en onglets et sous-onglets, sans quitter la liste. Que doit fournir l’admin ?"
    },
    "options": [
      {
        "en": "A Case record page with more related lists",
        "fr": "Une page Case avec plus de listes associées"
      },
      {
        "en": "A standard navigation Lightning app with a utility bar",
        "fr": "Une app Lightning en navigation standard avec barre utilitaire"
      },
      {
        "en": "A Lightning console app with console navigation",
        "fr": "Une app Lightning en mode console"
      },
      {
        "en": "A Case list view in split view",
        "fr": "Une list view Case en vue scindée"
      }
    ],
    "answer": 2,
    "explanation": {
      "en": "Console apps open records in workspace tabs and related records in subtabs, built for agents who work many Cases in parallel.",
      "fr": "Les apps console ouvrent les records en onglets et les records liés en sous-onglets, pour les agents qui gèrent beaucoup de Cases en parallèle."
    },
    "distractorExplanations": {
      "en": [
        "More related lists add content to one page but do not let agents juggle several Cases.",
        "Standard navigation opens one record at a time. Tabs and subtabs come with console navigation.",
        "",
        "Split view shows a list next to one record, without subtabs for related records."
      ],
      "fr": [
        "Plus de listes associées enrichit une page mais ne permet pas de jongler entre plusieurs Cases.",
        "La navigation standard ouvre un record à la fois. Les onglets et sous-onglets viennent du mode console.",
        "",
        "La vue scindée montre une liste à côté d’un record, sans sous-onglets pour les records liés."
      ]
    }
  },
  {
    "id": "hard8-q30",
    "domain": "service",
    "lessonId": "lesson-04",
    "topicId": "service-automation",
    "type": "single",
    "question": {
      "en": "With Email-to-Case, customer replies to an agent’s email create new Cases instead of being added to the original Case. What should the admin check?",
      "fr": "Avec Email-to-Case, les réponses des clients à l’email d’un agent créent de nouveaux Cases au lieu de s’ajouter au Case d’origine. Que doit vérifier l’admin ?"
    },
    "options": [
      {
        "en": "That the routing address has a different case origin",
        "fr": "Que l’adresse de routage a une autre origine de case"
      },
      {
        "en": "That a case assignment rule is active",
        "fr": "Qu’une règle d’assignation de cases est active"
      },
      {
        "en": "That an auto-response rule is active",
        "fr": "Qu’une règle d’auto-réponse est active"
      },
      {
        "en": "That outgoing emails keep the threading token",
        "fr": "Que les emails sortants gardent le jeton de fil"
      }
    ],
    "answer": 3,
    "explanation": {
      "en": "Email-to-Case matches replies to the original Case through a thread identifier in outgoing emails. Without it, each reply looks like a new request.",
      "fr": "Email-to-Case rapproche les réponses du Case d’origine grâce à un identifiant de fil dans les emails sortants. Sans lui, chaque réponse ressemble à une nouvelle demande."
    },
    "distractorExplanations": {
      "en": [
        "The origin value labels where Cases come from. It does not link replies to the original Case.",
        "Assignment rules choose an owner for new Cases. They do not attach replies to existing Cases.",
        "Auto-responses send a confirmation. They play no part in matching replies.",
        ""
      ],
      "fr": [
        "L’origine indique d’où viennent les Cases. Elle ne relie pas les réponses au Case d’origine.",
        "Les règles d’assignation choisissent un propriétaire pour les nouveaux Cases. Elles n’attachent pas les réponses.",
        "Les auto-réponses envoient une confirmation. Elles ne jouent aucun rôle dans le rapprochement des réponses.",
        ""
      ]
    }
  },
  {
    "id": "hard8-q31",
    "domain": "productivity",
    "lessonId": "lesson-05",
    "topicId": "activities",
    "type": "single",
    "question": {
      "en": "Reps forget to log emails and meetings. Leadership wants emails and calendar events from Gmail or Outlook added to related Salesforce records automatically. What should the admin set up?",
      "fr": "Les commerciaux oublient d’enregistrer leurs emails et réunions. La direction veut que les emails et événements Gmail ou Outlook s’ajoutent automatiquement aux records Salesforce liés. Que doit mettre en place l’admin ?"
    },
    "options": [
      {
        "en": "Einstein Activity Capture",
        "fr": "Einstein Activity Capture"
      },
      {
        "en": "The Outlook integration with manual logging",
        "fr": "L’intégration Outlook avec enregistrement manuel"
      },
      {
        "en": "Email-to-Salesforce",
        "fr": "Email-to-Salesforce"
      },
      {
        "en": "Shared Activities",
        "fr": "Shared Activities"
      }
    ],
    "answer": 0,
    "explanation": {
      "en": "Einstein Activity Capture syncs emails and events from Google or Microsoft accounts and shows them on related records without manual logging.",
      "fr": "Einstein Activity Capture synchronise emails et événements des comptes Google ou Microsoft et les affiche sur les records liés sans saisie manuelle."
    },
    "distractorExplanations": {
      "en": [
        "",
        "Reps would still need to click to log each item, which they forget to do.",
        "Reps must add a special address in Bcc on every email: still a manual step.",
        "Shared Activities relates one activity to several contacts. It does not capture anything."
      ],
      "fr": [
        "",
        "Les commerciaux devraient toujours cliquer pour enregistrer chaque élément, ce qu’ils oublient.",
        "Il faut ajouter une adresse spéciale en Cci sur chaque email : c’est toujours manuel.",
        "Shared Activities relie une activité à plusieurs contacts. Il ne capture rien."
      ]
    }
  },
  {
    "id": "hard8-q32",
    "domain": "productivity",
    "lessonId": "lesson-05",
    "topicId": "chatter",
    "type": "single",
    "question": {
      "en": "Managers want a post to appear automatically in an Opportunity’s Chatter feed whenever its Stage or Amount changes. What should the admin configure?",
      "fr": "Les managers veulent qu’un post apparaisse automatiquement dans le fil Chatter d’une Opportunity quand son Stage ou son Amount change. Que doit configurer l’admin ?"
    },
    "options": [
      {
        "en": "Field History Tracking on Stage and Amount",
        "fr": "Field History Tracking sur Stage et Amount"
      },
      {
        "en": "Feed tracking on Stage and Amount",
        "fr": "Le feed tracking sur Stage et Amount"
      },
      {
        "en": "A Big Deal Alert",
        "fr": "Une Big Deal Alert"
      },
      {
        "en": "A private Chatter group for each Opportunity",
        "fr": "Un groupe Chatter privé par Opportunity"
      }
    ],
    "answer": 1,
    "explanation": {
      "en": "Feed tracking posts changes of tracked fields to the record feed, for up to 20 fields per object.",
      "fr": "Le feed tracking publie les changements des champs suivis dans le fil du record, jusqu’à 20 champs par objet."
    },
    "distractorExplanations": {
      "en": [
        "Field history stores changes in a related list. It does not post to the feed.",
        "",
        "A Big Deal Alert sends an email when thresholds are met, not a feed post on each change.",
        "Groups host discussions but do not post field changes by themselves."
      ],
      "fr": [
        "L’historique des champs stocke les changements dans une liste associée. Il ne publie rien dans le fil.",
        "",
        "Une Big Deal Alert envoie un email à un seuil, pas un post à chaque changement.",
        "Les groupes accueillent des discussions mais ne publient pas d’eux-mêmes les changements."
      ]
    }
  },
  {
    "id": "hard8-q33",
    "domain": "productivity",
    "lessonId": "lesson-05",
    "topicId": "mobile-app",
    "type": "single",
    "question": {
      "en": "Field reps want a \"Log a Visit\" button on Accounts in the Salesforce mobile app that creates a Visit__c record with a few prefilled fields. What should the admin do?",
      "fr": "Les commerciaux terrain veulent un bouton « Log a Visit » sur les Accounts dans l’app mobile Salesforce, qui crée un record Visit__c avec quelques champs préremplis. Que doit faire l’admin ?"
    },
    "options": [
      {
        "en": "Create a global action and add it to the mobile navigation menu",
        "fr": "Créer une action globale et l’ajouter au menu de navigation mobile"
      },
      {
        "en": "Add Visit__c to the compact layout of Account",
        "fr": "Ajouter Visit__c à la compact layout d’Account"
      },
      {
        "en": "An Account object-specific action on the layout",
        "fr": "Une action propre à Account sur le layout"
      },
      {
        "en": "Enable Briefcase Builder for Visit__c",
        "fr": "Activer Briefcase Builder pour Visit__c"
      }
    ],
    "answer": 2,
    "explanation": {
      "en": "Object-specific create actions link the new record to the parent and can prefill fields. They show in the mobile action bar from the page layout.",
      "fr": "Les actions de création propres à l’objet relient le nouveau record au parent et peuvent préremplir des champs. Elles apparaissent dans la barre d’actions mobile via la page layout."
    },
    "distractorExplanations": {
      "en": [
        "A global action is not tied to the Account, so the visit would not be linked or prefilled from it.",
        "Compact layouts show fields, not buttons that create records.",
        "",
        "Briefcase makes records available offline. It does not add an action."
      ],
      "fr": [
        "Une action globale n’est pas liée à l’Account : la visite ne serait ni reliée ni préremplie à partir de lui.",
        "Les compact layouts affichent des champs, pas des boutons de création.",
        "",
        "Briefcase rend des records disponibles hors ligne. Il n’ajoute pas d’action."
      ]
    }
  },
  {
    "id": "hard8-q34",
    "domain": "productivity",
    "lessonId": "lesson-05",
    "topicId": "mobile-app",
    "type": "single",
    "question": {
      "en": "A new Lightning app works on desktop but does not appear in the Salesforce mobile app. What should the admin check?",
      "fr": "Une nouvelle app Lightning fonctionne sur ordinateur mais n’apparaît pas dans l’app mobile Salesforce. Que doit vérifier l’admin ?"
    },
    "options": [
      {
        "en": "That the app has a mobile-only Home page",
        "fr": "Que l’app a une page d’accueil réservée au mobile"
      },
      {
        "en": "That users have the Salesforce mobile license",
        "fr": "Que les utilisateurs ont une licence mobile Salesforce"
      },
      {
        "en": "That the app is listed on AppExchange",
        "fr": "Que l’app est publiée sur AppExchange"
      },
      {
        "en": "That the app’s form factor includes Phone",
        "fr": "Que le format de l’app inclut Phone"
      }
    ],
    "answer": 3,
    "explanation": {
      "en": "In App Manager, an app’s form factor (Desktop, Phone or both) decides whether it is available in the mobile app.",
      "fr": "Dans App Manager, le format d’une app (Desktop, Phone ou les deux) décide si elle est disponible dans l’app mobile."
    },
    "distractorExplanations": {
      "en": [
        "A dedicated mobile Home page is optional. Availability on phone is set by the form factor.",
        "No separate license is needed for the mobile app.",
        "Apps built in the org do not need an AppExchange listing.",
        ""
      ],
      "fr": [
        "Une page d’accueil mobile est facultative. La disponibilité sur téléphone vient du format.",
        "Aucune licence séparée n’est nécessaire pour l’app mobile.",
        "Les apps créées dans l’org n’ont pas besoin d’être sur AppExchange.",
        ""
      ]
    }
  },
  {
    "id": "hard8-q35",
    "domain": "productivity",
    "lessonId": "lesson-05",
    "topicId": "appexchange",
    "type": "single",
    "question": {
      "en": "The admin installs a managed package in production and wants nobody but administrators to access it until training is done. Which installation option fits?",
      "fr": "L’admin installe un package géré en production et veut que seuls les administrateurs y accèdent jusqu’à la fin de la formation. Quelle option d’installation choisir ?"
    },
    "options": [
      {
        "en": "Install for Admins Only",
        "fr": "Install for Admins Only"
      },
      {
        "en": "Install it in a Developer sandbox only",
        "fr": "L’installer seulement dans une sandbox Developer"
      },
      {
        "en": "Install for Specific Profiles, selecting every profile",
        "fr": "Install for Specific Profiles en sélectionnant tous les profils"
      },
      {
        "en": "Install for All Users",
        "fr": "Install for All Users"
      }
    ],
    "answer": 0,
    "explanation": {
      "en": "Install for Admins Only gives access to administrators. Access is opened later with permission sets or profiles.",
      "fr": "Install for Admins Only donne l’accès aux administrateurs. L’accès s’ouvre ensuite avec des permission sets ou des profils."
    },
    "distractorExplanations": {
      "en": [
        "",
        "The package is needed in production, just not visible yet. Testing in a sandbox first is good, but does not answer this need.",
        "Selecting every profile gives the same result as All Users.",
        "Every user would get access to the package components right away."
      ],
      "fr": [
        "",
        "Le package doit être en production, simplement pas encore visible. Tester en sandbox est utile mais ne répond pas au besoin.",
        "Sélectionner tous les profils revient à All Users.",
        "Tous les utilisateurs auraient accès aux composants du package tout de suite."
      ]
    }
  },
  {
    "id": "hard8-q36",
    "domain": "productivity",
    "lessonId": "lesson-05",
    "topicId": "activities",
    "type": "single",
    "question": {
      "en": "Contacts are related to several Accounts. Managers want the activities of a Contact to show in the activity timeline of the Contact’s primary Account. Which setting does this?",
      "fr": "Les Contacts sont liés à plusieurs Accounts. Les managers veulent voir les activités d’un Contact dans la chronologie de son Account principal. Quel réglage le permet ?"
    },
    "options": [
      {
        "en": "A roll-up summary field on Account counting Tasks",
        "fr": "Un champ roll-up summary sur Account qui compte les tâches"
      },
      {
        "en": "Roll up activities to a contact’s primary account, in Activity Settings",
        "fr": "Roll up activities to a contact’s primary account, dans Activity Settings"
      },
      {
        "en": "Feed tracking on Task",
        "fr": "Le feed tracking sur Task"
      },
      {
        "en": "Shared Activities",
        "fr": "Shared Activities"
      }
    ],
    "answer": 1,
    "explanation": {
      "en": "With Contacts to Multiple Accounts, this Activity Setting rolls a contact’s activities up to its primary account.",
      "fr": "Avec Contacts to Multiple Accounts, ce réglage d’activités fait remonter les activités d’un contact à son compte principal."
    },
    "distractorExplanations": {
      "en": [
        "Roll-ups cannot count activities, and a count would not show the activities in the timeline.",
        "",
        "Feed tracking posts changes in a feed. It does not change which timeline shows the activity.",
        "Shared Activities lets one activity relate to several contacts. It does not roll activities up to an account."
      ],
      "fr": [
        "Les roll-ups ne comptent pas les activités, et un nombre ne les afficherait pas dans la chronologie.",
        "",
        "Le feed tracking publie des changements dans un fil. Il ne change pas la chronologie qui affiche l’activité.",
        "Shared Activities lie une activité à plusieurs contacts. Il ne fait pas remonter les activités au compte."
      ]
    }
  },
  {
    "id": "hard8-q37",
    "domain": "data-analytics",
    "lessonId": "lesson-06",
    "topicId": "data-loader",
    "type": "single",
    "question": {
      "en": "The admin must load 2 million Contact records as fast as possible. Which approach fits?",
      "fr": "L’admin doit charger 2 millions de Contacts le plus vite possible. Quelle approche convient ?"
    },
    "options": [
      {
        "en": "Data Import Wizard in several files",
        "fr": "Data Import Wizard en plusieurs fichiers"
      },
      {
        "en": "Data Loader with the default SOAP API and a batch size of 1",
        "fr": "Data Loader avec l’API SOAP par défaut et des lots de 1"
      },
      {
        "en": "Data Loader with the Bulk API enabled",
        "fr": "Data Loader avec la Bulk API activée"
      },
      {
        "en": "Data Export Service in reverse",
        "fr": "Data Export Service en sens inverse"
      }
    ],
    "answer": 2,
    "explanation": {
      "en": "The Bulk API processes large files asynchronously in large batches, which is the recommended setting for millions of records.",
      "fr": "La Bulk API traite les gros fichiers en asynchrone par grands lots : c’est le réglage recommandé pour des millions de records."
    },
    "distractorExplanations": {
      "en": [
        "The wizard handles 50,000 records per import: 40 manual runs, far slower.",
        "A batch size of 1 means 2 million API calls, the slowest option.",
        "",
        "Data Export Service only exports. It cannot load data."
      ],
      "fr": [
        "L’assistant gère 50 000 records par import : 40 lancements manuels, bien plus lents.",
        "Des lots de 1 signifient 2 millions d’appels API : l’option la plus lente.",
        "",
        "Data Export Service ne fait qu’exporter. Il ne charge pas de données."
      ]
    }
  },
  {
    "id": "hard8-q38",
    "domain": "data-analytics",
    "lessonId": "lesson-06",
    "topicId": "import-wizard",
    "type": "multiple",
    "question": {
      "en": "The admin imports Contacts with the Data Import Wizard. Which two statements are true? Choose 2.",
      "fr": "L’admin importe des Contacts avec le Data Import Wizard. Quelles deux affirmations sont vraies ? Choisis 2."
    },
    "options": [
      {
        "en": "The wizard accepts up to 5 million records per file",
        "fr": "L’assistant accepte jusqu’à 5 millions de records par fichier"
      },
      {
        "en": "The wizard can hard delete outdated Contacts in the same run",
        "fr": "L’assistant peut supprimer définitivement des Contacts obsolètes dans le même import"
      },
      {
        "en": "Existing Contacts can be matched by email to update them instead of creating duplicates",
        "fr": "Les Contacts existants peuvent être rapprochés par email pour être mis à jour au lieu d’être dupliqués"
      },
      {
        "en": "The admin can choose whether workflow rules and processes run for the imported records",
        "fr": "L’admin peut choisir si les workflow rules et processus s’exécutent sur les records importés"
      },
      {
        "en": "The wizard can also import Opportunities for those Contacts",
        "fr": "L’assistant peut aussi importer les Opportunities de ces Contacts"
      }
    ],
    "answer": [
      2,
      3
    ],
    "explanation": {
      "en": "The wizard matches Contacts by name, email or Salesforce ID, and offers an option to trigger workflow rules and processes.",
      "fr": "L’assistant rapproche les Contacts par nom, email ou ID Salesforce, et propose une option pour déclencher workflow rules et processus."
    },
    "distractorExplanations": {
      "en": [
        "The limit is 50,000 records per import.",
        "The wizard only adds and updates. Deletions need Data Loader.",
        "",
        "",
        "Opportunities are not supported by the Data Import Wizard: use Data Loader."
      ],
      "fr": [
        "La limite est de 50 000 records par import.",
        "L’assistant ne fait qu’ajouter et mettre à jour. Les suppressions demandent Data Loader.",
        "",
        "",
        "Les Opportunities ne sont pas prises en charge par l’assistant : utiliser Data Loader."
      ]
    }
  },
  {
    "id": "hard8-q39",
    "domain": "data-analytics",
    "lessonId": "lesson-06",
    "topicId": "data-quality",
    "type": "single",
    "question": {
      "en": "A new duplicate rule now blocks duplicate Accounts at creation. The org already holds thousands of duplicate Accounts created before. How can the admin find them?",
      "fr": "Une nouvelle duplicate rule bloque désormais les Accounts en double à la création. L’org contient déjà des milliers de doublons créés avant. Comment l’admin peut-il les trouver ?"
    },
    "options": [
      {
        "en": "Create a validation rule on Account Name",
        "fr": "Créer une validation rule sur Account Name"
      },
      {
        "en": "Export the Accounts with Data Export Service",
        "fr": "Exporter les Accounts avec Data Export Service"
      },
      {
        "en": "Wait: the duplicate rule will flag them over time",
        "fr": "Attendre : la duplicate rule les signalera avec le temps"
      },
      {
        "en": "Run a duplicate job with the Account matching rule",
        "fr": "Lancer un duplicate job avec la matching rule des Accounts"
      }
    ],
    "answer": 3,
    "explanation": {
      "en": "Duplicate jobs scan existing records with a standard or custom matching rule and list the duplicate sets found.",
      "fr": "Les duplicate jobs analysent les records existants avec une matching rule standard ou personnalisée et listent les groupes de doublons."
    },
    "distractorExplanations": {
      "en": [
        "A validation rule checks one record’s own values. It cannot compare records with each other.",
        "An export gives raw data with no duplicate detection.",
        "Duplicate rules check records when they are created or edited. Untouched records are never checked.",
        ""
      ],
      "fr": [
        "Une validation rule vérifie les valeurs d’un record. Elle ne peut pas comparer des records entre eux.",
        "Un export donne des données brutes sans détection de doublons.",
        "Les duplicate rules vérifient les records à la création ou modification. Les records non modifiés ne sont jamais vérifiés.",
        ""
      ]
    }
  },
  {
    "id": "hard8-q40",
    "domain": "data-analytics",
    "lessonId": "lesson-06",
    "topicId": "data-quality",
    "type": "single",
    "question": {
      "en": "Users type country names in many forms (\"FR\", \"France\", \"france\"), which breaks reports by country. Which feature fixes this at the source on addresses?",
      "fr": "Les utilisateurs écrivent les pays de multiples façons (« FR », « France », « france »), ce qui casse les rapports par pays. Quelle fonctionnalité règle ça à la source sur les adresses ?"
    },
    "options": [
      {
        "en": "State and Country/Territory Picklists",
        "fr": "State and Country/Territory Picklists"
      },
      {
        "en": "A bucket field in each report",
        "fr": "Un bucket field dans chaque rapport"
      },
      {
        "en": "A matching rule on Billing Country",
        "fr": "Une matching rule sur Billing Country"
      },
      {
        "en": "A text formula field that copies the country",
        "fr": "Un champ formule texte qui copie le pays"
      }
    ],
    "answer": 0,
    "explanation": {
      "en": "State and Country/Territory Picklists replace free-text address fields with standard picklist values for states and countries.",
      "fr": "State and Country/Territory Picklists remplacent les champs texte des adresses par des valeurs standard de pays et d’états."
    },
    "distractorExplanations": {
      "en": [
        "",
        "Buckets regroup values inside one report. The stored data stays inconsistent.",
        "Matching rules compare records to find duplicates, not standardize values.",
        "Copying a messy value keeps it messy."
      ],
      "fr": [
        "",
        "Les buckets regroupent les valeurs dans un rapport. Les données restent incohérentes.",
        "Les matching rules comparent des records pour trouver des doublons, pas pour normaliser des valeurs.",
        "Copier une valeur désordonnée la garde désordonnée."
      ]
    }
  },
  {
    "id": "hard8-q41",
    "domain": "data-analytics",
    "lessonId": "lesson-07",
    "topicId": "report-types",
    "type": "single",
    "question": {
      "en": "An Opportunity report must show the name of the Account owner’s manager. The standard Opportunities report type does not offer this field. What should the admin do?",
      "fr": "Un rapport d’Opportunities doit afficher le nom du manager du propriétaire du compte. Le report type standard Opportunities ne propose pas ce champ. Que doit faire l’admin ?"
    },
    "options": [
      {
        "en": "Use a cross filter on Accounts",
        "fr": "Utiliser un cross filter sur les Accounts"
      },
      {
        "en": "A custom report type with a field added via lookup",
        "fr": "Un custom report type avec un champ ajouté via lookup"
      },
      {
        "en": "Change the report format to Joined",
        "fr": "Passer le rapport au format Joined"
      },
      {
        "en": "Add a bucket field on Account Owner",
        "fr": "Ajouter un bucket field sur Account Owner"
      }
    ],
    "answer": 1,
    "explanation": {
      "en": "Custom report types can add fields from objects reached through lookups, such as Account > Owner > Manager.",
      "fr": "Les custom report types peuvent ajouter des champs d’objets atteints par lookup, comme Account > Owner > Manager."
    },
    "distractorExplanations": {
      "en": [
        "Cross filters keep or exclude records. They do not add columns.",
        "",
        "A joined report adds blocks but each block keeps the fields of its report type.",
        "A bucket groups existing values. It cannot fetch another user’s name."
      ],
      "fr": [
        "Les cross filters gardent ou excluent des records. Ils n’ajoutent pas de colonnes.",
        "",
        "Un rapport joint ajoute des blocs mais chaque bloc garde les champs de son report type.",
        "Un bucket regroupe des valeurs existantes. Il ne peut pas aller chercher le nom d’un autre utilisateur."
      ]
    }
  },
  {
    "id": "hard8-q42",
    "domain": "data-analytics",
    "lessonId": "lesson-07",
    "topicId": "report-filters",
    "type": "single",
    "question": {
      "en": "A report must show, on each Opportunity row, the number of days between Created Date and Close Date, without creating a new field on the object. What should the admin use?",
      "fr": "Un rapport doit afficher, sur chaque ligne d’Opportunity, le nombre de jours entre Created Date et Close Date, sans créer de champ sur l’objet. Que doit utiliser l’admin ?"
    },
    "options": [
      {
        "en": "A formula field on Opportunity",
        "fr": "Un champ formule sur Opportunity"
      },
      {
        "en": "A bucket field on Close Date",
        "fr": "Un bucket field sur Close Date"
      },
      {
        "en": "A row-level formula",
        "fr": "Une row-level formula"
      },
      {
        "en": "A summary formula on the report",
        "fr": "Une summary formula dans le rapport"
      }
    ],
    "answer": 2,
    "explanation": {
      "en": "A row-level formula computes a value for each row inside one report, without changing the object. A report can have one.",
      "fr": "Une formule au niveau des lignes calcule une valeur pour chaque ligne d’un rapport, sans modifier l’objet. Un rapport peut en avoir une."
    },
    "distractorExplanations": {
      "en": [
        "It would work, but it creates a field on the object, which the requirement rules out.",
        "A bucket puts values into ranges. It does not subtract two dates.",
        "",
        "Summary formulas calculate on grouped totals, not on each row."
      ],
      "fr": [
        "Ça fonctionnerait, mais cela crée un champ sur l’objet, ce que l’énoncé exclut.",
        "Un bucket range des valeurs par tranches. Il ne soustrait pas deux dates.",
        "",
        "Les summary formulas calculent sur les totaux de regroupement, pas sur chaque ligne."
      ]
    }
  },
  {
    "id": "hard8-q43",
    "domain": "data-analytics",
    "lessonId": "lesson-07",
    "topicId": "dashboards",
    "type": "single",
    "question": {
      "en": "A dashboard must show how close the team is to its quarterly target of 1,000,000, with red, yellow and green ranges. Which component fits best?",
      "fr": "Un dashboard doit montrer où en est l’équipe par rapport à son objectif trimestriel de 1 000 000, avec des zones rouge, jaune et verte. Quel composant convient le mieux ?"
    },
    "options": [
      {
        "en": "A donut chart",
        "fr": "Un graphique en anneau"
      },
      {
        "en": "A table",
        "fr": "Un tableau"
      },
      {
        "en": "A stacked bar chart",
        "fr": "Un graphique en barres empilées"
      },
      {
        "en": "A gauge with breakpoints",
        "fr": "Une jauge avec des seuils"
      }
    ],
    "answer": 3,
    "explanation": {
      "en": "A gauge shows one value against a maximum, with breakpoints that color the low, middle and high ranges.",
      "fr": "Une jauge montre une valeur face à un maximum, avec des seuils qui colorent les zones basse, moyenne et haute."
    },
    "distractorExplanations": {
      "en": [
        "A donut shows the share of each part of a total, not progress toward a target.",
        "A table lists values without a visual target or colored ranges.",
        "Stacked bars compare groups. They do not show one value against a target range.",
        ""
      ],
      "fr": [
        "Un anneau montre la part de chaque élément d’un total, pas l’avancement vers un objectif.",
        "Un tableau liste des valeurs sans objectif visuel ni zones de couleur.",
        "Les barres empilées comparent des groupes. Elles ne montrent pas une valeur face à un objectif.",
        ""
      ]
    }
  },
  {
    "id": "hard8-q44",
    "domain": "data-analytics",
    "lessonId": "lesson-07",
    "topicId": "dashboards",
    "type": "single",
    "question": {
      "en": "Each Account page must show a chart of that Account’s Cases by Status. What should the admin add to the Lightning record page?",
      "fr": "Chaque page d’Account doit afficher un graphique des Cases de ce compte par Status. Que doit ajouter l’admin à la page Lightning ?"
    },
    "options": [
      {
        "en": "A Report Chart component, filtered by the Account ID of the record",
        "fr": "Un composant Report Chart filtré par l’ID du compte affiché"
      },
      {
        "en": "A Dashboard component showing the whole Cases dashboard",
        "fr": "Un composant Dashboard affichant tout le dashboard des Cases"
      },
      {
        "en": "A Cases related list with Status as a column",
        "fr": "Une liste associée Cases avec Status en colonne"
      },
      {
        "en": "A roll-up summary field counting Cases",
        "fr": "Un champ roll-up summary qui compte les Cases"
      }
    ],
    "answer": 0,
    "explanation": {
      "en": "The Report Chart component displays a report chart on a record page and can filter it by a field of the current record.",
      "fr": "Le composant Report Chart affiche le graphique d’un rapport sur une page et peut le filtrer par un champ du record affiché."
    },
    "distractorExplanations": {
      "en": [
        "",
        "A dashboard shows the same totals on every page. It is not filtered by the Account displayed.",
        "A related list shows rows, not a chart.",
        "Account to Case is a lookup, which does not support roll-ups, and a number is not a chart by Status."
      ],
      "fr": [
        "",
        "Un dashboard affiche les mêmes totaux sur chaque page. Il n’est pas filtré par le compte affiché.",
        "Une liste associée affiche des lignes, pas un graphique.",
        "Account vers Case est un lookup, sans roll-up possible, et un nombre n’est pas un graphique par Status."
      ]
    }
  },
  {
    "id": "hard8-q45",
    "domain": "data-analytics",
    "lessonId": "lesson-06",
    "topicId": "export-backup",
    "type": "multiple",
    "question": {
      "en": "A user deletes an Account by mistake. Which two statements are true? Choose 2.",
      "fr": "Un utilisateur supprime un Account par erreur. Quelles deux affirmations sont vraies ? Choisis 2."
    },
    "options": [
      {
        "en": "The Account can be restored for 90 days",
        "fr": "L’Account peut être restauré pendant 90 jours"
      },
      {
        "en": "Restoring the Account also restores its Contacts and Opportunities deleted with it",
        "fr": "Restaurer l’Account restaure aussi ses Contacts et Opportunities supprimés avec lui"
      },
      {
        "en": "Its related Contacts stay active while the Account is in the Recycle Bin",
        "fr": "Ses Contacts liés restent actifs pendant que l’Account est dans la corbeille"
      },
      {
        "en": "The Account stays in the Recycle Bin for 15 days",
        "fr": "L’Account reste 15 jours dans la corbeille"
      },
      {
        "en": "Any user can restore records deleted by other users",
        "fr": "Tout utilisateur peut restaurer les records supprimés par les autres"
      }
    ],
    "answer": [
      1,
      3
    ],
    "explanation": {
      "en": "Deleted records stay 15 days in the Recycle Bin. Restoring a parent restores the child records that were deleted with it.",
      "fr": "Les records supprimés restent 15 jours dans la corbeille. Restaurer un parent restaure les enfants supprimés avec lui."
    },
    "distractorExplanations": {
      "en": [
        "Records stay 15 days in the Recycle Bin.",
        "",
        "Deleting an Account deletes its Contacts, Opportunities and other dependent records too.",
        "",
        "Users see their own deleted items. Administrators can see and restore everyone’s."
      ],
      "fr": [
        "Les records restent 15 jours dans la corbeille.",
        "",
        "Supprimer un Account supprime aussi ses Contacts, Opportunities et autres records dépendants.",
        "",
        "Les utilisateurs voient leurs propres suppressions. Les administrateurs voient et restaurent celles de tous."
      ]
    }
  },
  {
    "id": "hard8-q46",
    "domain": "data-analytics",
    "lessonId": "lesson-07",
    "topicId": "analytics-limits",
    "type": "single",
    "question": {
      "en": "A report returns 8,000 rows but the Lightning report view shows only part of them. A manager needs all rows to work in a spreadsheet. What should the admin advise?",
      "fr": "Un rapport renvoie 8 000 lignes mais la vue Lightning n’en affiche qu’une partie. Un manager a besoin de toutes les lignes dans un tableur. Que doit conseiller l’admin ?"
    },
    "options": [
      {
        "en": "Add the report to a dashboard table",
        "fr": "Ajouter le rapport à un tableau de dashboard"
      },
      {
        "en": "Export the report: the export includes all rows",
        "fr": "Exporter le rapport : l’export contient toutes les lignes"
      },
      {
        "en": "Switch the report to the Matrix format",
        "fr": "Passer le rapport au format Matrix"
      },
      {
        "en": "Ask Salesforce to raise the display limit",
        "fr": "Demander à Salesforce d’augmenter la limite d’affichage"
      }
    ],
    "answer": 1,
    "explanation": {
      "en": "The Lightning report run page shows up to 2,000 rows. Exporting returns the full result set.",
      "fr": "La page d’exécution d’un rapport Lightning affiche jusqu’à 2 000 lignes. L’export renvoie le résultat complet."
    },
    "distractorExplanations": {
      "en": [
        "Dashboard tables show even fewer rows than the report view.",
        "",
        "Changing the format regroups rows but the screen still displays a limited number of rows.",
        "The display limit of 2,000 rows is fixed. Export is the supported way to get every row."
      ],
      "fr": [
        "Les tableaux de dashboard montrent encore moins de lignes que le rapport.",
        "",
        "Changer de format regroupe les lignes mais l’écran affiche toujours un nombre limité de lignes.",
        "La limite d’affichage de 2 000 lignes est fixe. L’export est la voie prévue pour obtenir toutes les lignes."
      ]
    }
  },
  {
    "id": "hard8-q47",
    "domain": "automation",
    "lessonId": "lesson-08",
    "topicId": "flow-builder",
    "type": "single",
    "question": {
      "en": "A flow must update a field on about 500 Contacts of an Account. Which design follows best practice?",
      "fr": "Un flow doit mettre à jour un champ sur environ 500 Contacts d’un Account. Quelle conception suit les bonnes pratiques ?"
    },
    "options": [
      {
        "en": "Create one flow per Contact with a schedule",
        "fr": "Créer un flow par Contact avec un planning"
      },
      {
        "en": "Put a Get Records inside the loop to fetch each Contact again",
        "fr": "Mettre un Get Records dans la Loop pour relire chaque Contact"
      },
      {
        "en": "Loop, collect the Contacts, then one Update Records after it",
        "fr": "Loop, collection des Contacts, puis un Update Records après"
      },
      {
        "en": "Put an Update Records element inside the loop for each Contact",
        "fr": "Mettre un Update Records dans la Loop pour chaque Contact"
      }
    ],
    "answer": 2,
    "explanation": {
      "en": "Data elements belong outside loops: collect changes in a collection variable and save them with one Update Records.",
      "fr": "Les éléments de données se placent hors des boucles : on collecte les changements dans une collection et on les enregistre avec un seul Update Records."
    },
    "distractorExplanations": {
      "en": [
        "This multiplies flows to maintain for a need that one flow covers.",
        "A query per iteration wastes SOQL queries and can hit the limit of 100 per transaction.",
        "",
        "One update per Contact uses one DML statement each, which quickly hits governor limits."
      ],
      "fr": [
        "Cela multiplie les flows à maintenir pour un besoin qu’un seul flow couvre.",
        "Une requête par tour gaspille les requêtes SOQL et peut atteindre la limite de 100 par transaction.",
        "",
        "Une mise à jour par Contact consomme une instruction DML à chaque fois et atteint vite les limites."
      ]
    }
  },
  {
    "id": "hard8-q48",
    "domain": "automation",
    "lessonId": "lesson-08",
    "topicId": "record-triggered-flow",
    "type": "single",
    "question": {
      "en": "A record-triggered flow on Opportunity must notify Finance only when the Amount increases by more than 20% compared with its value before the edit. What lets the flow compare the two values?",
      "fr": "Un record-triggered flow sur Opportunity doit prévenir la finance seulement si l’Amount augmente de plus de 20 % par rapport à sa valeur avant la modification. Qu’est-ce qui permet de comparer les deux valeurs ?"
    },
    "options": [
      {
        "en": "A scheduled path set to 0 days",
        "fr": "Un scheduled path à 0 jour"
      },
      {
        "en": "A Get Records on Opportunity before the Decision",
        "fr": "Un Get Records sur Opportunity avant la Decision"
      },
      {
        "en": "Field History Tracking on Amount",
        "fr": "Field History Tracking sur Amount"
      },
      {
        "en": "The $Record__Prior global variable",
        "fr": "La variable globale $Record__Prior"
      }
    ],
    "answer": 3,
    "explanation": {
      "en": "In record-triggered flows on update, $Record__Prior holds the field values as they were before the change.",
      "fr": "Dans un record-triggered flow sur mise à jour, $Record__Prior contient les valeurs des champs avant le changement."
    },
    "distractorExplanations": {
      "en": [
        "A scheduled path delays actions. It does not give access to the previous value.",
        "By the time the flow runs, a query returns the new values, not the old ones.",
        "The history is stored after the save and is not the simple way for a flow to read the previous value.",
        ""
      ],
      "fr": [
        "Un scheduled path retarde des actions. Il ne donne pas accès à l’ancienne valeur.",
        "Quand le flow s’exécute, une requête renvoie les nouvelles valeurs, pas les anciennes.",
        "L’historique est stocké après l’enregistrement et n’est pas le moyen simple pour un flow de lire l’ancienne valeur.",
        ""
      ]
    }
  },
  {
    "id": "hard8-q49",
    "domain": "automation",
    "lessonId": "lesson-08",
    "topicId": "record-triggered-flow",
    "type": "single",
    "question": {
      "en": "Whenever a Case is deleted, a log record with its number and owner must be created, without code. Which trigger should the record-triggered flow use?",
      "fr": "Chaque fois qu’un Case est supprimé, un record de journal avec son numéro et son propriétaire doit être créé, sans code. Quel déclencheur doit utiliser le record-triggered flow ?"
    },
    "options": [
      {
        "en": "A record is deleted",
        "fr": "Un record est supprimé (A record is deleted)"
      },
      {
        "en": "An after-save flow on Case creation",
        "fr": "Un flow after-save à la création du Case"
      },
      {
        "en": "A record is updated, with the condition IsDeleted = true",
        "fr": "Un record est mis à jour, avec la condition IsDeleted = true"
      },
      {
        "en": "A schedule-triggered flow reading the Recycle Bin daily",
        "fr": "Un schedule-triggered flow qui lit la corbeille chaque jour"
      }
    ],
    "answer": 0,
    "explanation": {
      "en": "Record-triggered flows can run when a record is deleted. They run before the deletion, so the record’s values are still available.",
      "fr": "Les record-triggered flows peuvent s’exécuter à la suppression d’un record. Ils tournent avant la suppression : les valeurs sont encore disponibles."
    },
    "distractorExplanations": {
      "en": [
        "",
        "The creation trigger runs once at creation, not at deletion.",
        "Deletion is not an update. The update trigger does not fire when a record is deleted.",
        "Flows cannot query the Recycle Bin, and a daily run would miss the timing."
      ],
      "fr": [
        "",
        "Le déclencheur de création s’exécute à la création, pas à la suppression.",
        "Une suppression n’est pas une mise à jour. Le déclencheur de mise à jour ne s’exécute pas.",
        "Les flows ne lisent pas la corbeille, et un passage quotidien manquerait le moment."
      ]
    }
  },
  {
    "id": "hard8-q50",
    "domain": "automation",
    "lessonId": "lesson-08",
    "topicId": "screen-scheduled-flow",
    "type": "single",
    "question": {
      "en": "An external warehouse system publishes a \"Shipment Delivered\" platform event. Salesforce must update the related Order as soon as each event arrives, without code. Which flow type fits?",
      "fr": "Un système d’entrepôt externe publie un platform event « Shipment Delivered ». Salesforce doit mettre à jour la commande liée dès l’arrivée de chaque événement, sans code. Quel type de flow convient ?"
    },
    "options": [
      {
        "en": "A record-triggered flow on Order",
        "fr": "Un record-triggered flow sur Order"
      },
      {
        "en": "A platform event-triggered flow",
        "fr": "Un platform event-triggered flow"
      },
      {
        "en": "A schedule-triggered flow every 15 minutes",
        "fr": "Un schedule-triggered flow toutes les 15 minutes"
      },
      {
        "en": "A screen flow",
        "fr": "Un screen flow"
      }
    ],
    "answer": 1,
    "explanation": {
      "en": "Platform event-triggered flows start when a platform event message is received and can update records from its data.",
      "fr": "Les platform event-triggered flows démarrent à la réception d’un message de platform event et peuvent mettre à jour des records avec ses données."
    },
    "distractorExplanations": {
      "en": [
        "It runs when an Order is saved, not when an event is received.",
        "",
        "The smallest frequency is daily, and polling would not react as each event arrives.",
        "Screen flows need a user. Here nobody is involved."
      ],
      "fr": [
        "Il s’exécute quand une commande est enregistrée, pas à la réception d’un événement.",
        "",
        "La fréquence minimale est quotidienne, et un passage régulier ne réagirait pas à chaque événement.",
        "Les screen flows ont besoin d’un utilisateur. Ici personne n’intervient."
      ]
    }
  },
  {
    "id": "hard8-q51",
    "domain": "automation",
    "lessonId": "lesson-08",
    "topicId": "approvals",
    "type": "single",
    "question": {
      "en": "A contract over 500,000 needs approval from three named Finance directors, and all three must approve before the next step. How should the approval step be configured?",
      "fr": "Un contrat de plus de 500 000 doit être approuvé par trois directeurs financiers désignés, et les trois doivent approuver avant l’étape suivante. Comment configurer l’étape d’approbation ?"
    },
    "options": [
      {
        "en": "Use the submitter’s manager as approver",
        "fr": "Utiliser le manager de la personne qui soumet comme approbateur"
      },
      {
        "en": "Add the three approvers and accept the first response",
        "fr": "Ajouter les trois approbateurs et accepter la première réponse"
      },
      {
        "en": "Add the three approvers to the step and require unanimous approval",
        "fr": "Ajouter les trois approbateurs à l’étape et exiger une approbation unanime"
      },
      {
        "en": "Assign the step to a queue containing the three directors",
        "fr": "Attribuer l’étape à une file contenant les trois directeurs"
      }
    ],
    "answer": 2,
    "explanation": {
      "en": "An approval step with several approvers can require unanimous approval or accept the first response.",
      "fr": "Une étape avec plusieurs approbateurs peut exiger l’unanimité ou accepter la première réponse."
    },
    "distractorExplanations": {
      "en": [
        "That routes to one person who may not be one of the three directors.",
        "First response lets one director decide alone, which breaks the requirement.",
        "",
        "With a queue, one member’s approval or rejection is enough."
      ],
      "fr": [
        "Cela envoie à une seule personne, qui peut ne pas être l’un des trois directeurs.",
        "La première réponse laisse un seul directeur décider, ce qui ne respecte pas l’exigence.",
        "",
        "Avec une file, l’approbation ou le rejet d’un seul membre suffit."
      ]
    }
  },
  {
    "id": "hard8-q52",
    "domain": "automation",
    "lessonId": "lesson-08",
    "topicId": "automation-governance",
    "type": "multiple",
    "question": {
      "en": "The admin must change an active record-triggered flow. Which two statements are true? Choose 2.",
      "fr": "L’admin doit modifier un record-triggered flow actif. Quelles deux affirmations sont vraies ? Choisis 2."
    },
    "options": [
      {
        "en": "Changes are saved as a new version, which must be activated to take effect",
        "fr": "Les changements sont enregistrés comme nouvelle version, à activer pour prendre effet"
      },
      {
        "en": "Two versions can run side by side to compare their results",
        "fr": "Deux versions peuvent tourner en parallèle pour comparer leurs résultats"
      },
      {
        "en": "Only one version of a flow can be active at a time",
        "fr": "Une seule version d’un flow peut être active à la fois"
      },
      {
        "en": "Edits to the active version apply immediately to running interviews",
        "fr": "Les modifications de la version active s’appliquent tout de suite aux exécutions en cours"
      },
      {
        "en": "The previous version is deleted when the new one is activated",
        "fr": "La version précédente est supprimée quand la nouvelle est activée"
      }
    ],
    "answer": [
      0,
      2
    ],
    "explanation": {
      "en": "Flows are versioned: the admin saves changes as a new version and activates it, which deactivates the previous one. Older versions stay available.",
      "fr": "Les flows sont versionnés : l’admin enregistre une nouvelle version et l’active, ce qui désactive la précédente. Les anciennes versions restent disponibles."
    },
    "distractorExplanations": {
      "en": [
        "",
        "Activating a version deactivates the previous one.",
        "",
        "The active version is not edited in place. Changes go into a new version.",
        "Older versions are kept, so the admin can reactivate one if needed."
      ],
      "fr": [
        "",
        "Activer une version désactive la précédente.",
        "",
        "La version active n’est pas modifiée en place. Les changements vont dans une nouvelle version.",
        "Les anciennes versions sont conservées : l’admin peut en réactiver une si besoin."
      ]
    }
  },
  {
    "id": "hard8-q53",
    "domain": "automation",
    "lessonId": "lesson-08",
    "topicId": "flow-builder",
    "type": "single",
    "question": {
      "en": "Three different flows must calculate the same discount with the same 12 steps. The admin wants to maintain this logic in one place. What should the admin build?",
      "fr": "Trois flows différents doivent calculer la même remise avec les mêmes 12 étapes. L’admin veut maintenir cette logique à un seul endroit. Que doit-il construire ?"
    },
    "options": [
      {
        "en": "A screen flow launched from each flow",
        "fr": "Un screen flow lancé depuis chaque flow"
      },
      {
        "en": "A formula field holding the whole logic",
        "fr": "Un champ formule qui contient toute la logique"
      },
      {
        "en": "A copy of the 12 steps in each flow",
        "fr": "Une copie des 12 étapes dans chaque flow"
      },
      {
        "en": "One autolaunched flow used as a subflow",
        "fr": "Un autolaunched flow utilisé en subflow"
      }
    ],
    "answer": 3,
    "explanation": {
      "en": "Subflows let a flow call another flow and pass variables, so shared logic is maintained once.",
      "fr": "Les subflows permettent à un flow d’en appeler un autre en passant des variables : la logique commune n’est maintenue qu’une fois."
    },
    "distractorExplanations": {
      "en": [
        "A screen flow needs a user, while two of the calling flows may run in the background.",
        "A formula can compute a value but cannot hold 12 steps with record lookups.",
        "Three copies must each be changed whenever the rule changes.",
        ""
      ],
      "fr": [
        "Un screen flow exige un utilisateur, alors que certains flows appelants tournent en arrière-plan.",
        "Une formule calcule une valeur mais ne peut pas contenir 12 étapes avec des lectures de records.",
        "Trois copies doivent être modifiées chaque fois que la règle change.",
        ""
      ]
    }
  },
  {
    "id": "hard8-q54",
    "domain": "automation",
    "lessonId": "lesson-08",
    "topicId": "record-triggered-flow",
    "type": "single",
    "question": {
      "en": "After an Opportunity is saved, a record-triggered flow must send its data to an external ERP through an HTTP callout. How should the flow be built?",
      "fr": "Après l’enregistrement d’une Opportunity, un record-triggered flow doit envoyer ses données à un ERP externe par un appel HTTP. Comment construire le flow ?"
    },
    "options": [
      {
        "en": "Put the callout on a Run Asynchronously path of the after-save flow",
        "fr": "Placer l’appel sur un chemin Run Asynchronously du flow after-save"
      },
      {
        "en": "Put the callout on the immediate path of the after-save flow",
        "fr": "Placer l’appel sur le chemin immédiat du flow after-save"
      },
      {
        "en": "Put the callout in a before-save flow",
        "fr": "Placer l’appel dans un flow before-save"
      },
      {
        "en": "Use a screen flow launched by the rep",
        "fr": "Utiliser un screen flow lancé par le commercial"
      }
    ],
    "answer": 0,
    "explanation": {
      "en": "External callouts from a record-triggered flow must run on an asynchronous path, after the record is committed.",
      "fr": "Les appels externes depuis un record-triggered flow doivent s’exécuter sur un chemin asynchrone, après l’enregistrement validé."
    },
    "distractorExplanations": {
      "en": [
        "",
        "Callouts are not allowed while the save transaction is still open.",
        "Before-save flows can only update the triggering record. They cannot make callouts.",
        "This relies on reps remembering to launch it after every save."
      ],
      "fr": [
        "",
        "Les appels externes ne sont pas permis pendant que la transaction d’enregistrement est ouverte.",
        "Les flows before-save ne peuvent que modifier le record déclencheur. Ils ne font pas d’appels.",
        "Cela dépend du commercial qui doit penser à le lancer après chaque enregistrement."
      ]
    }
  },
  {
    "id": "hard8-q55",
    "domain": "automation",
    "lessonId": "lesson-08",
    "topicId": "automation-governance",
    "type": "single",
    "question": {
      "en": "The admin wants to see every record-triggered flow that runs on Opportunity, grouped by trigger and in execution order. Which tool shows this?",
      "fr": "L’admin veut voir tous les record-triggered flows qui s’exécutent sur Opportunity, regroupés par déclencheur et dans l’ordre d’exécution. Quel outil le montre ?"
    },
    "options": [
      {
        "en": "The Paused and Failed Flow Interviews page",
        "fr": "La page Paused and Failed Flow Interviews"
      },
      {
        "en": "Flow Trigger Explorer",
        "fr": "Flow Trigger Explorer"
      },
      {
        "en": "Setup Audit Trail",
        "fr": "Setup Audit Trail"
      },
      {
        "en": "Migrate to Flow",
        "fr": "Migrate to Flow"
      }
    ],
    "answer": 1,
    "explanation": {
      "en": "Flow Trigger Explorer lists the record-triggered flows of an object by trigger (create, update, delete) and shows their trigger order.",
      "fr": "Flow Trigger Explorer liste les record-triggered flows d’un objet par déclencheur (création, mise à jour, suppression) et montre leur ordre."
    },
    "distractorExplanations": {
      "en": [
        "It lists interviews that stopped, not the flows configured on Opportunity.",
        "",
        "It lists who changed what in Setup, not the flows running on an object.",
        "This tool converts workflow rules and processes into flows."
      ],
      "fr": [
        "Elle liste les exécutions arrêtées, pas les flows configurés sur Opportunity.",
        "",
        "Il liste qui a changé quoi dans Setup, pas les flows qui tournent sur un objet.",
        "Cet outil convertit workflow rules et processus en flows."
      ]
    }
  },
  {
    "id": "hard8-q56",
    "domain": "agentforce",
    "lessonId": "lesson-09",
    "topicId": "agentforce-overview",
    "type": "multiple",
    "question": {
      "en": "Customers must chat on the company website with an AI agent that answers order questions and can hand off to a human. Which two items are needed? Choose 2.",
      "fr": "Les clients doivent discuter sur le site de l’entreprise avec un agent IA qui répond aux questions de commande et peut passer la main à un humain. Quels deux éléments sont nécessaires ? Choisis 2."
    },
    "options": [
      {
        "en": "A Messaging for In-App and Web deployment on the website",
        "fr": "Un déploiement Messaging for In-App and Web sur le site"
      },
      {
        "en": "A Chatter public group",
        "fr": "Un groupe Chatter public"
      },
      {
        "en": "An Agentforce Service Agent",
        "fr": "Un Agentforce Service Agent"
      },
      {
        "en": "An Agentforce Employee agent",
        "fr": "Un agent Agentforce Employee"
      },
      {
        "en": "A Web-to-Case form",
        "fr": "Un formulaire Web-to-Case"
      }
    ],
    "answer": [
      0,
      2
    ],
    "explanation": {
      "en": "A Service Agent handles customer conversations; the Messaging for In-App and Web channel puts it on the website and supports escalation to a human.",
      "fr": "Un Service Agent gère les conversations client ; le canal Messaging for In-App and Web le place sur le site et permet le passage à un humain."
    },
    "distractorExplanations": {
      "en": [
        "",
        "Chatter is for internal collaboration and is not a customer chat channel.",
        "",
        "Employee agents serve internal users inside Salesforce, not customers on a website.",
        "Web-to-Case creates Cases from a form. It offers no conversation with an agent."
      ],
      "fr": [
        "",
        "Chatter sert à la collaboration interne, pas à la discussion avec les clients.",
        "",
        "Les agents Employee servent des utilisateurs internes dans Salesforce, pas des clients sur un site.",
        "Web-to-Case crée des Cases depuis un formulaire. Il n’offre pas de conversation avec un agent."
      ]
    }
  },
  {
    "id": "hard8-q57",
    "domain": "agentforce",
    "lessonId": "lesson-09",
    "topicId": "agent-builder",
    "type": "single",
    "question": {
      "en": "In testing, questions about invoices are often handled by the \"Order Status\" topic instead of the \"Billing\" topic. What should the admin improve first?",
      "fr": "En test, les questions de factures sont souvent traitées par le topic « Order Status » au lieu du topic « Billing ». Que doit améliorer l’admin en premier ?"
    },
    "options": [
      {
        "en": "The number of actions in the Billing topic",
        "fr": "Le nombre d’actions du topic Billing"
      },
      {
        "en": "The agent user’s permission sets",
        "fr": "Les permission sets de l’agent user"
      },
      {
        "en": "Both topics’ descriptions and scope",
        "fr": "Les descriptions et le scope des deux topics"
      },
      {
        "en": "The welcome message of the agent",
        "fr": "Le message d’accueil de l’agent"
      }
    ],
    "answer": 2,
    "explanation": {
      "en": "The reasoning engine picks a topic from its classification description and scope, so clear, distinct descriptions route requests correctly.",
      "fr": "Le moteur de raisonnement choisit un topic d’après sa description de classification et son périmètre : des descriptions claires et distinctes routent correctement."
    },
    "distractorExplanations": {
      "en": [
        "Actions run after a topic is chosen. They do not decide which topic is chosen.",
        "Permissions control data access, not how requests are classified.",
        "",
        "The welcome message is shown at the start. It has no effect on topic selection."
      ],
      "fr": [
        "Les actions s’exécutent après le choix du topic. Elles ne décident pas du topic choisi.",
        "Les permissions contrôlent l’accès aux données, pas la classification des demandes.",
        "",
        "Le message d’accueil s’affiche au début. Il n’a aucun effet sur le choix du topic."
      ]
    }
  },
  {
    "id": "hard8-q58",
    "domain": "agentforce",
    "lessonId": "lesson-09",
    "topicId": "trust-layer",
    "type": "single",
    "question": {
      "en": "Compliance wants to review past generative AI prompts, responses and their toxicity scores. Where is this information stored?",
      "fr": "La conformité veut revoir les prompts, réponses d’IA générative et leurs scores de toxicité passés. Où ces informations sont-elles stockées ?"
    },
    "options": [
      {
        "en": "In Setup Audit Trail",
        "fr": "Dans Setup Audit Trail"
      },
      {
        "en": "In the LLM provider’s logs",
        "fr": "Dans les journaux du fournisseur de LLM"
      },
      {
        "en": "In Field History Tracking of the record",
        "fr": "Dans le Field History Tracking du record"
      },
      {
        "en": "In the AI audit and feedback data",
        "fr": "Dans les données d’audit et de feedback IA"
      }
    ],
    "answer": 3,
    "explanation": {
      "en": "When enabled, the Einstein Trust Layer stores audit and feedback data, including prompts, responses and toxicity scores, in Data Cloud for review.",
      "fr": "Une fois activé, l’Einstein Trust Layer stocke les données d’audit et de feedback, dont prompts, réponses et scores de toxicité, dans Data Cloud."
    },
    "distractorExplanations": {
      "en": [
        "Setup Audit Trail records configuration changes, not AI prompts and responses.",
        "Zero data retention means the provider does not keep the prompts and responses.",
        "Field history tracks field changes on records, not AI interactions.",
        ""
      ],
      "fr": [
        "Setup Audit Trail enregistre les changements de configuration, pas les prompts et réponses d’IA.",
        "La rétention zéro signifie que le fournisseur ne garde ni prompts ni réponses.",
        "L’historique des champs suit les changements de champs, pas les échanges avec l’IA.",
        ""
      ]
    }
  },
  {
    "id": "hard8-q59",
    "domain": "agentforce",
    "lessonId": "lesson-09",
    "topicId": "prompt-builder",
    "type": "single",
    "question": {
      "en": "A Field Generation prompt template is active on Account, but sales reps do not see the option to generate the field. Administrators do. What is the most likely cause?",
      "fr": "Un prompt template Field Generation est actif sur Account, mais les commerciaux ne voient pas l’option pour générer le champ. Les administrateurs, si. Quelle est la cause la plus probable ?"
    },
    "options": [
      {
        "en": "The reps lack the Prompt Template User permission set",
        "fr": "Les commerciaux n’ont pas le permission set Prompt Template User"
      },
      {
        "en": "The reps need the System Administrator profile",
        "fr": "Les commerciaux ont besoin du profil System Administrator"
      },
      {
        "en": "Field Generation templates only work for administrators",
        "fr": "Les templates Field Generation ne fonctionnent que pour les administrateurs"
      },
      {
        "en": "The template must be published on AppExchange",
        "fr": "Le template doit être publié sur AppExchange"
      }
    ],
    "answer": 0,
    "explanation": {
      "en": "Running prompt templates requires the Prompt Template User permission set (or an equivalent permission), in addition to access to the record and field.",
      "fr": "Exécuter des prompt templates exige le permission set Prompt Template User (ou une permission équivalente), en plus de l’accès au record et au champ."
    },
    "distractorExplanations": {
      "en": [
        "",
        "Far too broad: a permission set for prompt templates is enough.",
        "They are meant for business users who have the right permission.",
        "Templates are built and used inside the org. No publication is needed."
      ],
      "fr": [
        "",
        "Bien trop large : un permission set pour les prompt templates suffit.",
        "Ils sont faits pour les utilisateurs métier qui ont la bonne permission.",
        "Les templates se créent et s’utilisent dans l’org. Aucune publication n’est nécessaire."
      ]
    }
  },
  {
    "id": "hard8-q60",
    "domain": "agentforce",
    "lessonId": "lesson-09",
    "topicId": "agentforce-governance",
    "type": "single",
    "question": {
      "en": "A customer service agent can look up Cases but answers \"I cannot find that order\" although the Order exists. Its topic includes an action that reads Orders. What should the admin check first?",
      "fr": "Un agent de service client sait lire les Cases mais répond « je ne trouve pas cette commande » alors que l’Order existe. Son topic contient une action qui lit les Orders. Que doit vérifier l’admin en premier ?"
    },
    "options": [
      {
        "en": "That the Einstein Trust Layer masks Order numbers",
        "fr": "Que l’Einstein Trust Layer masque les numéros de commande"
      },
      {
        "en": "That the agent user has read access to Order and its fields",
        "fr": "Que l’agent user a la lecture sur Order et ses champs"
      },
      {
        "en": "That the agent has a welcome message mentioning orders",
        "fr": "Que l’agent a un message d’accueil qui parle de commandes"
      },
      {
        "en": "That the customer has a Salesforce license",
        "fr": "Que le client a une licence Salesforce"
      }
    ],
    "answer": 1,
    "explanation": {
      "en": "Agent actions run with the agent user’s permissions: without object and field access to Order, the action returns nothing.",
      "fr": "Les actions d’un agent tournent avec les permissions de l’agent user : sans accès à l’objet et aux champs Order, l’action ne renvoie rien."
    },
    "distractorExplanations": {
      "en": [
        "Masking hides values sent to the LLM. It does not make records unfindable.",
        "",
        "The welcome message does not give access to any data.",
        "Customers talk to the agent through a channel. The data is read with the agent user’s access."
      ],
      "fr": [
        "Le masquage cache des valeurs envoyées au LLM. Il ne rend pas les records introuvables.",
        "",
        "Le message d’accueil ne donne accès à aucune donnée.",
        "Les clients parlent à l’agent via un canal. Les données sont lues avec l’accès de l’agent user."
      ]
    }
  },
  {
    "id": "hard9-q01",
    "domain": "config",
    "lessonId": "lesson-02",
    "topicId": "company-settings",
    "type": "single",
    "question": {
      "en": "Escalation rules use the \"Support Hours\" business hours. Cases escalate on December 25 although the office is closed. What should the admin do?",
      "fr": "Les règles d’escalade utilisent les heures ouvrées « Support Hours ». Des Cases sont escaladés le 25 décembre alors que le bureau est fermé. Que doit faire l’admin ?"
    },
    "options": [
      {
        "en": "Create a holiday for December 25 and associate it with the Support Hours business hours",
        "fr": "Créer un jour férié le 25 décembre et l’associer aux heures ouvrées Support Hours"
      },
      {
        "en": "Set the default time zone of the org to a region where December 25 is a working day",
        "fr": "Mettre le fuseau horaire de l’org dans une région où le 25 décembre est travaillé"
      },
      {
        "en": "Deactivate the escalation rule every December 24",
        "fr": "Désactiver la règle d’escalade chaque 24 décembre"
      },
      {
        "en": "Remove December 25 from the fiscal year",
        "fr": "Retirer le 25 décembre de l’exercice fiscal"
      }
    ],
    "answer": 0,
    "explanation": {
      "en": "Holidays are linked to business hours. Escalation timers that use those business hours skip the holiday.",
      "fr": "Les jours fériés se rattachent aux heures ouvrées. Les escalades qui utilisent ces heures ouvrées sautent le jour férié."
    },
    "distractorExplanations": {
      "en": [
        "",
        "Time zones shift hours. They do not mark a day as closed.",
        "A manual yearly step is easy to forget, and Cases created that day would never escalate.",
        "The fiscal year defines reporting periods. It has no effect on escalation timing."
      ],
      "fr": [
        "",
        "Les fuseaux décalent les heures. Ils ne marquent pas un jour comme fermé.",
        "Une étape manuelle annuelle s’oublie facilement, et les Cases créés ce jour-là ne s’escaladeraient jamais.",
        "L’exercice fiscal définit des périodes de reporting. Il n’agit pas sur le calcul des escalades."
      ]
    }
  },
  {
    "id": "hard9-q02",
    "domain": "config",
    "lessonId": "lesson-02",
    "topicId": "licenses",
    "type": "multiple",
    "question": {
      "en": "Warehouse staff will use a custom Shipment__c app and read Accounts and Contacts, nothing else. The company wants the lowest-cost license. Which two statements are true? Choose 2.",
      "fr": "Le personnel d’entrepôt utilisera une app personnalisée Shipment__c et lira les Accounts et Contacts, rien d’autre. L’entreprise veut la licence la moins chère. Quelles deux affirmations sont vraies ? Choisis 2."
    },
    "options": [
      {
        "en": "Only a full Sales Cloud license gives access to custom objects",
        "fr": "Seule une licence Sales Cloud complète donne accès aux objets personnalisés"
      },
      {
        "en": "A Salesforce Platform license covers custom apps plus Accounts and Contacts",
        "fr": "Une licence Salesforce Platform couvre les apps personnalisées plus Accounts et Contacts"
      },
      {
        "en": "Platform license users cannot work with Opportunities or Leads",
        "fr": "Les utilisateurs Platform ne peuvent pas travailler sur les Opportunities ni les Leads"
      },
      {
        "en": "A Customer Community license is meant for these employees",
        "fr": "Une licence Customer Community est prévue pour ces employés"
      },
      {
        "en": "A Chatter Free license is enough to use the Shipment__c app",
        "fr": "Une licence Chatter Free suffit pour utiliser l’app Shipment__c"
      }
    ],
    "answer": [
      1,
      2
    ],
    "explanation": {
      "en": "Salesforce Platform licenses cover custom apps and core objects like Accounts and Contacts, but not CRM objects such as Opportunities, Leads or Campaigns.",
      "fr": "Les licences Salesforce Platform couvrent les apps personnalisées et des objets de base comme Accounts et Contacts, mais pas des objets CRM comme Opportunities, Leads ou Campaigns."
    },
    "distractorExplanations": {
      "en": [
        "Platform licenses give full access to custom objects at a lower cost.",
        "",
        "",
        "Community licenses are for external users on an Experience Cloud site, not employees.",
        "Chatter Free users can collaborate in Chatter but cannot access CRM or custom object records."
      ],
      "fr": [
        "Les licences Platform donnent un accès complet aux objets personnalisés pour moins cher.",
        "",
        "",
        "Les licences Community sont pour des utilisateurs externes sur un site Experience Cloud, pas des employés.",
        "Les utilisateurs Chatter Free collaborent dans Chatter mais n’accèdent pas aux records CRM ni personnalisés."
      ]
    }
  },
  {
    "id": "hard9-q03",
    "domain": "config",
    "lessonId": "lesson-02",
    "topicId": "profiles-permissions",
    "type": "single",
    "question": {
      "en": "A consultant needs the \"Manage Price Books\" permission set for two weeks only. The admin does not want to rely on remembering to remove it. What should the admin do?",
      "fr": "Un consultant a besoin du permission set « Manage Price Books » pendant deux semaines seulement. L’admin ne veut pas dépendre de sa mémoire pour le retirer. Que faire ?"
    },
    "options": [
      {
        "en": "Create a temporary profile and switch back later",
        "fr": "Créer un profil temporaire puis revenir en arrière plus tard"
      },
      {
        "en": "Assign the permission set with an expiration date",
        "fr": "Attribuer le permission set avec une date d’expiration"
      },
      {
        "en": "Set login hours on the consultant’s profile",
        "fr": "Définir des heures de connexion sur le profil du consultant"
      },
      {
        "en": "Freeze the consultant after two weeks",
        "fr": "Geler le consultant au bout de deux semaines"
      }
    ],
    "answer": 1,
    "explanation": {
      "en": "Permission set and permission set group assignments can have an expiration date, after which the access is removed automatically.",
      "fr": "Les attributions de permission sets et de groupes peuvent avoir une date d’expiration, après laquelle l’accès est retiré automatiquement."
    },
    "distractorExplanations": {
      "en": [
        "Switching back is still a manual step to remember, and creates a profile to maintain.",
        "",
        "Login hours limit times of day, not the end date of one permission.",
        "Freezing blocks all logins, while only the extra permission should end."
      ],
      "fr": [
        "Le retour reste une étape manuelle à ne pas oublier, et crée un profil à maintenir.",
        "",
        "Les heures de connexion limitent des horaires, pas la date de fin d’une permission.",
        "Le gel bloque toute connexion, alors que seule la permission supplémentaire doit cesser."
      ]
    }
  },
  {
    "id": "hard9-q04",
    "domain": "config",
    "lessonId": "lesson-02",
    "topicId": "security-layers",
    "type": "single",
    "question": {
      "en": "Invoice__c has a Public Read Only OWD. Contractors must see only invoices of their own region, while employees keep seeing all invoices. Which feature fits?",
      "fr": "Invoice__c a un OWD Public Read Only. Les prestataires ne doivent voir que les factures de leur région, et les employés continuent de toutes les voir. Quelle fonctionnalité convient ?"
    },
    "options": [
      {
        "en": "Remove Read on Invoice__c from the contractors’ profile",
        "fr": "Retirer Read sur Invoice__c du profil des prestataires"
      },
      {
        "en": "Change the OWD to Private for everyone",
        "fr": "Passer l’OWD en Private pour tout le monde"
      },
      {
        "en": "A restriction rule for the contractors on Invoice__c",
        "fr": "Une restriction rule pour les prestataires sur Invoice__c"
      },
      {
        "en": "A criteria-based sharing rule for each region",
        "fr": "Une sharing rule sur critères pour chaque région"
      }
    ],
    "answer": 2,
    "explanation": {
      "en": "Restriction rules narrow which records a set of users can see, even when the OWD or sharing would give more access.",
      "fr": "Les restriction rules réduisent les records visibles pour un groupe d’utilisateurs, même quand l’OWD ou le partage en donnerait plus."
    },
    "distractorExplanations": {
      "en": [
        "They would see no invoices at all, not just their region.",
        "Employees would lose access and need new sharing to get it back.",
        "",
        "Sharing rules only open more access. With Public Read Only, contractors already see everything."
      ],
      "fr": [
        "Ils ne verraient plus aucune facture, pas seulement celles de leur région.",
        "Les employés perdraient l’accès et il faudrait du partage pour le rendre.",
        "",
        "Les sharing rules ne font qu’ouvrir plus d’accès. En Public Read Only, les prestataires voient déjà tout."
      ]
    }
  },
  {
    "id": "hard9-q05",
    "domain": "config",
    "lessonId": "lesson-02",
    "topicId": "role-hierarchy-sharing",
    "type": "single",
    "question": {
      "en": "Case OWD is Private. Cases owned by the \"Escalations\" queue must be readable and editable by the Tier 2 public group. Which solution fits?",
      "fr": "L’OWD de Case est Private. Les Cases de la file « Escalations » doivent être lisibles et modifiables par le groupe public Tier 2. Quelle solution convient ?"
    },
    "options": [
      {
        "en": "Manual sharing on each escalated Case",
        "fr": "Un partage manuel sur chaque Case escaladé"
      },
      {
        "en": "Add Tier 2 users to the role above the queue",
        "fr": "Placer les utilisateurs Tier 2 dans le rôle au-dessus de la file"
      },
      {
        "en": "Change Case OWD to Public Read/Write",
        "fr": "Passer l’OWD de Case en Public Read/Write"
      },
      {
        "en": "An owner-based rule from the queue to Tier 2",
        "fr": "Une règle par propriétaire, de la file vers Tier 2"
      }
    ],
    "answer": 3,
    "explanation": {
      "en": "Owner-based sharing rules can use a queue as the owner group and grant Read Only or Read/Write to a public group or role.",
      "fr": "Les sharing rules basées sur le propriétaire peuvent utiliser une file comme groupe propriétaire et donner Read Only ou Read/Write à un groupe public ou un rôle."
    },
    "distractorExplanations": {
      "en": [
        "It works one Case at a time and is removed when the owner changes.",
        "Queues are not part of the role hierarchy, so no role sits above them.",
        "Every user would edit every Case, not only Tier 2 on escalated ones.",
        ""
      ],
      "fr": [
        "Ça fonctionne Case par Case et disparaît quand le propriétaire change.",
        "Les files ne font pas partie de la hiérarchie des rôles : aucun rôle n’est au-dessus.",
        "Tous les utilisateurs modifieraient tous les Cases, pas seulement Tier 2 sur les escaladés.",
        ""
      ]
    }
  },
  {
    "id": "hard9-q06",
    "domain": "config",
    "lessonId": "lesson-02",
    "topicId": "sandboxes",
    "type": "single",
    "question": {
      "en": "Developers need an environment with no production data, about 1 GB of data storage for test records, and a daily refresh option. Which sandbox fits?",
      "fr": "Les développeurs ont besoin d’un environnement sans données de production, avec environ 1 Go de stockage pour des données de test, et rafraîchissable chaque jour. Quelle sandbox convient ?"
    },
    "options": [
      {
        "en": "Developer Pro",
        "fr": "Developer Pro"
      },
      {
        "en": "Full",
        "fr": "Full"
      },
      {
        "en": "Partial Copy",
        "fr": "Partial Copy"
      },
      {
        "en": "Developer",
        "fr": "Developer"
      }
    ],
    "answer": 0,
    "explanation": {
      "en": "Developer Pro copies metadata only, offers 1 GB of data storage and can be refreshed daily.",
      "fr": "Developer Pro copie seulement les métadonnées, offre 1 Go de stockage et se rafraîchit chaque jour."
    },
    "distractorExplanations": {
      "en": [
        "",
        "It copies all production data and refreshes every 29 days.",
        "It copies production records and refreshes every 5 days, while no production data is wanted.",
        "A Developer sandbox has 200 MB of data storage, too small for 1 GB of test data."
      ],
      "fr": [
        "",
        "Elle copie toutes les données de production et se rafraîchit tous les 29 jours.",
        "Elle copie des records de production et se rafraîchit tous les 5 jours, alors qu’aucune donnée de production n’est voulue.",
        "Une sandbox Developer a 200 Mo de stockage, trop peu pour 1 Go de données de test."
      ]
    }
  },
  {
    "id": "hard9-q07",
    "domain": "config",
    "lessonId": "lesson-02",
    "topicId": "login-security",
    "type": "single",
    "question": {
      "en": "Employees log in to Salesforce through single sign-on with the company identity provider, which already requires multi-factor authentication. What does this mean for the Salesforce MFA requirement?",
      "fr": "Les employés se connectent à Salesforce par authentification unique (SSO) avec le fournisseur d’identité de l’entreprise, qui exige déjà l’authentification multifacteur. Qu’est-ce que cela implique pour l’exigence MFA de Salesforce ?"
    },
    "options": [
      {
        "en": "SSO users are exempt from MFA in all cases",
        "fr": "Les utilisateurs SSO sont dispensés de MFA dans tous les cas"
      },
      {
        "en": "MFA enforced by the identity provider satisfies the requirement for these SSO logins",
        "fr": "La MFA imposée par le fournisseur d’identité répond à l’exigence pour ces connexions SSO"
      },
      {
        "en": "Users must also complete Salesforce MFA after each SSO login",
        "fr": "Les utilisateurs doivent aussi faire la MFA Salesforce après chaque connexion SSO"
      },
      {
        "en": "MFA applies only to API logins",
        "fr": "La MFA ne s’applique qu’aux connexions API"
      }
    ],
    "answer": 1,
    "explanation": {
      "en": "For SSO logins, Salesforce accepts MFA performed by the identity provider. Direct logins with a Salesforce password need Salesforce MFA.",
      "fr": "Pour les connexions SSO, Salesforce accepte la MFA faite par le fournisseur d’identité. Les connexions directes avec mot de passe Salesforce exigent la MFA Salesforce."
    },
    "distractorExplanations": {
      "en": [
        "The exemption holds only because the identity provider enforces MFA. Without it, the requirement is not met.",
        "",
        "A second MFA step is not required when the identity provider already enforces MFA.",
        "The MFA requirement targets user interface logins."
      ],
      "fr": [
        "La dispense ne vaut que parce que le fournisseur impose la MFA. Sans elle, l’exigence n’est pas remplie.",
        "",
        "Une deuxième étape MFA n’est pas exigée quand le fournisseur d’identité impose déjà la MFA.",
        "L’exigence MFA vise les connexions à l’interface utilisateur."
      ]
    }
  },
  {
    "id": "hard9-q08",
    "domain": "config",
    "lessonId": "lesson-02",
    "topicId": "security-controls-audit",
    "type": "multiple",
    "question": {
      "en": "To reproduce a user’s issue, the admin wants to use \"Log in as\" on that user. Which two statements are true? Choose 2.",
      "fr": "Pour reproduire le problème d’un utilisateur, l’admin veut utiliser « Log in as » sur cet utilisateur. Quelles deux affirmations sont vraies ? Choisis 2."
    },
    "options": [
      {
        "en": "The user must grant login access, unless the org lets administrators log in as any user",
        "fr": "L’utilisateur doit accorder l’accès, sauf si l’org permet aux administrateurs de se connecter en tant que n’importe quel utilisateur"
      },
      {
        "en": "The login as the user is recorded in Setup Audit Trail",
        "fr": "La connexion en tant qu’utilisateur est enregistrée dans Setup Audit Trail"
      },
      {
        "en": "Changes made while logged in as the user are not saved",
        "fr": "Les changements faits en tant qu’utilisateur ne sont pas enregistrés"
      },
      {
        "en": "The admin needs the user’s password",
        "fr": "L’admin a besoin du mot de passe de l’utilisateur"
      },
      {
        "en": "It works only in sandboxes",
        "fr": "Cela ne fonctionne qu’en sandbox"
      }
    ],
    "answer": [
      0,
      1
    ],
    "explanation": {
      "en": "Log in as depends on granted login access or the admin setting, and Setup Audit Trail records who logged in as whom.",
      "fr": "Log in as dépend de l’accès accordé ou du réglage admin, et Setup Audit Trail enregistre qui s’est connecté en tant que qui."
    },
    "distractorExplanations": {
      "en": [
        "",
        "",
        "Changes are real and saved, so the admin must be careful.",
        "No password is needed: access comes from the granted login access or the org setting.",
        "It is available in production too."
      ],
      "fr": [
        "",
        "",
        "Les changements sont réels et enregistrés : l’admin doit être prudent.",
        "Aucun mot de passe n’est nécessaire : l’accès vient de l’autorisation accordée ou du réglage de l’org.",
        "C’est disponible aussi en production."
      ]
    }
  },
  {
    "id": "hard9-q09",
    "domain": "config",
    "lessonId": "lesson-02",
    "topicId": "user-management",
    "type": "single",
    "question": {
      "en": "A sales director goes on leave for three weeks. Approval requests assigned to her must go to her deputy during that time, without changing the approval processes. What should be set?",
      "fr": "Une directrice commerciale part en congé trois semaines. Les demandes d’approbation qui lui sont adressées doivent aller à son adjoint pendant ce temps, sans modifier les processus. Que régler ?"
    },
    "options": [
      {
        "en": "Grant the deputy her role",
        "fr": "Donner son rôle à l’adjoint"
      },
      {
        "en": "Freeze her user",
        "fr": "Geler son utilisateur"
      },
      {
        "en": "Her Delegated Approver field",
        "fr": "Son champ Delegated Approver"
      },
      {
        "en": "Her Manager field set to the deputy",
        "fr": "Son champ Manager défini sur l’adjoint"
      }
    ],
    "answer": 2,
    "explanation": {
      "en": "A delegated approver receives a copy of the user’s approval requests and can approve or reject them on the user’s behalf.",
      "fr": "Un approbateur délégué reçoit les demandes d’approbation de l’utilisateur et peut les approuver ou les rejeter à sa place."
    },
    "distractorExplanations": {
      "en": [
        "A role changes record visibility, not who receives approval requests.",
        "Freezing blocks her logins but does not reroute pending approvals.",
        "",
        "Changing her manager affects other processes and reporting, and only matters for steps that use the manager."
      ],
      "fr": [
        "Un rôle change la visibilité des records, pas qui reçoit les demandes d’approbation.",
        "Le gel bloque ses connexions mais ne redirige pas les approbations en attente.",
        "",
        "Changer son manager touche d’autres processus et rapports, et ne joue que pour les étapes basées sur le manager."
      ]
    }
  },
  {
    "id": "hard9-q10",
    "domain": "objects",
    "lessonId": "lesson-03",
    "topicId": "fields-data-types",
    "type": "single",
    "question": {
      "en": "HR stores employee national ID numbers. Most users must see only the last 4 digits; a few HR users must see the full number. Which field setup fits?",
      "fr": "Les RH stockent les numéros d’identité des employés. La plupart des utilisateurs ne doivent voir que les 4 derniers chiffres ; quelques utilisateurs RH doivent voir le numéro complet. Quel champ convient ?"
    },
    "options": [
      {
        "en": "A Text field hidden with field-level security",
        "fr": "Un champ Text masqué par la sécurité au niveau du champ"
      },
      {
        "en": "A formula field showing RIGHT(National_ID__c, 4)",
        "fr": "Un champ formule qui affiche RIGHT(National_ID__c, 4)"
      },
      {
        "en": "A validation rule that blocks reading the field",
        "fr": "Une validation rule qui bloque la lecture du champ"
      },
      {
        "en": "A masked encrypted field plus View Encrypted Data",
        "fr": "Un champ chiffré masqué et View Encrypted Data"
      }
    ],
    "answer": 3,
    "explanation": {
      "en": "Encrypted text fields display a mask (such as last 4 characters). Only users with View Encrypted Data see the full value.",
      "fr": "Les champs texte chiffrés affichent un masque (comme les 4 derniers caractères). Seuls ceux qui ont View Encrypted Data voient la valeur complète."
    },
    "distractorExplanations": {
      "en": [
        "FLS hides the whole field. It cannot show the last 4 digits to some users.",
        "The full number still sits in a plain text field that most users can read unless it is hidden too.",
        "Validation rules run on save. They never control who can read a value.",
        ""
      ],
      "fr": [
        "La FLS masque tout le champ. Elle ne peut pas montrer les 4 derniers chiffres à certains.",
        "Le numéro complet reste dans un champ texte lisible par la plupart, sauf à le masquer aussi.",
        "Les validation rules s’exécutent à l’enregistrement. Elles ne contrôlent jamais la lecture.",
        ""
      ]
    }
  },
  {
    "id": "hard9-q11",
    "domain": "objects",
    "lessonId": "lesson-03",
    "topicId": "fields-data-types",
    "type": "multiple",
    "question": {
      "en": "The admin marks the custom field ERP_Number__c on Account as an External ID. Which two statements are true? Choose 2.",
      "fr": "L’admin marque le champ personnalisé ERP_Number__c d’Account comme External ID. Quelles deux affirmations sont vraies ? Choisis 2."
    },
    "options": [
      {
        "en": "Data Loader can use the field to match records during an upsert",
        "fr": "Data Loader peut utiliser le champ pour rapprocher les records lors d’un upsert"
      },
      {
        "en": "The field is indexed, so searches and filters on it are faster",
        "fr": "Le champ est indexé : recherches et filtres sur lui sont plus rapides"
      },
      {
        "en": "External IDs can only be defined on custom objects",
        "fr": "Les External IDs ne se définissent que sur des objets personnalisés"
      },
      {
        "en": "The field automatically becomes required",
        "fr": "Le champ devient automatiquement obligatoire"
      },
      {
        "en": "Duplicate values are automatically rejected",
        "fr": "Les valeurs en double sont automatiquement refusées"
      }
    ],
    "answer": [
      0,
      1
    ],
    "explanation": {
      "en": "An External ID holds a record identifier from another system. It is indexed and can be used to match records in upserts and relationships.",
      "fr": "Un External ID contient l’identifiant d’un autre système. Il est indexé et sert à rapprocher les records lors d’upserts et de relations."
    },
    "distractorExplanations": {
      "en": [
        "",
        "",
        "Custom fields on standard objects such as Account can be External IDs.",
        "External ID does not make a field required. Required is a separate setting.",
        "Uniqueness is a separate Unique checkbox, not implied by External ID."
      ],
      "fr": [
        "",
        "",
        "Les champs personnalisés d’objets standard comme Account peuvent être External ID.",
        "External ID ne rend pas un champ obligatoire. C’est un réglage séparé.",
        "L’unicité est une case Unique séparée, pas impliquée par External ID."
      ]
    }
  },
  {
    "id": "hard9-q12",
    "domain": "objects",
    "lessonId": "lesson-03",
    "topicId": "object-relationships",
    "type": "single",
    "question": {
      "en": "Expense__c has a lookup to Project__c. A Project must not be deletable while expenses point to it. Which lookup option should the admin choose?",
      "fr": "Expense__c a un lookup vers Project__c. Un Project ne doit pas pouvoir être supprimé tant que des dépenses pointent vers lui. Quelle option du lookup choisir ?"
    },
    "options": [
      {
        "en": "Don’t allow deletion of the lookup record that’s part of a lookup relationship",
        "fr": "Interdire la suppression du record référencé par le lookup"
      },
      {
        "en": "Clear the value of this field when the lookup record is deleted",
        "fr": "Effacer la valeur de ce champ quand le record référencé est supprimé"
      },
      {
        "en": "Convert the lookup to master-detail",
        "fr": "Convertir le lookup en master-detail"
      },
      {
        "en": "A validation rule on Expense__c",
        "fr": "Une validation rule sur Expense__c"
      }
    ],
    "answer": 0,
    "explanation": {
      "en": "Lookup fields offer deletion options: clear the value (default), prevent deletion of the referenced record, or cascade delete in specific cases.",
      "fr": "Les lookups offrent des options de suppression : effacer la valeur (défaut), empêcher la suppression du record référencé, ou supprimer en cascade dans certains cas."
    },
    "distractorExplanations": {
      "en": [
        "",
        "This is the default: the Project is deleted and the expenses simply lose their link.",
        "Master-detail deletes the expenses with the Project, the opposite of the need.",
        "Validation rules run when an expense is saved, not when a Project is deleted."
      ],
      "fr": [
        "",
        "C’est le comportement par défaut : le Project est supprimé et les dépenses perdent leur lien.",
        "Le master-detail supprime les dépenses avec le Project : l’inverse du besoin.",
        "Les validation rules s’exécutent à l’enregistrement d’une dépense, pas à la suppression d’un Project."
      ]
    }
  },
  {
    "id": "hard9-q13",
    "domain": "objects",
    "lessonId": "lesson-03",
    "topicId": "page-layouts",
    "type": "multiple",
    "question": {
      "en": "The field Contract_Term__c must never be empty, whether records are created in the UI, through the API or by Data Loader imports. Which two approaches enforce this? Choose 2.",
      "fr": "Le champ Contract_Term__c ne doit jamais être vide, que les records soient créés dans l’interface, par API ou par import Data Loader. Quelles deux approches l’imposent ? Choisis 2."
    },
    "options": [
      {
        "en": "Mark the field as required in its field definition",
        "fr": "Rendre le champ obligatoire dans sa définition"
      },
      {
        "en": "A validation rule using ISBLANK(Contract_Term__c)",
        "fr": "Une validation rule avec ISBLANK(Contract_Term__c)"
      },
      {
        "en": "Mark the field as required on the page layout",
        "fr": "Rendre le champ obligatoire sur la page layout"
      },
      {
        "en": "Mark it as required in Dynamic Forms",
        "fr": "Le rendre obligatoire dans Dynamic Forms"
      },
      {
        "en": "Set the field to read only with field-level security",
        "fr": "Mettre le champ en lecture seule via la FLS"
      }
    ],
    "answer": [
      0,
      1
    ],
    "explanation": {
      "en": "A field required at the definition level and a validation rule both apply to every save: UI, API and imports.",
      "fr": "Un champ obligatoire dans sa définition et une validation rule s’appliquent à chaque enregistrement : interface, API et imports."
    },
    "distractorExplanations": {
      "en": [
        "",
        "",
        "Page layout requirements apply only when editing in the UI. API and imports skip them.",
        "Dynamic Forms requirements apply on the Lightning page only.",
        "Read only prevents editing but does not force a value."
      ],
      "fr": [
        "",
        "",
        "Les obligations de page layout ne valent que dans l’interface. API et imports les ignorent.",
        "Les obligations Dynamic Forms ne valent que sur la page Lightning.",
        "La lecture seule empêche la modification mais n’impose pas de valeur."
      ]
    }
  },
  {
    "id": "hard9-q14",
    "domain": "objects",
    "lessonId": "lesson-03",
    "topicId": "lightning-app-builder",
    "type": "single",
    "question": {
      "en": "On the Opportunity record page, a large \"Pipeline Chart\" component must appear on desktop but not in the Salesforce mobile app. Nothing else changes. What should the admin do?",
      "fr": "Sur la page d’Opportunity, un gros composant « Pipeline Chart » doit apparaître sur ordinateur mais pas dans l’app mobile Salesforce. Rien d’autre ne change. Que doit faire l’admin ?"
    },
    "options": [
      {
        "en": "Remove the component from the page layout",
        "fr": "Retirer le composant de la page layout"
      },
      {
        "en": "Add a component visibility filter on the device form factor (Desktop)",
        "fr": "Ajouter un filtre de visibilité du composant sur le format d’appareil (Desktop)"
      },
      {
        "en": "Create a second record page and assign it to the Phone form factor only",
        "fr": "Créer une deuxième page et l’attribuer au format Phone seulement"
      },
      {
        "en": "Hide the component with field-level security",
        "fr": "Masquer le composant avec la sécurité au niveau du champ"
      }
    ],
    "answer": 1,
    "explanation": {
      "en": "Component visibility rules can test the form factor, so one page shows a component on desktop and hides it on phones.",
      "fr": "Les règles de visibilité d’un composant peuvent tester le format d’appareil : une seule page l’affiche sur ordinateur et le cache sur téléphone."
    },
    "distractorExplanations": {
      "en": [
        "Lightning components are placed in Lightning App Builder, not in page layouts.",
        "",
        "It works but duplicates the page, which then has to be maintained twice.",
        "FLS applies to fields, not to page components."
      ],
      "fr": [
        "Les composants Lightning se placent dans Lightning App Builder, pas dans les page layouts.",
        "",
        "Ça fonctionne mais duplique la page, à maintenir ensuite en double.",
        "La FLS s’applique aux champs, pas aux composants de page."
      ]
    }
  },
  {
    "id": "hard9-q15",
    "domain": "objects",
    "lessonId": "lesson-03",
    "topicId": "lightning-app-builder",
    "type": "single",
    "question": {
      "en": "The two Opportunity record types each need their own stage guidance and key fields shown above the record. What should the admin configure?",
      "fr": "Les deux record types d’Opportunity ont chacun besoin de leurs conseils par étape et de leurs champs clés affichés au-dessus du record. Que doit configurer l’admin ?"
    },
    "options": [
      {
        "en": "A separate sales process with the same stages",
        "fr": "Un sales process séparé avec les mêmes étapes"
      },
      {
        "en": "A help text on the Stage field",
        "fr": "Un texte d’aide sur le champ Stage"
      },
      {
        "en": "A Path per record type",
        "fr": "Un Path par record type"
      },
      {
        "en": "A compact layout for each record type",
        "fr": "Une compact layout par record type"
      }
    ],
    "answer": 2,
    "explanation": {
      "en": "Path is configured per object and record type, with up to five key fields and guidance text for each stage.",
      "fr": "Path se configure par objet et record type, avec jusqu’à cinq champs clés et un texte de conseil par étape."
    },
    "distractorExplanations": {
      "en": [
        "A sales process sets available stages. It does not show guidance or key fields.",
        "Help text is one tooltip for all stages and record types.",
        "",
        "Compact layouts show highlight fields but no stage guidance."
      ],
      "fr": [
        "Un sales process définit les étapes disponibles. Il n’affiche ni conseils ni champs clés.",
        "Le texte d’aide est une seule info-bulle pour toutes les étapes et tous les record types.",
        "",
        "Les compact layouts montrent des champs en-tête mais pas de conseils par étape."
      ]
    }
  },
  {
    "id": "hard9-q16",
    "domain": "objects",
    "lessonId": "lesson-03",
    "topicId": "standard-custom-objects",
    "type": "single",
    "question": {
      "en": "Project__c is deployed and users have permissions on it, but they cannot find it in the App Launcher or the navigation bar. What should the admin create?",
      "fr": "Project__c est déployé et les utilisateurs ont les permissions dessus, mais ils ne le trouvent ni dans l’App Launcher ni dans la barre de navigation. Que doit créer l’admin ?"
    },
    "options": [
      {
        "en": "A sharing rule on Project__c",
        "fr": "Une sharing rule sur Project__c"
      },
      {
        "en": "A record type for Project__c",
        "fr": "Un record type pour Project__c"
      },
      {
        "en": "A Lightning record page for Project__c",
        "fr": "Une page Lightning pour Project__c"
      },
      {
        "en": "A visible custom tab added to their app",
        "fr": "Un onglet custom visible, ajouté à leur app"
      }
    ],
    "answer": 3,
    "explanation": {
      "en": "An object appears in the App Launcher and app navigation through its tab, which must be visible to the users.",
      "fr": "Un objet apparaît dans l’App Launcher et la navigation via son onglet, qui doit être visible pour les utilisateurs."
    },
    "distractorExplanations": {
      "en": [
        "Users already have access. The missing piece is navigation, not record sharing.",
        "Record types change processes and picklist values, not how users reach the object.",
        "A record page changes how a record looks once opened. It does not add navigation.",
        ""
      ],
      "fr": [
        "Les utilisateurs ont déjà l’accès. Ce qui manque, c’est la navigation, pas le partage.",
        "Les record types changent processus et valeurs de picklist, pas la façon d’accéder à l’objet.",
        "Une page Lightning change l’affichage d’un record ouvert. Elle n’ajoute pas de navigation.",
        ""
      ]
    }
  },
  {
    "id": "hard9-q17",
    "domain": "objects",
    "lessonId": "lesson-03",
    "topicId": "fields-data-types",
    "type": "multiple",
    "question": {
      "en": "Five picklist fields on different objects must share exactly the same list of 40 country codes, maintained in one place. Which two statements are true? Choose 2.",
      "fr": "Cinq picklists sur différents objets doivent partager exactement la même liste de 40 codes pays, maintenue à un seul endroit. Quelles deux affirmations sont vraies ? Choisis 2."
    },
    "options": [
      {
        "en": "A dependent picklist is required to share the values",
        "fr": "Une picklist dépendante est nécessaire pour partager les valeurs"
      },
      {
        "en": "Global value sets work only for multi-select picklists",
        "fr": "Les global value sets ne marchent que pour les picklists multiples"
      },
      {
        "en": "Each field keeps its own copy of the values, edited separately",
        "fr": "Chaque champ garde sa copie des valeurs, modifiée séparément"
      },
      {
        "en": "Picklists based on a global value set are restricted to its values",
        "fr": "Les picklists basées sur un global value set sont limitées à ses valeurs"
      },
      {
        "en": "A global value set can be used by all five picklist fields",
        "fr": "Un global value set peut être utilisé par les cinq picklists"
      }
    ],
    "answer": [
      3,
      4
    ],
    "explanation": {
      "en": "A global value set holds one list of values reused by picklists on any object. Those picklists are always restricted to the set.",
      "fr": "Un global value set contient une liste de valeurs réutilisée par des picklists de n’importe quel objet. Ces picklists sont toujours limitées à la liste."
    },
    "distractorExplanations": {
      "en": [
        "Dependencies filter values between two fields on one object. They do not share lists across objects.",
        "They work for single-select and multi-select picklists.",
        "With a global value set, values are edited once and every field follows.",
        "",
        ""
      ],
      "fr": [
        "Les dépendances filtrent des valeurs entre deux champs d’un objet. Elles ne partagent pas de liste entre objets.",
        "Ils fonctionnent pour les picklists simples et multiples.",
        "Avec un global value set, les valeurs se modifient une fois et tous les champs suivent.",
        "",
        ""
      ]
    }
  },
  {
    "id": "hard9-q18",
    "domain": "objects",
    "lessonId": "lesson-03",
    "topicId": "record-types-processes",
    "type": "single",
    "question": {
      "en": "Account has one record type, \"Customer\". Sales users and Support users need different page layouts for it. What should the admin configure?",
      "fr": "Account a un seul record type, « Customer ». Les commerciaux et le support ont besoin de page layouts différentes pour lui. Que doit configurer l’admin ?"
    },
    "options": [
      {
        "en": "Page layout assignment by profile",
        "fr": "L’attribution des page layouts par profil"
      },
      {
        "en": "A second record type for Support",
        "fr": "Un deuxième record type pour le support"
      },
      {
        "en": "A permission set with the Support layout",
        "fr": "Un permission set avec la layout support"
      },
      {
        "en": "A compact layout per profile",
        "fr": "Une compact layout par profil"
      }
    ],
    "answer": 0,
    "explanation": {
      "en": "Page layouts are assigned in a matrix of profile and record type, so one record type can show different layouts to different profiles.",
      "fr": "Les page layouts s’attribuent dans une matrice profil et record type : un même record type peut afficher des layouts différentes selon le profil."
    },
    "distractorExplanations": {
      "en": [
        "",
        "A record type is not needed: layouts are already assigned per profile.",
        "Page layouts cannot be assigned through permission sets.",
        "Compact layouts are assigned per record type, not per profile, and only cover highlight fields."
      ],
      "fr": [
        "",
        "Un record type n’est pas nécessaire : les layouts s’attribuent déjà par profil.",
        "Les page layouts ne s’attribuent pas par permission set.",
        "Les compact layouts s’attribuent par record type, pas par profil, et ne couvrent que les champs en-tête."
      ]
    }
  },
  {
    "id": "hard9-q19",
    "domain": "sales",
    "lessonId": "lesson-04",
    "topicId": "lead-management",
    "type": "single",
    "question": {
      "en": "Reps convert Leads that violate Account and Contact validation rules, creating bad data. What should the admin enable?",
      "fr": "Les commerciaux convertissent des Leads qui ne respectent pas les validation rules d’Account et de Contact, ce qui crée de mauvaises données. Que doit activer l’admin ?"
    },
    "options": [
      {
        "en": "A validation rule on Lead that blocks conversion",
        "fr": "Une validation rule sur Lead qui bloque la conversion"
      },
      {
        "en": "Require Validation for Converted Leads, in Lead Settings",
        "fr": "Require Validation for Converted Leads, dans Lead Settings"
      },
      {
        "en": "A duplicate rule on Contact",
        "fr": "Une duplicate rule sur Contact"
      },
      {
        "en": "Lead field mapping to required fields",
        "fr": "Le mapping des champs Lead vers des champs obligatoires"
      }
    ],
    "answer": 1,
    "explanation": {
      "en": "With Require Validation for Converted Leads, conversion fails when the resulting records break their validation rules.",
      "fr": "Avec Require Validation for Converted Leads, la conversion échoue si les records créés enfreignent leurs validation rules."
    },
    "distractorExplanations": {
      "en": [
        "A Lead rule checks Lead fields, not the Account and Contact rules applied at conversion.",
        "",
        "Duplicate rules detect duplicates. They do not apply validation rules.",
        "Mapping moves values but does not make conversion respect validation rules."
      ],
      "fr": [
        "Une règle sur Lead vérifie les champs du Lead, pas les règles d’Account et Contact appliquées à la conversion.",
        "",
        "Les duplicate rules détectent les doublons. Elles n’appliquent pas les validation rules.",
        "Le mapping déplace des valeurs mais ne fait pas respecter les validation rules à la conversion."
      ]
    }
  },
  {
    "id": "hard9-q20",
    "domain": "sales",
    "lessonId": "lesson-04",
    "topicId": "lead-management",
    "type": "multiple",
    "question": {
      "en": "A Lead that was a member of two campaigns is converted into a new Contact. Which two statements are true? Choose 2.",
      "fr": "Un Lead membre de deux campagnes est converti en nouveau Contact. Quelles deux affirmations sont vraies ? Choisis 2."
    },
    "options": [
      {
        "en": "The campaign memberships move to the new Contact",
        "fr": "Les appartenances aux campagnes passent au nouveau Contact"
      },
      {
        "en": "The Lead is deleted after conversion",
        "fr": "Le Lead est supprimé après la conversion"
      },
      {
        "en": "The converted Lead can no longer be edited by users and is mainly found through reports",
        "fr": "Le Lead converti ne peut plus être modifié et se retrouve surtout via les rapports"
      },
      {
        "en": "Campaign history stays only on the Lead",
        "fr": "L’historique des campagnes reste uniquement sur le Lead"
      },
      {
        "en": "Any user can unconvert the Lead from the record page",
        "fr": "Tout utilisateur peut annuler la conversion depuis la page"
      }
    ],
    "answer": [
      0,
      2
    ],
    "explanation": {
      "en": "On conversion, campaign members are transferred to the Contact, and the Lead becomes a read-only converted record.",
      "fr": "À la conversion, les membres de campagne sont transférés au Contact, et le Lead devient un record converti en lecture seule."
    },
    "distractorExplanations": {
      "en": [
        "",
        "The Lead is kept with Converted status. It is not deleted.",
        "",
        "Campaign membership follows the person to the Contact.",
        "Standard conversion cannot be undone by users from the record."
      ],
      "fr": [
        "",
        "Le Lead est conservé au statut Converted. Il n’est pas supprimé.",
        "",
        "L’appartenance aux campagnes suit la personne vers le Contact.",
        "La conversion standard ne peut pas être annulée par les utilisateurs depuis le record."
      ]
    }
  },
  {
    "id": "hard9-q21",
    "domain": "sales",
    "lessonId": "lesson-04",
    "topicId": "campaign-management",
    "type": "single",
    "question": {
      "en": "Customizable Campaign Influence is not enabled. An Opportunity was influenced by several campaigns. Which campaign gets the credit in standard reports?",
      "fr": "Customizable Campaign Influence n’est pas activé. Une Opportunity a été influencée par plusieurs campagnes. Quelle campagne reçoit le crédit dans les rapports standard ?"
    },
    "options": [
      {
        "en": "The parent campaign of the hierarchy",
        "fr": "La campagne parente de la hiérarchie"
      },
      {
        "en": "The most recent campaign of the Contact",
        "fr": "La campagne la plus récente du Contact"
      },
      {
        "en": "The Primary Campaign Source",
        "fr": "La Primary Campaign Source"
      },
      {
        "en": "Every campaign, with equal credit",
        "fr": "Chaque campagne, à parts égales"
      }
    ],
    "answer": 2,
    "explanation": {
      "en": "Without customizable influence, credit goes to the Primary Campaign Source of the opportunity.",
      "fr": "Sans influence personnalisable, le crédit va à la Primary Campaign Source de l’opportunité."
    },
    "distractorExplanations": {
      "en": [
        "Hierarchy statistics roll up totals. They do not choose which campaign gets credit.",
        "Recency is not used unless an influence model defines it.",
        "",
        "Equal sharing requires influence models. Without them, only the primary campaign counts."
      ],
      "fr": [
        "Les statistiques de hiérarchie cumulent des totaux. Elles ne choisissent pas la campagne créditée.",
        "La date n’est pas utilisée sauf si un modèle d’influence le prévoit.",
        "",
        "Le partage égal exige des modèles d’influence. Sans eux, seule la campagne principale compte."
      ]
    }
  },
  {
    "id": "hard9-q22",
    "domain": "sales",
    "lessonId": "lesson-04",
    "topicId": "opportunity-management",
    "type": "single",
    "question": {
      "en": "Managers want to know how many days deals spend in each stage before closing. Which data should the report use?",
      "fr": "Les managers veulent savoir combien de jours les affaires passent à chaque étape avant de se conclure. Quelles données le rapport doit-il utiliser ?"
    },
    "options": [
      {
        "en": "A reporting snapshot created today",
        "fr": "Un reporting snapshot créé aujourd’hui"
      },
      {
        "en": "Field History Tracking on Stage, enabled from now on",
        "fr": "Field History Tracking sur Stage, activé à partir de maintenant"
      },
      {
        "en": "A formula field on Opportunity",
        "fr": "Un champ formule sur Opportunity"
      },
      {
        "en": "The Opportunity History report type",
        "fr": "Le report type Opportunity History"
      }
    ],
    "answer": 3,
    "explanation": {
      "en": "Salesforce keeps Opportunity History (stage, amount, probability, close date changes) automatically. Its report type supports stage duration analysis.",
      "fr": "Salesforce conserve automatiquement l’Opportunity History (changements d’étape, montant, probabilité, date). Son report type permet d’analyser la durée par étape."
    },
    "distractorExplanations": {
      "en": [
        "A snapshot only captures data from now on. Past stage changes are already in Opportunity History.",
        "Opportunity already tracks stage history by default; enabling field history only starts new tracking.",
        "A formula sees current values only, not past stages.",
        ""
      ],
      "fr": [
        "Un snapshot ne capture que les données à partir de maintenant. Les changements passés sont déjà dans Opportunity History.",
        "Opportunity suit déjà l’historique des étapes par défaut ; activer l’historique ne fait que démarrer un nouveau suivi.",
        "Une formule ne voit que les valeurs actuelles, pas les étapes passées.",
        ""
      ]
    }
  },
  {
    "id": "hard9-q23",
    "domain": "sales",
    "lessonId": "lesson-04",
    "topicId": "sales-productivity",
    "type": "single",
    "question": {
      "en": "Reps want to see their open Opportunities as cards in columns by Stage and drag a card to change its stage. What should they use?",
      "fr": "Les commerciaux veulent voir leurs Opportunities ouvertes en cartes, en colonnes par Stage, et déplacer une carte pour changer son étape. Que doivent-ils utiliser ?"
    },
    "options": [
      {
        "en": "The Kanban view of an Opportunity list view",
        "fr": "La vue Kanban d’une list view Opportunity"
      },
      {
        "en": "Path on the Opportunity record page",
        "fr": "Path sur la page d’Opportunity"
      },
      {
        "en": "A dashboard with a funnel chart",
        "fr": "Un dashboard avec un graphique en entonnoir"
      },
      {
        "en": "The split view of a list view",
        "fr": "La vue scindée d’une list view"
      }
    ],
    "answer": 0,
    "explanation": {
      "en": "Kanban displays list view records as cards grouped by a picklist such as Stage, and dragging a card updates the field.",
      "fr": "Kanban affiche les records d’une list view en cartes regroupées par une picklist comme Stage, et déplacer une carte met à jour le champ."
    },
    "distractorExplanations": {
      "en": [
        "",
        "Path shows the stages of one record, not all opportunities as cards.",
        "A funnel shows totals by stage but cannot move deals.",
        "Split view shows a list next to a record, without columns by stage."
      ],
      "fr": [
        "",
        "Path montre les étapes d’un seul record, pas toutes les opportunités en cartes.",
        "Un entonnoir montre des totaux par étape mais ne déplace pas les affaires.",
        "La vue scindée montre une liste à côté d’un record, sans colonnes par étape."
      ]
    }
  },
  {
    "id": "hard9-q24",
    "domain": "sales",
    "lessonId": "lesson-04",
    "topicId": "opportunity-management",
    "type": "single",
    "question": {
      "en": "A rep wants to add products from the \"Partners\" price book and the \"Standard\" price book to the same Opportunity. What should the admin explain?",
      "fr": "Un commercial veut ajouter sur la même Opportunity des produits du price book « Partners » et du price book « Standard ». Que doit expliquer l’admin ?"
    },
    "options": [
      {
        "en": "Products from the Standard price book never appear on Opportunities",
        "fr": "Les produits du price book Standard n’apparaissent jamais sur les Opportunities"
      },
      {
        "en": "An Opportunity uses one price book: all its products must come from that price book",
        "fr": "Une Opportunity utilise un seul price book : tous ses produits doivent en venir"
      },
      {
        "en": "Switching price books keeps the existing products",
        "fr": "Changer de price book garde les produits existants"
      },
      {
        "en": "Each product line can use a different price book",
        "fr": "Chaque ligne de produit peut utiliser un price book différent"
      }
    ],
    "answer": 1,
    "explanation": {
      "en": "Each opportunity is linked to a single price book. To use other prices, add the products to that price book or create a dedicated one.",
      "fr": "Chaque opportunité est liée à un seul price book. Pour d’autres prix, ajouter les produits à ce price book ou en créer un dédié."
    },
    "distractorExplanations": {
      "en": [
        "The Standard price book can be used on opportunities if it is active.",
        "",
        "Changing the price book removes the existing products from the opportunity.",
        "The price book is chosen once for the opportunity and applies to every line."
      ],
      "fr": [
        "Le price book Standard peut être utilisé sur les opportunités s’il est actif.",
        "",
        "Changer de price book retire les produits existants de l’opportunité.",
        "Le price book se choisit une fois pour l’opportunité et vaut pour toutes les lignes."
      ]
    }
  },
  {
    "id": "hard9-q25",
    "domain": "service",
    "lessonId": "lesson-04",
    "topicId": "service-automation",
    "type": "single",
    "question": {
      "en": "Spanish-language Cases must go only to agents who speak Spanish, and among them to whoever is available. Omni-Channel is already in place. What should the admin configure?",
      "fr": "Les Cases en espagnol ne doivent aller qu’aux agents hispanophones, et parmi eux à celui qui est disponible. Omni-Channel est déjà en place. Que doit configurer l’admin ?"
    },
    "options": [
      {
        "en": "A Spanish page layout for those Cases",
        "fr": "Un page layout espagnol pour ces Cases"
      },
      {
        "en": "An escalation rule for Spanish Cases",
        "fr": "Une règle d’escalade pour les Cases en espagnol"
      },
      {
        "en": "Skills-based routing with a Spanish skill",
        "fr": "Le routage par compétences avec Espagnol"
      },
      {
        "en": "A case assignment rule to one Spanish-speaking agent",
        "fr": "Une règle d’assignation vers un agent hispanophone"
      }
    ],
    "answer": 2,
    "explanation": {
      "en": "Skills-based routing matches each work item with available agents who have the required skills.",
      "fr": "Le routage par compétences associe chaque travail aux agents disponibles qui ont les compétences requises."
    },
    "distractorExplanations": {
      "en": [
        "Layouts change how a Case looks, not who receives it.",
        "Escalations act after a delay. They do not route new work by skill.",
        "",
        "A rule sends every Case to one person, whatever their availability."
      ],
      "fr": [
        "Les layouts changent l’apparence d’un Case, pas qui le reçoit.",
        "Les escalades agissent après un délai. Elles ne routent pas le travail par compétence.",
        "",
        "Une règle envoie tous les Cases à une personne, quelle que soit sa disponibilité."
      ]
    }
  },
  {
    "id": "hard9-q26",
    "domain": "service",
    "lessonId": "lesson-04",
    "topicId": "case-management",
    "type": "single",
    "question": {
      "en": "Partner users must see only Knowledge articles about Hardware, while employees see all articles. Articles are already published to the partner channel. What should the admin configure?",
      "fr": "Les partenaires ne doivent voir que les articles Knowledge sur le matériel (Hardware), et les employés tous les articles. Les articles sont déjà publiés sur le canal partenaire. Que doit configurer l’admin ?"
    },
    "options": [
      {
        "en": "A sharing rule on the Knowledge object",
        "fr": "Une sharing rule sur l’objet Knowledge"
      },
      {
        "en": "A separate record type for Hardware articles",
        "fr": "Un record type séparé pour les articles Hardware"
      },
      {
        "en": "Remove the partner channel from non-Hardware articles one by one",
        "fr": "Retirer le canal partenaire des autres articles un par un"
      },
      {
        "en": "Data category visibility limited to Hardware",
        "fr": "Une visibilité de data category limitée à Hardware"
      }
    ],
    "answer": 3,
    "explanation": {
      "en": "Data categories classify articles; data category visibility, set by role, permission set or profile, decides which categories users can see.",
      "fr": "Les data categories classent les articles ; leur visibilité, réglée par rôle, permission set ou profil, décide des catégories que chacun voit."
    },
    "distractorExplanations": {
      "en": [
        "Article visibility by topic is controlled through data categories, not sharing rules.",
        "Record types change layouts and processes, not who can see the article.",
        "It is manual for every article and easy to forget on new ones.",
        ""
      ],
      "fr": [
        "La visibilité des articles par thème passe par les data categories, pas par les sharing rules.",
        "Les record types changent layouts et processus, pas qui voit l’article.",
        "C’est manuel pour chaque article et facile à oublier sur les nouveaux.",
        ""
      ]
    }
  },
  {
    "id": "hard9-q27",
    "domain": "service",
    "lessonId": "lesson-04",
    "topicId": "service-automation",
    "type": "single",
    "question": {
      "en": "For Gold Cases, the support manager must be alerted 15 minutes before the First Response milestone is missed. What should the admin configure?",
      "fr": "Pour les Cases Gold, le responsable support doit être alerté 15 minutes avant que le jalon First Response soit manqué. Que doit configurer l’admin ?"
    },
    "options": [
      {
        "en": "A warning action on the milestone",
        "fr": "Une action d’avertissement sur le milestone"
      },
      {
        "en": "A violation action on the milestone",
        "fr": "Une action de violation sur le milestone"
      },
      {
        "en": "An escalation rule on all Cases",
        "fr": "Une règle d’escalade sur tous les Cases"
      },
      {
        "en": "A success action on the milestone",
        "fr": "Une action de succès sur le milestone"
      }
    ],
    "answer": 0,
    "explanation": {
      "en": "Milestones have warning actions (before the deadline), violation actions (after it) and success actions (when completed).",
      "fr": "Les milestones ont des actions d’avertissement (avant l’échéance), de violation (après) et de succès (quand il est atteint)."
    },
    "distractorExplanations": {
      "en": [
        "",
        "Violation actions run after the target is missed, not before.",
        "It ignores the milestone target of each Gold Case.",
        "Success actions run when the milestone is completed on time."
      ],
      "fr": [
        "",
        "Les actions de violation s’exécutent après le dépassement, pas avant.",
        "Elle ignore la cible du milestone de chaque Case Gold.",
        "Les actions de succès s’exécutent quand le milestone est respecté."
      ]
    }
  },
  {
    "id": "hard9-q28",
    "domain": "service",
    "lessonId": "lesson-04",
    "topicId": "case-management",
    "type": "multiple",
    "question": {
      "en": "Customers must log in to a support site to create Cases and follow only their own Cases. Which two items are needed? Choose 2.",
      "fr": "Les clients doivent se connecter à un site de support pour créer des Cases et suivre uniquement les leurs. Quels deux éléments faut-il ? Choisis 2."
    },
    "options": [
      {
        "en": "An Experience Cloud site for customers",
        "fr": "Un site Experience Cloud pour les clients"
      },
      {
        "en": "Customer Community licenses for the customer users",
        "fr": "Des licences Customer Community pour les utilisateurs clients"
      },
      {
        "en": "Salesforce Platform licenses for each customer",
        "fr": "Des licences Salesforce Platform pour chaque client"
      },
      {
        "en": "A Chatter public group per customer",
        "fr": "Un groupe Chatter public par client"
      },
      {
        "en": "A Web-to-Case form",
        "fr": "Un formulaire Web-to-Case"
      }
    ],
    "answer": [
      0,
      1
    ],
    "explanation": {
      "en": "A customer portal is an Experience Cloud site; external users need community licenses such as Customer Community.",
      "fr": "Un portail client est un site Experience Cloud ; les utilisateurs externes ont besoin de licences communautaires comme Customer Community."
    },
    "distractorExplanations": {
      "en": [
        "",
        "",
        "Platform licenses are for internal users, not external customers.",
        "Chatter groups are not a case portal and would expose discussions.",
        "Web-to-Case creates Cases without login and does not let customers follow them."
      ],
      "fr": [
        "",
        "",
        "Les licences Platform sont pour des utilisateurs internes, pas des clients externes.",
        "Les groupes Chatter ne sont pas un portail de cases et exposeraient les discussions.",
        "Web-to-Case crée des Cases sans connexion et ne permet pas de les suivre."
      ]
    }
  },
  {
    "id": "hard9-q29",
    "domain": "service",
    "lessonId": "lesson-04",
    "topicId": "service-automation",
    "type": "single",
    "question": {
      "en": "The Web-to-Case form receives hundreds of spam Cases each day. What should the admin enable first?",
      "fr": "Le formulaire Web-to-Case reçoit des centaines de Cases indésirables chaque jour. Que doit activer l’admin en premier ?"
    },
    "options": [
      {
        "en": "A case assignment rule sending spam to a queue",
        "fr": "Une règle d’assignation qui envoie le spam vers une file"
      },
      {
        "en": "reCAPTCHA in the Web-to-Case settings and generated form",
        "fr": "reCAPTCHA dans les réglages Web-to-Case et le formulaire généré"
      },
      {
        "en": "A validation rule on Case Subject",
        "fr": "Une validation rule sur le sujet du Case"
      },
      {
        "en": "An auto-response rule",
        "fr": "Une règle d’auto-réponse"
      }
    ],
    "answer": 1,
    "explanation": {
      "en": "Web-to-Case supports reCAPTCHA so the form only accepts submissions that pass the check.",
      "fr": "Web-to-Case accepte reCAPTCHA pour que le formulaire n’accepte que les envois qui passent le contrôle."
    },
    "distractorExplanations": {
      "en": [
        "Spam is still created and must be cleaned up later.",
        "",
        "Spam can use any subject, and the rule would also block real customers.",
        "Replying to spam does not stop it."
      ],
      "fr": [
        "Le spam est toujours créé et doit être nettoyé ensuite.",
        "",
        "Le spam peut avoir n’importe quel sujet, et la règle bloquerait aussi de vrais clients.",
        "Répondre au spam ne l’arrête pas."
      ]
    }
  },
  {
    "id": "hard9-q30",
    "domain": "service",
    "lessonId": "lesson-04",
    "topicId": "service-automation",
    "type": "single",
    "question": {
      "en": "Emails sent to vip@company.com must create Cases with Priority = High and go to the VIP queue. Emails to support@company.com keep the default settings. Where should this be set?",
      "fr": "Les emails envoyés à vip@company.com doivent créer des Cases en Priority High et aller dans la file VIP. Les emails à support@company.com gardent les réglages par défaut. Où le régler ?"
    },
    "options": [
      {
        "en": "In Support Settings, Default Case Owner",
        "fr": "Dans Support Settings, Default Case Owner"
      },
      {
        "en": "In an auto-response rule for vip@",
        "fr": "Dans une auto-response rule pour vip@"
      },
      {
        "en": "On the vip@ routing address",
        "fr": "Sur l’adresse de routage vip@"
      },
      {
        "en": "In the Case page layout",
        "fr": "Dans la page layout de Case"
      }
    ],
    "answer": 2,
    "explanation": {
      "en": "Each Email-to-Case routing address can set the Case Origin, Priority and owner (user or queue) of Cases it creates.",
      "fr": "Chaque adresse de routage Email-to-Case peut fixer l’origine, la priorité et le propriétaire (utilisateur ou file) des Cases créés."
    },
    "distractorExplanations": {
      "en": [
        "That owner applies to every unassigned Case, from any address.",
        "Auto-responses send emails. They do not set priority or owner.",
        "",
        "Layouts do not set values on Cases created by email."
      ],
      "fr": [
        "Ce propriétaire s’applique à tous les Cases non attribués, de toutes les adresses.",
        "Les auto-réponses envoient des emails. Elles ne règlent ni priorité ni propriétaire.",
        "",
        "Les layouts ne fixent pas de valeurs sur les Cases créés par email."
      ]
    }
  },
  {
    "id": "hard9-q31",
    "domain": "productivity",
    "lessonId": "lesson-05",
    "topicId": "chatter",
    "type": "single",
    "question": {
      "en": "A private Chatter group must include an external supplier contact who has no Salesforce license. What must be true of the group?",
      "fr": "Un groupe Chatter privé doit inclure un contact fournisseur externe sans licence Salesforce. Que doit-on vérifier sur le groupe ?"
    },
    "options": [
      {
        "en": "The group is public",
        "fr": "Le groupe est public"
      },
      {
        "en": "The group is unlisted",
        "fr": "Le groupe est non répertorié"
      },
      {
        "en": "The supplier receives a Chatter Free license",
        "fr": "Le fournisseur reçoit une licence Chatter Free"
      },
      {
        "en": "The group allows customers",
        "fr": "Le groupe autorise les clients"
      }
    ],
    "answer": 3,
    "explanation": {
      "en": "Only private groups that allow customers can include external Chatter users, who see only those groups.",
      "fr": "Seuls les groupes privés qui autorisent les clients peuvent inclure des utilisateurs Chatter externes, qui ne voient que ces groupes."
    },
    "distractorExplanations": {
      "en": [
        "Public groups are open to all employees, but external people still need a group that allows customers.",
        "Unlisted hides the group. It does not allow external members.",
        "Chatter Free is for employees. External people join as customers in groups that allow them.",
        ""
      ],
      "fr": [
        "Les groupes publics sont ouverts aux employés, mais les externes ont toujours besoin d’un groupe qui autorise les clients.",
        "Non répertorié cache le groupe. Il n’autorise pas les membres externes.",
        "Chatter Free est pour les employés. Les externes rejoignent comme clients des groupes qui les autorisent.",
        ""
      ]
    }
  },
  {
    "id": "hard9-q32",
    "domain": "productivity",
    "lessonId": "lesson-05",
    "topicId": "activities",
    "type": "single",
    "question": {
      "en": "Reps send the same follow-up email many times a day and must insert each Contact’s first name and the Account name. What should the admin provide?",
      "fr": "Les commerciaux envoient plusieurs fois par jour le même email de relance et doivent y insérer le prénom du Contact et le nom de l’Account. Que doit fournir l’admin ?"
    },
    "options": [
      {
        "en": "A Lightning email template",
        "fr": "Un modèle d’email Lightning"
      },
      {
        "en": "An auto-response rule on Contact",
        "fr": "Une auto-response rule sur Contact"
      },
      {
        "en": "A Quick Text without merge fields",
        "fr": "Un Quick Text sans champs de fusion"
      },
      {
        "en": "A Chatter post template",
        "fr": "Un modèle de post Chatter"
      }
    ],
    "answer": 0,
    "explanation": {
      "en": "Lightning email templates store reusable emails whose merge fields fill in record values when the email is sent.",
      "fr": "Les modèles d’email Lightning stockent des emails réutilisables dont les champs de fusion se remplissent à l’envoi."
    },
    "distractorExplanations": {
      "en": [
        "",
        "Auto-responses answer incoming web or email requests, not reps’ follow-ups.",
        "Without merge fields, reps still type the names by hand.",
        "Chatter posts are internal, not emails to Contacts."
      ],
      "fr": [
        "",
        "Les auto-réponses répondent aux demandes entrantes, pas aux relances des commerciaux.",
        "Sans champs de fusion, les commerciaux tapent toujours les noms à la main.",
        "Les posts Chatter sont internes, pas des emails aux Contacts."
      ]
    }
  },
  {
    "id": "hard9-q33",
    "domain": "productivity",
    "lessonId": "lesson-05",
    "topicId": "mobile-app",
    "type": "single",
    "question": {
      "en": "The company wants its own branded version of the Salesforce mobile app, published in the Apple and Google stores. What should the admin use?",
      "fr": "L’entreprise veut sa propre version à ses couleurs de l’app mobile Salesforce, publiée sur les stores Apple et Google. Que doit utiliser l’admin ?"
    },
    "options": [
      {
        "en": "Briefcase Builder",
        "fr": "Briefcase Builder"
      },
      {
        "en": "Mobile Publisher",
        "fr": "Mobile Publisher"
      },
      {
        "en": "A Lightning app with the Phone form factor",
        "fr": "Une app Lightning au format Phone"
      },
      {
        "en": "A custom theme in Themes and Branding",
        "fr": "Un thème personnalisé dans Themes and Branding"
      }
    ],
    "answer": 1,
    "explanation": {
      "en": "Mobile Publisher builds a branded version of the Salesforce mobile app (or an Experience Cloud site) for distribution in app stores.",
      "fr": "Mobile Publisher crée une version à vos couleurs de l’app mobile Salesforce (ou d’un site Experience Cloud) à distribuer dans les stores."
    },
    "distractorExplanations": {
      "en": [
        "Briefcase sets which records are available offline.",
        "",
        "It runs inside the standard Salesforce mobile app, not as a branded app.",
        "Themes change colors inside Salesforce. They do not produce a separate store app."
      ],
      "fr": [
        "Briefcase définit les records disponibles hors ligne.",
        "",
        "Elle tourne dans l’app mobile Salesforce standard, pas comme une app à ses couleurs.",
        "Les thèmes changent les couleurs dans Salesforce. Ils ne produisent pas d’app séparée dans les stores."
      ]
    }
  },
  {
    "id": "hard9-q34",
    "domain": "productivity",
    "lessonId": "lesson-05",
    "topicId": "activities",
    "type": "single",
    "question": {
      "en": "A rep selects 40 Contacts in a list view and wants to send each of them a personalized email in one action from Salesforce. What should the rep use?",
      "fr": "Un commercial sélectionne 40 Contacts dans une list view et veut envoyer à chacun un email personnalisé en une action depuis Salesforce. Que doit-il utiliser ?"
    },
    "options": [
      {
        "en": "A Chatter post mentioning the Contacts",
        "fr": "Un post Chatter qui mentionne les Contacts"
      },
      {
        "en": "A report subscription",
        "fr": "Un abonnement de rapport"
      },
      {
        "en": "List Email with an email template",
        "fr": "List Email avec un modèle d’email"
      },
      {
        "en": "Email-to-Salesforce",
        "fr": "Email-to-Salesforce"
      }
    ],
    "answer": 2,
    "explanation": {
      "en": "List Email sends an individual email, with merge fields, to each selected contact, lead or person account from a list view.",
      "fr": "List Email envoie un email individuel, avec champs de fusion, à chaque contact, lead ou person account sélectionné dans une list view."
    },
    "distractorExplanations": {
      "en": [
        "Contacts are not Chatter users and would receive nothing.",
        "Subscriptions send report results to users, not emails to Contacts.",
        "",
        "It logs emails sent from an external client. It does not send to a list."
      ],
      "fr": [
        "Les Contacts ne sont pas des utilisateurs Chatter et ne recevraient rien.",
        "Les abonnements envoient des résultats de rapport à des utilisateurs, pas des emails aux Contacts.",
        "",
        "Il enregistre des emails envoyés depuis un client externe. Il n’envoie pas à une liste."
      ]
    }
  },
  {
    "id": "hard9-q35",
    "domain": "productivity",
    "lessonId": "lesson-05",
    "topicId": "appexchange",
    "type": "multiple",
    "question": {
      "en": "The admin installs an unmanaged package of sample reports and flows. Which two statements are true? Choose 2.",
      "fr": "L’admin installe un package non géré de rapports et flows d’exemple. Quelles deux affirmations sont vraies ? Choisis 2."
    },
    "options": [
      {
        "en": "The publisher cannot push upgrades to it",
        "fr": "L’éditeur ne peut pas y pousser de mises à jour"
      },
      {
        "en": "It needs a Salesforce security review before install",
        "fr": "Il exige une revue de sécurité Salesforce avant installation"
      },
      {
        "en": "Uninstalling it keeps the edited components",
        "fr": "Le désinstaller garde les composants modifiés"
      },
      {
        "en": "The installed components can be edited in the org",
        "fr": "Les composants installés sont modifiables dans l’org"
      },
      {
        "en": "Its code and components are hidden from the admin",
        "fr": "Son code et ses composants sont cachés à l’admin"
      }
    ],
    "answer": [
      0,
      3
    ],
    "explanation": {
      "en": "Unmanaged packages deliver editable copies of components, often templates. They do not receive upgrades from the publisher.",
      "fr": "Les packages non gérés livrent des copies modifiables de composants, souvent des modèles. Ils ne reçoivent pas de mises à jour de l’éditeur."
    },
    "distractorExplanations": {
      "en": [
        "",
        "Security review applies to AppExchange listings of managed packages, not to every unmanaged package.",
        "Uninstalling removes the package components.",
        "",
        "Unmanaged components are fully visible and editable."
      ],
      "fr": [
        "",
        "La revue de sécurité concerne les offres AppExchange de packages gérés, pas chaque package non géré.",
        "La désinstallation retire les composants du package.",
        "",
        "Les composants non gérés sont entièrement visibles et modifiables."
      ]
    }
  },
  {
    "id": "hard9-q36",
    "domain": "productivity",
    "lessonId": "lesson-05",
    "topicId": "chatter",
    "type": "single",
    "question": {
      "en": "Marketing wants one place where sales brochures are stored, versioned and shared with all reps, who can search and preview them. What should the admin use?",
      "fr": "Le marketing veut un endroit où les brochures commerciales sont stockées, versionnées et partagées avec tous les commerciaux, qui peuvent les chercher et les prévisualiser. Que doit utiliser l’admin ?"
    },
    "options": [
      {
        "en": "Documents in a Knowledge article",
        "fr": "Des documents dans un article Knowledge"
      },
      {
        "en": "A Chatter post with each brochure",
        "fr": "Un post Chatter par brochure"
      },
      {
        "en": "Attachments on a dummy Account",
        "fr": "Des pièces jointes sur un Account fictif"
      },
      {
        "en": "Salesforce Files in a shared library",
        "fr": "Salesforce Files dans une bibliothèque partagée"
      }
    ],
    "answer": 3,
    "explanation": {
      "en": "Libraries organize Salesforce Files, manage who can view or contribute, and keep versions of each file.",
      "fr": "Les bibliothèques organisent les Salesforce Files, gèrent qui peut voir ou contribuer, et conservent les versions de chaque fichier."
    },
    "distractorExplanations": {
      "en": [
        "Knowledge is for support content, not a library of sales files with versions.",
        "Posts scroll away in the feed, and new versions become new posts.",
        "Attachments are a legacy feature without versions or library sharing.",
        ""
      ],
      "fr": [
        "Knowledge sert au contenu support, pas à une bibliothèque de fichiers commerciaux versionnés.",
        "Les posts défilent dans le fil, et chaque nouvelle version devient un nouveau post.",
        "Les pièces jointes sont une ancienne fonctionnalité, sans versions ni partage par bibliothèque.",
        ""
      ]
    }
  },
  {
    "id": "hard9-q37",
    "domain": "data-analytics",
    "lessonId": "lesson-06",
    "topicId": "data-loader",
    "type": "single",
    "question": {
      "en": "Auditors need a CSV of all Cases, including Cases that are in the Recycle Bin. Which Data Loader operation should the admin use?",
      "fr": "Les auditeurs veulent un CSV de tous les Cases, y compris ceux qui sont dans la corbeille. Quelle opération Data Loader l’admin doit-il utiliser ?"
    },
    "options": [
      {
        "en": "Export All",
        "fr": "Export All"
      },
      {
        "en": "Hard Delete",
        "fr": "Hard Delete"
      },
      {
        "en": "Export",
        "fr": "Export"
      },
      {
        "en": "Upsert",
        "fr": "Upsert"
      }
    ],
    "answer": 0,
    "explanation": {
      "en": "Export All includes records in the Recycle Bin and archived activities, unlike Export.",
      "fr": "Export All inclut les records de la corbeille et les activités archivées, contrairement à Export."
    },
    "distractorExplanations": {
      "en": [
        "",
        "Hard Delete removes records permanently: the opposite of the need.",
        "Export returns only records that are not deleted.",
        "Upsert writes data into Salesforce. It does not extract it."
      ],
      "fr": [
        "",
        "Hard Delete supprime définitivement : l’inverse du besoin.",
        "Export ne renvoie que les records non supprimés.",
        "Upsert écrit des données dans Salesforce. Il ne les extrait pas."
      ]
    }
  },
  {
    "id": "hard9-q38",
    "domain": "data-analytics",
    "lessonId": "lesson-06",
    "topicId": "mass-transfer-delete",
    "type": "single",
    "question": {
      "en": "The admin must delete 50,000 obsolete Leads created before 2020. What is the best approach?",
      "fr": "L’admin doit supprimer 50 000 Leads obsolètes créés avant 2020. Quelle est la meilleure approche ?"
    },
    "options": [
      {
        "en": "The Data Import Wizard with a delete option",
        "fr": "Le Data Import Wizard avec une option de suppression"
      },
      {
        "en": "Export their IDs, then a Data Loader Delete",
        "fr": "Exporter leurs IDs, puis un Delete Data Loader"
      },
      {
        "en": "Mass Delete Records in one run",
        "fr": "Mass Delete Records en une seule fois"
      },
      {
        "en": "A validation rule that hides old Leads",
        "fr": "Une validation rule qui cache les anciens Leads"
      }
    ],
    "answer": 1,
    "explanation": {
      "en": "Data Loader Delete works from a file of record IDs, which is usually built with a filtered export.",
      "fr": "Le Delete de Data Loader fonctionne à partir d’un fichier d’IDs, généralement obtenu par un export filtré."
    },
    "distractorExplanations": {
      "en": [
        "The wizard adds and updates records. It cannot delete.",
        "",
        "Mass Delete handles up to 250 records at a time, so it would take 200 runs.",
        "Validation rules block saves. They do not delete or hide records."
      ],
      "fr": [
        "L’assistant ajoute et met à jour. Il ne supprime pas.",
        "",
        "Mass Delete traite jusqu’à 250 records à la fois : il faudrait 200 passages.",
        "Les validation rules bloquent les enregistrements. Elles ne suppriment ni ne cachent rien."
      ]
    }
  },
  {
    "id": "hard9-q39",
    "domain": "data-analytics",
    "lessonId": "lesson-06",
    "topicId": "data-quality",
    "type": "single",
    "question": {
      "en": "Once an Opportunity is Closed Won, users must not be able to change its Stage to anything else. Which solution fits?",
      "fr": "Une fois une Opportunity en Closed Won, les utilisateurs ne doivent plus pouvoir changer son Stage. Quelle solution convient ?"
    },
    "options": [
      {
        "en": "A validation rule using ISPICKVAL(StageName, \"Closed Won\")",
        "fr": "Une validation rule avec ISPICKVAL(StageName, \"Closed Won\")"
      },
      {
        "en": "Remove Edit on Opportunity from all profiles",
        "fr": "Retirer Edit sur Opportunity de tous les profils"
      },
      {
        "en": "A validation rule using PRIORVALUE(StageName)",
        "fr": "Une validation rule avec PRIORVALUE(StageName)"
      },
      {
        "en": "A duplicate rule on Opportunity",
        "fr": "Une duplicate rule sur Opportunity"
      }
    ],
    "answer": 2,
    "explanation": {
      "en": "ISCHANGED detects that the field is being changed and PRIORVALUE returns its value before the edit.",
      "fr": "ISCHANGED détecte que le champ change et PRIORVALUE renvoie sa valeur avant la modification."
    },
    "distractorExplanations": {
      "en": [
        "It checks the new value only: it would block saving won deals instead of blocking a change away from Closed Won.",
        "Users could no longer edit any opportunity, open or closed.",
        "",
        "Duplicate rules compare records with each other, not a field’s old and new values."
      ],
      "fr": [
        "Elle ne teste que la nouvelle valeur : elle bloquerait l’enregistrement des affaires gagnées au lieu d’empêcher d’en sortir.",
        "Les utilisateurs ne pourraient plus modifier aucune opportunité, ouverte ou fermée.",
        "",
        "Les duplicate rules comparent des records entre eux, pas l’ancienne et la nouvelle valeur d’un champ."
      ]
    }
  },
  {
    "id": "hard9-q40",
    "domain": "data-analytics",
    "lessonId": "lesson-06",
    "topicId": "data-quality",
    "type": "single",
    "question": {
      "en": "When a rep creates a Lead, they must be warned if a Contact with the same email already exists. What should the admin configure?",
      "fr": "Quand un commercial crée un Lead, il doit être averti si un Contact avec le même email existe déjà. Que doit configurer l’admin ?"
    },
    "options": [
      {
        "en": "A lead assignment rule",
        "fr": "Une règle d’assignation de leads"
      },
      {
        "en": "A validation rule with VLOOKUP on Contact",
        "fr": "Une validation rule avec VLOOKUP sur Contact"
      },
      {
        "en": "A matching rule on Lead only",
        "fr": "Une matching rule sur Lead seulement"
      },
      {
        "en": "A Lead duplicate rule with a Contact matching rule",
        "fr": "Une duplicate rule Lead avec matching rule Contact"
      }
    ],
    "answer": 3,
    "explanation": {
      "en": "A duplicate rule can compare records with another object, such as new Leads against existing Contacts, and alert or block.",
      "fr": "Une duplicate rule peut comparer avec un autre objet, comme les nouveaux Leads avec les Contacts existants, et avertir ou bloquer."
    },
    "distractorExplanations": {
      "en": [
        "Assignment rules choose an owner. They do not detect duplicates.",
        "VLOOKUP works only on custom objects, and a validation rule blocks rather than warns.",
        "A matching rule alone takes no action, and this one compares Leads with Leads only.",
        ""
      ],
      "fr": [
        "Les règles d’assignation choisissent un propriétaire. Elles ne détectent pas les doublons.",
        "VLOOKUP ne marche que sur des objets personnalisés, et une validation rule bloque au lieu d’avertir.",
        "Une matching rule seule ne fait rien, et celle-ci ne compare que des Leads entre eux.",
        ""
      ]
    }
  },
  {
    "id": "hard9-q41",
    "domain": "data-analytics",
    "lessonId": "lesson-07",
    "topicId": "report-types",
    "type": "single",
    "question": {
      "en": "A report must list every Account with its Cases, including Accounts with no Cases, and show Case fields where they exist. What should the admin create?",
      "fr": "Un rapport doit lister chaque Account avec ses Cases, y compris les Accounts sans Case, et afficher les champs des Cases quand il y en a. Que doit créer l’admin ?"
    },
    "options": [
      {
        "en": "A custom report type “with or without” Cases",
        "fr": "Un custom report type « avec ou sans » Cases"
      },
      {
        "en": "A bucket field on Account",
        "fr": "Un bucket field sur Account"
      },
      {
        "en": "A cross filter Accounts without Cases",
        "fr": "Un cross filter Accounts without Cases"
      },
      {
        "en": "The standard Accounts with Cases report type",
        "fr": "Le report type standard Accounts with Cases"
      }
    ],
    "answer": 0,
    "explanation": {
      "en": "Custom report types can use \"A records may or may not have related B records\", keeping parents with no children while showing child fields.",
      "fr": "Les custom report types peuvent utiliser « A may or may not have B » : les parents sans enfants restent, avec les champs des enfants."
    },
    "distractorExplanations": {
      "en": [
        "",
        "Buckets group values. They do not change which records are joined.",
        "It keeps only Accounts with no Cases and cannot show Case fields.",
        "It returns only Accounts that have at least one Case."
      ],
      "fr": [
        "",
        "Les buckets regroupent des valeurs. Ils ne changent pas les records reliés.",
        "Il ne garde que les Accounts sans Case et ne peut pas afficher de champs de Case.",
        "Il ne renvoie que les Accounts qui ont au moins un Case."
      ]
    }
  },
  {
    "id": "hard9-q42",
    "domain": "data-analytics",
    "lessonId": "lesson-07",
    "topicId": "report-filters",
    "type": "single",
    "question": {
      "en": "A report has three filters: 1) Stage = Closed Won, 2) Region = EMEA, 3) Region = APAC. It must return won deals in either region. Which filter logic is correct?",
      "fr": "Un rapport a trois filtres : 1) Stage = Closed Won, 2) Region = EMEA, 3) Region = APAC. Il doit renvoyer les affaires gagnées dans l’une ou l’autre région. Quelle logique de filtre est correcte ?"
    },
    "options": [
      {
        "en": "1 OR 2 OR 3",
        "fr": "1 OR 2 OR 3"
      },
      {
        "en": "1 AND (2 OR 3)",
        "fr": "1 AND (2 OR 3)"
      },
      {
        "en": "(1 AND 2) OR 3",
        "fr": "(1 AND 2) OR 3"
      },
      {
        "en": "1 AND 2 AND 3",
        "fr": "1 AND 2 AND 3"
      }
    ],
    "answer": 1,
    "explanation": {
      "en": "Filter logic combines numbered filters with AND, OR and parentheses. The parentheses keep the OR between the two regions.",
      "fr": "La logique de filtre combine les filtres numérotés avec AND, OR et parenthèses. Les parenthèses gardent le OR entre les deux régions."
    },
    "distractorExplanations": {
      "en": [
        "It returns any won deal anywhere plus every EMEA and APAC deal.",
        "",
        "It also returns every APAC deal, won or not.",
        "A deal cannot be in EMEA and APAC at the same time, so nothing is returned."
      ],
      "fr": [
        "Elle renvoie toute affaire gagnée partout plus toutes les affaires EMEA et APAC.",
        "",
        "Elle renvoie aussi toutes les affaires APAC, gagnées ou non.",
        "Une affaire ne peut pas être en EMEA et en APAC à la fois : rien ne serait renvoyé."
      ]
    }
  },
  {
    "id": "hard9-q43",
    "domain": "data-analytics",
    "lessonId": "lesson-07",
    "topicId": "dashboards",
    "type": "single",
    "question": {
      "en": "A static dashboard runs as the VP of Sales. Regional managers want to switch the dashboard to view it as any person below them, without editing it. What should the admin enable?",
      "fr": "Un dashboard statique s’exécute en tant que VP Sales. Les managers régionaux veulent l’afficher en tant que n’importe quelle personne en dessous d’eux, sans le modifier. Que doit activer l’admin ?"
    },
    "options": [
      {
        "en": "One copy of the dashboard for each manager",
        "fr": "Une copie du dashboard pour chaque manager"
      },
      {
        "en": "A report subscription per rep",
        "fr": "Un abonnement de rapport par commercial"
      },
      {
        "en": "Let authorized users change running user",
        "fr": "Let authorized users change running user"
      },
      {
        "en": "A dashboard filter on Owner",
        "fr": "Un filtre de dashboard sur Owner"
      }
    ],
    "answer": 2,
    "explanation": {
      "en": "Authorized users can change the running user of a dashboard: View My Team’s Dashboards allows people below them in the role hierarchy.",
      "fr": "Les utilisateurs autorisés peuvent changer l’utilisateur d’exécution d’un dashboard : View My Team’s Dashboards permet les personnes en dessous dans la hiérarchie."
    },
    "distractorExplanations": {
      "en": [
        "Copies multiply maintenance and still do not let managers switch person.",
        "Subscriptions send results by email. They do not change the dashboard view.",
        "",
        "A filter narrows rows. It does not change whose record access the data uses."
      ],
      "fr": [
        "Les copies multiplient la maintenance et ne permettent toujours pas de changer de personne.",
        "Les abonnements envoient des résultats par email. Ils ne changent pas la vue du dashboard.",
        "",
        "Un filtre réduit les lignes. Il ne change pas l’accès aux records utilisé pour les données."
      ]
    }
  },
  {
    "id": "hard9-q44",
    "domain": "data-analytics",
    "lessonId": "lesson-07",
    "topicId": "folder-sharing",
    "type": "single",
    "question": {
      "en": "A dashboard in a shared folder shows an error on one component for every viewer except its creator. What is the most likely cause?",
      "fr": "Un dashboard dans un dossier partagé affiche une erreur sur un composant pour tous les lecteurs sauf son créateur. Quelle est la cause la plus probable ?"
    },
    "options": [
      {
        "en": "The dashboard was not refreshed today",
        "fr": "Le dashboard n’a pas été actualisé aujourd’hui"
      },
      {
        "en": "The viewers lack Run Reports",
        "fr": "Les lecteurs n’ont pas Run Reports"
      },
      {
        "en": "The dashboard is dynamic",
        "fr": "Le dashboard est dynamique"
      },
      {
        "en": "Its source report is in a private folder",
        "fr": "Son rapport source est dans un dossier privé"
      }
    ],
    "answer": 3,
    "explanation": {
      "en": "Viewers need access to each source report folder. A report kept in a private folder breaks its component for everyone else.",
      "fr": "Les lecteurs doivent avoir accès au dossier de chaque rapport source. Un rapport dans un dossier privé casse son composant pour tous les autres."
    },
    "distractorExplanations": {
      "en": [
        "Old data shows the last refresh, not an error on one component.",
        "Then every component would fail, not just one.",
        "A dynamic dashboard shows each viewer’s data. It does not break one component for everyone but the creator.",
        ""
      ],
      "fr": [
        "Des données anciennes montrent la dernière actualisation, pas une erreur sur un composant.",
        "Alors tous les composants échoueraient, pas un seul.",
        "Un dashboard dynamique montre les données de chaque lecteur. Il ne casse pas un composant pour tous sauf le créateur.",
        ""
      ]
    }
  },
  {
    "id": "hard9-q45",
    "domain": "data-analytics",
    "lessonId": "lesson-07",
    "topicId": "report-filters",
    "type": "single",
    "question": {
      "en": "An Account report must group Accounts into Small, Medium and Large by Annual Revenue, only inside this report. What should the admin use?",
      "fr": "Un rapport d’Accounts doit regrouper les Accounts en Petit, Moyen et Grand selon l’Annual Revenue, seulement dans ce rapport. Que doit utiliser l’admin ?"
    },
    "options": [
      {
        "en": "A bucket field",
        "fr": "Un bucket field"
      },
      {
        "en": "A new picklist field on Account",
        "fr": "Un nouveau champ picklist sur Account"
      },
      {
        "en": "A summary formula",
        "fr": "Une summary formula"
      },
      {
        "en": "A cross filter",
        "fr": "Un cross filter"
      }
    ],
    "answer": 0,
    "explanation": {
      "en": "Bucket fields group report values into named categories without changing the object.",
      "fr": "Les bucket fields regroupent des valeurs de rapport en catégories nommées sans modifier l’objet."
    },
    "distractorExplanations": {
      "en": [
        "",
        "It creates a field on the object and needs values entered on every Account.",
        "Summary formulas calculate totals per group. They do not create the groups.",
        "Cross filters keep or exclude records based on related records."
      ],
      "fr": [
        "",
        "Cela crée un champ sur l’objet et exige une saisie sur chaque Account.",
        "Les summary formulas calculent des totaux par groupe. Elles ne créent pas les groupes.",
        "Les cross filters gardent ou excluent des records selon des records liés."
      ]
    }
  },
  {
    "id": "hard9-q46",
    "domain": "data-analytics",
    "lessonId": "lesson-06",
    "topicId": "export-backup",
    "type": "multiple",
    "question": {
      "en": "After a bad data change, the admin restores Accounts and Contacts from last week’s Data Export files. Which two statements are true? Choose 2.",
      "fr": "Après une mauvaise modification, l’admin restaure les Accounts et Contacts à partir des fichiers Data Export de la semaine dernière. Quelles deux affirmations sont vraies ? Choisis 2."
    },
    "options": [
      {
        "en": "The files also restore the org’s configuration",
        "fr": "Les fichiers restaurent aussi la configuration de l’org"
      },
      {
        "en": "Re-inserted records keep their original Created Date by default",
        "fr": "Les records réinsérés gardent leur Created Date d’origine par défaut"
      },
      {
        "en": "Data Export Service can restore the files automatically",
        "fr": "Data Export Service peut restaurer les fichiers automatiquement"
      },
      {
        "en": "Accounts must be loaded before Contacts, and Contacts must reference the Accounts’ new IDs or External IDs",
        "fr": "Les Accounts doivent être chargés avant les Contacts, qui doivent référencer les nouveaux IDs ou des External IDs"
      },
      {
        "en": "Records that were deleted come back with new Salesforce IDs when re-inserted",
        "fr": "Les records supprimés reviennent avec de nouveaux IDs Salesforce quand on les réinsère"
      }
    ],
    "answer": [
      3,
      4
    ],
    "explanation": {
      "en": "Re-inserted records get new IDs, so parents are loaded first and children are linked to the new parent IDs or External IDs.",
      "fr": "Les records réinsérés reçoivent de nouveaux IDs : on charge d’abord les parents, puis on relie les enfants aux nouveaux IDs ou à des External IDs."
    },
    "distractorExplanations": {
      "en": [
        "Data Export holds records, not metadata such as fields or flows.",
        "Created Date is set to the load time unless audit fields are enabled and set explicitly.",
        "It only exports. Loading the data back uses Data Loader or another tool.",
        "",
        ""
      ],
      "fr": [
        "Data Export contient des records, pas des métadonnées comme les champs ou flows.",
        "Created Date prend l’heure du chargement, sauf si les champs d’audit sont activés et fournis.",
        "Il ne fait qu’exporter. Le rechargement passe par Data Loader ou un autre outil.",
        "",
        ""
      ]
    }
  },
  {
    "id": "hard9-q47",
    "domain": "automation",
    "lessonId": "lesson-08",
    "topicId": "flow-builder",
    "type": "single",
    "question": {
      "en": "A flow already holds a collection of 200 Opportunities. It needs only those with Amount above 10,000, without querying the database again. Which element fits?",
      "fr": "Un flow contient déjà une collection de 200 Opportunities. Il ne lui faut que celles dont l’Amount dépasse 10 000, sans interroger à nouveau la base. Quel élément convient ?"
    },
    "options": [
      {
        "en": "Decision",
        "fr": "Decision"
      },
      {
        "en": "Collection Filter",
        "fr": "Collection Filter"
      },
      {
        "en": "Collection Sort",
        "fr": "Collection Sort"
      },
      {
        "en": "Get Records",
        "fr": "Get Records"
      }
    ],
    "answer": 1,
    "explanation": {
      "en": "Collection Filter keeps the items of an existing collection that meet conditions, with no extra query.",
      "fr": "Collection Filter garde les éléments d’une collection existante qui remplissent des conditions, sans requête supplémentaire."
    },
    "distractorExplanations": {
      "en": [
        "A Decision chooses a path for the flow. It does not build a filtered collection.",
        "",
        "Sort changes the order and can limit the count, but does not filter by Amount.",
        "It runs a new query, which the requirement wants to avoid."
      ],
      "fr": [
        "Une Decision choisit un chemin. Elle ne construit pas une collection filtrée.",
        "",
        "Le tri change l’ordre et peut limiter le nombre, mais ne filtre pas sur l’Amount.",
        "Il lance une nouvelle requête, ce que l’énoncé veut éviter."
      ]
    }
  },
  {
    "id": "hard9-q48",
    "domain": "automation",
    "lessonId": "lesson-08",
    "topicId": "record-triggered-flow",
    "type": "single",
    "question": {
      "en": "Users must be blocked from deleting an Account that has open Opportunities, with a clear message, without code. What should the admin build?",
      "fr": "Les utilisateurs ne doivent pas pouvoir supprimer un Account qui a des Opportunities ouvertes, avec un message clair, sans code. Que doit construire l’admin ?"
    },
    "options": [
      {
        "en": "A validation rule on Account",
        "fr": "Une validation rule sur Account"
      },
      {
        "en": "Remove Delete on Account from all profiles",
        "fr": "Retirer Delete sur Account de tous les profils"
      },
      {
        "en": "A before-delete flow with Custom Error",
        "fr": "Un flow before-delete avec Custom Error"
      },
      {
        "en": "An approval process on Account",
        "fr": "Un processus d’approbation sur Account"
      }
    ],
    "answer": 2,
    "explanation": {
      "en": "Record-triggered flows can run before a record is deleted, and the Custom Error element stops the operation with a message.",
      "fr": "Les record-triggered flows peuvent s’exécuter avant la suppression, et l’élément Custom Error arrête l’opération avec un message."
    },
    "distractorExplanations": {
      "en": [
        "Validation rules run on save, not on delete.",
        "It blocks every deletion, even of Accounts without open deals.",
        "",
        "Approvals handle submitted records. They do not intercept deletions."
      ],
      "fr": [
        "Les validation rules s’exécutent à l’enregistrement, pas à la suppression.",
        "Cela bloque toute suppression, même des Accounts sans affaire ouverte.",
        "",
        "Les approbations traitent les records soumis. Elles n’interceptent pas les suppressions."
      ]
    }
  },
  {
    "id": "hard9-q49",
    "domain": "automation",
    "lessonId": "lesson-08",
    "topicId": "screen-scheduled-flow",
    "type": "single",
    "question": {
      "en": "A screen flow lets agents close a Case and update a field on the related Asset, but agents have no Edit access on Asset. Which flow setting lets the flow update the Asset anyway?",
      "fr": "Un screen flow permet aux agents de fermer un Case et de mettre à jour un champ de l’Asset lié, mais ils n’ont pas l’édition sur Asset. Quel réglage permet au flow de mettre l’Asset à jour malgré tout ?"
    },
    "options": [
      {
        "en": "Add a fault path",
        "fr": "Ajouter un chemin d’erreur"
      },
      {
        "en": "Launch it as a subflow",
        "fr": "Le lancer comme subflow"
      },
      {
        "en": "Make it a schedule-triggered flow",
        "fr": "En faire un schedule-triggered flow"
      },
      {
        "en": "Run the flow in system context",
        "fr": "Exécuter le flow en contexte système"
      }
    ],
    "answer": 3,
    "explanation": {
      "en": "A flow can run in user context or in system context. System context ignores the user’s object permissions, so use it carefully.",
      "fr": "Un flow peut s’exécuter en contexte utilisateur ou système. Le contexte système ignore les permissions de l’utilisateur : à utiliser avec prudence."
    },
    "distractorExplanations": {
      "en": [
        "A fault path handles the error. It does not prevent it.",
        "A subflow follows the context it is given. Calling it does not add access.",
        "The agent must run it during the Case, so a schedule does not fit.",
        ""
      ],
      "fr": [
        "Un chemin d’erreur gère l’erreur. Il ne l’évite pas.",
        "Un subflow suit le contexte qu’on lui donne. L’appeler n’ajoute pas d’accès.",
        "L’agent doit le lancer pendant le Case : un planning ne convient pas.",
        ""
      ]
    }
  },
  {
    "id": "hard9-q50",
    "domain": "automation",
    "lessonId": "lesson-08",
    "topicId": "approvals",
    "type": "single",
    "question": {
      "en": "When a discount request is approved, its Status must become \"Approved\" and the record must be unlocked for further edits. Where should the admin configure this?",
      "fr": "Quand une demande de remise est approuvée, son Status doit passer à « Approved » et le record doit être déverrouillé. Où l’admin doit-il le configurer ?"
    },
    "options": [
      {
        "en": "In the final approval actions",
        "fr": "Dans les actions d’approbation finale"
      },
      {
        "en": "In a record-triggered flow on Status",
        "fr": "Dans un record-triggered flow sur Status"
      },
      {
        "en": "In the recall actions",
        "fr": "Dans les actions de rappel"
      },
      {
        "en": "In the initial submission actions",
        "fr": "Dans les actions de soumission initiale"
      }
    ],
    "answer": 0,
    "explanation": {
      "en": "Final approval actions run when the last approval is given; they can update fields and set the record lock to unlocked.",
      "fr": "Les actions d’approbation finale s’exécutent à la dernière approbation ; elles peuvent mettre à jour des champs et déverrouiller le record."
    },
    "distractorExplanations": {
      "en": [
        "",
        "Status is not updated by the approval yet, so nothing would trigger the flow.",
        "Recall actions run when the submitter withdraws the request.",
        "They run when the record is submitted, before anyone approves."
      ],
      "fr": [
        "",
        "Status n’est pas encore mis à jour par l’approbation : rien ne déclencherait le flow.",
        "Les actions de rappel s’exécutent quand le demandeur retire sa demande.",
        "Elles s’exécutent à la soumission, avant toute approbation."
      ]
    }
  },
  {
    "id": "hard9-q51",
    "domain": "automation",
    "lessonId": "lesson-08",
    "topicId": "automation-governance",
    "type": "single",
    "question": {
      "en": "Flow error emails currently go to the admin who last edited each flow. The team wants them sent to a shared support mailbox. Where should the admin change this?",
      "fr": "Les emails d’erreur des flows vont à l’admin qui a modifié chaque flow en dernier. L’équipe veut les envoyer à une boîte partagée. Où l’admin doit-il le changer ?"
    },
    "options": [
      {
        "en": "In Email Deliverability, as a default sender",
        "fr": "Dans Email Deliverability, comme expéditeur"
      },
      {
        "en": "In Process Automation Settings, via Apex exception recipients",
        "fr": "Dans Process Automation Settings, via les destinataires Apex"
      },
      {
        "en": "In each flow, add a fault path with an email",
        "fr": "Dans chaque flow, ajouter un chemin d’erreur avec un email"
      },
      {
        "en": "In the running user of each flow",
        "fr": "Dans l’utilisateur d’exécution de chaque flow"
      }
    ],
    "answer": 1,
    "explanation": {
      "en": "Process Automation Settings let flow and process error emails go to the last modifier or to the Apex exception email recipients list.",
      "fr": "Process Automation Settings permettent d’envoyer les erreurs de flow au dernier modificateur ou à la liste des destinataires d’exceptions Apex."
    },
    "distractorExplanations": {
      "en": [
        "Deliverability decides which emails Salesforce sends at all, not who receives flow errors.",
        "",
        "It works but must be built in every flow, and unhandled errors still go to the last editor.",
        "The running user does not decide where error emails go."
      ],
      "fr": [
        "La délivrabilité décide quels emails Salesforce envoie, pas qui reçoit les erreurs de flow.",
        "",
        "Ça fonctionne mais doit être construit dans chaque flow, et les erreurs non gérées vont toujours au dernier éditeur.",
        "L’utilisateur d’exécution ne décide pas où vont les emails d’erreur."
      ]
    }
  },
  {
    "id": "hard9-q52",
    "domain": "automation",
    "lessonId": "lesson-08",
    "topicId": "flow-builder",
    "type": "multiple",
    "question": {
      "en": "A record-triggered flow must email the customer when a Case is closed. Which two flow actions can send this email? Choose 2.",
      "fr": "Un record-triggered flow doit envoyer un email au client à la fermeture d’un Case. Quelles deux actions de flow peuvent envoyer cet email ? Choisis 2."
    },
    "options": [
      {
        "en": "An outbound message",
        "fr": "Un outbound message"
      },
      {
        "en": "A Post to Chatter action",
        "fr": "Une action Post to Chatter"
      },
      {
        "en": "An existing email alert, called as an action",
        "fr": "Une email alert existante, appelée comme action"
      },
      {
        "en": "An auto-response rule",
        "fr": "Une règle d’auto-réponse"
      },
      {
        "en": "The Send Email action",
        "fr": "L’action Send Email"
      }
    ],
    "answer": [
      2,
      4
    ],
    "explanation": {
      "en": "Flows can send email with the Send Email core action or by calling an email alert that uses an email template.",
      "fr": "Les flows envoient des emails avec l’action Send Email ou en appelant une email alert qui utilise un modèle."
    },
    "distractorExplanations": {
      "en": [
        "Outbound messages send data to an external endpoint, not emails to people.",
        "A Chatter post is internal and does not reach the customer’s inbox.",
        "",
        "Auto-response rules are not flow actions and only run on new web or email Cases.",
        ""
      ],
      "fr": [
        "Les outbound messages envoient des données à un système externe, pas des emails à des personnes.",
        "Un post Chatter est interne et n’arrive pas dans la boîte du client.",
        "",
        "Les règles d’auto-réponse ne sont pas des actions de flow et ne jouent que sur les nouveaux Cases web ou email.",
        ""
      ]
    }
  },
  {
    "id": "hard9-q53",
    "domain": "automation",
    "lessonId": "lesson-08",
    "topicId": "flow-builder",
    "type": "single",
    "question": {
      "en": "A flow fails for one sales rep but works for the admin. The admin wants to debug it with the rep’s permissions, in a sandbox. What should the admin do?",
      "fr": "Un flow échoue pour un commercial mais fonctionne pour l’admin. L’admin veut le déboguer avec les permissions du commercial, en sandbox. Que doit-il faire ?"
    },
    "options": [
      {
        "en": "Give the rep the System Administrator profile",
        "fr": "Donner au commercial le profil System Administrator"
      },
      {
        "en": "Read Setup Audit Trail",
        "fr": "Lire Setup Audit Trail"
      },
      {
        "en": "Debug the flow as that user",
        "fr": "Déboguer le flow en tant que cet utilisateur"
      },
      {
        "en": "Activate a new version of the flow",
        "fr": "Activer une nouvelle version du flow"
      }
    ],
    "answer": 2,
    "explanation": {
      "en": "Flow Builder debug can run a flow as another user when that option is enabled, to reproduce errors tied to their access.",
      "fr": "Le débogage de Flow Builder peut exécuter un flow en tant qu’un autre utilisateur si l’option est activée, pour reproduire des erreurs liées à ses accès."
    },
    "distractorExplanations": {
      "en": [
        "The error would disappear without explaining which permission is missing.",
        "It lists configuration changes, not the path and values of a flow run.",
        "",
        "A new version changes the flow without showing why it failed."
      ],
      "fr": [
        "L’erreur disparaîtrait sans expliquer quelle permission manque.",
        "Il liste les changements de configuration, pas le chemin et les valeurs d’une exécution.",
        "",
        "Une nouvelle version change le flow sans montrer pourquoi il échouait."
      ]
    }
  },
  {
    "id": "hard9-q54",
    "domain": "automation",
    "lessonId": "lesson-08",
    "topicId": "flow-builder",
    "type": "single",
    "question": {
      "en": "A flow uses Get Records to find the Contract of an Account, then updates a field on it. It fails when the Account has no Contract. How should the admin fix it?",
      "fr": "Un flow utilise Get Records pour trouver le Contract d’un Account, puis met à jour un champ dessus. Il échoue quand l’Account n’a pas de Contract. Comment corriger ?"
    },
    "options": [
      {
        "en": "Increase the Get Records record limit",
        "fr": "Augmenter la limite de records du Get Records"
      },
      {
        "en": "Turn the flow into a before-save flow",
        "fr": "Transformer le flow en flow before-save"
      },
      {
        "en": "Add a second Get Records with the same filter",
        "fr": "Ajouter un second Get Records avec le même filtre"
      },
      {
        "en": "A Decision checking the record for null",
        "fr": "Une Decision qui teste si le record est vide"
      }
    ],
    "answer": 3,
    "explanation": {
      "en": "When Get Records finds nothing, the variable is null. A Decision should check for it before elements that use the record.",
      "fr": "Quand Get Records ne trouve rien, la variable est vide (null). Une Decision doit le vérifier avant les éléments qui utilisent le record."
    },
    "distractorExplanations": {
      "en": [
        "The problem is no record found, not too many records.",
        "Before-save flows cannot update other records such as the Contract.",
        "It would also return nothing for these Accounts.",
        ""
      ],
      "fr": [
        "Le problème est l’absence de record, pas un nombre trop élevé.",
        "Les flows before-save ne peuvent pas modifier d’autres records comme le Contract.",
        "Il ne renverrait rien non plus pour ces Accounts.",
        ""
      ]
    }
  },
  {
    "id": "hard9-q55",
    "domain": "automation",
    "lessonId": "lesson-08",
    "topicId": "record-triggered-flow",
    "type": "single",
    "question": {
      "en": "When a Contact’s Mailing Country changes, the same value must be copied to a field on its parent Account. Which record-triggered flow configuration fits?",
      "fr": "Quand le Mailing Country d’un Contact change, la même valeur doit être copiée dans un champ de son Account parent. Quelle configuration de record-triggered flow convient ?"
    },
    "options": [
      {
        "en": "An after-save flow on Contact that updates the parent Account",
        "fr": "Un flow after-save sur Contact qui met à jour l’Account parent"
      },
      {
        "en": "A cross-object formula on Contact",
        "fr": "Une formule inter-objets sur Contact"
      },
      {
        "en": "A before-save flow on Account",
        "fr": "Un flow before-save sur Account"
      },
      {
        "en": "A before-save flow on Contact that updates the Account",
        "fr": "Un flow before-save sur Contact qui met à jour l’Account"
      }
    ],
    "answer": 0,
    "explanation": {
      "en": "Updating related records, including a parent, needs an after-save record-triggered flow on the object that changed.",
      "fr": "Modifier des records liés, parent compris, exige un record-triggered flow after-save sur l’objet qui a changé."
    },
    "distractorExplanations": {
      "en": [
        "",
        "Formulas read parent values. They cannot write to the Account.",
        "It runs when the Account is saved, not when the Contact changes.",
        "Before-save flows can only change the triggering record, not its parent."
      ],
      "fr": [
        "",
        "Les formules lisent les valeurs du parent. Elles n’écrivent pas sur l’Account.",
        "Il s’exécute quand l’Account est enregistré, pas quand le Contact change.",
        "Les flows before-save ne modifient que le record déclencheur, pas son parent."
      ]
    }
  },
  {
    "id": "hard9-q56",
    "domain": "agentforce",
    "lessonId": "lesson-09",
    "topicId": "agent-builder",
    "type": "multiple",
    "question": {
      "en": "Which two can the admin add to a topic as agent actions? Choose 2.",
      "fr": "Quels deux éléments l’admin peut-il ajouter à un topic comme actions d’agent ? Choisis 2."
    },
    "options": [
      {
        "en": "A report",
        "fr": "Un rapport"
      },
      {
        "en": "A page layout",
        "fr": "Une page layout"
      },
      {
        "en": "A validation rule",
        "fr": "Une validation rule"
      },
      {
        "en": "A prompt template",
        "fr": "Un prompt template"
      },
      {
        "en": "An autolaunched flow",
        "fr": "Un autolaunched flow"
      }
    ],
    "answer": [
      3,
      4
    ],
    "explanation": {
      "en": "Agent actions can be flows, Apex invocable methods or prompt templates, plus standard actions provided by Salesforce.",
      "fr": "Les actions d’agent peuvent être des flows, des méthodes Apex invocables ou des prompt templates, plus des actions standard de Salesforce."
    },
    "distractorExplanations": {
      "en": [
        "Reports display data but cannot be added as agent actions.",
        "A layout defines how a record looks. It is not an action.",
        "Validation rules run on save. They are not invocable actions.",
        "",
        ""
      ],
      "fr": [
        "Les rapports affichent des données mais ne s’ajoutent pas comme actions d’agent.",
        "Une layout définit l’affichage d’un record. Ce n’est pas une action.",
        "Les validation rules s’exécutent à l’enregistrement. Ce ne sont pas des actions invocables.",
        "",
        ""
      ]
    }
  },
  {
    "id": "hard9-q57",
    "domain": "agentforce",
    "lessonId": "lesson-09",
    "topicId": "agent-builder",
    "type": "single",
    "question": {
      "en": "While testing in Agent Builder, the admin wants to see which topic the agent chose and which actions it ran for a given question. Where can the admin see this?",
      "fr": "En test dans Agent Builder, l’admin veut voir quel topic l’agent a choisi et quelles actions il a lancées pour une question. Où peut-il le voir ?"
    },
    "options": [
      {
        "en": "In Login History of the agent user",
        "fr": "Dans le Login History de l’agent user"
      },
      {
        "en": "In the conversation preview’s plan details",
        "fr": "Dans le détail du plan de l’aperçu"
      },
      {
        "en": "In Setup Audit Trail",
        "fr": "Dans Setup Audit Trail"
      },
      {
        "en": "In the Debug Logs of the admin",
        "fr": "Dans les debug logs de l’admin"
      }
    ],
    "answer": 1,
    "explanation": {
      "en": "Agent Builder’s conversation preview shows, for each response, the plan: the topic selected and the actions run with their inputs and outputs.",
      "fr": "L’aperçu de conversation d’Agent Builder montre, pour chaque réponse, le plan : le topic choisi et les actions lancées avec leurs entrées et sorties."
    },
    "distractorExplanations": {
      "en": [
        "Login History shows sign-ins, not topics or actions.",
        "",
        "It records configuration changes, not how the agent reasoned.",
        "Debug logs show code execution, not the agent’s plan in a readable form."
      ],
      "fr": [
        "Login History montre des connexions, pas des topics ni des actions.",
        "",
        "Il enregistre les changements de configuration, pas le raisonnement de l’agent.",
        "Les debug logs montrent l’exécution du code, pas le plan de l’agent de façon lisible."
      ]
    }
  },
  {
    "id": "hard9-q58",
    "domain": "agentforce",
    "lessonId": "lesson-09",
    "topicId": "prompt-builder",
    "type": "single",
    "question": {
      "en": "A prompt template must answer from 2,000 PDF product manuals that are not stored as Salesforce records. Which grounding approach fits?",
      "fr": "Un prompt template doit répondre à partir de 2 000 manuels produits en PDF qui ne sont pas des records Salesforce. Quelle méthode d’ancrage (grounding) convient ?"
    },
    "options": [
      {
        "en": "A related list merge field on Product",
        "fr": "Un champ de fusion de liste associée sur Product"
      },
      {
        "en": "Paste all manuals into the template instructions",
        "fr": "Coller tous les manuels dans les instructions du template"
      },
      {
        "en": "A Data Cloud retriever over the manuals",
        "fr": "Un retriever Data Cloud sur les manuels"
      },
      {
        "en": "Merge fields from the Product record",
        "fr": "Des champs de fusion du record Product"
      }
    ],
    "answer": 2,
    "explanation": {
      "en": "Retrieval-augmented generation uses a Data Cloud search index and retriever to add the most relevant passages to the prompt.",
      "fr": "La génération augmentée par récupération utilise un index de recherche Data Cloud et un retriever pour ajouter au prompt les passages les plus pertinents."
    },
    "distractorExplanations": {
      "en": [
        "Related lists bring child records, not document content.",
        "The prompt would be far too large and impossible to maintain.",
        "",
        "Merge fields read record fields, not the content of 2,000 PDF files."
      ],
      "fr": [
        "Les listes associées apportent des records enfants, pas le contenu de documents.",
        "Le prompt serait beaucoup trop long et impossible à maintenir.",
        "",
        "Les champs de fusion lisent des champs de records, pas le contenu de 2 000 PDF."
      ]
    }
  },
  {
    "id": "hard9-q59",
    "domain": "agentforce",
    "lessonId": "lesson-09",
    "topicId": "agentforce-overview",
    "type": "single",
    "question": {
      "en": "The admin cannot find Prompt Builder or Agentforce Agents in Setup, although the org has the required licenses. What should the admin do first?",
      "fr": "L’admin ne trouve ni Prompt Builder ni Agentforce Agents dans Setup, alors que l’org a les licences requises. Que doit-il faire en premier ?"
    },
    "options": [
      {
        "en": "Create a sandbox",
        "fr": "Créer une sandbox"
      },
      {
        "en": "Enable Chatter",
        "fr": "Activer Chatter"
      },
      {
        "en": "Install an AppExchange package for Agentforce",
        "fr": "Installer un package AppExchange pour Agentforce"
      },
      {
        "en": "Turn on Einstein generative AI in Einstein Setup",
        "fr": "Activer l’IA générative Einstein dans Einstein Setup"
      }
    ],
    "answer": 3,
    "explanation": {
      "en": "Generative AI features appear after Einstein is turned on in Einstein Setup and users get the related permission sets.",
      "fr": "Les fonctionnalités d’IA générative apparaissent après l’activation d’Einstein dans Einstein Setup et l’attribution des permission sets associés."
    },
    "distractorExplanations": {
      "en": [
        "A sandbox copies settings. The features would still be off.",
        "Chatter is unrelated to turning on generative AI features.",
        "These features are built into the platform once licensed and turned on.",
        ""
      ],
      "fr": [
        "Une sandbox copie les réglages. Les fonctionnalités resteraient désactivées.",
        "Chatter n’a rien à voir avec l’activation de l’IA générative.",
        "Ces fonctionnalités sont intégrées à la plateforme une fois sous licence et activées.",
        ""
      ]
    }
  },
  {
    "id": "hard9-q60",
    "domain": "agentforce",
    "lessonId": "lesson-09",
    "topicId": "trust-layer",
    "type": "single",
    "question": {
      "en": "Legal requires that credit card numbers and phone numbers in prompts never reach the external LLM in clear text. What should the admin configure?",
      "fr": "Le juridique exige que les numéros de carte bancaire et de téléphone présents dans les prompts n’atteignent jamais le LLM externe en clair. Que doit configurer l’admin ?"
    },
    "options": [
      {
        "en": "Trust Layer data masking",
        "fr": "Le data masking du Trust Layer"
      },
      {
        "en": "Trust Layer toxicity detection",
        "fr": "La détection de toxicité du Trust Layer"
      },
      {
        "en": "Shield Platform Encryption only",
        "fr": "Shield Platform Encryption seulement"
      },
      {
        "en": "Field-level security on the fields",
        "fr": "La sécurité au niveau du champ sur ces champs"
      }
    ],
    "answer": 0,
    "explanation": {
      "en": "Trust Layer data masking replaces sensitive values, by pattern or field, with placeholders before the prompt goes to the LLM, then restores them in the response.",
      "fr": "Le masquage du Trust Layer remplace les valeurs sensibles, par motif ou par champ, par des jetons avant l’envoi au LLM, puis les rétablit dans la réponse."
    },
    "distractorExplanations": {
      "en": [
        "",
        "Toxicity detection scores harmful language. It does not hide personal data.",
        "Encryption protects data at rest in Salesforce, not the text sent in prompts.",
        "FLS hides fields from users, but values typed in a conversation can still be sent."
      ],
      "fr": [
        "",
        "La détection de toxicité note le langage nuisible. Elle ne cache pas les données personnelles.",
        "Le chiffrement protège les données stockées dans Salesforce, pas le texte envoyé dans les prompts.",
        "La FLS cache des champs aux utilisateurs, mais des valeurs saisies dans une conversation peuvent encore partir."
      ]
    }
  }
];

window.ADMINPREP_DATA.mockQuestionSets.push(...[
  {
    "seriesNo": 4,
    "difficulty": "medium",
    "questionIds": [
      "hard4-q01",
      "hard4-q02",
      "hard4-q03",
      "hard4-q04",
      "hard4-q05",
      "hard4-q06",
      "hard4-q07",
      "hard4-q08",
      "hard4-q09",
      "hard4-q10",
      "hard4-q11",
      "hard4-q12",
      "hard4-q13",
      "hard4-q14",
      "hard4-q15",
      "hard4-q16",
      "hard4-q17",
      "hard4-q18",
      "hard4-q19",
      "hard4-q20",
      "hard4-q21",
      "hard4-q22",
      "hard4-q23",
      "hard4-q24",
      "hard4-q25",
      "hard4-q26",
      "hard4-q27",
      "hard4-q28",
      "hard4-q29",
      "hard4-q30",
      "hard4-q31",
      "hard4-q32",
      "hard4-q33",
      "hard4-q34",
      "hard4-q35",
      "hard4-q36",
      "hard4-q37",
      "hard4-q38",
      "hard4-q39",
      "hard4-q40",
      "hard4-q41",
      "hard4-q42",
      "hard4-q43",
      "hard4-q44",
      "hard4-q45",
      "hard4-q46",
      "hard4-q47",
      "hard4-q48",
      "hard4-q49",
      "hard4-q50",
      "hard4-q51",
      "hard4-q52",
      "hard4-q53",
      "hard4-q54",
      "hard4-q55",
      "hard4-q56",
      "hard4-q57",
      "hard4-q58",
      "hard4-q59",
      "hard4-q60"
    ]
  },
  {
    "seriesNo": 5,
    "difficulty": "medium",
    "questionIds": [
      "hard5-q01",
      "hard5-q02",
      "hard5-q03",
      "hard5-q04",
      "hard5-q05",
      "hard5-q06",
      "hard5-q07",
      "hard5-q08",
      "hard5-q09",
      "hard5-q10",
      "hard5-q11",
      "hard5-q12",
      "hard5-q13",
      "hard5-q14",
      "hard5-q15",
      "hard5-q16",
      "hard5-q17",
      "hard5-q18",
      "hard5-q19",
      "hard5-q20",
      "hard5-q21",
      "hard5-q22",
      "hard5-q23",
      "hard5-q24",
      "hard5-q25",
      "hard5-q26",
      "hard5-q27",
      "hard5-q28",
      "hard5-q29",
      "hard5-q30",
      "hard5-q31",
      "hard5-q32",
      "hard5-q33",
      "hard5-q34",
      "hard5-q35",
      "hard5-q36",
      "hard5-q37",
      "hard5-q38",
      "hard5-q39",
      "hard5-q40",
      "hard5-q41",
      "hard5-q42",
      "hard5-q43",
      "hard5-q44",
      "hard5-q45",
      "hard5-q46",
      "hard5-q47",
      "hard5-q48",
      "hard5-q49",
      "hard5-q50",
      "hard5-q51",
      "hard5-q52",
      "hard5-q53",
      "hard5-q54",
      "hard5-q55",
      "hard5-q56",
      "hard5-q57",
      "hard5-q58",
      "hard5-q59",
      "hard5-q60"
    ]
  },
  {
    "seriesNo": 6,
    "difficulty": "medium",
    "questionIds": [
      "hard6-q01",
      "hard6-q02",
      "hard6-q03",
      "hard6-q04",
      "hard6-q05",
      "hard6-q06",
      "hard6-q07",
      "hard6-q08",
      "hard6-q09",
      "hard6-q10",
      "hard6-q11",
      "hard6-q12",
      "hard6-q13",
      "hard6-q14",
      "hard6-q15",
      "hard6-q16",
      "hard6-q17",
      "hard6-q18",
      "hard6-q19",
      "hard6-q20",
      "hard6-q21",
      "hard6-q22",
      "hard6-q23",
      "hard6-q24",
      "hard6-q25",
      "hard6-q26",
      "hard6-q27",
      "hard6-q28",
      "hard6-q29",
      "hard6-q30",
      "hard6-q31",
      "hard6-q32",
      "hard6-q33",
      "hard6-q34",
      "hard6-q35",
      "hard6-q36",
      "hard6-q37",
      "hard6-q38",
      "hard6-q39",
      "hard6-q40",
      "hard6-q41",
      "hard6-q42",
      "hard6-q43",
      "hard6-q44",
      "hard6-q45",
      "hard6-q46",
      "hard6-q47",
      "hard6-q48",
      "hard6-q49",
      "hard6-q50",
      "hard6-q51",
      "hard6-q52",
      "hard6-q53",
      "hard6-q54",
      "hard6-q55",
      "hard6-q56",
      "hard6-q57",
      "hard6-q58",
      "hard6-q59",
      "hard6-q60"
    ]
  },
  {
    "seriesNo": 7,
    "difficulty": "hard",
    "questionIds": [
      "hard7-q01",
      "hard7-q02",
      "hard7-q03",
      "hard7-q04",
      "hard7-q05",
      "hard7-q06",
      "hard7-q07",
      "hard7-q08",
      "hard7-q09",
      "hard7-q10",
      "hard7-q11",
      "hard7-q12",
      "hard7-q13",
      "hard7-q14",
      "hard7-q15",
      "hard7-q16",
      "hard7-q17",
      "hard7-q18",
      "hard7-q19",
      "hard7-q20",
      "hard7-q21",
      "hard7-q22",
      "hard7-q23",
      "hard7-q24",
      "hard7-q25",
      "hard7-q26",
      "hard7-q27",
      "hard7-q28",
      "hard7-q29",
      "hard7-q30",
      "hard7-q31",
      "hard7-q32",
      "hard7-q33",
      "hard7-q34",
      "hard7-q35",
      "hard7-q36",
      "hard7-q37",
      "hard7-q38",
      "hard7-q39",
      "hard7-q40",
      "hard7-q41",
      "hard7-q42",
      "hard7-q43",
      "hard7-q44",
      "hard7-q45",
      "hard7-q46",
      "hard7-q47",
      "hard7-q48",
      "hard7-q49",
      "hard7-q50",
      "hard7-q51",
      "hard7-q52",
      "hard7-q53",
      "hard7-q54",
      "hard7-q55",
      "hard7-q56",
      "hard7-q57",
      "hard7-q58",
      "hard7-q59",
      "hard7-q60"
    ]
  },
  {
    "seriesNo": 8,
    "difficulty": "hard",
    "questionIds": [
      "hard8-q01",
      "hard8-q02",
      "hard8-q03",
      "hard8-q04",
      "hard8-q05",
      "hard8-q06",
      "hard8-q07",
      "hard8-q08",
      "hard8-q09",
      "hard8-q10",
      "hard8-q11",
      "hard8-q12",
      "hard8-q13",
      "hard8-q14",
      "hard8-q15",
      "hard8-q16",
      "hard8-q17",
      "hard8-q18",
      "hard8-q19",
      "hard8-q20",
      "hard8-q21",
      "hard8-q22",
      "hard8-q23",
      "hard8-q24",
      "hard8-q25",
      "hard8-q26",
      "hard8-q27",
      "hard8-q28",
      "hard8-q29",
      "hard8-q30",
      "hard8-q31",
      "hard8-q32",
      "hard8-q33",
      "hard8-q34",
      "hard8-q35",
      "hard8-q36",
      "hard8-q37",
      "hard8-q38",
      "hard8-q39",
      "hard8-q40",
      "hard8-q41",
      "hard8-q42",
      "hard8-q43",
      "hard8-q44",
      "hard8-q45",
      "hard8-q46",
      "hard8-q47",
      "hard8-q48",
      "hard8-q49",
      "hard8-q50",
      "hard8-q51",
      "hard8-q52",
      "hard8-q53",
      "hard8-q54",
      "hard8-q55",
      "hard8-q56",
      "hard8-q57",
      "hard8-q58",
      "hard8-q59",
      "hard8-q60"
    ]
  },
  {
    "seriesNo": 9,
    "difficulty": "hard",
    "questionIds": [
      "hard9-q01",
      "hard9-q02",
      "hard9-q03",
      "hard9-q04",
      "hard9-q05",
      "hard9-q06",
      "hard9-q07",
      "hard9-q08",
      "hard9-q09",
      "hard9-q10",
      "hard9-q11",
      "hard9-q12",
      "hard9-q13",
      "hard9-q14",
      "hard9-q15",
      "hard9-q16",
      "hard9-q17",
      "hard9-q18",
      "hard9-q19",
      "hard9-q20",
      "hard9-q21",
      "hard9-q22",
      "hard9-q23",
      "hard9-q24",
      "hard9-q25",
      "hard9-q26",
      "hard9-q27",
      "hard9-q28",
      "hard9-q29",
      "hard9-q30",
      "hard9-q31",
      "hard9-q32",
      "hard9-q33",
      "hard9-q34",
      "hard9-q35",
      "hard9-q36",
      "hard9-q37",
      "hard9-q38",
      "hard9-q39",
      "hard9-q40",
      "hard9-q41",
      "hard9-q42",
      "hard9-q43",
      "hard9-q44",
      "hard9-q45",
      "hard9-q46",
      "hard9-q47",
      "hard9-q48",
      "hard9-q49",
      "hard9-q50",
      "hard9-q51",
      "hard9-q52",
      "hard9-q53",
      "hard9-q54",
      "hard9-q55",
      "hard9-q56",
      "hard9-q57",
      "hard9-q58",
      "hard9-q59",
      "hard9-q60"
    ]
  }
]);
