# ShredHub - User Guide und Dokumentation

Clemens Berkenhoff und Anton Diettrich 

## 1. Setting up the App

#### 1.1. Getting the Backend (Supabase) running

1. In den Docker Ordner von supabase gehen
```bash
cd supabase/docker
```
2. Environment Datei kopieren (In dieser finden Sie dann auch die Passwörter fürs Backend)
```bash
cp env.example .env
```

3. Dokcer images pullen
```bash
docker compose pull
```
4. Starten der Docker container im detached Modus
```bash
docker compose up -d
```
5. Das Dashboard des Backends kann unter http://localhost:8000 erreicht werden
6. Es kann sich mit den in der .env Datei gespeicherten Credentials eingeloggt werden (Username: admin, Password: admin)
7. Navigieren Sie zum 'Storage' in der linken Menüleiste und erstellen sie einen public bucket mit dem Namen spots

<img src="storage.png" alt="Filter-Menü" width="50%">

<img src="bucket.png" alt="Filter-Menü" width="50%">

8. Navigieren Sie im Dashboard zum 'Table Editor' im Menü auf der linken Seite
9. Falls dort die Tabellen 'spots', 'users' und 'comments' vorhanden sind können Sie die Schritte 8. - 12. ignorieren
10. Falls diese Tabellen nicht vorhanden sind, wurde das initiale SQL Skript nicht ausgeführt
11. Navigieren Sie zum 'SQL Editor' in der linken Menüleiste
12. Kopieren Sie das SQL SKript aus der shredhub/seed.sql Datei und fügen Sie es im Editor ein
13. Führen Sie das Skript aus

Nun ist das Backend aufgesetzt und mit den Nötigen Daten für das Frontend befüllt.


#### 1.2. Installieren der Node Module und starten der PWA
Um das Frontend zu starten muss der Nutzer in den shredhub Ordner gehen und alle notwendigen node module herunterladen. Hierzu ist die Node Version 21 notwendig.

```
cd shredhub
npm i
npm run dev
```
Bei Fragen oder Problemen zum Setup bitte an anton.diettrich@stud.htwk-leipzig.de oder clemens.berkenhoff@stud.htwk-leipzig.de wenden

*Der Quellcode ist unetr https://gitlab.dit.htwk-leipzig.de/sose2024 zu finden*
Alle Einladungsanfragen werden angenommen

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

## PWA Funktionalität
Im folgenden Abschnitt werden die begriffe "Online-" und "Offline-Modus" verwendet. Der "Online-Modus" bezieht sich dabei auf den Status der App mit angebundener Internet Verbidung und "Offline-Modus" bezieht sich auf den Status der App ohne angebundene Internet Verbindung.

In unserer App werden 3 verschiedene Arten von Reuqests verwaltet (GET, POST und DELETE). Um mit diesen Requests im Offline Modus umzugehen, haben wir zwei verschiedene Technologien des Service Workers genutzt. Zum einen den internen Cache im Browser um alle GET Requests im Online Modus zu chachen und für eine Offline Verwendung zu speichern. Dazu werden alle Responses auf GET Requests die im Online Modus empfangen werden zwischengespeichert. Falls die App sich später im Offline-Modus befindet, können alle GET Requests die bisher von der App schon getätigt wurden aus dem Cache abgerufen werden. Dazu werden die GET Requests vom service-worker abgefangen und es wird überprüft, ob der atuelle Request im Cache vorliegt oder nicht.

<img src="cache.png" alt="Indexed DB" width="100%">

Die POST und DELTE Requests können nicht im Cache gespeichert werden, weshalb wir uns dazu entschieden haben die Indexed DB zu verwenden. In dieser Datenbank können indizierte Objekte gespeichert werden. Anders als bei den GET Requests werden die POST und DELETE Requests nur abgefangen, falls sich die App im Offline-Modus befindet. Diese Rquests werden dann in Objekte umgewandelt und in der Indexed DB gespeichert. Der service-worker hört auf Änderungen des Network Modus (Online/Offline) und synchronisiert alle in der Indexed DB gespeicherten Requests und löscht im Anschluss die Einträge. Alle in der App verwalteten und angezeigten Daten werden sowohl im Offline als auch im Online Modus verändert und nur nochmal synchronisiert falls die App wieder online sein sollte.

<img src="indexed_db.png" alt="Indexed DB" width="100%">

## Ausblick und Verbesserungsmöglichkeiten
Das Verwalten des Löschens ist in der App im Offline Modus noch nicht zu 100% abgebildet, da das lokale löschen des Spots aus Zeitgründen nicht implementiert wurde. Ferner gibt es noch vereinzelte Bugs, welche behoben werden können, um die aktuellen Funktionalitäten abzurunden. 
Für weiterführende Features und Entwicklungen sind im Backend schon Datenbanktabellen zu Nutzern und Kommentaren enthalten. Die App könnte neben dem Verwalten von Skate Spots auch ein Soziales Netzwek für Menschen mit diesem Hobby sein. Dazu kann eine Nutzerverwaltung und Authentifizierung implementiert werden und zusätzliche Features für Kommentare und Bewertungsfunktionen. Die PWA Funktionalität zum Verwalten dieser POST Requests ist mit der momentanen Implementierung schon abgebildet, da POST reuqests jeglicher Art gespeichert und synchronisiert werden.