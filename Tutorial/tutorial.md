# ShredHub - User Guide

## 1. Setting up the App

#### 1.1. Cloning the Repository (main)

To clone the repository, use the following command (for example, using HTTP):
```
git clone https://gitlab.dit.htwk-leipzig.de/sose2024/shredhub.git
```

#### 1.2. Installing NPM Packages and Starting the Development Environment

```
cd shredhub
npm i
npm run dev
```

#### 1.3. Getting the Backend (Supabase) running

1. Clone the supabase Repository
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

4. Pull all the docker images
```bash
docker compose pull
```
5. Start the docker container in detached mode
```bash
docker compose up -d
```
6. Access the Dashboard at http://localhost:8000
7. login with the credentials you set in the .env
8. Add the ANON_KEY from the .env file to the ShredHub .env file as SUPABASE_KEY
9.  Add "http://localhost:8000" to the Shredhub .env file as SUPABASE_URL
10.  Login to the Dashboard and navigate to the SQL Editor on the Left SideBar
11.  Copy and Paste the content of shredhub/init.sql to the Query Field and press RUN
12.  Copy and Paste the content of shredhub/role-policies.sql to the Query Field and press RUN

## 2. Use The App
Die Idee von ShredHub ist die übersichtliche und einfache Verwaltung von Skateboard-Spots in einer kompakten Progressive Web App. Wir suchen schon länger nach einer Anwendung, die es ermöglicht alle möglichen Skate-Spots und -Parks aufzulisten und einzusehen. Da es eine solche App scheinbar noch nicht gibt, haben wir es uns zur Aufgabe gemacht, diese selbst zu entwickeln:
Wir haben uns dabei für eine Single-Page-Application entschieden, um schneller durch die App navigieren zu können. Die Startseite der App sieht folgendermaßen aus:
<img src="startpage.png" alt="StartPage" width="100%">

Die Marker repräsenteiren Skatespots, die bereits hinzugefügt wurden... Sie können angeklickt werden, um einen schnellen Überblick über den jeweiligen Spot zu erhalten:
<img src="markerpopup.png" alt="Marker-Popup" width="50%">

Es gibt 3 große Grundfunktionen, die von den Schwarzen Buttons im unteren Bereich repräsentiert werden. In der Reihenfolge von links nach rechts:
- Das Filtern von hinzugefügten Spots
- Das Auflisten der Spots in einer übersichtlichen ListView
- Das Hinzufügen eines neuen Spots

#### Spots Filtern
<img src="filtermenu.png" alt="Filter-Menü" width="50%">

Hier können Spots gefiltert werden. Die Suchbar sucht nach Übereinstimmungen in den Namen und Beschreibungen aller Spots und die Checkboxen können verwendet werden um nur Spots mit bestimmten Eigenschaften oder Obstcales anzuzeigen. Die Spotliste und alle Marker werden nach jeder Änderung automatsich an die Filter angepasst.

#### Spot Liste
<img src="spotlist.png" alt="Spotliste" width="80%">

Hier können alle Spots auf einmal in einer übersichtlichen Liste angezeigt werden. Die Koordinaten der Marker werden zu einer Adresse konvertiert, die hier auch angezeigt wird. Hier können außerdem Spots gelöscht werden und mit einem Klick auf ein Vorschaubild des Spots können alle hinterlegten Bilder des Spots angezeigt werden.

#### Spot Hinzufügen
<img src="addspot.png" alt="Add-Spot" width="50%">

Hier kann ein neuer Spot hinzugefügt werden. Zuerst werden alle Eigenschaften des Spots angegeben, dann Bilder hinzugefügt und anschließend mithilfe des Buttons "Marker setzen" bestätigt. Anschließend kann ein Marker auf der Karte platziert werden, mit einem weiteren Klick auf "Apply Marker" kann der Spot schließlich bestätigt und in die Datenbank aufgenommen werden.