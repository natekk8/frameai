# Mobile first i Responsive Web Design w praktyce - StriveLab

Next.js i React

# Mobile first i Responsive Web Design w praktyce

Maciej Sala

Founder StriveLab

13 min czytaniaAktualizacja 16 września 2026Opublikowano 25 listopada 2025 (Aktualizacja 16 września 2026)

Udostępnij artykuł

Duża część ruchu w internecie pochodzi dziś z urządzeń mobilnych, a strona,
która wygląda świetnie na dużym ekranie, ale jest niedostosowana do wyświetlania na telefonie,
zwyczajnie traci użytkowników oraz konwersje. Taki rozdźwięk między wersjami strony ma także negatywny wpływ na pozycje w
wyszukiwarkach, ponieważ Google indeksuje treść przede wszystkim za pomocą
Googlebota na smartfony.

Dodaj do ulubionych źródeł w Google(otwiera nową kartę)

Spis treści

13 sekcji · 17 min

- Szybka odpowiedź: jak zbudować responsywną stronę w podejściu mobile first?
- Znacznik meta viewport jako fundament Responsive Web Design
- Mobile-first a desktop-first w Responsive Web Design
- Media queries w praktyce
- Płynna typografia i skalowanie tekstu
- Responsywne obrazy w HTML i CSS
- Responsywny layout strony
- Responsywna nawigacja na telefonie
- Kompletny przykład layoutu z container queries
- Formularze na telefonie
- Jak znaleźć przyczynę poziomego przepełnienia
- Testowanie responsywności strony
- Werdykt Labu

## Szybka odpowiedź: jak zbudować responsywną stronę w podejściu mobile first?

- **Mobile first** oznacza domyślne style dla małych ekranów i szersze warianty przez `min-width`.
- **Meta viewport** jest fundamentem, bez blokowania powiększania przez `user-scalable=no`.
- **Płynną typografię** budujesz na jednostkach względnych i `clamp()`, a container queries reagują na miejsce w kontenerze.
- **Obrazy potrzebują `srcset` z `sizes`** oraz `width` i `height`, bo Google indeksuje głównie Googlebotem na smartfony.
- **DevTools to dopiero początek**, bo nie odwzorowują dotyku, klawiatury ekranowej ani wydajności.

Responsive Web Design (RWD) to podejście, w którym układ strony elastycznie reaguje na dostępną przestrzeń, ekran i parametry urządzenia. Z tego artykułu dowiesz się, jak w praktyce **łączyć strategię mobile-first, zapytania o media i kontenery, elastyczne układy oraz responsywne obrazy**.

Wskazówka

Projektuj od najmniejszego realnego ekranu. Mobile-first działa najlepiej wtedy, gdy bazowy layout jest prosty,
czytelny i używalny bez żadnych nadpisywań.

## Znacznik meta viewport jako fundament Responsive Web Design

Domyślnie mobilna przeglądarka może przyjąć **sztucznie rozszerzony, wirtualny viewport**. W efekcie media queries nadal działają, ale odnoszą się do zupełnie innej szerokości ekranu, niż zakładasz. Aby temu zapobiec, wymuś skalowanie odpowiadające rzeczywistym wymiarom urządzenia:

Code

```
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
```

- `width=device-width` dopasowuje szerokość viewportu do szerokości urządzenia w pikselach CSS
- `initial-scale=1.0` ustawia początkową skalę dokumentu na 100%

Powyższy kod **dodaj do każdej klasycznej strony HTML**, ponieważ bez niego przeglądarka mobilna może wyrenderować stronę w szerokim, wirtualnym viewportcie i pomniejszyć całość. Frameworki zwykle generują tę deklarację, ale warto potwierdzić jej obecność w wynikowym HTML-u, poza tym nie blokuj powiększania strony przez `user-scalable=no`.

Rozwijasz aplikację w React?

Nowe moduły, wydajność, SEO i migracja do Next.js bez przepisywania wszystkiego od zera.

od3 900 złnettoZobacz ofertę React

## Mobile-first a desktop-first w Responsive Web Design

### Ten sam layout, dwa kierunki kaskady

Oba poniższe warianty dają identyczny rezultat wizualny: kontener dopasowuje się do szerokości ekranu, a jego elementy układają się pionowo na mniejszych urządzeniach oraz przechodzą w układ dwukolumnowy po przekroczeniu progu 48rem.

Powiększ

Oba warianty dają ten sam wynik, różni je kierunek nadpisywania. Mobile-first nie oznacza okrajania treści na telefonie.

Oba warianty dają ten sam wynik, różni je kierunek nadpisywania. Mobile-first nie oznacza okrajania treści na telefonie.Zamknij

Oto jak wygląda to podejście przy zastosowaniu strategii desktop-first:

Code

```
.container {
  width: min(100%, 75rem);
  margin-inline: auto;
  display: flex;
  flex-direction: row;
}

@media (width < 48rem) {
  .container {
    flex-direction: column;
  }
}
```

W mobile-first zmieniasz kolejność deklarowania wariantów:

Code

```
.container {
  width: min(100%, 75rem);
  margin-inline: auto;
  display: flex;
  flex-direction: column;
}

@media (min-width: 48rem) {
  .container {
    flex-direction: row;
  }
}
```

Sztywne `width: 1200px` bez ograniczenia do szerokości rodzica byłoby błędem w obu podejściach. Kierunek kaskady nie zwalnia z projektowania elastycznego kontenera.

