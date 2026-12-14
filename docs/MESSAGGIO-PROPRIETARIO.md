# Messaggio per il proprietario (bozza da inviare)

Preparato il 14 dicembre 2026 a partire da `DATI-MANCANTI.md` (sezioni A–F) e dalla fase 1 di `02-ROADMAP.md`.
Le domande sono le stesse: la fonte resta `DATI-MANCANTI.md`, questo è solo il testo da inviare.

**Come usarlo**

- **Email**: copiare le quattro parti, una dopo l'altra, in un unico messaggio.
- **WhatsApp**: inviare le quattro parti come messaggi separati (gli asterischi diventano grassetto).
- Il testo dà del **tu**: se con il proprietario vi date del Lei, va adattato.
- Le domande **1–13** bloccano la messa online; le altre servono prima del lancio o subito dopo.

**Dove vanno le risposte**

| Domande | File | Voce in `DATI-MANCANTI.md` |
| --- | --- | --- |
| 1–3 | `src/config/site.ts` → `contacts` | A.1, A.2, E |
| 4 | `src/config/site.ts` → `address` | A.3 |
| 5 | `src/config/site.ts` → `legal.ownerName`, `legal.taxId` | A.4, E |
| 6 | `src/config/site.ts` → `legal.cin…`, `legal.regionalCode…` | A.5 |
| 7, 33–39 | `DATI-MANCANTI.md` §F; poi `05-SEO.md` §2 e §6 | F |
| 8–10 | `src/config/site.ts` → `legal.privacyContact`; testo in `src/data/privacy.ts` | A.6, C |
| 11 | `src/config/release.ts` → `siteUrl` | A.7 |
| 12–13 | `IMMAGINI-E-FONTI.md`, `asset-manifest.json` | A.9, E |
| 14–16, 24 | `src/config/rooms.ts` | B |
| 17, 21–22 | `src/data/services.ts` | B, C |
| 18–19 | `src/config/site.ts` → `stay`, `languagesSpoken` | B |
| 20 | `src/data/tivoli.ts` | B |
| 23 | testi in `src/i18n/` | C |
| 25–32 | `src/data/services.ts` (`goodToKnow`) e testi `directions` in `src/i18n/` | D |

Dopo aver inserito una risposta: aggiornare lo stato in `DATI-MANCANTI.md` e spuntare il punto 1.x della roadmap.

---

## Parte 1 — Indispensabili per andare online

```text
Ciao! Ti scrivo per il sito de La Terrazza. La grafica è scelta e il sito è quasi pronto: per metterlo online mi servono alcune informazioni che puoi darmi solo tu. Le ho raccolte tutte qui, divise in quattro parti, così non ti disturbo più volte.

Come rispondere: anche a pezzi o con un vocale, indicando il numero della domanda. Dove riporto quello che ho trovato su Booking e Airbnb, basta un «ok» o la correzione. Se una cosa non la sai o preferisci non scriverla sul sito, dimmelo: semplicemente non comparirà. Sul sito non metto prezzi né recensioni, e nessuna informazione che tu non abbia confermato.

*1ª parte – Indispensabili per andare online*

*Contatti*
1. Il numero di telefono per il pulsante «Chiama».
2. Il numero WhatsApp (se è lo stesso, dimmelo). Basta anche solo uno dei due.
3. Vuoi un indirizzo email sul sito? Se sì, quale? Volendo si può creare una casella con il nome del sito (tipo info@…).

*Indirizzo e dati legali*
4. L'indirizzo è Vicolo Nicolò Arnaldi, 4 – 00019 Tivoli (RM)? L'ho preso da Booking.
5. Chi è il titolare: nome e cognome o nome della società, con codice fiscale o partita IVA.
6. Il CIN è IT058104C2QKFZSOT8 e il codice regionale 058104-LOC-00025? Sono quelli degli annunci.
7. Che tipo di struttura risulta dalla licenza: affittacamere, B&B, locazione turistica o altro? E all'arrivo c'è sempre qualcuno ad accogliere gli ospiti di persona? Mi serve per descriverla nel modo giusto e per capire se Google ci permette di avere una scheda su Maps.

*Privacy*
8. Un recapito (email) per le richieste sulla privacy. Può essere lo stesso del punto 3.
9. Gli annunci parlano di telecamere all'esterno e nelle aree comuni: ci sono? Dove? Vanno indicate nell'informativa privacy.
10. Hai un commercialista o un consulente che può rileggere l'informativa privacy prima della pubblicazione?

*Dominio e foto*
11. Hai già un dominio, cioè l'indirizzo del sito (tipo www.qualcosa.it)? Se no, ti propongo il nome della struttura con la città, per esempio laterrazzativoli.it, se è libero. Hai preferenze? Il sito non ha costi di hosting: l'unica spesa fissa è il rinnovo annuale del dominio.
12. Le foto del sito sono quelle degli annunci Booking e Airbnb. Chi le ha scattate? Mi confermi per iscritto (basta un messaggio) che possiamo usarle anche sul sito?
13. Se hai le foto originali in alta qualità (soprattutto terrazzo, giardino e panorama) e il logo nel file originale (PDF o SVG), mandameli pure.
```

## Parte 2 — Camere e soggiorno

