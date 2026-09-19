## Private Course Player

Modulo privato per riprodurre un corso video alla volta dentro l'app Laravel/Inertia esistente.

### Struttura

- Pagina privata: `/course`
- Endpoint progresso: `POST /course/progress`
- Endpoint autorizzazione video: `/course/lessons/{lesson}/video`
- Configurazione corso: `config/course.php`
- Video locali: `storage/app/course-videos/`
- Progresso utente: tabella `course_progress`

Il player usa il tag HTML5 `<video controls preload="metadata">`. Laravel non legge e non invia i file video: autorizza la richiesta e restituisce `X-Accel-Redirect`, poi Nginx serve il file con supporto Range Requests.

### Configurazione corso

Il modulo può scansionare automaticamente i video in `storage/app/course-videos/` quando `lessons` è vuoto. Le cartelle principali diventano corsi selezionabili dal menu a tendina della pagina `/course`:

```php
'auto_discover_lessons' => true,
'lessons' => [],
```

Con una struttura come questa:

```text
storage/app/course-videos/
├── Corso Proxmox/
│   ├── 1 - Introduzione/
│   │   ├── 1 - Perche usare Proxmox.mkv
│   │   └── 2 - Per chi e questo corso.mkv
│   └── 2 - Primi passi/
│       └── 3 - Installazione.mkv
└── Corso Laravel/
    └── 1 - Setup/
        └── 1 - Installazione.mp4
```

la pagina `/course` mostra un menu per scegliere il corso e poi le lezioni del corso selezionato. Il progresso viene salvato separatamente per corso e per utente.

In alternativa puoi disattivare la scansione automatica e configurare manualmente le lezioni:

```php
return [
    'id' => 'react-2026-01',
    'title' => 'Corso React',
    'auto_discover_lessons' => false,
    'lessons' => [
        [
            'id' => 1,
            'title' => 'Introduzione',
            'file' => 'Modulo 1/lezione-01.mp4',
        ],
    ],
];
```

Quando sostituisci completamente il corso, cambia anche `id`: il progresso del corso precedente non verrà confuso con quello nuovo.

### Video

Carica i file via SFTP/SCP in:

```text
storage/app/course-videos/
```

I video non sono pubblici e la directory contiene una `.gitignore` che impedisce di committarli. Formato consigliato: MP4 H.264 + AAC. Gli MKV vengono elencati, ma alcuni browser non li riproducono bene: se il player resta nero o mostra errore formato, remuxa/converti fuori dalla VPS.

### Database

Esegui la migration normale:

```bash
php artisan migrate
```

Non usare comandi distruttivi come `migrate:fresh`, `migrate:refresh` o `db:wipe` su produzione.

### Nginx

Non applicare automaticamente questa configurazione: prima controlla il server block reale con `sudo nginx -T` e inserisci la location nel blocco HTTPS esistente dell'app.

Esempio da adattare:

```nginx
location /_protected_course_videos/ {
    internal;
    alias /percorso/assoluto/al/progetto/webapp/storage/app/course-videos/;

    types {
        video/mp4 mp4 m4v;
        video/webm webm;
        video/x-matroska mkv;
    }

    add_header Accept-Ranges bytes;
}
```

La route Laravel `/course/lessons/{lesson}/video` verifica autenticazione, lesson ID e file configurato, poi restituisce:

```text
X-Accel-Redirect: /_protected_course_videos/nome-file.mp4
```

Nginx servirà il file direttamente. Con file statici locali, Nginx gestisce normalmente le HTTP Range Requests necessarie per seek e resume.

Importante: `X-Accel-Redirect` funziona solo quando la richiesta passa da Nginx. Se apri l'app con `php artisan serve`, il browser riceve una risposta Laravel vuota e il video non partirà. In produzione, se anche un MP4 non parte, quasi sempre manca questa location `internal` nel server block HTTPS reale oppure l'`alias` punta alla directory sbagliata.

Per lo sviluppo locale è disponibile un fallback leggero:

```env
COURSE_LOCAL_DIRECT_SERVE=true
```

Con `APP_ENV=local` è già attivo di default. Serve solo per testare in locale con `php artisan serve`; in produzione va lasciato disattivato e bisogna usare Nginx con `X-Accel-Redirect`.

Per verificare, apri gli strumenti sviluppatore del browser, tab Network, seleziona la richiesta a `/course/lessons/1/video`:

- se la risposta è `200` ma dimensione `0 B`, Nginx non sta intercettando `X-Accel-Redirect`;
- se la risposta è `404`, il file non esiste nel path atteso o la lesson non è valida;
- se la risposta è `206 Partial Content`, la configurazione è corretta e il browser sta usando Range Requests;
- se la risposta è `200` con molti MB ma il player non parte, il problema è codec/formato del file.

Una libreria JavaScript può migliorare l'interfaccia del player, ma non può far riprodurre un URL vuoto, un file servito dal path sbagliato o un codec non supportato dal browser.

### HTTPS

In produzione usa il dominio HTTPS esistente:

```text
https://dominio-esistente/course
```

Non serve un nuovo servizio, dominio, container o transcoding.

### Troubleshooting

- `404` sul video: verifica che il nome in `config/course.php` corrisponda al file in `storage/app/course-videos/`.
- Player non avvia il video: verifica codec browser-friendly, preferibilmente MP4 H.264 + AAC.
- Seek non funziona: controlla che Nginx stia servendo il file dalla location `internal` e non PHP.
- Redirect al login: la sessione Laravel è scaduta o l'utente non è autenticato.