**Dlaczego podejście mobile-first często pomaga?**

- **Zaczynasz od ograniczonej przestrzeni.** Musisz zdecydować, które treści i
  działania są najważniejsze dla użytkownika.
- **Treść jest priorytetem.** Zamiast upychać wszystko, co masz na dużym
  ekranie, skupiasz się na najważniejszej treści i funkcjach, a to oznacza
  lepsze i bardziej przemyślane UX.
- **Rozbudowujesz prosty układ.** Dodatkowe kolumny i większe odstępy pojawiają
  się dopiero wtedy, gdy jest na nie miejsce. Pełne progressive enhancement
  obejmuje także dostępność podstawowej treści i funkcji bez dodatkowego
  JavaScriptu; sam kierunek media queries tego nie zapewnia.
- **Prostsza kaskada.** Zwykle potrzebujesz mniej nadpisań, co ułatwia
  utrzymanie CSS. Nie jest to jednak automatyczna optymalizacja transferu,
  ponieważ reguły z niedopasowanych media queries nadal mogą znajdować się w
  pobranym arkuszu.

Projektowanie w duchu mobile-first **nie polega na okrajaniu aplikacji z funkcji czy treści na ekranach smartfonów**. Dopuszczalna jest zmiana kolejności elementów, ich gęstości oraz sposobu prezentacji, **jednak kluczowe informacje i akcje muszą pozostać w pełni dostępne**.

Warto pamiętać, że mobile-first nie jest dogmatem. Wewnętrzne systemy firmowe, wykorzystywane wyłącznie na stacjonarnych stanowiskach pracy, mogą rządzić się zupełnie innymi priorytetami. Nawet tam interfejs powinien jednak elastycznie reagować na **skalowanie okna, powiększenie tekstu oraz pełną obsługę z poziomu klawiatury**.

Należy też rozróżnić dwa wymiary tego pojęcia: **mobile-first w CSS** określa sam kierunek kaskady i nadpisywania stylów, podczas gdy **mobile-first w projektowaniu produktu** odnosi się do hierarchii zadań i architektury informacji. Choć oba podejścia ściśle ze sobą współpracują, opisują inne warstwy tworzenia oprogramowania.

Uwaga

Nie zmieniaj kolejności treści wyłącznie przez właściwości `order` albo
`grid-template-areas`, jeśli prowadzi to do innej kolejności wizualnej niż w
DOM-ie. Czytnik ekranu i fokus klawiatury nadal podążają za kolejnością
dokumentu.

## Media queries w praktyce

### Składnia media queries

Code

```
@media (warunek) {
  /* style */
}

/* Przykłady */
@media (min-width: 48rem) {
} /* od 48rem w górę */
@media (width < 48rem) {
} /* poniżej 48rem */
@media (48rem <= width < 64rem) {
} /* zakres */
```

`min-width` obejmuje wartość graniczną. Składnia zakresowa, np. `(width < 48rem)`, pozwala zapisać drugi wariant bez sztucznego odejmowania ułamka piksela.

W media queries `rem` i `em` korzystają z początkowego rozmiaru fontu przeglądarki, uwzględniającego ustawienia użytkownika. Przy domyślnych 16px próg 48rem odpowiada 768px CSS, ale autorskie `html { font-size: 20px }` nie przesuwa tego progu. Nie utożsamiaj zmiany fontu w CSS, powiększania samego tekstu i powiększania całej strony.

### Popularne breakpointy dla responsywnych stron

Code

```
/* Mały ekran: style domyślne, bez media query */
@media (min-width: 48rem) { /* pierwsza zmiana układu */ }
@media (min-width: 64rem) { /* druga zmiana układu */ }
@media (min-width: 80rem) { /* szeroki układ */ }
```

Przedstawione wartości traktuj wyłącznie jako punkt startowy i dobieraj punkty przełamania na podstawie zachowania treści oraz wymagań layoutu, a nie specyfikacji konkretnych modeli telefonów czy tabletów. **Zawsze weryfikuj działanie strony w zakresach pomiędzy punktami przełamania**, ponieważ to tam najczęściej ujawniają się błędy w układzie.

Powiększ

Progi dobieraj do zachowania treści. Najwięcej problemów ujawnia się pomiędzy punktami przełamania.

Progi dobieraj do zachowania treści. Najwięcej problemów ujawnia się pomiędzy punktami przełamania.Zamknij

### Inne cechy mediów w CSS

Code

```
/* Orientacja */
@media (orientation: landscape) {
}

/* Precyzyjny wskaźnik obsługujący hover */
@media (hover: hover) and (pointer: fine) {
}

/* Tryb ciemny */
@media (prefers-color-scheme: dark) {
}

/* Ograniczony ruch */
@media (prefers-reduced-motion: reduce) {
}

/* Wydruk */
@media print {
}
```

Zapytania o media features określają fizyczne możliwości wprowadzania danych, a nie samą kategorię urządzenia. Laptop z ekranem dotykowym oferuje jednocześnie obsługę myszy i dotyku, dlatego reguła `hover: none` wcale nie musi oznaczać smartfona. Z tego powodu żaden kluczowy element interfejsu nie powinien polegać wyłącznie na zdarzeniu hover.

## Płynna typografia i skalowanie tekstu

### `clamp()` i płynne skalowanie fontów

Code

```
h1 {
  font-size: clamp(2rem, 1.25rem + 3vw, 4rem);
}

p {
  font-size: 1rem;
  line-height: 1.6;
}

.section {
  padding: clamp(1rem, 5vw, 4rem);
}
```