```text
*2ª parte – Camere e soggiorno (basta «ok» o la correzione)*

14. I nomi delle camere sul sito sono Camera Bianca, Camera Gialla, Tripla Deluxe e Quadrupla Deluxe. Le ultime due hanno un nome proprio, per esempio un colore?
15. Le camere, come le ho descritte:
– Camera Bianca: 15 m², 2 ospiti, letto matrimoniale alla francese, vista giardino
– Camera Gialla: 22 m², 2 ospiti, letto matrimoniale, vista giardino
– Tripla Deluxe: 25 m², 3 ospiti, letto matrimoniale e divano letto, vista panoramica
– Quadrupla Deluxe: 35 m², 4 ospiti, letto matrimoniale e due letti singoli, vista panoramica
Sono giuste? In particolare: la vista panoramica ce l'hanno proprio la Tripla e la Quadrupla?
16. Tutte le camere hanno bagno privato con doccia e uno spazio esterno privato?
17. Servizi indicati sul sito: Wi-Fi gratuito, aria condizionata e riscaldamento, Smart TV, set di cortesia e asciugacapelli, biancheria e asciugamani, scrittoio, giardino, sala comune con frigorifero, macchina per il caffè, bollitore e microonde. Tutto giusto?
18. Check-in dalle 15:00 alle 20:00 e check-out entro le 11:00?
19. Lingue parlate: italiano, inglese e spagnolo?
20. Distanze (dal testo dell'annuncio Booking), che sul sito sono sempre precedute da «circa»: centro storico e Villa d'Este 300 m, Villa Gregoriana 700 m, Villa Adriana 4 km, stazione 1 km, fermata dell'autobus per Roma 100 m, aeroporto di Ciampino 35 km. Vanno bene?
21. La colazione è prevista? Alcune recensioni ne parlano, gli annunci no.
22. Booking elenca anche noleggio biciclette, pulizia giornaliera, giochi da tavolo, servizio streaming, fattura su richiesta e accesso con chiavi magnetiche. Quali posso scrivere sul sito?
23. Vuoi che il tuo nome compaia sul sito (per esempio «vi accoglie …»)?
24. Come foto principale uso quella del terrazzo in autunno. Ti piace, o ne preferisci un'altra?
```

## Parte 3 — Informazioni pratiche

```text
*3ª parte – Informazioni pratiche*
Sono le cose che gli ospiti cercano di più dal telefono. Rispondi solo a quello che sai con certezza.

25. Parcheggio: dov'è il più comodo e quanto dista a piedi? Ci sono strisce bianche o un parcheggio gratuito vicino?
26. Bagagli: si può arrivare in auto fino all'ingresso per scaricare? La via è in ZTL o stretta? Si possono lasciare le valigie prima del check-in o dopo il check-out?
27. Scale: a che piano sono le camere e quanti gradini ci sono? C'è un ascensore? Il giardino si raggiunge senza gradini?
28. Accessibilità: c'è una camera adatta a chi usa la sedia a rotelle o fa fatica con le scale? Booking scrive «Parcheggio per disabili» e «Accessibile ai non udenti»: che cosa significano in concreto?
29. Arrivi: si può arrivare dopo le 20:00? Come funziona (accordo al telefono, ingresso autonomo con codice o chiave)? C'è un supplemento? E prima delle 15:00, se la camera è pronta?
30. Partenza: su richiesta si può lasciare la camera dopo le 11:00?
31. Bambini: la culla è gratuita e in quali camere entra? È confermato che non si aggiungono letti?
32. Animali: sono ammessi in tutte le camere? Ci sono limiti (taglia, numero) o regole per giardino e spazi comuni? Posso scrivere «nessun supplemento»?
```

## Parte 4 — Prenotazioni dirette e Google

```text
*4ª parte – Prenotazioni dirette e Google*

33. Hai già una scheda su Google o Google Maps (quella con foto, orari e recensioni)? Chi la gestisce? Non mandarmi password: se servirà, potrai aggiungermi come gestore direttamente dalla scheda.
34. Che vantaggio offri a chi prenota direttamente invece che da Booking o Airbnb (prezzo migliore, cancellazione più flessibile, check-out più tardi…)? Possiamo scriverlo sul sito? Non serve indicare prezzi.
35. Di solito entro quanto rispondi a una richiesta? Possiamo scriverlo?
36. Quando qualcuno prenota direttamente, come confermi (caparra, bonifico, altro)? Con quali condizioni di cancellazione?
37. Come blocchi quelle date su Booking e Airbnb, per evitare doppie prenotazioni? Usi un programma che sincronizza i calendari?
38. Usi WhatsApp Business o WhatsApp normale? Business è gratuito: permette un messaggio di benvenuto automatico e di segnare le richieste arrivate dal sito.
39. Chi sono di solito i tuoi ospiti (coppie, famiglie, gruppi, viaggi di lavoro, eventi) e perché vengono a Tivoli?

Un avviso importante: il link al sito non va messo negli annunci di Booking e Airbnb. Airbnb lo vieta e può sospendere l'annuncio; vieta anche di chiedere ai suoi ospiti recensioni su altri siti, come Google. Il link andrà invece sui profili social, sulla scheda Google e nella firma delle email.

Quando il sito sarà pronto ti mando il link per provarlo dal telefono e rileggere i testi in italiano e in inglese. Grazie!
```
