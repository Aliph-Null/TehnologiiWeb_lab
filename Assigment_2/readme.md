<h1>Campus Info Hub</h1>

<p>
Campus Info Hub este o aplicație web simplă care centralizează informații utile
despre resursele disponibile într-un campus universitar, precum biblioteca,
cantina sau evenimentele organizate.
</p>

<hr>

<h2>1. Ce este o resursă?</h2>

<p>
În cadrul aplicației, o <strong>resursă</strong> reprezintă un loc sau un serviciu
disponibil în campus, care poate fi accesat de studenți.
</p>

<p>Exemple de resurse:</p>

<ul>
<li>Biblioteca universității</li>
<li>Cantina studențească</li>
<li>Săli de studiu</li>
<li>Evenimente academice sau workshopuri</li>
</ul>

<hr>

<h2>2. Exemplu de URI</h2>

<p>Un exemplu de URI utilizat în aplicație:</p>

<pre>
/pages/library.html#schedule
</pre>

<p>Componentele acestui URI sunt:</p>

<ul>
<li><strong>/pages</strong> – directorul în care se află pagina</li>
<li><strong>library.html</strong> – resursa (pagina HTML)</li>
<li><strong>#schedule</strong> – fragmentul care indică o secțiune specifică din pagină</li>
</ul>

<p>
Fragmentul permite navigarea directă către o anumită secțiune din document,
de exemplu programul bibliotecii.
</p>

<h3>Exemple de URL-uri utilizate</h3>

<p><strong>Relative URL:</strong></p>

<pre>
../pages/library.html
</pre>

<p>
Acest URL navighează către pagina bibliotecii folosind
structura locală a proiectului.
</p>

<p><strong>Absolute URL:</strong></p>

<pre>
https://www.uab.ro
</pre>

<p>
Acest URL trimite utilizatorul către site-ul oficial al universității.
</p>

<p><strong>Fragment URL:</strong></p>

<pre>
/pages/library.html#schedule
</pre>

<p>
Fragmentul <code>#schedule</code> permite navigarea directă
către secțiunea programului bibliotecii.
</p>

<hr>

<h2>3. Părți statice vs dinamice</h2>

<h3>Conținut static</h3>

<ul>
<li>Structura paginilor HTML</li>
<li>Stilizarea realizată cu CSS</li>
<li>Imagini utilizate în interfață</li>
</ul>

<h3>Conținut dinamic</h3>

<ul>
<li>Date încărcate din fișiere JSON</li>
<li>Afișarea anunțurilor și evenimentelor cu JavaScript</li>
<li>Header-ul site-ului generat dinamic dintr-un fișier JSON</li>
<li>Filtrarea și căutarea resurselor</li>
</ul>

<hr>

<h2>4. Tipul aplicației</h2>

<p>
Aplicația este o combinație între două tipuri de aplicații web:
</p>

<ul>
<li>
<strong>Document-centric</strong> – deoarece conține pagini HTML clasice
care prezintă informații despre resursele din campus.
</li>

<li>
<strong>Interactive</strong> – deoarece folosește JavaScript pentru a încărca
și afișa date din fișiere JSON, pentru filtrare și pentru interacțiuni
precum deschiderea modalurilor sau căutarea resurselor.
</li>
</ul>

<hr>

<p>
Prin această combinație, aplicația oferă atât structură clară de documente,
cât și elemente interactive care îmbunătățesc experiența utilizatorului.
</p>