Wykorzystanie w funkcji `clamp()` wyłącznie jednostek zależnych od obszaru roboczego, takich jak `4vw`, osłabia reakcję interfejsu na zmiany preferencji użytkownika. Z kolei dodanie komponentu w `rem` przywraca powiązanie z bazowym rozmiarem czcionki przeglądarki, choć nadal nie daje pełnej gwarancji, że tekst urośnie dwukrotnie przy powiększeniu do 200% — udział `vw` fizycznie maleje w pikselach CSS wraz ze zmniejszaniem okna. Z tego powodu należy zawsze weryfikować **rzeczywisty wzrost fontu** oraz upewnić się, że zmiana skali nie powoduje utraty treści ani funkcjonalności. W sytuacji, kiedy skalowanie okazuje się niewystarczające do spełnienia kryteriów dostępności (a11y), po prostu zmniejsz wagę jednostki `vw` na rzecz `rem` lub przejdź na klasyczne rozmiary w `rem` modyfikowane na breakpointach.

## Responsywne obrazy w HTML i CSS

### Podstawy

Code

```
img {
  max-width: 100%;
  height: auto;
}
```

### `srcset` i różne rozmiary obrazów

Code

```
<img
  class="responsive-image"
  src="image-800.jpg"
  srcset="image-400.jpg 400w, image-800.jpg 800w, image-1200.jpg 1200w"
  sizes="(max-width: 37.5rem) calc(100vw - 2rem), 50vw"
  alt="Opis obrazu"
  width="1200"
  height="800"
/>
```

Temu `sizes` odpowiada następujący CSS; w przykładzie body nie ma domyślnego marginesu:

Code

```
body { margin: 0; }
.responsive-image {
  display: block;
  width: calc(100vw - 2rem);
  margin-inline: auto;
}
@media (width > 37.5rem) {
  .responsive-image { width: 50vw; }
}
```

Przy szerokości viewportu wynoszącej 800px obraz zajmuje w układzie 400px — i dokładnie taką wartość wskazuje atrybut `sizes`. Zapamiętaj na przyszłość, że `sizes` nie renderuje elementu i nie wymusza jego wymiarów w CSS. Stanowi jedynie podpowiedź dla przeglądarki, która analizuje ją wspólnie z gęstością DPR oraz listą dostępnych wariantów, by wybrać i pobrać optymalny plik. Stosowane deskryptory — np. `400w`, `800w` czy `1200w` — muszą precyzyjnie odpowiadać rzeczywistym szerokościom zapisanych plików graficznych.

> Podejście mobile-first pomaga ustalić priorytety i uprościć kaskadę.

Podsumowując: `srcset` definiuje dostępne pliki i ich fizyczne wymiary, natomiast `sizes` określa przewidywaną szerokość obrazu w konkretnym układzie. W sytuacji, kiedy wartość w `sizes` minie się z rzeczywistym kodem CSS, przeglądarka pobierze zbyt duży lub zbyt mały wariant grafiki. Z kolei atrybuty `width` oraz `height` określają aspect-ratio, pozwalając zarezerwować odpowiednie miejsce w układzie strony jeszcze przed pobraniem zasobu.

Code

```
<picture>
  <source media="(min-width: 64rem)" srcset="wide-crop.jpg"
    width="1600" height="900" />
  <img
    src="mobile-crop.jpg"
    alt="Zespół omawiający projekt przy stole"
    width="800"
    height="600"
  />
</picture>
```

W tym przykładzie szeroki kadr ma proporcje 16:9, podczas gdy wersja mobilna korzysta z proporcji 4:3. Wymiary podane w atrybutach `source` oraz `img` odpowiadają rzeczywistym plikom, co pozwala przeglądarce zarezerwować odpowiednio dużo miejsca w układzie jeszcze przed pobraniem obrazu. Z kolei znacznik `<picture>` sprawdza się najlepiej wtedy, gdy zmieniasz kadr, kompozycję lub format pliku. W sytuacji, kiedy modyfikacji ulega wyłącznie rozdzielczość tego samego zdjęcia, w zupełności wystarczy użycie samego atrybutu `srcset`.

### Lazy loading

Code

```
<img
  src="image.jpg"
  alt="Opis obrazu"
  width="800"
  height="600"
  loading="lazy"
  decoding="async"
/>
```

Ważne, byś nie dodawał `loading="lazy"` do obrazu hero ani innego prawdopodobnego elementu LCP — ma to bardzo złe konsekwencje dla zachowania układu. Taki obraz powinien być wykrywalny w początkowym HTML-u i ładowany bez opóźnienia, a w uzasadnionym przypadku możesz nadać mu `fetchpriority="high"`, przy czym **nie ustawiaj wysokiego priorytetu wielu obrazom naraz**.

## Responsywny layout strony

### Flexbox wrap

Code

```
.cards {
  display: flex;
  flex-wrap: wrap;
  gap: 1rem;
}

.card {
  flex: 1 1 300px;
}
```

### Grid auto-fit

Code

```
.grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 250px), 1fr));
  gap: 1rem;
}
```

Wewnętrzne `min(100%, 250px)` zapobiega przepełnieniu kontenera węższego niż 250 pikseli. Dla elementów umieszczonych w Grid lub Flexbox często przydaje się też `min-width: 0`, aby długi tekst nie rozszerzał kolumny.

Długie, niepodzielne wartości wymagają osobnej obsługi:

Code

