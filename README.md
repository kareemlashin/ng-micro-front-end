# Micro-Frontend Project Setup Guide

## Step-by-Step Commands to Create This Project

### Step 1: Create Nx Workspace
```bash
npx create-nx-workspace@latest micro-frontend --preset=apps --nxCloud=skip
cd micro-frontend
```

### Step 2: Install Required Dependencies
```bash
npm install @angular-architects/module-federation@^20.0.0
npm install @nx/module-federation@22.4.2
npm install @nx/angular@^22.4.2
npm install @angular/core@~21.1.0 @angular/common@~21.1.0 @angular/router@~21.1.0
npm install @angular-devkit/build-angular@~21.1.0
npm install @nx/webpack@22.4.2
```

### Step 3: Create Shell Application (Host)
```bash
npx nx g @nx/angular:application shell --directory=apps/shell --routing=true --style=scss --standalone=true
```

### Step 4: Configure Shell for Module Federation
```bash
npx nx g @nx/module-federation:host shell --remotes=web,auth,register,dashboard,admin,suber,guest,subAdmin
```

### Step 5: Create Remote Applications
```bash
# Create web remote
npx nx g @nx/angular:application web --directory=web --routing=true --style=scss --standalone=true
npx nx g @nx/module-federation:remote web --host=shell

# Create auth remote
npx nx g @nx/angular:application auth --directory=auth --routing=true --style=scss --standalone=true
npx nx g @nx/module-federation:remote auth --host=shell

# Create register remote
npx nx g @nx/angular:application register --directory=register --routing=true --style=scss --standalone=true
npx nx g @nx/module-federation:remote register --host=shell

# Create dashboard remote
npx nx g @nx/angular:application dashboard --directory=dashboard --routing=true --style=scss --standalone=true
npx nx g @nx/module-federation:remote dashboard --host=shell

# Create admin remote
npx nx g @nx/angular:application admin --directory=admin --routing=true --style=scss --standalone=true
npx nx g @nx/module-federation:remote admin --host=shell

# Create suber remote
npx nx g @nx/angular:application suber --directory=suber --routing=true --style=scss --standalone=true
npx nx g @nx/module-federation:remote suber --host=shell

# Create guest remote
npx nx g @nx/angular:application guest --directory=guest --routing=true --style=scss --standalone=true
npx nx g @nx/module-federation:remote guest --host=shell

# Create subAdmin remote
npx nx g @nx/angular:application subAdmin --directory=subAdmin --routing=true --style=scss --standalone=true
npx nx g @nx/module-federation:remote subAdmin --host=shell
```

### Step 6: Configure Shell project.json
Update `apps/shell/project.json`:
- Add `"index": "apps/shell/src/index.html"` in build options
- Change `"browser"` to `"main": "apps/shell/src/main.ts"`
- Remove SSR properties (`server`, `ssr`, `outputMode`) if present

### Step 7: Configure Remote Ports in project.json
Update each remote's `project.json` with unique ports:
- `web`: port 4201
- `auth`: port 4202
- `register`: port 4203
- `dashboard`: port 4204
- `admin`: port 4205
- `suber`: port 4206
- `guest`: port 4207
- `subAdmin`: port 4208

### Step 8: Update tsconfig.base.json
Add path mappings for all remotes:
```json
"paths": {
  "web/Routes": ["web/src/app/remote-entry/entry.routes.ts"],
  "auth/Routes": ["auth/src/app/remote-entry/entry.routes.ts"],
  "register/Routes": ["register/src/app/remote-entry/entry.routes.ts"],
  "dashboard/Routes": ["dashboard/src/app/remote-entry/entry.routes.ts"],
  "admin/Routes": ["admin/src/app/remote-entry/entry.routes.ts"],
  "suber/Routes": ["suber/src/app/remote-entry/entry.routes.ts"],
  "guest/Routes": ["guest/src/app/remote-entry/entry.routes.ts"],
  "subAdmin/Routes": ["subAdmin/src/app/remote-entry/entry.routes.ts"]
}
```

### Step 9: Configure Shell Routes
Update `apps/shell/src/app/app.routes.ts` to load remote routes:
```typescript
export const appRoutes: Route[] = [
  {
    path: 'web',
    loadChildren: () => import('web/Routes').then((m) => m!.remoteRoutes),
  },
  {
    path: 'auth',
    loadChildren: () => import('auth/Routes').then((m) => m!.remoteRoutes),
  },
  // ... add all other remotes
];
```

### Step 10: Run the Project
```bash
npx nx serve shell
```

The application will be available at `http://localhost:4200`

## Quick Reference Commands

### Run Shell (Host)
```bash
npx nx serve shell
```

### Run Individual Remotes
```bash
npx nx serve web      # Port 4201
npx nx serve auth     # Port 4202
npx nx serve register # Port 4203
npx nx serve dashboard # Port 4204
```

### Build for Production
```bash
npx nx build shell
npx nx build web
npx nx build auth
# ... build other remotes
```

### Run Tests
```bash
npx nx test shell
npx nx test web
```

### Lint
```bash
npx nx lint shell
npx nx lint web
```
