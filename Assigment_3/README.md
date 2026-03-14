# 1 Teorie

## 1. Care sunt cele 4 metode HTTP principale și când se folosesc?

- **GET** – se folosește pentru a **prelua date** de pe server (ex: încărcarea unei pagini).
- **POST** – se folosește pentru a **trimite date** către server, de obicei pentru a crea ceva nou (ex: trimiterea unui formular).
- **PUT** – se folosește pentru a **actualiza o resursă existentă** pe server.
- **DELETE** – se folosește pentru a **șterge o resursă** de pe server.

## 2. Ce semnifică codurile de status?

- **200 OK** – cererea a fost realizată cu succes.
- **301 Moved Permanently** – resursa a fost mutată permanent la alt URL.
- **400 Bad Request** – cererea trimisă este greșită sau invalidă.
- **401 Unauthorized** – utilizatorul trebuie să se autentifice.
- **403 Forbidden** – accesul este interzis chiar dacă cererea este înțeleasă.
- **404 Not Found** – resursa cerută nu există pe server.
- **500 Internal Server Error** – eroare internă pe server.

## 3. Diferența dintre HTTP și HTTPS

- **HTTP** transmite datele **fără criptare**.
- **HTTPS** transmite datele **criptat (folosind TLS/SSL)**, ceea ce îl face mai sigur.

# 2 Exercitiu practic [vezi SS din /Part1/]

# 3 Implementarea cookies si storage [vezi index.html]

## **Features, no bugs**

- la delogare si logare inapoi cosul cu cumparaturi dispare pentru a bloca persoanele neautorizate **snooping**