```
.card {
  min-width: 0;
  overflow-wrap: anywhere;
}
```

### Layout z media queries

Code

```
.layout {
  display: grid;
  grid-template-columns: 1fr;
}

@media (min-width: 48rem) {
  .layout {
    grid-template-columns: 250px minmax(0, 1fr);
  }
}

@media (min-width: 64rem) {
  .layout {
    grid-template-columns: 250px minmax(0, 1fr) 200px;
  }
}
```

### Wysokość mobilnego viewportu

Klasyczne `100vh` nie zawsze zachowuje się intuicyjnie, gdy mobilna przeglądarka pokazuje albo chowa swoje paski. Nowe jednostki pozwalają wybrać oczekiwane zachowanie:

Code

```
.hero {
  min-height: 100svh;
  padding: max(1rem, env(safe-area-inset-top, 0px))
    max(1rem, env(safe-area-inset-right, 0px))
    max(1rem, env(safe-area-inset-bottom, 0px))
    max(1rem, env(safe-area-inset-left, 0px));
}

.fullscreen-dialog {
  box-sizing: border-box;
  height: 100dvh;
  max-height: 100dvh;
  overflow-y: auto;
}
```

`svh` wykorzystuje mniejszą, stabilną wysokość viewportu, dlatego dobrze nadaje się do sekcji hero. `dvh` reaguje na bieżącą wysokość i sprawdza się tam, gdzie element ma wypełniać aktualnie widoczny obszar. Jednostka dynamiczna może zmieniać wartość podczas przewijania, więc unikaj jej tam, gdzie wywoływałaby irytujące przeskoki układu. Wartości `safe-area-inset-*` chronią istotne elementy przed wycięciami i obszarami zajętymi przez interfejs urządzenia. Zapasowe `0px` w `env()` zabezpiecza deklarację w przeglądarce, która tych zmiennych nie zna; bez fallbacku odrzucony zostałby cały `padding`, a nie sam inset. Jeśli chcesz rozszerzyć layout na cały fizyczny ekran urządzenia, dodaj `viewport-fit=cover` do wartości `content` w znaczniku meta viewport i koniecznie zachowaj bezpieczne odstępy.

100svh to mniejsza, stabilna wysokość dobra dla sekcji hero, a 100dvh reaguje na bieżący widoczny obszar i pasuje do okna na pełny ekran. Żadna z jednostek nie gwarantuje miejsca nad klawiaturą ekranową.

Samo `100dvh` nie oznacza, że formularz pozostanie nad klawiaturą ekranową. Klawiatura może zmniejszać visual viewport bez zmiany layout viewportu i jednostek CSS. Sprawdź to na docelowych urządzeniach. `interactive-widget=resizes-content` jest opcją dla przeglądarek, które ją obsługują, a nie uniwersalną naprawą. Powyższy CSS okna modalnego pokazuje wyłącznie rozmiar i przewijanie; zarządzanie fokusem, semantyka dialogu oraz blokowanie tła wymagają osobnej implementacji.

## Responsywna nawigacja na telefonie

Przycisk rozwijający nawigację potrzebuje dostępnej nazwy, powiązania z listą i aktualnego `aria-expanded`. Zwykłe linki na stronie nie wymagają roli ARIA `menu`, która wiąże się z innym modelem obsługi klawiaturą.

Zapisz poniższy skrypt jako `nav.js`. Pełny HTML i CSS w następnej sekcji używają tych samych selektorów. Atrybut `defer` w HTML uruchamia inicjalizację po przetworzeniu dokumentu. Klasę włączającą zwijanie dodajemy dopiero po znalezieniu elementów i podpięciu obsługi.

nav.js

Code

```
const nav = document.querySelector('[data-navigation]')
const toggle = nav?.querySelector('.menu-toggle')
const links = nav?.querySelector('.nav-links')

if (nav && toggle && links) {
  const mobile = window.matchMedia('(width < 48rem)')
  const isOpen = () => toggle.getAttribute('aria-expanded') === 'true'
  const setOpen = (open) => {
    toggle.setAttribute('aria-expanded', String(open))
    links.classList.toggle('is-open', open)
  }

  toggle.addEventListener('click', () => {
    if (mobile.matches) setOpen(!isOpen())
  })

  nav.addEventListener('keydown', (event) => {
    if (event.key !== 'Escape' || !mobile.matches || !isOpen()) return
    event.preventDefault()
    setOpen(false)
    toggle.focus()
  })

  const syncViewport = () => {
    const focused = document.activeElement
    setOpen(false)
    if (mobile.matches && links.contains(focused)) toggle.focus()
    if (!mobile.matches && focused === toggle) {
      links.querySelector('a')?.focus()
    }
  }

  mobile.addEventListener('change', syncViewport)
  nav.classList.add('is-enhanced')
  syncViewport()
}
```

Escape zamyka tylko otwartą nawigację, gdy fokus znajduje się w jej obrębie. Zmiana breakpointu zeruje stan i przenosi fokus wyłącznie wtedy, gdy dotychczasowy element zostałby ukryty. Bez JS linki pozostają widoczne. To przykład klasycznej strony z pełnymi przejściami między dokumentami; w aplikacji SPA dodaj reset po zmianie trasy i odpinanie obsługi zdarzeń przy odmontowaniu komponentu.

## Kompletny przykład layoutu z container queries

