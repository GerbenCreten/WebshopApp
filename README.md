# Examenopdracht Front-end Web Development & Web Services

> Schrap hierboven eventueel wat niet past

- Student: Gerben Creten
- Studentennummer: 202186686
- E-mailadres: <mailto:gerben.creten@student.hogent.be>

## Vereisten

Ik verwacht dat volgende software reeds geïnstalleerd is:

- [NodeJS](https://nodejs.org)
- [Yarn](https://yarnpkg.com)
- [MySQL Community Server](https://dev.mysql.com/downloads/mysql/)

> Vul eventueel aan

## Front-end

## Opstarten

Ga in de repo en typ:

```
yarn install
```

Typ daarna

```
yarn dev
```

Maak vervorlgens een .env bestand aan in de root map
en zet het volgende erin:

 ```
 VITE_API_URL='http://localhost:9000/api'
 GOOGLE_CLIENT_ID=
  ```

 vervang localhost:9000 met de link van je website als je hem online host.
 En de GOOGLE_CLIENT_ID haal je op
 GOOGLE CLOUD CONSOLE ==> APIs & Services ==> OAuth 2.0 Client IDS ==> Client ID

## Testen

> Schrijf hier hoe we de testen uitvoeren (.env bestanden aanmaken, commando's om uit te voeren...)
>
Zorg dat de backend aanstaat en werkt:
Zet ook de frontend aan via 
``
yarn dev
```

open dan een nieuwe console en typ daar
```
yarn test
```
## Back-end

zorg dat backend aanstaat

## Opstarten

yarn test

> Schrijf hier hoe we de applicatie starten (.env bestanden aanmaken, commando's om uit te voeren...)
Initializeer yarn met

```
yarn install
```

Maak een .env bestand aan met

```
NODE_ENV=production
DATABASE_URL="mysql://root:root@localhost:3306/projectGerben"
of 
DATABASE_URL="mysql://naam_db:wachtwoord_db@localhost:3306/naam"
```

je kan ```root:root``` veranderen met ```naam_db:wachtwoord_db```
Je kan ook de production bij NODE_ENV veranderen met Development

Start de server dan met

```
yarn start:dev
```

## Testen

Maak eerst een bestand toe in je root map genaamd .test.env

```
NODE_ENV=testing
DATABASE_URL="mysql://root:root@localhost:3306/projectGerben"
```

dan yarn test
