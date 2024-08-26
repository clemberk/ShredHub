# create-svelte

Everything you need to build a Svelte project, powered by [`create-svelte`](https://github.com/sveltejs/kit/tree/main/packages/create-svelte).

## Creating a project

If you're seeing this, you've probably already done this step. Congrats!

```bash
# create a new project in the current directory
npm create svelte@latest

# create a new project in my-app
npm create svelte@latest my-app
```

## Developing

Once you've created a project and installed dependencies with `npm install` (or `pnpm install` or `yarn`), start a development server:

```bash
npm run dev

# or start the server and open the app in a new browser tab
npm run dev -- --open
```

## Building

To create a production version of your app:

```bash
npm run build
```

You can preview the production build with `npm run preview`.

> To deploy your app, you may need to install an [adapter](https://kit.svelte.dev/docs/adapters) for your target environment.


## Getting the Backend (Supabase) running

1. Clone the Supabase repository: 
```bash
git clone --depth 1 https://github.com/supabase/supabase
```
2. Go into the docker directory
```bash
cd supabase/docker
```
3. Create a local .env file (copy the .env.example into the env file)
```bash
cp .env.example .env
```
You can change the DASHBOARD_USERNAME and DASHBOARD_PASSWORD (login of the supabase dashboard)

5. Fill the SQL Script with the setup SQL file located in the ShredHub Repository

4. Pull all the docker images
```bash
docker compose pull
```
6. Start the docker container in detached mode
```bash
docker compose up -d
```
7. Access the Dashboard at http://localhost:8000
8. login with the credentials you set in the .env
9. Add the ANON_KEY from the .env file to the ShredHub .env file