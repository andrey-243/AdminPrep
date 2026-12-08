// AdminPrep "Which tool?" drill: short situations, pick the right feature.
// Same question schema as app-data.js. Loaded after app-data.js. Original practice content.
window.ADMINPREP_DATA.toolDrill = [
  {
    "id": "tool-q01",
    "domain": "automation",
    "lessonId": "lesson-08",
    "topicId": "automation-governance",
    "type": "single",
    "question": {
      "en": "Block saving an Opportunity as Closed Won when the Amount is empty.",
      "fr": "Empêcher d’enregistrer une Opportunity en Closed Won si le montant est vide."
    },
    "options": [
      {
        "en": "Validation Rule",
        "fr": "Validation Rule"
      },
      {
        "en": "Record-Triggered Flow",
        "fr": "Record-Triggered Flow"
      },
      {
        "en": "Approval Process",
        "fr": "Approval Process"
      },
      {
        "en": "Duplicate Rule",
        "fr": "Duplicate Rule"
      }
    ],
    "answer": 0,
    "explanation": {
      "en": "Validation rules block a save with an error message when a formula is true.",
      "fr": "Une validation rule bloque l’enregistrement avec un message quand sa formule est vraie."
    },
    "distractorExplanations": {
      "en": [
        "",
        "A flow could show an error, but a validation rule does it with one formula and less maintenance.",
        "An approval asks someone to decide; here the rule is fixed and needs no human.",
        "Duplicate rules compare records with each other, not field values on one record."
      ],
      "fr": [
        "",
        "Un flow pourrait afficher une erreur, mais une validation rule le fait avec une seule formule et moins de maintenance.",
        "Une approbation fait décider quelqu’un ; ici la règle est fixe et ne demande personne.",
        "Les duplicate rules comparent des records entre eux, pas les valeurs d’un seul record."
      ]
    }
  },
  {
    "id": "tool-q02",
    "domain": "automation",
    "lessonId": "lesson-08",
    "topicId": "approvals",
    "type": "single",
    "question": {
      "en": "Discounts above 20% must be accepted by the sales director before the quote goes out.",
      "fr": "Les remises au-delà de 20 % doivent être acceptées par le directeur commercial avant l’envoi du devis."
    },
    "options": [
      {
        "en": "Validation Rule",
        "fr": "Validation Rule"
      },
      {
        "en": "Approval Process",
        "fr": "Approval Process"
      },
      {
        "en": "Escalation Rule",
        "fr": "Escalation Rule"
      },
      {
        "en": "Assignment Rule",
        "fr": "Assignment Rule"
      }
    ],
    "answer": 1,
    "explanation": {
      "en": "A human decision (approve or reject) with record locking is the job of an approval process.",
      "fr": "Une décision humaine (approuver ou rejeter) avec verrouillage du record, c’est le rôle d’un approval process."
    },
    "distractorExplanations": {
      "en": [
        "It would simply block discounts above 20%; nobody could accept them.",
        "",
        "Escalation rules apply to Cases left open too long.",
        "Assignment rules choose an owner for leads or cases; they do not ask for a decision."
      ],
      "fr": [
        "Elle bloquerait simplement les remises au-delà de 20 % ; personne ne pourrait les accepter.",
        "",
        "Les escalation rules concernent les Cases restés ouverts trop longtemps.",
        "Les assignment rules choisissent un propriétaire de leads ou cases ; elles ne demandent pas de décision."
      ]
    }
  },
  {
    "id": "tool-q03",
    "domain": "automation",
    "lessonId": "lesson-08",
    "topicId": "record-triggered-flow",
    "type": "single",
    "question": {
      "en": "When a Case is closed, automatically create a follow-up Task for the account owner.",
      "fr": "Quand un Case est fermé, créer automatiquement une tâche de suivi pour le propriétaire du compte."
    },
    "options": [
      {
        "en": "Before-save record-triggered flow",
        "fr": "Record-triggered flow before-save"
      },
      {
        "en": "After-save record-triggered flow",
        "fr": "Record-triggered flow after-save"
      },
      {
        "en": "Screen flow",
        "fr": "Screen flow"
      },
      {
        "en": "Formula field",
        "fr": "Champ formule"
      }
    ],
    "answer": 1,
    "explanation": {
      "en": "Creating related records on save requires an after-save record-triggered flow.",
      "fr": "Créer des records liés à l’enregistrement demande un record-triggered flow after-save."
    },
    "distractorExplanations": {
      "en": [
        "Before-save flows can only change the record being saved, not create a Task.",
        "",
        "A screen flow waits for a user to launch it; this must happen automatically.",
        "A formula only displays a value; it never creates records."
      ],
      "fr": [
        "Un flow before-save ne peut modifier que le record enregistré, pas créer une tâche.",
        "",
        "Un screen flow attend qu’un utilisateur le lance ; ici tout doit être automatique.",
        "Une formule affiche une valeur ; elle ne crée jamais de records."
      ]
    }
  },
  {
    "id": "tool-q04",
    "domain": "automation",
    "lessonId": "lesson-08",
    "topicId": "record-triggered-flow",
    "type": "single",
    "question": {
      "en": "Fill the Region field on Account from Billing Country every time the account is saved, as fast as possible.",
      "fr": "Remplir le champ Region de l’Account à partir du Billing Country à chaque enregistrement, le plus vite possible."
    },
    "options": [
      {
        "en": "Before-save record-triggered flow",
        "fr": "Record-triggered flow before-save"
      },
      {
        "en": "After-save record-triggered flow",
        "fr": "Record-triggered flow after-save"
      },
      {
        "en": "Schedule-triggered flow",
        "fr": "Schedule-triggered flow"
      },
      {
        "en": "Validation Rule",
        "fr": "Validation Rule"
      }
    ],
    "answer": 0,
    "explanation": {
      "en": "Same-record field updates are fastest in a before-save flow (fast field updates).",
      "fr": "Les mises à jour du même record sont plus rapides en flow before-save (fast field updates)."
    },
    "distractorExplanations": {
      "en": [
        "",
        "It works but needs an extra update of the same record, which is slower.",
        "It runs on a schedule, so Region would be wrong until the next run.",
        "A validation rule can block a save but cannot set a value."
      ],
      "fr": [
        "",
        "Ça marche, mais il faut une mise à jour supplémentaire du même record, plus lente.",
        "Il tourne selon un planning : Region serait faux jusqu’au prochain passage.",
        "Une validation rule peut bloquer mais ne peut pas renseigner une valeur."
      ]
    }
  },
  {
    "id": "tool-q05",
    "domain": "automation",
    "lessonId": "lesson-08",
    "topicId": "screen-scheduled-flow",
    "type": "single",
    "question": {
      "en": "Agents need a step-by-step form to log a product return, launched from the Case page.",
      "fr": "Les agents ont besoin d’un formulaire pas à pas pour enregistrer un retour produit, lancé depuis la page Case."
    },
    "options": [
      {
        "en": "Screen flow",
        "fr": "Screen flow"
      },
      {
        "en": "Autolaunched flow",
        "fr": "Autolaunched flow"
      },
      {
        "en": "Approval Process",
        "fr": "Approval Process"
      },
      {
        "en": "Path",
        "fr": "Path"
      }
    ],
    "answer": 0,
    "explanation": {
      "en": "Screen flows guide users through screens and can be launched from a Lightning page or a quick action.",
      "fr": "Les screen flows guident l’utilisateur par écrans, lancés depuis une page Lightning ou une quick action."
    },
    "distractorExplanations": {
      "en": [
        "",
        "Autolaunched flows have no screens to guide a user.",
        "Approvals route a record for a decision, not a guided data entry.",
        "Path shows stages and tips but does not collect data step by step."
      ],
      "fr": [
        "",
        "Un autolaunched flow n’a pas d’écrans pour guider l’utilisateur.",
        "Une approbation fait décider sur un record, pas une saisie guidée.",
        "Path montre des étapes et conseils mais ne collecte pas de données pas à pas."
      ]
    }
  },
  {
    "id": "tool-q06",
    "domain": "automation",
    "lessonId": "lesson-08",
    "topicId": "screen-scheduled-flow",
    "type": "single",
    "question": {
      "en": "Every night, close Cases that have been in \"Waiting on Customer\" for more than 30 days.",
      "fr": "Chaque nuit, fermer les Cases en « Waiting on Customer » depuis plus de 30 jours."
    },
    "options": [
      {
        "en": "Schedule-triggered flow",
        "fr": "Schedule-triggered flow"
      },
      {
        "en": "Escalation Rule",
        "fr": "Escalation Rule"
      },
      {
        "en": "Before-save record-triggered flow",
        "fr": "Record-triggered flow before-save"
      },
      {
        "en": "Auto-Response Rule",
        "fr": "Auto-Response Rule"
      }
    ],
    "answer": 0,
    "explanation": {
      "en": "A schedule-triggered flow runs at a set time on all records matching its filters.",
      "fr": "Un schedule-triggered flow s’exécute à heure fixe sur tous les records filtrés."
    },
    "distractorExplanations": {
      "en": [
        "",
        "Escalation reassigns or notifies; it does not close cases.",
        "It only runs when a case is saved, and these cases are not being edited.",
        "It emails the customer when a case is created; it does not process old cases."
      ],
      "fr": [
        "",
        "L’escalade réassigne ou notifie ; elle ne ferme pas les cases.",
        "Il ne tourne qu’à l’enregistrement, or ces cases ne sont pas modifiés.",
        "Il envoie un email à la création ; il ne traite pas les anciens cases."
      ]
    }
  },
  {
    "id": "tool-q07",
    "domain": "automation",
    "lessonId": "lesson-08",
    "topicId": "record-triggered-flow",
    "type": "single",
    "question": {
      "en": "Send a reminder to the owner 7 days before an Opportunity’s Close Date.",
      "fr": "Envoyer un rappel au propriétaire 7 jours avant la Close Date d’une Opportunity."
    },
    "options": [
      {
        "en": "Scheduled path in a record-triggered flow",
        "fr": "Scheduled path dans un record-triggered flow"
      },
      {
        "en": "Before-save record-triggered flow",
        "fr": "Record-triggered flow before-save"
      },
      {
        "en": "Report subscription",
        "fr": "Abonnement à un rapport"
      },
      {
        "en": "Approval Process",
        "fr": "Approval Process"
      }
    ],
    "answer": 0,
    "explanation": {
      "en": "Scheduled paths run actions relative to a date field of each record.",
      "fr": "Les scheduled paths exécutent des actions relatives à une date de chaque record."
    },
    "distractorExplanations": {
      "en": [
        "",
        "It runs only at save time and cannot send emails.",
        "It sends a report on a schedule, not a per-record reminder tied to its own date.",
        "Nothing needs to be approved here."
      ],
      "fr": [
        "",
        "Il ne tourne qu’à l’enregistrement et ne peut pas envoyer d’email.",
        "Il envoie un rapport selon un planning, pas un rappel par record lié à sa date.",
        "Rien n’est à approuver ici."
      ]
    }
  },
  {
    "id": "tool-q08",
    "domain": "data-analytics",
    "lessonId": "lesson-06",
    "topicId": "import-wizard",
    "type": "single",
    "question": {
      "en": "Import 8,000 new Contacts from a trade show CSV, avoiding duplicates by email, with no software to install.",
      "fr": "Importer 8 000 nouveaux Contacts d’un salon (CSV), en évitant les doublons par email, sans rien installer."
    },
    "options": [
      {
        "en": "Data Import Wizard",
        "fr": "Data Import Wizard"
      },
      {
        "en": "Data Loader",
        "fr": "Data Loader"
      },
      {
        "en": "Data Export Service",
        "fr": "Data Export Service"
      },
      {
        "en": "Mass Transfer",
        "fr": "Mass Transfer"
      }
    ],
    "answer": 0,
    "explanation": {
      "en": "The wizard runs in the browser, handles up to 50,000 records and can match Contacts by email.",
      "fr": "L’assistant tourne dans le navigateur, gère jusqu’à 50 000 records et peut rapprocher les Contacts par email."
    },
    "distractorExplanations": {
      "en": [
        "",
        "It works, but needs a desktop install and has no built-in duplicate check on email.",
        "It only exports data.",
        "It changes record owners; it does not import."
      ],
      "fr": [
        "",
        "Ça marche, mais il faut l’installer et il n’a pas de contrôle de doublons intégré sur l’email.",
        "Il ne fait qu’exporter.",
        "Il change les propriétaires ; il n’importe pas."
      ]
    }
  },
  {
    "id": "tool-q09",
    "domain": "data-analytics",
    "lessonId": "lesson-06",
    "topicId": "data-loader",
    "type": "single",
    "question": {
      "en": "Delete 200,000 obsolete Task records every quarter, from a scheduled script.",
      "fr": "Supprimer 200 000 tâches obsolètes chaque trimestre, depuis un script planifié."
    },
    "options": [
      {
        "en": "Data Import Wizard",
        "fr": "Data Import Wizard"
      },
      {
        "en": "Data Loader (command line)",
        "fr": "Data Loader (ligne de commande)"
      },
      {
        "en": "Mass Delete Records",
        "fr": "Mass Delete Records"
      },
      {
        "en": "Recycle Bin",
        "fr": "Corbeille"
      }
    ],
    "answer": 1,
    "explanation": {
      "en": "Data Loader handles large volumes and its command-line mode can be scheduled.",
      "fr": "Data Loader gère les gros volumes et son mode ligne de commande se planifie."
    },
    "distractorExplanations": {
      "en": [
        "It cannot delete records and is limited to 50,000.",
        "",
        "It works by hand from Setup, in batches, and cannot be scheduled.",
        "The Recycle Bin restores deleted records; it does not delete them."
      ],
      "fr": [
        "Il ne supprime pas et est limité à 50 000.",
        "",
        "Il s’utilise à la main depuis Setup, par lots, sans planification.",
        "La corbeille restaure des records ; elle ne supprime pas."
      ]
    }
  },
  {
    "id": "tool-q10",
    "domain": "data-analytics",
    "lessonId": "lesson-06",
    "topicId": "data-quality",
    "type": "single",
    "question": {
      "en": "Warn reps, without blocking them, when they create a Lead whose company and email match an existing Lead.",
      "fr": "Avertir les commerciaux, sans les bloquer, quand ils créent un Lead dont la société et l’email existent déjà."
    },
    "options": [
      {
        "en": "Validation Rule",
        "fr": "Validation Rule"
      },
      {
        "en": "Matching rule + duplicate rule with Alert",
        "fr": "Matching rule + duplicate rule en Alert"
      },
      {
        "en": "Unique field attribute",
        "fr": "Attribut Unique sur un champ"
      },
      {
        "en": "Lead Assignment Rule",
        "fr": "Lead Assignment Rule"
      }
    ],
    "answer": 1,
    "explanation": {
      "en": "The matching rule finds similar Leads; the duplicate rule action \"Allow with alert\" warns without blocking.",
      "fr": "La matching rule trouve les Leads proches ; l’action « Allow » avec alerte prévient sans bloquer."
    },
    "distractorExplanations": {
      "en": [
        "It only sees the record being saved, not other Leads, and it can only block.",
        "",
        "It always blocks and works on one custom field only.",
        "It sets the owner; it does not detect duplicates."
      ],
      "fr": [
        "Elle ne voit que le record enregistré, pas les autres Leads, et ne sait que bloquer.",
        "",
        "Il bloque toujours et ne porte que sur un champ personnalisé.",
        "Elle définit le propriétaire ; elle ne détecte pas les doublons."
      ]
    }
  },
  {
    "id": "tool-q11",
    "domain": "data-analytics",
    "lessonId": "lesson-06",
    "topicId": "export-backup",
    "type": "single",
    "question": {
      "en": "Keep an automatic monthly CSV copy of all data, without installing anything.",
      "fr": "Garder automatiquement chaque mois une copie CSV de toutes les données, sans rien installer."
    },
    "options": [
      {
        "en": "Data Export Service",
        "fr": "Data Export Service"
      },
      {
        "en": "Data Loader export",
        "fr": "Export Data Loader"
      },
      {
        "en": "Reporting snapshot",
        "fr": "Reporting snapshot"
      },
      {
        "en": "Sandbox refresh",
        "fr": "Rafraîchissement de sandbox"
      }
    ],
    "answer": 0,
    "explanation": {
      "en": "Data Export Service schedules weekly or monthly CSV exports from Setup.",
      "fr": "Data Export Service planifie des exports CSV hebdomadaires ou mensuels depuis Setup."
    },
    "distractorExplanations": {
      "en": [
        "",
        "It needs a desktop install and its own scheduling setup.",
        "It stores report results in a custom object, not a full data backup.",
        "A sandbox is a test copy, not a backup you can download."
      ],
      "fr": [
        "",
        "Il faut l’installer et configurer sa propre planification.",
        "Il stocke des résultats de rapport dans un objet, pas une sauvegarde complète.",
        "Une sandbox est une copie de test, pas une sauvegarde téléchargeable."
      ]
    }
  },
  {
    "id": "tool-q12",
    "domain": "data-analytics",
    "lessonId": "lesson-06",
    "topicId": "mass-transfer-delete",
    "type": "single",
    "question": {
      "en": "A territory changes hands: move 600 Accounts and their open Opportunities from one rep to another.",
      "fr": "Un secteur change de main : déplacer 600 Accounts et leurs Opportunities ouvertes d’un commercial à un autre."
    },
    "options": [
      {
        "en": "Mass Transfer Accounts",
        "fr": "Mass Transfer Accounts"
      },
      {
        "en": "Data Import Wizard",
        "fr": "Data Import Wizard"
      },
      {
        "en": "Sharing Rule",
        "fr": "Sharing Rule"
      },
      {
        "en": "Role Hierarchy",
        "fr": "Role Hierarchy"
      }
    ],
    "answer": 0,
    "explanation": {
      "en": "Mass Transfer Accounts moves accounts and, with them, related open opportunities of the previous owner.",
      "fr": "Mass Transfer Accounts déplace les comptes et, avec eux, les opportunités ouvertes de l’ancien propriétaire."
    },
    "distractorExplanations": {
      "en": [
        "",
        "It can update the Account owner, but related Opportunities would need a second import.",
        "It opens access; it does not change who owns the records.",
        "It controls visibility, not ownership."
      ],
      "fr": [
        "",
        "Il peut changer le propriétaire des Accounts, mais les Opportunities demanderaient un second import.",
        "Elle ouvre l’accès ; elle ne change pas le propriétaire.",
        "Elle contrôle la visibilité, pas la propriété."
      ]
    }
  },
  {
    "id": "tool-q13",
    "domain": "data-analytics",
    "lessonId": "lesson-07",
    "topicId": "report-filters",
    "type": "single",
    "question": {
      "en": "Show Accounts that have no open Cases.",
      "fr": "Afficher les Accounts qui n’ont aucun Case ouvert."
    },
    "options": [
      {
        "en": "Cross filter \"without Cases\" with a Status sub-filter",
        "fr": "Cross filter « without Cases » avec sous-filtre sur Status"
      },
      {
        "en": "Bucket field",
        "fr": "Bucket field"
      },
      {
        "en": "Row-level formula",
        "fr": "Row-level formula"
      },
      {
        "en": "Joined report",
        "fr": "Joined report"
      }
    ],
    "answer": 0,
    "explanation": {
      "en": "A cross filter \"without\" plus a sub-filter (Status not Closed) keeps only Accounts with no open Cases.",
      "fr": "Un cross filter « without » avec sous-filtre (Status différent de Closed) ne garde que les Accounts sans Case ouvert."
    },
    "distractorExplanations": {
      "en": [
        "",
        "Buckets group values; they cannot test the absence of related records.",
        "It calculates per row from report fields, not from missing children.",
        "It shows blocks side by side but does not filter parents without children."
      ],
      "fr": [
        "",
        "Les buckets regroupent des valeurs ; ils ne testent pas l’absence de records liés.",
        "Elle calcule par ligne à partir des champs, pas sur des enfants absents.",
        "Il montre des blocs côte à côte sans filtrer les parents sans enfants."
      ]
    }
  },
  {
    "id": "tool-q14",
    "domain": "data-analytics",
    "lessonId": "lesson-07",
    "topicId": "report-types",
    "type": "single",
    "question": {
      "en": "Group Opportunity amounts into \"Small\", \"Medium\" and \"Large\" in a report, without creating a field.",
      "fr": "Regrouper les montants d’Opportunity en « Petit », « Moyen », « Grand » dans un rapport, sans créer de champ."
    },
    "options": [
      {
        "en": "Formula field on Opportunity",
        "fr": "Champ formule sur Opportunity"
      },
      {
        "en": "Bucket field",
        "fr": "Bucket field"
      },
      {
        "en": "Cross filter",
        "fr": "Cross filter"
      },
      {
        "en": "Custom report type",
        "fr": "Custom report type"
      }
    ],
    "answer": 1,
    "explanation": {
      "en": "Bucket fields group values into categories directly in the report.",
      "fr": "Les bucket fields regroupent des valeurs en catégories directement dans le rapport."
    },
    "distractorExplanations": {
      "en": [
        "It works but creates a field, which is not wanted.",
        "",
        "It filters on related records; it does not create categories.",
        "It defines available objects and fields, not value groups."
      ],
      "fr": [
        "Ça marche mais crée un champ, ce qui n’est pas voulu.",
        "",
        "Il filtre sur des records liés ; il ne crée pas de catégories.",
        "Il définit les objets et champs disponibles, pas des groupes de valeurs."
      ]
    }
  },
  {
    "id": "tool-q15",
    "domain": "data-analytics",
    "lessonId": "lesson-07",
    "topicId": "dashboards",
    "type": "single",
    "question": {
      "en": "Each manager opens the same dashboard and must see only their own team’s numbers.",
      "fr": "Chaque manager ouvre le même dashboard et ne doit voir que les chiffres de son équipe."
    },
    "options": [
      {
        "en": "Dashboard with a fixed running user",
        "fr": "Dashboard avec utilisateur d’exécution fixe"
      },
      {
        "en": "Dynamic dashboard",
        "fr": "Dashboard dynamique"
      },
      {
        "en": "One dashboard per manager",
        "fr": "Un dashboard par manager"
      },
      {
        "en": "Report subscription",
        "fr": "Abonnement à un rapport"
      }
    ],
    "answer": 1,
    "explanation": {
      "en": "A dynamic dashboard runs as the logged-in user, so each viewer sees their own data.",
      "fr": "Un dashboard dynamique s’exécute en tant que lecteur : chacun voit ses données."
    },
    "distractorExplanations": {
      "en": [
        "Everyone would see the data visible to that one user.",
        "",
        "It works but multiplies maintenance for no reason.",
        "It emails a report; it does not adapt one dashboard to each viewer."
      ],
      "fr": [
        "Tout le monde verrait les données visibles par cet utilisateur.",
        "",
        "Ça marche mais multiplie la maintenance sans raison.",
        "Il envoie un rapport par email ; il n’adapte pas un dashboard à chaque lecteur."
      ]
    }
  },
  {
    "id": "tool-q16",
    "domain": "data-analytics",
    "lessonId": "lesson-07",
    "topicId": "analytics-limits",
    "type": "single",
    "question": {
      "en": "Track the number of open Opportunities at the end of each week over two years.",
      "fr": "Suivre le nombre d’Opportunities ouvertes à la fin de chaque semaine sur deux ans."
    },
    "options": [
      {
        "en": "Reporting snapshot",
        "fr": "Reporting snapshot"
      },
      {
        "en": "Historical Trend Reporting",
        "fr": "Historical Trend Reporting"
      },
      {
        "en": "Field History Tracking",
        "fr": "Field History Tracking"
      },
      {
        "en": "Dynamic dashboard",
        "fr": "Dashboard dynamique"
      }
    ],
    "answer": 0,
    "explanation": {
      "en": "A scheduled reporting snapshot stores report results over time in a custom object.",
      "fr": "Un reporting snapshot planifié stocke les résultats d’un rapport dans le temps."
    },
    "distractorExplanations": {
      "en": [
        "",
        "It only covers a few recent months, not two years.",
        "It logs field changes per record, not a weekly total.",
        "It shows current data only."
      ],
      "fr": [
        "",
        "Il ne couvre que quelques mois récents, pas deux ans.",
        "Il trace les changements par record, pas un total hebdomadaire.",
        "Il ne montre que les données actuelles."
      ]
    }
  },
  {
    "id": "tool-q17",
    "domain": "config",
    "lessonId": "lesson-02",
    "topicId": "profiles-permissions",
    "type": "single",
    "question": {
      "en": "Give 3 users of a shared profile the right to export reports, without changing the profile.",
      "fr": "Donner à 3 utilisateurs d’un profil partagé le droit d’exporter des rapports, sans toucher au profil."
    },
    "options": [
      {
        "en": "Permission Set",
        "fr": "Permission Set"
      },
      {
        "en": "Clone the profile",
        "fr": "Cloner le profil"
      },
      {
        "en": "Sharing Rule",
        "fr": "Sharing Rule"
      },
      {
        "en": "Role",
        "fr": "Role"
      }
    ],
    "answer": 0,
    "explanation": {
      "en": "Permission sets add permissions to specific users on top of their profile.",
      "fr": "Les permission sets ajoutent des permissions à certains utilisateurs en plus de leur profil."
    },
    "distractorExplanations": {
      "en": [
        "",
        "It works but creates a profile to maintain for one permission.",
        "Sharing opens record access, not system permissions like exporting.",
        "Roles drive record visibility, not permissions."
      ],
      "fr": [
        "",
        "Ça marche mais crée un profil à maintenir pour une seule permission.",
        "Le partage ouvre l’accès aux records, pas des permissions système comme l’export.",
        "Les rôles jouent sur la visibilité, pas sur les permissions."
      ]
    }
  },
  {
    "id": "tool-q18",
    "domain": "config",
    "lessonId": "lesson-02",
    "topicId": "role-hierarchy-sharing",
    "type": "single",
    "question": {
      "en": "Let the whole Support team read Opportunities from Key Accounts, while Opportunity OWD stays Private.",
      "fr": "Permettre à toute l’équipe Support de lire les Opportunities des grands comptes, l’OWD Opportunity restant Private."
    },
    "options": [
      {
        "en": "Criteria-based sharing rule",
        "fr": "Sharing rule à critères"
      },
      {
        "en": "Manual sharing",
        "fr": "Partage manuel"
      },
      {
        "en": "Change the OWD to Public Read Only",
        "fr": "Passer l’OWD en Public Read Only"
      },
      {
        "en": "Field-Level Security",
        "fr": "Field-Level Security"
      }
    ],
    "answer": 0,
    "explanation": {
      "en": "A criteria-based sharing rule opens records matching a condition to a group or role.",
      "fr": "Une sharing rule à critères ouvre les records qui remplissent une condition à un groupe ou un rôle."
    },
    "distractorExplanations": {
      "en": [
        "",
        "One record at a time: not scalable for a whole segment.",
        "Everyone would read all Opportunities, not only Key Accounts.",
        "FLS controls fields, not which records are visible."
      ],
      "fr": [
        "",
        "Un record à la fois : pas évolutif pour tout un segment.",
        "Tout le monde lirait toutes les Opportunities, pas seulement les grands comptes.",
        "La FLS contrôle les champs, pas les records visibles."
      ]
    }
  },
  {
    "id": "tool-q19",
    "domain": "config",
    "lessonId": "lesson-02",
    "topicId": "security-layers",
    "type": "single",
    "question": {
      "en": "Users may open Contacts but must not see the Birthdate field.",
      "fr": "Les utilisateurs peuvent ouvrir les Contacts mais ne doivent pas voir le champ Birthdate."
    },
    "options": [
      {
        "en": "Field-Level Security",
        "fr": "Field-Level Security"
      },
      {
        "en": "Remove the field from the page layout",
        "fr": "Retirer le champ de la page layout"
      },
      {
        "en": "OWD Private on Contact",
        "fr": "OWD Private sur Contact"
      },
      {
        "en": "Validation Rule",
        "fr": "Validation Rule"
      }
    ],
    "answer": 0,
    "explanation": {
      "en": "Field-Level Security hides a field everywhere: layouts, reports, search and API.",
      "fr": "La Field-Level Security masque un champ partout : layouts, rapports, recherche et API."
    },
    "distractorExplanations": {
      "en": [
        "",
        "The field would still appear in reports, list views and the API.",
        "OWD controls records, not fields.",
        "It controls saves, not visibility."
      ],
      "fr": [
        "",
        "Le champ resterait visible dans les rapports, les listes et l’API.",
        "L’OWD contrôle les records, pas les champs.",
        "Elle contrôle l’enregistrement, pas la visibilité."
      ]
    }
  },
  {
    "id": "tool-q20",
    "domain": "config",
    "lessonId": "lesson-02",
    "topicId": "login-security",
    "type": "single",
    "question": {
      "en": "A contractor’s access must stop tonight, but they are referenced in places that block deactivation.",
      "fr": "L’accès d’un prestataire doit s’arrêter ce soir, mais il est référencé à des endroits qui bloquent la désactivation."
    },
    "options": [
      {
        "en": "Freeze the user",
        "fr": "Geler l’utilisateur"
      },
      {
        "en": "Login Hours on the profile",
        "fr": "Heures de connexion du profil"
      },
      {
        "en": "Reset the password",
        "fr": "Réinitialiser le mot de passe"
      },
      {
        "en": "Remove the role",
        "fr": "Retirer le rôle"
      }
    ],
    "answer": 0,
    "explanation": {
      "en": "Freezing blocks login at once while the admin removes the references and then deactivates.",
      "fr": "Le gel bloque la connexion tout de suite, le temps de retirer les références puis de désactiver."
    },
    "distractorExplanations": {
      "en": [
        "",
        "They would also block every other user of that profile.",
        "The contractor could set a new password from the reset email.",
        "The user could still log in."
      ],
      "fr": [
        "",
        "Elles bloqueraient aussi tous les autres utilisateurs du profil.",
        "Le prestataire pourrait définir un nouveau mot de passe via l’email.",
        "L’utilisateur pourrait toujours se connecter."
      ]
    }
  },
  {
    "id": "tool-q21",
    "domain": "objects",
    "lessonId": "lesson-03",
    "topicId": "object-relationships",
    "type": "single",
    "question": {
      "en": "Total the Amount of Invoice Lines on each Invoice; lines must be deleted with their invoice.",
      "fr": "Totaliser le montant des lignes de facture sur chaque facture ; les lignes doivent être supprimées avec leur facture."
    },
    "options": [
      {
        "en": "Master-detail relationship + roll-up summary",
        "fr": "Relation master-detail + roll-up summary"
      },
      {
        "en": "Lookup relationship + formula field",
        "fr": "Relation lookup + champ formule"
      },
      {
        "en": "Junction object",
        "fr": "Junction object"
      },
      {
        "en": "Cross filter",
        "fr": "Cross filter"
      }
    ],
    "answer": 0,
    "explanation": {
      "en": "Master-detail gives cascade delete and enables roll-up summary fields on the master.",
      "fr": "Le master-detail donne la suppression en cascade et permet les roll-ups sur le maître."
    },
    "distractorExplanations": {
      "en": [
        "",
        "A formula on the parent cannot read its children, and lookups do not cascade-delete by default.",
        "A junction object builds many-to-many links; here each line has one invoice.",
        "It filters reports; it does not store a total on the record."
      ],
      "fr": [
        "",
        "Une formule sur le parent ne lit pas ses enfants, et un lookup ne supprime pas en cascade par défaut.",
        "Un junction object crée du plusieurs-à-plusieurs ; ici chaque ligne a une seule facture.",
        "Il filtre des rapports ; il ne stocke pas de total sur le record."
      ]
    }
  },
  {
    "id": "tool-q22",
    "domain": "objects",
    "lessonId": "lesson-03",
    "topicId": "object-relationships",
    "type": "single",
    "question": {
      "en": "A Student can join many Courses and a Course has many Students.",
      "fr": "Un étudiant peut suivre plusieurs cours et un cours a plusieurs étudiants."
    },
    "options": [
      {
        "en": "Lookup from Student to Course",
        "fr": "Lookup de Student vers Course"
      },
      {
        "en": "Junction object with two master-detail fields",
        "fr": "Junction object avec deux master-detail"
      },
      {
        "en": "Hierarchical relationship",
        "fr": "Relation hiérarchique"
      },
      {
        "en": "Multi-select picklist of courses",
        "fr": "Picklist multi-sélection de cours"
      }
    ],
    "answer": 1,
    "explanation": {
      "en": "Many-to-many relationships use a junction object with two master-detail fields.",
      "fr": "Le plusieurs-à-plusieurs utilise un junction object avec deux master-detail."
    },
    "distractorExplanations": {
      "en": [
        "A single lookup gives each student only one course.",
        "",
        "Hierarchical relationships exist only on the User object.",
        "It stores text values, not real related records you can report on."
      ],
      "fr": [
        "Un seul lookup ne donne qu’un cours par étudiant.",
        "",
        "Les relations hiérarchiques n’existent que sur User.",
        "Elle stocke du texte, pas de vrais records liés exploitables en rapport."
      ]
    }
  },
  {
    "id": "tool-q23",
    "domain": "objects",
    "lessonId": "lesson-03",
    "topicId": "record-types-processes",
    "type": "single",
    "question": {
      "en": "B2B and B2C Opportunities need different Stage values and different page layouts.",
      "fr": "Les Opportunities B2B et B2C ont besoin d’étapes différentes et de layouts différentes."
    },
    "options": [
      {
        "en": "Record types with sales processes",
        "fr": "Record types avec sales processes"
      },
      {
        "en": "Dynamic Forms",
        "fr": "Dynamic Forms"
      },
      {
        "en": "Two Lightning apps",
        "fr": "Deux Lightning apps"
      },
      {
        "en": "Validation rules on Stage",
        "fr": "Validation rules sur Stage"
      }
    ],
    "answer": 0,
    "explanation": {
      "en": "Record types link a sales process (Stage values) and a page layout to each kind of Opportunity.",
      "fr": "Les record types relient un sales process (étapes) et une layout à chaque type d’Opportunity."
    },
    "distractorExplanations": {
      "en": [
        "",
        "It changes visible fields but cannot change the available Stage values.",
        "Apps change navigation, not Stage values or layouts per record.",
        "They block wrong values instead of offering the right list."
      ],
      "fr": [
        "",
        "Il change les champs visibles mais pas les valeurs de Stage disponibles.",
        "Les apps changent la navigation, pas les étapes ni les layouts par record.",
        "Elles bloquent les mauvaises valeurs au lieu de proposer la bonne liste."
      ]
    }
  },
  {
    "id": "tool-q24",
    "domain": "objects",
    "lessonId": "lesson-03",
    "topicId": "page-layouts",
    "type": "single",
    "question": {
      "en": "On the Case page, show \"Escalation Reason\" only when Priority is High.",
      "fr": "Sur la page Case, n’afficher « Escalation Reason » que si Priority vaut High."
    },
    "options": [
      {
        "en": "Dynamic Forms visibility rule",
        "fr": "Règle de visibilité Dynamic Forms"
      },
      {
        "en": "Page layout assignment",
        "fr": "Assignation de page layout"
      },
      {
        "en": "Field-Level Security",
        "fr": "Field-Level Security"
      },
      {
        "en": "Compact layout",
        "fr": "Compact layout"
      }
    ],
    "answer": 0,
    "explanation": {
      "en": "Dynamic Forms lets each field have its own visibility filter on the Lightning page.",
      "fr": "Dynamic Forms donne à chaque champ son propre filtre de visibilité sur la page Lightning."
    },
    "distractorExplanations": {
      "en": [
        "",
        "Layouts are chosen by profile and record type, not by field values.",
        "FLS hides a field per profile, whatever the data.",
        "It sets header fields, with no conditions."
      ],
      "fr": [
        "",
        "Les layouts dépendent du profil et du record type, pas des valeurs de champ.",
        "La FLS masque un champ par profil, quelles que soient les données.",
        "Elle définit les champs d’en-tête, sans condition."
      ]
    }
  },
  {
    "id": "tool-q25",
    "domain": "sales",
    "lessonId": "lesson-04",
    "topicId": "lead-management",
    "type": "single",
    "question": {
      "en": "New web leads from Germany must go to the DACH team queue automatically.",
      "fr": "Les nouveaux leads web d’Allemagne doivent aller automatiquement dans la file de l’équipe DACH."
    },
    "options": [
      {
        "en": "Lead Assignment Rule",
        "fr": "Lead Assignment Rule"
      },
      {
        "en": "Auto-Response Rule",
        "fr": "Auto-Response Rule"
      },
      {
        "en": "Sharing Rule",
        "fr": "Sharing Rule"
      },
      {
        "en": "Escalation Rule",
        "fr": "Escalation Rule"
      }
    ],
    "answer": 0,
    "explanation": {
      "en": "Lead assignment rules set the owner (user or queue) of new leads based on criteria.",
      "fr": "Les lead assignment rules définissent le propriétaire (utilisateur ou file) des nouveaux leads selon des critères."
    },
    "distractorExplanations": {
      "en": [
        "",
        "It emails the lead; it does not set the owner.",
        "It opens access but leaves the owner unchanged.",
        "Escalation rules are for Cases."
      ],
      "fr": [
        "",
        "Elle envoie un email au lead ; elle ne choisit pas le propriétaire.",
        "Elle ouvre l’accès mais ne change pas le propriétaire.",
        "Les escalation rules concernent les Cases."
      ]
    }
  },
  {
    "id": "tool-q26",
    "domain": "service",
    "lessonId": "lesson-04",
    "topicId": "service-automation",
    "type": "single",
    "question": {
      "en": "Customers who submit a case on the website must get an immediate email with their case number.",
      "fr": "Les clients qui soumettent un case sur le site doivent recevoir un email immédiat avec leur numéro."
    },
    "options": [
      {
        "en": "Case Auto-Response Rule",
        "fr": "Case Auto-Response Rule"
      },
      {
        "en": "Escalation Rule",
        "fr": "Escalation Rule"
      },
      {
        "en": "Case Assignment Rule",
        "fr": "Case Assignment Rule"
      },
      {
        "en": "Macro",
        "fr": "Macro"
      }
    ],
    "answer": 0,
    "explanation": {
      "en": "Auto-response rules send a templated email when a case is created from web or email.",
      "fr": "Les auto-response rules envoient un email modèle quand un case est créé par web ou email."
    },
    "distractorExplanations": {
      "en": [
        "",
        "It acts after a delay on open cases, not at creation.",
        "It routes the case to an owner; it does not email the customer.",
        "An agent runs a macro by hand; here no agent is involved."
      ],
      "fr": [
        "",
        "Elle agit après un délai sur des cases ouverts, pas à la création.",
        "Elle route le case ; elle n’envoie pas d’email au client.",
        "Un agent lance une macro à la main ; ici aucun agent n’intervient."
      ]
    }
  },
  {
    "id": "tool-q27",
    "domain": "service",
    "lessonId": "lesson-04",
    "topicId": "service-automation",
    "type": "single",
    "question": {
      "en": "Agents repeat the same 4 steps on many cases: change status, apply a template email, add a note.",
      "fr": "Les agents répètent les mêmes 4 étapes sur beaucoup de cases : changer le statut, envoyer un email modèle, ajouter une note."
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
        "en": "Approval Process",
        "fr": "Approval Process"
      },
      {
        "en": "Case Team",
        "fr": "Case Team"
      }
    ],
    "answer": 0,
    "explanation": {
      "en": "Macros record a series of actions that agents run in one click.",
      "fr": "Les macros enregistrent une suite d’actions que l’agent lance en un clic."
    },
    "distractorExplanations": {
      "en": [
        "",
        "It reacts to time, not to an agent’s repeated clicks.",
        "Nothing needs approval here.",
        "It adds collaborators to a case; it does not run actions."
      ],
      "fr": [
        "",
        "Elle réagit au temps, pas aux clics répétés d’un agent.",
        "Rien n’est à approuver ici.",
        "Elle ajoute des collaborateurs ; elle n’exécute pas d’actions."
      ]
    }
  },
  {
    "id": "tool-q28",
    "domain": "productivity",
    "lessonId": "lesson-05",
    "topicId": "mobile-app",
    "type": "single",
    "question": {
      "en": "Field reps want the 4 most useful Opportunity fields at the top of the record in the mobile app.",
      "fr": "Les commerciaux terrain veulent les 4 champs d’Opportunity les plus utiles en haut du record dans l’app mobile."
    },
    "options": [
      {
        "en": "Compact layout",
        "fr": "Compact layout"
      },
      {
        "en": "Page layout",
        "fr": "Page layout"
      },
      {
        "en": "Search layout",
        "fr": "Search layout"
      },
      {
        "en": "Briefcase Builder",
        "fr": "Briefcase Builder"
      }
    ],
    "answer": 0,
    "explanation": {
      "en": "The compact layout sets the key fields in the record header on desktop and mobile.",
      "fr": "La compact layout définit les champs clés de l’en-tête sur ordinateur et mobile."
    },
    "distractorExplanations": {
      "en": [
        "",
        "It controls the detail section, not the header.",
        "It controls search result columns.",
        "It picks offline records, not displayed fields."
      ],
      "fr": [
        "",
        "Elle gère la section détail, pas l’en-tête.",
        "Elle gère les colonnes des résultats de recherche.",
        "Il choisit les records hors ligne, pas les champs affichés."
      ]
    }
  },
  {
    "id": "tool-q29",
    "domain": "agentforce",
    "lessonId": "lesson-09",
    "topicId": "prompt-builder",
    "type": "single",
    "question": {
      "en": "Reps want a one-click AI draft of a follow-up email from the Opportunity page.",
      "fr": "Les commerciaux veulent un brouillon IA d’email de relance en un clic depuis l’Opportunity."
    },
    "options": [
      {
        "en": "Sales Email prompt template",
        "fr": "Prompt template Sales Email"
      },
      {
        "en": "Field Generation prompt template",
        "fr": "Prompt template Field Generation"
      },
      {
        "en": "Email alert in a flow",
        "fr": "Alerte email dans un flow"
      },
      {
        "en": "Macro",
        "fr": "Macro"
      }
    ],
    "answer": 0,
    "explanation": {
      "en": "Sales Email templates draft emails with AI in the email composer, grounded in record data.",
      "fr": "Les templates Sales Email rédigent des emails par IA dans l’éditeur, ancrés dans les données du record."
    },
    "distractorExplanations": {
      "en": [
        "",
        "It fills a record field, not an email draft.",
        "It sends a fixed template automatically; no AI draft to review.",
        "Macros are Service console actions without generative AI."
      ],
      "fr": [
        "",
        "Il remplit un champ du record, pas un brouillon d’email.",
        "Il envoie un modèle fixe automatiquement ; pas de brouillon IA à relire.",
        "Les macros sont des actions de console Service sans IA générative."
      ]
    }
  },
  {
    "id": "tool-q30",
    "domain": "agentforce",
    "lessonId": "lesson-09",
    "topicId": "agent-builder",
    "type": "single",
    "question": {
      "en": "A service agent must be able to check a customer’s warranty status in the ERP through an existing autolaunched flow.",
      "fr": "Un agent de service doit pouvoir vérifier la garantie d’un client dans l’ERP via un autolaunched flow existant."
    },
    "options": [
      {
        "en": "Agent action based on the flow",
        "fr": "Action d’agent basée sur le flow"
      },
      {
        "en": "Topic instructions only",
        "fr": "Uniquement des instructions de topic"
      },
      {
        "en": "Field Generation template",
        "fr": "Template Field Generation"
      },
      {
        "en": "Screen flow",
        "fr": "Screen flow"
      }
    ],
    "answer": 0,
    "explanation": {
      "en": "Agent actions let an agent call flows, Apex or prompt templates to get data or act.",
      "fr": "Les actions d’agent permettent d’appeler des flows, de l’Apex ou des prompt templates."
    },
    "distractorExplanations": {
      "en": [
        "",
        "Instructions guide reasoning but cannot fetch data.",
        "It writes text into a field; it does not query the ERP.",
        "Agents call autolaunched flows; screens need a human user."
      ],
      "fr": [
        "",
        "Les instructions guident le raisonnement mais ne récupèrent pas de données.",
        "Il écrit du texte dans un champ ; il n’interroge pas l’ERP.",
        "Les agents appellent des autolaunched flows ; les écrans exigent un humain."
      ]
    }
  }
];
