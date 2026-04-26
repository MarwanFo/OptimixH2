# OptiMixH2 - Simulation Intelligente pour un Hydrogène Vert

OptiMixH2 est une plateforme SaaS innovante conçue pour optimiser le mix énergétique nécessaire à la production d'hydrogène vert au Maroc. En s'appuyant sur l'intelligence artificielle et des données géographiques locales précises, elle permet aux industriels et investisseurs de simuler la rentabilité et l'impact écologique de leurs projets.

## 🚀 Fonctionnalités Clés

- **Wizard Intelligent** : Un parcours guidé en plusieurs étapes pour définir les besoins en hydrogène, le budget et la localisation.
- **Optimisation Multi-critères** : Algorithmes calculant le meilleur compromis entre coût de production (LCOH), émissions de CO2 et stabilité du réseau.
- **Trois Niveaux de Service** :
  - **Simple** : Aperçu rapide et scénario unique.
  - **VIP** : Comparaison de 3 fronts de Pareto (Coût min, CO2 min, Équilibre).
  - **Avancée** : Analyses financières poussées (VAN, TRI), simulation de sensibilité et export de rapports PDF.
- **Cartographie Interactive** : Sélection basée sur les potentiels éoliens et solaires de plus de 50 villes marocaines.

## 🛠️ Stack Technique

- **Frontend** : React 18, Vite, TypeScript
- **Style & Animations** : CSS Modules, Framer Motion (Design Premium & Responsive)
- **Backend & Auth** : Supabase (PostgreSQL, Edge Functions)
- **Icônes** : Lucide React

## 📦 Installation

1. **Cloner le repository** :
   ```bash
   git clone <votre-repo-url>
   ```

2. **Installer les dépendances** :
   ```bash
   npm install
   ```

3. **Configuration de l'environnement** :
   Créez un fichier `.env` à la racine et ajoutez vos clés Supabase (voir `.env.example`) :
   ```env
   VITE_SUPABASE_URL=votre_url
   VITE_SUPABASE_ANON_KEY=votre_cle_anon
   ```

4. **Lancer le serveur de développement** :
   ```bash
   npm run dev
   ```

## 🏗️ Architecture du Projet

Le projet suit une architecture modulaire basée sur les fonctionnalités :
- `src/features/` : Logique métier spécifique (Wizard, Dashboard, Auth).
- `src/hooks/` : Gestion d'état personnalisée (ex: `useWizard`).
- `src/lib/` : Clients et configurations (Supabase).
- `src/types/` : Typage TypeScript strict pour la simulation énergétique.

---
© 2026 OptiMixH2 - Tous droits réservés.
