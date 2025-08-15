# Dossier

> Duid aan welke vakken je volgt en vermeld voor deze vakken de link naar jouw GitHub repository. In het geval je slechts één vak volgt, verwijder alle inhoud omtrent het andere vak uit dit document.
> Lees <https://github.com/adam-p/markdown-here/wiki/Markdown-Cheatsheet> om te weten hoe een Markdown-bestand opgemaakt moet worden.
> Verwijder alle instructies (lijnen die starten met >).

- Student: Gerben Creten
- Studentennummer: 202186686
- E-mailadres: <mailto:gerben.creten@student.hogent.be>
- Demo: <https://hogent.cloud.panopto.eu/Panopto/Pages/Viewer.aspx?id=a9bf9a83-6efd-4735-a2d1-b24c01747979>
- GitHub-repository: <https://github.com/HOGENT-frontendweb/frontendweb-2425-GerbenCreten>
- Front-end Web Development
  - Online versie: <https://gerben-frontend.onrender.com/>
- Web Services:
  - Online versie: <https://gerben-backend.onrender.com/>

## Logingegevens

### Lokaal

- Gebruikersnaam/e-mailadres: <bob@gmail.com>
- Wachtwoord: 12345678

### Online admin

- Gebruikersnaam/e-mailadres: <bob@gmail.com>
- Wachtwoord: 12345678

## online seller =

- Gebruikersnaam/e-mailadres: <charlotte@gmail.com>
- Wachtwoord: 12345678

> Vul eventueel aan met extra accounts voor administrators of andere rollen.

## Projectbeschrijving

> Omschrijf hier duidelijk waarover jouw project gaat. Voeg een domeinmodel (of EERD) toe om jouw entiteiten te verduidelijken.
het is een web winkel met sellers admins en users, de admin kan users sellers maken.

## Screenshots

> Voeg enkele (nuttige!) screenshots toe die tonen wat de app doet.
> Dit is weinig zinvol indien je enkel Web Services volgt, verwijder dan deze sectie.

- ERD:
![ERD](image.png)

![SIGN IN](image-5.png)
![HOME](image-1.png)
![PRODUCTS](image-2.png)
![CATEGORIES](image-3.png)
![ORDERS](image-4.png)

## API calls

### Categories

- `GET /api/categories`: alle categorieën ophalen
- `POST /api/categories`: een nieuwe categorie aanmaken (alleen voor admin)
- `GET /api/categories/:id`: categorie met een bepaald id ophalen
- `DELETE /api/categories/:id`: een categorie verwijderen (alleen voor admin)
- `GET /api/categories/:id/products`: producten van een bepaalde categorie ophalen

### Health

- `GET /api/health/ping`: de server pingen
- `GET /api/health/version`: versie-informatie van de server ophalen

### Orders

- `GET /api/orders`: alle bestellingen ophalen (alleen voor admin)
- `POST /api/orders`: een nieuwe bestelling plaatsen
- `GET /api/orders/:id`: bestellingen van een gebruiker ophalen
- `DELETE /api/orders/:id`: een bestelling verwijderen (alleen voor admin)
- `PUT /api/orders/:id`: de status van een bestelling bijwerken (alleen voor admin)
- `GET /api/orders/seller/:id`: bestellingen van een verkoper ophalen

### Products

- `GET /api/products`: alle producten ophalen
- `POST /api/products`: een nieuw product aanmaken
- `GET /api/products/:id`: product met een bepaald id ophalen
- `PUT /api/products/:id`: een product bijwerken
- `DELETE /api/products/:id`: een product verwijderen
- `POST /api/products/by-ids`: producten ophalen op basis van een lijst van ids

### Sessions

- `POST /api/sessions`: inloggen
- `POST /api/sessions/google`: inloggen met Google (ID token)

### SellerApplications

- `GET /api/seller-applications`: alle verkopersaanvragen ophalen (alleen voor admin)
- `POST /api/seller-applications`: een nieuwe verkopersaanvraag indienen
- `POST /api/seller-applications/approve`: een verkopersaanvraag goedkeuren (alleen voor admin)
- `POST /api/seller-applications/deny`: een verkopersaanvraag afkeuren (alleen voor admin)

### Users

- `GET /api/users`: alle gebruikers ophalen
- `POST /api/users`: een nieuwe gebruiker registreren
- `GET /api/users/:id`: gebruiker met een bepaald id ophalen
- `DELETE /api/users/:id`: een gebruiker verwijderen
- `GET /api/users/:id/complex`: gedetailleerde informatie van een gebruiker ophalen
- `GET /api/users/:id/roles`: rollen van een gebruiker ophalen
- `POST /api/users/:id/seller`: een gebruiker toevoegen of verwijderen als verkoper

## Behaalde minimumvereisten

> Duid per vak aan welke minimumvereisten je denkt behaald te hebben

### Front-end Web Development

#### Componenten

- [x] heeft meerdere componenten - dom & slim (naast login/register)
- [x] applicatie is voldoende complex
- [x] definieert constanten (variabelen, functies en componenten) buiten de component
- [x] minstens één form met meerdere velden met validatie (naast login/register)
- [x] login systeem

#### Routing

- [x] heeft minstens 2 pagina's (naast login/register)
- [x] routes worden afgeschermd met authenticatie en autorisatie

#### State management

- [x] meerdere API calls (naast login/register)
- [x] degelijke foutmeldingen indien API-call faalt
- [x] gebruikt useState enkel voor lokale state
- [x] gebruikt gepast state management voor globale state - indien van toepassing

