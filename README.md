[![Review Assignment Due Date](https://classroom.github.com/assets/deadline-readme-button-22041afd0340ce965d47ae6ef1cefeee28c7c493a6346c4f15d667ab976d596c.svg)](https://classroom.github.com/a/N6qP-7Wa)
# FED24 Testning - Inlämningsuppgift 1

## Enhetstester med vitest

Syftet med detta repo är att det skall fungera som er kod som ni får given. Ni skall inte ändra på funktionaliteten som nu finns på något sätt.

## Gör er bekväm med koden

Jag vill att ni tittar igenom koden, gör er bekväm med den så att ni förstår vad den gör. Testkör applikationen och se till att den beter sig som ni tänker er att den skall göra. Ni får i detta läge absolut lägga till en del `console.log` där ni känner för det.

### Att köra applikationen

När ni har klonat ner ert egna repo för uppgiften så kör ni:

- `npm install`
- `npm run dev`

För att starta testerna så kör ni

- `npm run test` (alternativt `npm run test:verbose` för mer information)

och för att få en code coverage report så kör ni

- `npm run test-coverage`

## Er uppgift

Det ni behöver göra i denna inlämning är att skapa nedan tester för de funktioner som finns i `src/functions.ts`. Då bör ni nå 100% code coverage. Ni får så klart skapa fler tester om ni vill, men nedan krävs för att få godkänt.

Testerna skall vara skrivna med jest och skall finnas i `src/tests/functions.test.ts`. Ni skall gruppera era tester med `describe` och `it` så att det blir lätt att förstå vad som testas och ni ska använda `expect` för att göra era assertions.

Inom parentes står det **minsta** antalet `expect` som skall finnas i varje test. _Självklart ska ni skriva fler om ni anser att det behövs_. Det viktiga är att ni testar **alla** möjliga vägar genom er kod.

Tänk på att varje test ska **vara isolerat** och inte alltså inte vara beroende av att andra tester har körts. Detta kan ni göra genom att använda `beforeEach` och/eller `afterEach` för att sätta upp/städa undan efter varje test.

- add todo
  - should add a todo to an empty list (3)
  - should add a todo to an existing list of todos (3)
  - should return error and not add a todo if title is empty (2)
  - should return error and not add a todo with title shorter than 3 characters (2)
- toggle todo
  - should return error if todo not found (1)
  - should toggle a completed todo to not completed (2)
  - should toggle a not completed todo to completed (2)
- delete todo
  - should return error if todo not found (1)
  - should delete the correct todo from an existing list of todos (2)