Media queries sterują tu ogólnym układem strony, podczas gdy container queries **odpowiadają za zachowanie samej karty**. W szerokim oknie przeglądarki dokładnie ten sam komponent pozostaje jednokolumnowy w panelu bocznym, a w głównej sekcji automatycznie przechodzi w układ dwukolumnowy. Dzięki temu próg responsywności komponentu **zależy wyłącznie od szerokości kontenera**, w którym się znajduje, a nie od rozmiaru całego ekranu.

Zapisz główny dokument jako `index.html`, poniższy arkusz stylów jako `rwd.css`, a utworzony wcześniej skrypt jako `nav.js`. Przygotuj trzy warianty tego samego zdjęcia w proporcji 3:2 (o szerokościach odpowiadających nazwom plików). Zastosowane w kodzie odnośniki przedstawiają przykładową strukturę linkowania wewnątrz serwisu.

index.html

Code

```
<!doctype html>
<html lang="pl">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>Oferta pracowni</title>
  <link rel="stylesheet" href="rwd.css" />
  <script src="nav.js" defer></script>
</head>
<body>
  <header class="demo-shell">
    <nav data-navigation aria-label="Główna nawigacja">
      <button class="menu-toggle" type="button"
        aria-expanded="false" aria-controls="primary-navigation">Menu</button>
      <ul id="primary-navigation" class="nav-links">
        <li><a href="/">Start</a></li>
        <li><a href="/uslugi/">Usługi</a></li>
        <li><a href="/kontakt/">Kontakt</a></li>
      </ul>
    </nav>
  </header>
  <main class="demo-shell">
    <h1>Strona dopasowana do Twojej firmy</h1>
    <img class="demo-hero" src="studio-1200.jpg"
      srcset="studio-600.jpg 600w, studio-1200.jpg 1200w, studio-1800.jpg 1800w"
      sizes="(min-width: 74rem) 72rem, calc(100vw - 2rem)"
      width="1800" height="1200"
      alt="Zespół pracowni omawia projekt strony" />
    <div class="demo-layout">
      <section aria-labelledby="offer-heading">
        <h2 id="offer-heading">Oferta</h2>
        <div class="service-container">
          <article class="service-card">
            <div><h3>Projekt strony</h3><p>Układ, treść i wdrożenie.</p></div>
            <a href="/uslugi/">Poznaj zakres projektu</a>
          </article>
        </div>
      </section>
      <aside aria-labelledby="contact-heading">
        <h2 id="contact-heading">Porozmawiajmy</h2>
        <div class="service-container">
          <article class="service-card">
            <div><h3>Konsultacja</h3><p>Ustalmy pierwszy krok.</p></div>
            <a href="/kontakt/">Zapytaj o termin</a>
          </article>
        </div>
      </aside>
    </div>
  </main>
</body>
</html>
```

rwd.css

Code

```
*, *::before, *::after { box-sizing: border-box; }
body { margin: 0; font-family: system-ui, sans-serif; line-height: 1.6; }
.demo-shell { width: min(calc(100% - 2rem), 72rem); margin-inline: auto; }
.demo-hero { display: block; width: 100%; height: auto; }
h1 { font-size: 2rem; line-height: 1.2; }
h1, h2, h3, p, a { overflow-wrap: anywhere; }
:focus-visible { outline: 3px solid #1d4ed8; outline-offset: 3px; }

.nav-links {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem 1rem;
  list-style: none;
  padding: 0;
}
.nav-links a, .menu-toggle { display: inline-block; padding: 0.75rem; }
.menu-toggle { display: none; font: inherit; }

.demo-layout { display: grid; gap: 2rem; padding-block: 2rem; }
.demo-layout > * { min-width: 0; }
.service-container { container: service / inline-size; }
.service-card {
  display: grid;
  gap: 1rem;
  padding: 1rem;
  border: 1px solid #64748b;
}
.service-card > * { min-width: 0; }
.service-card h3, .service-card p { margin: 0; }

@media (width < 48rem) {
  .is-enhanced .menu-toggle { display: inline-block; }
  .is-enhanced .nav-links { display: none; flex-direction: column; }
  .is-enhanced .nav-links.is-open { display: flex; }
}
@media (min-width: 48rem) {
  .demo-layout { grid-template-columns: minmax(0, 2fr) minmax(0, 1fr); }
}
@container service (min-width: 26rem) {
  .service-card {
    grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
    align-items: center;
  }
}
```

Próg 48rem zapewnia wystarczająco dużo miejsca na układ dwukolumnowy wraz z odstępem, podczas gdy wartość 26rem odnosi się bezpośrednio do wnętrza samej karty. Są to progi dobrane pod konkretną treść, dlatego warto zweryfikować ich działanie przy zmianie długości tekstu lub wersji językowej. Przeglądarki bez obsługi container size queries w płynny sposób zachowają domyślny, pionowy wariant karty.

Reguła `container: service / inline-size` rezerwuje nazwany kontener i pozwala na badanie jego rozmiaru inline. Zapytanie styluje kartę jako potomka tego kontenera — sama karta nie odnosi się do własnej szerokości, co stanowi kluczowe ograniczenie zapytań rozmiarowych (w przeciwieństwie do zapytań o style, które rządzą się innymi prawami).

Obraz przyjmuje pełną szerokość kontenera ograniczoną do 72rem, co znajduje odzwierciedlenie w deklaracji `sizes` uwzględniającej ten limit oraz boczne marginesy. Warto pamiętać, że przy klasycznym, pionowym pasku przewijania wartość `100vw` obejmuje również jego szerokość, co może sprawić, że podpowiedź dla przeglądarki okaże się minimalnie większa niż rzeczywisty obszar roboczy. Sam układ opiera się na wartościach procentowych, aby kontener nie powodował niepożądanego, poziomego przewijania strony, czyli overflow.

