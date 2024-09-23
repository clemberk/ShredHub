# ShredHub - User Guide

## 1. Setting up the App

#### 1.1. Getting the Backend (Supabase) running

1. In den Docker Ordner von supabase gehen
```bash
cd supabase/docker
```
2. Dokcer images pullen
```bash
docker compose pull
```
3. Starten der Docker container im detached Modus
```bash
docker compose up -d
```
4. Das Dashboard des Backends kann unter http://localhost:8000 erreicht werden
5. Es kann sich mit den in der .env Datei gespeicherten Credentials eingeloggt werden (Username: admin, Password: admin)
6. Navigieren Sie zum 'Storage' in der linken Menüleiste und erstellen sie einen public bucket mit dem Namen spots
<img src="storage.png" alt="Filter-Menü" width="50%">
<img src="bucket.png" alt="Filter-Menü" width="50%">
7. Navigieren Sie im Dashboard zum 'Table Editor' im Menü auf der linken Seite
8. Falls dort die Tabellen 'spots', 'users' und 'comments' vorhanden sind können Sie die Schritte 8. - 12. ignorieren
9. Falls diese Tabellen nicht vorhanden sind, wurde das initiale SQL Skript nicht ausgeführt
10. Navigieren Sie zum 'SQL Editor' in der linken Menüleiste
11. Kopieren Sie das SQL SKript aus der shredhub/seed.sql Datei und fügen Sie es im Editor ein
12. Führen Sie das Skript aus

Nun ist das Backend aufgesetzt und mit den Nötigen Daten für das Frontend befüllt.


#### 1.2. Installieren der Node Module und starten der PWA
Um das Frontend zu starten muss der Nutzer in den shredhub Ordner gehen und alle notwendigen node module herunterladen. Hierzu ist die Node Version 21 notwendig.

```
cd shredhub
npm i
npm run dev
```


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