#### Hooks

- [x] gebruikt de hooks op de juiste manier

#### Algemeen

- [x] een aantal niet-triviale én werkende e2e testen
- [x] minstens één extra technologie
- [x] node_modules, .env, productiecredentials... werden niet gepushed op GitHub
- [x] maakt gebruik van de laatste ES-features (async/await, object destructuring, spread operator...)
- [x] de applicatie start zonder problemen op gebruikmakend van de instructies in de README
- [x] de applicatie draait online
- [x] duidelijke en volledige README.md
- [x] er werden voldoende (kleine) commits gemaakt
- [x] volledig en tijdig ingediend dossier

### Web Services

#### Datalaag

- [x] voldoende complex en correct (meer dan één tabel (naast de user tabel), tabellen bevatten meerdere kolommen, 2 een-op-veel of veel-op-veel relaties)
- [x] één module beheert de connectie + connectie wordt gesloten bij sluiten server
- [x] heeft migraties - indien van toepassing
- [x] heeft seeds

#### Repositorylaag

- [x] definieert één repository per entiteit - indien van toepassing
- [x] mapt OO-rijke data naar relationele tabellen en vice versa - indien van toepassing
- [x] er worden kindrelaties opgevraagd (m.b.v. JOINs) - indien van toepassing

#### Servicelaag met een zekere complexiteit

- [x] bevat alle domeinlogica
- [x] er wordt gerelateerde data uit meerdere tabellen opgevraagd
- [x] bevat geen services voor entiteiten die geen zin hebben zonder hun ouder (bv. tussentabellen)
- [x] bevat geen SQL-queries of databank-gerelateerde code

#### REST-laag

- [x] meerdere routes met invoervalidatie
- [x] meerdere entiteiten met alle CRUD-operaties
- [x] degelijke foutboodschappen
- [x] volgt de conventies van een RESTful API
- [x] bevat geen domeinlogica
- [x] geen API calls voor entiteiten die geen zin hebben zonder hun ouder (bv. tussentabellen)
- [x] degelijke autorisatie/authenticatie op alle routes

#### Algemeen

- [x] er is een minimum aan logging en configuratie voorzien
- [x] een aantal niet-triviale én werkende integratietesten (min. 1 entiteit in REST-laag >= 90% coverage, naast de user testen)
- [x] node_modules, .env, productiecredentials... werden niet gepushed op GitHub
- [x] minstens één extra technologie die we niet gezien hebben in de les
- [x] maakt gebruik van de laatste ES-features (async/await, object destructuring, spread operator...)
- [x] de applicatie start zonder problemen op gebruikmakend van de instructies in de README
- [x] de API draait online
- [x] duidelijke en volledige README.md
- [x] er werden voldoende (kleine) commits gemaakt
- [x] volledig en tijdig ingediend dossier

## Projectstructuur

### Front-end Web Development

Mijn frontend is opgebouwd met React en gestructureerd in duidelijke mappen: componenten zitten in `src/Components/`, pagina's in `src/pages/` en globale state wordt beheerd via contexten in `src/contexts/`. Ik gebruik het container/presentational pattern, React Router voor de navigatie en Chakra UI voor de styling. Lokale state beheer ik met `useState`, globale state met de Context API. Zo blijft alles overzichtelijk en makkelijk uitbreidbaar.

### Web Services

De backend is opgebouwd in duidelijke lagen en mappen. In `src/data/` staat het datamodel (Prisma schema) en de databaseconnectie. In `src/repository/` (of direct in `src/data/` en `src/service/`) zitten de repositories die de communicatie met de database regelen. De businesslogica zit in `src/service/` en de API-routes in `src/rest/`. Elke entiteit (zoals user, product, order) heeft zijn eigen service en route. Dit zorgt voor een overzichtelijke structuur volgens het repository- en servicelaag-pattern. Configuratie en types staan apart in `src/config/` en `src/types/`.

## Extra technologie

### Front-end Web Development

> Wat is de extra technologie? Hoe werkt het? Voeg een link naar het npm package toe!
Voor extra technologie heb ik chakra-ui gebruikt. Dit is een UI library voor React. Het is een handige library die je toelaat om snel en gemakkelijk een mooie UI te maken. Het is ook heel gemakkelijk om te gebruiken en heeft een goede documentatie. [Chakra-ui](https://chakra-ui.com/)

### Web Services

Ik heb Google Sign-In toegevoegd op de backend en frontend.

- Backend: verificatie van Google ID tokens met [google-auth-library](https://www.npmjs.com/package/google-auth-library). Endpoint: `POST /api/sessions/google` met `{ idToken }`. Server valideert het token (audience = client id), maakt een gebruiker aan indien die nog niet bestaat en geeft een eigen JWT terug.
- Frontend: Google Identity Services SDK (script `https://accounts.google.com/gsi/client`) toont een Google-knop/One Tap. Bij succesvolle login wordt het ID token naar de backend gestuurd en de JWT in localStorage opgeslagen via de Auth context.

## Gekende bugs

### Front-end Web Development

> Zijn er gekende bugs?

### Web Services

> Zijn er gekende bugs?

## Reflectie

> Wat vond je van dit project? Wat heb je geleerd? Wat zou je anders doen? Wat vond je goed? Wat vond je minder goed?
Testen ging minder goed ik ik had ook veel moeite met alles online te krijgen.

> Wat zou je aanpassen aan de cursus? Wat zou je behouden? Wat zou je toevoegen?