## Formularze na telefonie

Formularz również musi reagować na dostępne miejsce. Zacznij od jednej kolumny, widocznych etykiet i przycisku w normalnym przepływie dokumentu:

Code

```
<form class="contact-form" action="/kontakt/" method="post">
  <label for="contact-email">Adres e-mail</label>
  <input id="contact-email" name="email" type="email"
    autocomplete="email" required />

  <label for="contact-phone">Telefon (opcjonalnie)</label>
  <input id="contact-phone" name="phone" type="tel"
    autocomplete="tel" />

  <label for="contact-message">Wiadomość</label>
  <textarea id="contact-message" name="message" rows="5"
    aria-describedby="message-hint" required></textarea>
  <p id="message-hint">Opisz, czego potrzebujesz i jaki masz termin.</p>
  <button type="submit">Wyślij wiadomość</button>
</form>
```

Code

```
.contact-form { display: grid; gap: 0.75rem; max-width: 36rem; }
.contact-form input, .contact-form textarea, .contact-form button {
  box-sizing: border-box;
  min-width: 0;
  max-width: 100%;
  font: inherit;
  font-size: 1rem;
  padding: 0.75rem;
}
.contact-form textarea { resize: vertical; }
```

Adres w atrybucie `action` ma charakter przykładowy i wymaga dedykowanej obsługi żądań `POST` po stronie serwera. Wartość `type` wyznacza rodzaj pola i steruje domyślnym układem klawiatury mobilnej, a atrybut `autocomplete` przyspiesza wprowadzanie znanych danych. Dodatkowy parametr `inputmode` sprawdza się w sytuacjach, gdy pole musi formalnie pozostać tekstem — na przykład przy wprowadzaniu kodu pocztowego. Oczywiście i tak obowiązuje cały czas walidacja danych na serwerze. Warto pamiętać, że numer telefonu również **powinien być przechowywany jako ciąg znaków**, ze względu na obecność spacji, znaków `+` czy wiodących zer.

W przypadku wystąpienia błędu należy oznaczyć właściwe pole atrybutem `aria-invalid="true"`, potem wyświetlić jawny komunikat i dołączyć jego identyfikator do `aria-describedby` (z zachowaniem dotychczasowego opisu). Podczas testów mobilnych warto upewnić się, że po wysunięciu klawiatury ekranowej użytkownik nadal ma możliwość przewinięcia widoku do pola, komunikatu błędu i przycisku wysyłania. W sytuacji, kiedy formularz zawiera liczne błędy, dobrym wzorcem jest wyświetlenie podsumowania na górze strony wraz z bezpośrednimi odnośnikami do problematycznych pól.

## Jak znaleźć przyczynę poziomego przepełnienia

W sytuacji, kiedy cała strona przewija się na boki, zacznij od porównania `scrollWidth` i `clientWidth` głównego elementu dokumentu. Następnie sprawdź w DevTools element wychodzący poza viewport i jego rodziców. Najczęstsze przyczyny to sztywna szerokość, `white-space: nowrap`, niepodzielny adres, minimalny rozmiar elementu Flex/Grid albo media bez ograniczenia szerokości.

W elastycznej kolumnie Grid połącz `minmax(0, 1fr)` z `min-width: 0` na dziecku, a dla długich tekstów dobierz `overflow-wrap`. Globalne `overflow-x: hidden` potrafi ukryć problem razem z treścią lub obramowaniem fokusu; nie traktuj go jako naprawy layoutu.

Diagram

Szukanie przyczyny poziomego przewijania strony krok po kroku.

Szeroką tabelę możesz umieścić w przewijanym regionie:

Code

```
<div class="table-scroll" role="region" aria-label="Porównanie pakietów" tabindex="0">
  <table>
    <caption>Zakres pakietów</caption>
    <thead><tr><th scope="col">Usługa</th><th scope="col">Podstawowy</th></tr></thead>
    <tbody><tr><th scope="row">Wdrożenie strony</th><td>Tak</td></tr></tbody>
  </table>
</div>
```

Code

```
.table-scroll { max-width: 100%; overflow-x: auto; }
.table-scroll:focus-visible { outline: 3px solid #1d4ed8; outline-offset: 3px; }
```

Taka konstrukcja zachowuje pełną semantykę tabeli, a z kolei dodanie `tabindex` gwarantuje dostępność z poziomu klawiatury także w przeglądarkach, które nie ustawiają fokusu automatycznie. W przypadku prostych danych w pierwszej kolejności warto przetestować **elastyczne zawijanie tekstu** — horyzontalne przewijanie staje się konieczne dopiero wtedy, gdy zachowanie czytelności i relacji między kolumnami wymaga stałej, większej szerokości.

## Testowanie responsywności strony

### Chrome DevTools

1. Otwórz tryb responsywny i przeciągaj krawędź viewportu zamiast sprawdzać wyłącznie gotowe profile urządzeń.
2. Przetestuj szerokości tuż przed każdym breakpointem i tuż po nim.
3. Sprawdź powiększenie tekstu do 200% bez utraty treści i funkcji. Dla testu dopasowania treści do ekranu (reflow) ustaw viewport 1280px przy 100%, a następnie powiększ stronę do 400%, co odpowiada około 320px CSS. Sam profil telefonu nie zastępuje testu powiększenia.
4. Sprawdź obsługę klawiaturą, tryb dotykowy, wolniejszą sieć oraz ograniczony procesor.

