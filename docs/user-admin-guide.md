# HQSE FREEDOM 300 — guida di utilizzo

## Stato e condizioni

L'applicazione presenta il percorso e permette di collaudare il processo con dati sintetici. Le candidature commerciali, i pagamenti, le firme e gli invii email reali restano disabilitati. Le schermate di prova indicano esplicitamente questo limite.

Il prezzo previsto è €4.997: quota iniziale €497 e saldo €4.500 in un numero di rate da 1 a 24. La capienza configurata è 30. I sette percorsi totalizzano 300 ore nominali; l'accesso e i titoli conseguibili dipendono dai requisiti applicabili. Il mentoring previsto è di 12 ore in tre mesi; il piano di sviluppo professionale copre 36 mesi. Un'eventuale ripartizione 50/50 riguarda esclusivamente incarichi congiunti disciplinati da un accordo separato.

## Percorso candidato

1. Aprire la pagina iniziale e scegliere il prossimo passo. Catalogo, requisiti, FAQ e condizioni sono consultabili senza fornire contatti o consenso marketing.
2. Avviare l'orientamento. Le dieci domande vengono presentate progressivamente; le risposte ammesse sono definite dal questionario. Il browser conserva una sessione protetta e l'applicazione salva le risposte sul server.
3. Tornare alle risposte per correggerle o riprendere la stessa sessione. Il profilo ottenuto è orientativo e non rappresenta una valutazione clinica, un titolo, un'ammissione o una promessa di reddito.
4. Consultare il catalogo e confrontare i 24 piani. Il totale comprende sempre la quota iniziale; eventuali arrotondamenti sono compensati nell'ultima rata. La data di decorrenza richiederà conferma contrattuale.
5. Nelle aree di collaudo, usare soltanto le opzioni e le identità sintetiche previste. La candidatura di prova può essere ritirata; la prenotazione simulata dura 15 minuti e non assegna un posto commerciale.
6. Il fascicolo di prova distingue consumatore e professionista, mantiene la versione del documento e richiede dichiarazioni separate. L'accettazione di prova non è una firma reale. Il pagamento usa esclusivamente una ricevuta fittizia: non effettuare bonifici e non caricare documenti personali.
7. Nel lettore dossier, aprire il documento sintetico, scegliere pagina e zoom e salvare il segnalibro. L'indice consente la ricerca del documento di prova. Il PDF può essere aperto nel lettore del dispositivo; ricerca e zoom del lettore nativo dipendono dal browser. Il dossier originale rimane protetto da autorizzazione e verifica d'integrità.
8. La sezione preferenze separa richiesta di orientamento e scelta facoltativa sulle anteprime. La revoca interrompe le anteprime volontarie. Il controllo dimostrativo non verifica un indirizzo email reale.
9. I materiali della masterclass si consultano dalla sua pagina. La registrazione disponibile è sintetica, può essere annullata e non genera invii reali.
10. Usare il comando di eliminazione della sessione per cancellare i dati sintetici associati. Chiudere una scheda da sola non equivale a cancellare i dati.

## Percorso amministratore

L'accesso richiede una chiave temporanea autorizzata, custodita privatamente. Non condividere chiavi, cookie o schermate contenenti credenziali. Il sistema rifiuta chiavi scadute, revocate e utilizzate per un ruolo diverso.

| Ruolo | Pagina | Operazioni consentite |
| --- | --- | --- |
| Consultazione aggregata | `/admin` | Lettura del riepilogo; nessuna modifica alle candidature o ai pagamenti |
| Revisione candidature di prova | `/admin/candidature` | Lettura della coda sintetica e transizioni consentite con controllo della revisione |
| Consultazione fascicoli di prova | `/admin/fascicoli` | Lettura dei fascicoli sintetici e delle ricevute fittizie autorizzate |

Inserire la chiave nel modulo del ruolo previsto. Dopo l'accesso il server usa una sessione HttpOnly, Secure e SameSite=Strict, con durata massima di 15 minuti e comunque non superiore alla scadenza della chiave. La chiave viene rimossa dal campo dopo l'accesso; non viene salvata in localStorage o sessionStorage. La revoca della chiave rende inutilizzabile anche una sessione già aperta.

Usare il comando di blocco/uscita al termine e attendere la conferma. L'uscita confermata invalida la sessione sul server. Se la connessione si interrompe prima della conferma, ricaricare la pagina e ripetere il blocco: chiudere una scheda da sola non equivale a effettuare il logout. L'accesso e l'uscita producono eventi di audit; nessuna credenziale in chiaro viene registrata. Un operatore con un ruolo non acquisisce automaticamente gli altri ruoli.

Nel riepilogo, distinguere sempre dati di prova e dati reali. Conteggi, ricevute fittizie e conferme simulate non sono ricavi, accrediti bancari o iscrizioni. Le funzioni per la riconciliazione reale e le garanzie richiedono i gate e le autorizzazioni previsti.

## Errori e ripresa

| Esito | Azione |
| --- | --- |
| Sessione assente o scaduta | Riavviare/riprendere la sessione dalla schermata prevista; per l'amministratore serve una chiave valida |
| Accesso non autorizzato | Verificare ruolo, scadenza e revoca; non tentare di aggirare i permessi |
| Dati o formato non ammessi | Correggere i dati indicati; le aree di prova non raccolgono dati personali reali |
| Conflitto di revisione | Aggiornare la schermata prima di ripetere una transizione; evitare doppi invii |
| Troppe richieste | Rispettare il tempo indicato da `Retry-After` e riprovare |
| Operazione temporaneamente non disponibile | Conservare la sessione e riprovare; un errore non costituisce conferma di pagamento, iscrizione o firma |

## Limiti di questa guida

La guida descrive le funzioni del candidato cumulativo e i relativi limiti di collaudo. Non sostituisce contratto, informativa privacy, documenti di accreditamento o manuale di erogazione approvati. Le approvazioni mancanti e le verifiche di release sono riportate nel manifest privato; il gate commerciale finale richiede un'approvazione umana documentata.
