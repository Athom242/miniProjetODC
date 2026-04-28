// ⚠️ IMPORTANT : pas d’extension .ts dans les imports en TypeScript (sauf config spéciale)
import type { SiteConfig } from "./types/configSite.types";

export const config: SiteConfig = {
  siteName: "DEV DATA P8",
  description: "Plateforme d'exercices HTML, CSS et JavaScript",

  authors: [
    {
      name: "Ton Nom",
      github: "https://github.com/tonprofil"
    }
  ],

  navigation: [
    { label: "Bloc 1", targetId: "bloc-1" },
    { label: "Bloc 2", targetId: "bloc-2" },
    { label: "Bloc 3", targetId: "bloc-3" },
    { label: "Bloc 4", targetId: "bloc-4" },
    { label: "Bloc 5", targetId: "bloc-5" },
    { label: "Bloc 6", targetId: "bloc-6" }
  ],

  languages: [
    { code: "fr", label: "Français", default: true }
  ],

  blocks: [
    {
      id: "bloc-1",
      title: "Structure + style + interaction simple",

      research: [
        {
          title: "Bases du web",
          content: [
            "HTML structure la page",
            "CSS gère le style",
            "JavaScript gère les interactions",
            "Une page HTML contient head et body",
            "CSS et JS sont liés via <link> et <script>"
          ]
        }
      ],

      exercises: [
        {
          id: "ex-1",
          title: "Bouton interactif",
          description: [
            "Créer un titre",
            "Créer un bouton"
          ],
          features: [
            "Changer le texte au clic",
            "Changer la couleur du texte"
          ]
        }
      ]
    },

    {
      id: "bloc-2",
      title: "Mise en forme + événements",

      research: [
        {
          title: "Bases HTML et JS",
          content: [
            "Balises : div, p, h1, button",
            "Sélecteurs CSS",
            "Événements : click, mouseover"
          ]
        }
      ],

      exercises: [
        {
          id: "ex-2",
          title: "Carte utilisateur",
          description: [
            "Afficher un nom",
            "Afficher une description",
            "Ajouter un bouton"
          ],
          features: [
            "Changer la couleur au survol",
            "Afficher un message au clic"
          ]
        }
      ]
    },

    {
      id: "bloc-3",
      title: "Formulaires",

      research: [
        {
          title: "Formulaires HTML",
          content: [
            "input, label, button",
            "Récupérer les valeurs en JavaScript",
            "Validation des champs"
          ]
        }
      ],

      exercises: [
        {
          id: "ex-3",
          title: "Formulaire complet",
          description: [
            "Nom, âge, sexe",
            "Loisirs, pays, commentaire"
          ],
          features: [
            "Afficher les données",
            "Vérifier que les champs ne sont pas vides"
          ]
        }
      ]
    },

    {
      id: "bloc-4",
      title: "Manipulation du DOM",

      research: [
        {
          title: "DOM",
          content: [
            "Le DOM représente la page HTML",
            "querySelector et getElementById",
            "Modifier le contenu HTML avec JavaScript"
          ]
        }
      ],

      exercises: [
        {
          id: "ex-4",
          title: "Liste dynamique",
          description: [
            "Champ input",
            "Bouton ajouter"
          ],
          features: [
            "Ajouter des éléments dans une liste"
          ]
        }
      ]
    },

    {
      id: "bloc-5",
      title: "Interaction dynamique",

      research: [
        {
          title: "Interactions JS",
          content: [
            "classList (add, remove)",
            "Modifier le style avec JavaScript",
            "Notion d’état"
          ]
        }
      ],

      exercises: [
        {
          id: "ex-5",
          title: "Mode sombre",
          description: [
            "Créer un bouton"
          ],
          features: [
            "Changer le thème clair / sombre"
          ]
        }
      ]
    },

    {
      id: "bloc-6",
      title: "Mini projet - ToDo List",

      research: [
        {
          title: "Application complète",
          content: [
            "Gestion des utilisateurs",
            "Gestion des tâches",
            "Utilisation du localStorage",
            "Responsive design"
          ]
        }
      ],

      exercises: [
        {
          id: "ex-6",
          title: "To-Do List",
          description: [
            "Ajouter / modifier / archiver utilisateur",
            "Ajouter / supprimer tâche",
            "Assigner une tâche",
            "Marquer comme terminé"
          ],
          features: [
            "Sauvegarde dans le localStorage",
            "Filtrer les tâches par utilisateur"
          ]
        }
      ]
    }
  ],

  theme: {
    primaryColor: "#4f46e5",
    darkMode: false
  },

  social: {
    github: "https://github.com/tonprofil"
  }
};