Emulacja pomaga znaleźć błędy layoutu, ale nie zastąpi prawdziwego urządzenia. Nie odwzorowuje dokładnie **wydajności, klawiatury ekranowej, obszarów bezpiecznych ani zmian wysokości viewportu wywołanych paskami przeglądarki**.

### Narzędzia uzupełniające

- Responsively App pokazuje kilka viewportów jednocześnie.
- BrowserStack udostępnia testy w chmurze na różnych przeglądarkach i urządzeniach.

### Lista kontrolna Responsive Web Design

- W wynikowym HTML-u znajduje się poprawny znacznik meta viewport, który nie
  blokuje powiększania.
- Główna treść dopasowuje się do szerokości 320 pikseli CSS i nie wymaga
  przewijania w dwóch kierunkach.
- Tekst daje się powiększyć do 200% bez utraty treści i funkcji. Treść
  dopasowuje się przy powiększeniu 400% z początkowego viewportu o
  szerokości 1280px.
- Elementy interaktywne mają co najmniej 24 × 24 piksele CSS albo spełniają
  wyjątek, np. dotyczący odstępów lub linków w tekście. Dla najważniejszych kontrolek warto dążyć do 44 × 44 pikseli.
- Nawigacja, formularze, okna modalne i komunikaty działają za pomocą dotyku, myszy
  oraz klawiatury.
- Obrazy mają poprawne proporcje, `srcset`, `sizes` i strategię ładowania
  odpowiednią do ich położenia.
- Długie adresy, nazwy, komunikaty błędów i tłumaczenia nie rozsadzają
  kontenerów.
- Przyklejony nagłówek, baner zgody i klawiatura ekranowa nie zasłaniają fokusu ani
  najważniejszych przycisków.
- Wyjątki wymagające przewijania w dwóch wymiarach, takie jak szerokie tabele,
  mapy i diagramy, mają własny kontrolowany kontener.

| Technika | Użycie |
| --- | --- |
| Znacznik `viewport` | Na każdej stronie |
| Mobile-first | `min-width` media queries |
| `clamp()` | Płynna typografia i odstępy |
| `srcset`/`picture` | Responsywne obrazy |
| Flexbox `wrap` | Elastyczne layouty |
| Grid `auto-fit` | Siatki kart |
| Container queries | Komponenty niezależne od viewport |

Najważniejsze wnioski z artykułu

- **Mobile-first porządkuje kaskadę**, więc pisz style dla małych ekranów domyślnie, a szersze warianty dodawaj przez `min-width`.
- **`<meta name="viewport">` ustawia właściwy viewport**. Nie blokuj jednak powiększania strony przez `user-scalable=no`.
- **Płynna typografia wymaga jednostek względnych**. `clamp()` może ograniczyć liczbę breakpointów, ale tekst nadal musi reagować na powiększenie i ustawienia użytkownika.
- **Container queries usamodzielniają komponenty**. `@container` pozwala reagować na miejsce dostępne w kontenerze zamiast na szerokość całego okna.
- **Responsywne obrazy potrzebują poprawnego `sizes`**. `srcset` pomaga wybrać plik, a `width` i `height` rezerwują miejsce w layoucie.
- **Testuj dopasowanie treści do ekranu, urządzenia i metody obsługi**. DevTools nie odwzorowuje dokładnie dotyku, klawiatury ekranowej, wydajności ani pasków przeglądarki.

### Werdykt Labu

Interfejs powinien reagować na dostępną przestrzeń, powiększenie, preferencje użytkownika oraz sposób obsługi. Podejście **mobile-first** pomaga ustalić priorytety i uprościć kaskadę, ale trzeba pamiętać, że dopiero przy pomocy pomiarów możemy wpłynąć potem na samą wydajność. Google używa mobilnej wersji treści do indeksowania i rankingu, a Responsive Web Design rekomenduje jako rozwiązanie łatwe do wdrożenia i utrzymania. Wszystkie decyzje layoutowe mogą też wpływać na Core Web Vitals, **szczególnie CLS i INP**. Więcej znajdziesz w artykule o Core Web Vitals oraz we wpisie opisującym problemy z INP w React.

Rozwój i modernizacja istniejących aplikacji: nowe moduły, wydajność i migracja do Next.js.

React

Dodaj do ulubionych źródeł w Google(otwiera nową kartę)

Spis treści

13 sekcji · 17 min

- Szybka odpowiedź: jak zbudować responsywną stronę w podejściu mobile first?
- Znacznik meta viewport jako fundament Responsive Web Design
- Mobile-first a desktop-first w Responsive Web Design
- Media queries w praktyce
- Płynna typografia i skalowanie tekstu
- Responsywne obrazy w HTML i CSS
- Responsywny layout strony
- Responsywna nawigacja na telefonie
- Kompletny przykład layoutu z container queries
- Formularze na telefonie
- Jak znaleźć przyczynę poziomego przepełnienia
- Testowanie responsywności strony
- Werdykt Labu

Rozwijasz aplikację w React?

od3 900 złnettoZobacz ofertę React

Często zadawane pytania

Czy media queries nadal są potrzebne przy container queries?

Tak. Container queries świetnie rozwiązują problemy komponentów zależnych od dostępnej szerokości, ale media queries nadal są przydatne do globalnych zmian layoutu.

