# MufradCure — Technical Specification

## Dependencies

- react-router-dom (routing)
- recharts (charts: Mizaaj progression, distribution donut)
- lucide-react (icons)
- shadcn/ui components (pre-installed)

## Component Inventory

### shadcn/ui Components Used
- Button, Card, Input, Label, Badge, Avatar, Tabs, Dialog, Sheet, Dropdown Menu, Select, Slider, Checkbox, Table, Separator, ScrollArea, Tooltip, Progress, Alert

### Custom Components

**Layout Components**
- `AppLayout` — Main layout with sidebar + content area
- `Sidebar` — Navigation sidebar (patient + admin variants)
- `TopBar` — Header with breadcrumb, notifications, user
- `MobileNav` — Bottom tab bar for mobile patient view

**Auth Components**
- `WelcomeScreen` — Splash/landing page
- `AuthForm` — Login/Register toggle form

**Dashboard Components**
- `StatCard` — Metric display card
- `MizaajRing` — Circular progress indicator for Mizaaj code
- `CodeProgression` — 6-circle sequential code visualizer
- `ConfidenceBadge` — High/Moderate/Low badge
- `DiagnosisTable` — Recent diagnoses table
- `TreatmentPathCard` — Current/next code with arrow

**Diagnosis Flow Components**
- `PhaseAForm` — Nabz, Boul, Zaban inputs
- `NabzInput` — Button-group selectors for pulse characteristics
- `BoulInput` — Color swatches + dropdown selectors
- `ZabanInput` — Tongue characteristic selectors
- `PhaseBForm` — Symptom search, selection, severity sliders
- `SymptomSelector` — Searchable symptom dropdown
- `SymptomCard` — Selected symptom with severity slider
- `DiagnosisResults` — Full results display
- `MedicineCard` — Prescribed medicine display
- `DietPlanCard` — Recommended/avoid diet lists

**History Components**
- `SessionList` — List of diagnosis sessions
- `SessionDetail` — Detailed view of selected session

**Admin Components**
- `AdminStatsRow` — Admin dashboard stat cards
- `PatientDatabaseTable` — Patient records table
- `MizaajDistributionChart` — Donut chart (Recharts)
- `RecentActivityFeed` — Activity log list
- `MedicineForm` — Medicine CRUD form
- `DiseaseForm` — Disease CRUD form
- `MLModelTable` — Model versions table
- `RetrainPanel` — Manual retrain section
- `SystemLogsTable` — Logs display

**Shared Components**
- `BilingualLabel` — EN + UR label component
- `CodeBadge` — Mizaaj code pill badge
- `EmptyState` — Empty state illustration
- `PageHeader` — Page title with breadcrumb

## Animation Implementation

| Animation | Library | Implementation | Complexity |
|-----------|---------|----------------|------------|
| Page fade-in | CSS | keyframe animation on mount | Low |
| Stagger children | CSS | animation-delay incremental | Low |
| Count-up numbers | Custom hook | useCountUp with requestAnimationFrame | Low |
| Circular ring draw | CSS/inline SVG | stroke-dasharray animation | Medium |
| Tab crossfade | CSS | opacity transition | Low |
| Card hover lift | Tailwind | hover:translate-y + shadow | Low |
| Sidebar slide | CSS transform | translateX transition | Low |
| Button select bounce | CSS | scale keyframe on active | Low |
| Slider thumb scale | CSS | transform on drag | Low |
| Toast slide-in | CSS | translateX + opacity | Low |
| Modal backdrop | CSS | opacity fade | Low |
| Code progression stagger | CSS | animation-delay per circle | Low |
| Chart segment animate | Recharts | animationBegin + animationDuration | Low |
| Logo float | CSS | translateY infinite loop | Low |
| Skeleton shimmer | CSS | background-position animation | Low |
| Shake error | CSS | translateX keyframe | Low |

## State Management

React Context for global state:
- `AuthContext` — user, role, login/logout
- `DiagnosisContext` — current diagnosis form data, results
- `UIContext` — sidebar state, theme, toasts

Local state for page-specific data:
- Form inputs with useState
- Table sorting/filtering
- Modal/sheet open states

## Routing

```
/                  → WelcomeScreen
/login             → AuthForm (login)
/register          → AuthForm (register)
/patient           → PatientDashboard
/patient/diagnose  → NewDiagnosis
/patient/results   → DiagnosisResults
/patient/history   → DiagnosisHistory
/patient/medicines → MyMedicines
/patient/diet      → MyDietPlan
/patient/profile   → PatientProfile
/followup/:token   → FollowupForm
/admin             → AdminDashboard
/admin/medicines   → MedicineManagement
/admin/diseases    → DiseaseManagement
/admin/patients    → PatientSearch
/admin/ml          → MLModelHealth
/admin/logs        → SystemLogs
```

## Mock Data

All data in `src/data/mockData.ts`:
- Mizaaj states (6)
- Diseases (10+)
- Medicines (8+)
- Symptoms by body region (30+)
- Patient sessions (6+)
- Admin patients (5+)
- ML model versions (3+)
- System activity logs (8+)
- System logs (15+)

## Key Decisions

1. **No backend** — All interactions are mock clicks with local state
2. **Responsive** — Mobile-first with sidebar as Sheet on small screens
3. **Bilingual** — Every label has English + Urdu using custom BilingualLabel component
4. **Urdu font** — Load Noto Nastaliq Urdu from Google Fonts
5. **Chart library** — Recharts for all data visualization
6. **Routing** — React Router with lazy loading for code splitting