Jak testować responsywność strony?

Łącz zmianę szerokości okna i emulację w DevTools z testami na prawdziwych urządzeniach. Sprawdź widok przy szerokości 320 pikseli CSS, powiększeniu do 400%, orientacji poziomej, obsłudze klawiaturą oraz przy użyciu dotyku i myszy. Emulacja nie odwzorowuje dokładnie wydajności, klawiatury ekranowej ani zachowania pasków przeglądarki.

Czym jest podejście mobile-first i dlaczego jest zalecane?

Mobile-first oznacza pisanie domyślnych stylów pod małe ekrany i rozszerzanie ich dla większych za pomocą `@media (min-width: ...)`. Takie podejście skłania do ustalenia priorytetów treści i zwykle ogranicza liczbę nadpisań w kaskadzie. Nie oznacza jednak, że przeglądarka pobierze wyłącznie reguły przeznaczone dla małego ekranu. Wydajność zależy od całego arkusza, zasobów i kodu JavaScript.

Co daje znacznik meta viewport na telefonie?

`<meta name="viewport" content="width=device-width, initial-scale=1.0">` informuje przeglądarkę mobilną, żeby dopasowała szerokość strony do szerokości urządzenia w pikselach CSS i ustawiła początkową skalę na 1. Bez tego znacznika część przeglądarek mobilnych używa szerokiego wirtualnego viewportu, przez co strona przypomina pomniejszoną wersję dla komputera. Nie dodawaj `user-scalable=no` ani niskiego `maximum-scale`, ponieważ użytkownik powinien zachować możliwość powiększania treści.

Jakich breakpointów powinienem używać w media queries?

Nie ma jednego właściwego zestawu. Wartości 768, 1024 i 1280 pikseli są popularnymi punktami startowymi, ale nie definiują konkretnych urządzeń. Breakpoint dodaj tam, gdzie treść lub interfejs przestają działać poprawnie. `rem` w media queries odnosi się do początkowego rozmiaru fontu z ustawień przeglądarki lub użytkownika, a nie do wartości `font-size` nadanej elementowi `html` w CSS.

Czym jest clamp() i jak go używać do responsywnej typografii?

`clamp(min, wartość preferowana, max)` ogranicza obliczoną wartość do podanego zakresu. Dla tekstu warto połączyć `rem` z jednostką zależną od viewportu, na przykład `clamp(2rem, 1.25rem + 3vw, 4rem)`. Zachowujesz wtedy związek z ustawieniami użytkownika, ale nie zapewniasz pełnego powiększenia tekstu do 200% (trzeba to sprawdzić).

Co to są container queries i kiedy je stosować?

Container queries reagują na rozmiar albo cechy wskazanego kontenera, a nie całego viewportu. Używa się ich dla komponentów wielokrotnego użytku, takich jak karta produktu, które mogą trafić zarówno do wąskiego panelu bocznego, jak i szerokiego obszaru treści.

Jak obsługiwać responsywne obrazy w HTML?

Podstawa to `max-width: 100%` i `height: auto` w CSS. Atrybuty `width` i `height` pomagają przeglądarce zarezerwować miejsce i ograniczyć CLS. Z kolei `srcset` wraz z poprawnym `sizes` pozwala wybrać odpowiedni plik, a `<picture>` służy między innymi do art direction, czyli zmiany kadru lub kompozycji zależnie od warunków wyświetlania.

Źródła i dokumentacjaZweryfikowano: 16 września 2026

Dokumentacja MDN, W3C, Google Search Central i web.dev wykorzystana do weryfikacji artykułu:

- MDN: Responsive Web Design
- W3C: WCAG 2.2
- web.dev: jednostki svh, lvh i dvh
- Google Search Central: mobile-first indexing

O autorze

Maciej Sala

Maciej Sala — web developer i specjalista SEO, który buduje szybkie strony w Astro i Next.js, widoczne w Google i w odpowiedziach asystentów AI. Wykonuje audyty techniczne SEO i GEO/AEO, a zalecenia sam wdraża w kodzie. Na co dzień pracuje z modelami językowymi w Claude Code i Codex, z pomocą których automatyzuje powtarzalną pracę przy SEO i marketingu. Ma za sobą lata w marketingu internetowym oraz pracę jako game designer i project manager w branży gier. Absolwent historii na Uniwersytecie Jagiellońskim i studiów podyplomowych z marketingu internetowego na AGH.

Moje artykułyWięcej o mnie

Pomagam przekładać takie tematy na konkretne wdrożenia w frontendzie, SEO, analityce i procesie produktowym.

Skontaktuj się ze mną

[Astro

Szybkie strony firmowe z technicznym SEO, wygodną edycją treści i migracją z WordPressa.](/tworzenie-stron-internetowych/astro/)[Next.js

Strony firmowe z integracjami (CRM, formularze, płatności), gotowe na panel klienta.](/tworzenie-stron-internetowych/next-js/)[Audyt techniczny SEO

Audyt techniczny SEO z wdrożeniem poprawek w kodzie, bezpłatny przegląd na start.](/uslugi/audyt-seo-performance/)[Google Ads i Analityka

Kampanie, landing page, pomiar konwersji, GA4 i GTM w jednym procesie.](/uslugi/google-ads-analityka/)[Automatyzacja SEO i marketingu

Raporty, treści i monitoring SEO w n8n, z agentami AI i kontrolą człowieka.](/uslugi/automatyzacja-procesow-ai/)
