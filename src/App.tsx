import React, { useState } from 'react';

const naverDatabase = [
  { name: "Fraser Place Namdaemun (Hotel)", link: "https://map.naver.com/p/entry/place/32811983?c=19.77,0,0,0,dh&placePath=/home?from=map&fromPanelNum=1&additionalHeight=76&timestamp=202605081052&locale=ko&svcName=map_pcv5&businessCategory=hotel", category: "Hotel" }, 
  { name: "Yoojung Sikdang (BTS Restaurant)", link: "https://naver.me/G6f9z0rE", category: "Food" },
  { name: "Café Magnate (Jimin's Dad)", link: "https://naver.me/IMpZ6Z6A", category: "BTS" },
  { name: "Hybe Headquarters", link: "https://naver.me/xH2nO0z9", category: "BTS" },
  { name: "Namsan Tower", link: "https://naver.me/F36T7fWz", category: "Landmark" },
  { name: "Gamcheon Culture Village", link: "https://naver.me/x6PU0zZ9", category: "Busan" },
  { name: "Ikeseongdong", link: "https://naver.me/x6PU0zZ9", category: "Seoul" }
];

const itineraryData = [
  {
    day: 1, date: "14 Maggio", title: "D-DAY: L'inizio del Sogno", location: "Partenza dall'Italia",
    description: "Oggi il tuo sogno inizia ufficialmente. Dopo mesi di attesa, è il momento di chiudere la valigia e dirigerti in aeroporto. Questo non è solo un viaggio, ma il tuo primo tour dopo la reunion ufficiale dei BTS.",
    attractions: "Volo Internazionale: Goditi il tempo a bordo. Ti daranno due pasti nella tratta lunga",
    logistics: "Arrivo al banco check-in 3 ore prima della partenza. Una volta arrivata al banco del check in ti basterà mostrare il passaporto. Volo intercontinentale con scalo. Pasti e pernottamento a bordo inclusi.",
    taxi: "N/A (Spostamenti in Italia)",
    tips: "Tieni a portata di mano il passaporto. Quando arriverai in Cina ti faranno fare altri controlli, ricordati che lì a differenza dell'Italia i liquidi, powerbank e computer andranno tirati fuori dal bagaglio a mano (sono molto più rigidi) Scarica l'app Naver Map, Kakao taxi e Kakao talk: saranno le tue migliori amiche per le prossime due settimane. Per quanto riguarda un app per la lingua ti consiglio di usare ChatGPT",
    image: "https://unsplash.com/it/foto/fotografia-aerea-di-un-aereo-di-linea-rf6ywHVkrlY",
    mapLink: "https://map.naver.com/"
  },
  {
    day: 2, date: "15 Maggio", title: "Benvenuti nella Terra del Calmo Mattino", location: "Seoul: Namdaemun & Ikseon-dong",
    description: "Atterraggio all'aeroporto di Incheon. Scesi dall'aereo segui la scritta baggage claim, ma prima del riiro bagagli avrai il controllo passaporti (non sono molto loquaci quindi darai solo il passaporto e ti faranno fare una foto e scansionare le impronte. Non compilare l'arrival card cartacea perchè te la farò io il giorno prima della partenza online). Dopo il controllo passaporti, potrai ritirare il tuo bagaglio e uscire dall'uscita più vicina al nastro. Appena uscita potrai ritirare la tua e-sim al counter LG U+ vicino all'uscita A o al banco LG U+ vicino all'uscita F, ti basterà mostrare la prenotazione o quella tramite WH o tramite Email. Trasferimento nel cuore della città, al Fraser Place Namdaemun. Dopo un breve riposo, potrai iniziare con la parte storica e trendy: Ikseon-dong, dove le case tradizionali (Hanok) ospitano i caffè più belli del mondo.",
    attractions: "Ikseon-dong: Un labirinto magico di vicoli stretti. Qui potrai acquistare un 'Hanbok Moderno' come quello indossato da Jungkook. In serata ti conisglio di rimanere in zona a Myongdong il quartiere più turistico per una cena (E' vicino all'hotel)e visitare il Cheonggyecheom stream",
    logistics: "Trasferimento con Airport Limousine Bus 6015 (fermata Namdaemun Market). Il bus è comodissimo e ti permette di vedere la città mentre arrivi. In alternativa, treno AREX o 'all stop train' fino a Seoul Station e poi cambio con la metro 1 (blu) e fare 1 fermata e scendere a City Hall)",
    taxi: "Per il taxi ti consiglio di usare l'app kakao taxi perchè costa molto meno rispetta a chiedere al tassista che trovi all'aeroporto (circa 20.000 Krw di differenza). Recati all'esterno dell'aeroporto, Dall'aeroporto all'hotel: circa 75.000 KRW con Taxi Internazionale. In città, un taxi da Namdaemun a Itaewon costa circa 10.000 KRW.",
    tips: "Ti consiglio di cambiare solo una piccola somma in aeroporto circa 100€, i tassi migliori sono a Myeongdong, anche se ormai si sono quasi tutti unificati, oppure potrai prelevare agli ATM global (mi raccomando trova la banca WOORI BANK con il logo che sembra un tramonto: ha la commissione più bassa delle altre banche circa 3.500 Krw). Compta la Tmoney al convenience stor che trovi sempre nella Hall degli arrivi 'CU' o GS25' o '7Eleven' e potai ricaricarla direttamente lì. NOTA BENE: la tmoney potrai ricaricarla solo in Contanti, o al convenience store o ai totem che troverai nelle metro.",
    image: "https://imageshttps://unsplash.com/it/foto/padiglione-hyangwonjeong-nel-palazzo-gyeongbokgung-seoul-corea-del-sud-k78g1-JNn5A",
    mapLink: "https://map.naver.com/p/entry/place/32811983?c=19.77,0,0,0,dh&placePath=/home?from=map&fromPanelNum=1&additionalHeight=76&timestamp=202605081052&locale=ko&svcName=map_pcv5&businessCategory=hotel"
  },
  {
    day: 3, date: "16 Maggio", title: "Tra Cielo e Shopping", location: "Namsan Tower & Myeongdong",
    description: "Inizieremo la giornata salendo sulla cima del monte Namsan. La vista su Seoul è mozzafiato e vedrai i famosi 'lucchetti dell'amore'. Scenderemo poi nel caos creativo di Myeongdong, il paradiso per ogni fan dei BTS e della bellezza coreana.",
    attractions: "Il walking tour di Myeongdong si sviluppa tra la Main Street e le vie laterali. La strada principale è il cuore turistico del quartiere, con negozi di skincare, brand coreani e street food molto commerciali e spesso più costosi, mentre le vie laterali offrono un’esperienza più autentica e meno affollata.Per lo street food consigliamo di evitare le proposte troppo turistiche della via principale e di provare piatti tipici coreani come Hemul Pajeon, Kimchi Jeon, pollo fritto coreano, Tteokbokki, Sundae, Twigim, Kimbap, Dakkochi, Bungeoppang, Gyeran-ppang e Hotteok. Sono i veri sapori dello street food locale. Myeongdong è anche il “paradiso della skincare”, ma sconsigliamo Olive Young in questa zona perché sempre molto affollato e facilmente reperibile altrove. Meglio puntare su store più esclusivi come TEM x TEM (legato alla sorella di J-Hope) e flagship store di Skin1004, Mixsoon, Mediheal, Esene Herb e AHC, dove spesso si trovano edizioni limitate ed eventi con campioni omaggio. Per trovare altri flagship store si può usare Naver Map cercando direttamente i brand nella zona.Infine, davanti alla Cattedrale di Myeongdong si trova il Beauty Play, aperto dalle 10:00 alle 18:00, dove è possibile provare skincare coreana e ricevere consulenze gratuite.",
    logistics: "Puoi prendere il Bus Namsan 01 dalla fermata vicino all'hotel oppure scelta consigliata recarsi alla Cable Car (dall'hotel potresti andare anche a piedi). Nella mappa troverai scritto 'Elevetor Namsan Tower', potrai prendere quello per andare a prendere la Cable Car, ricordati di prendere il biglietto round trip perchè c'è anche la possibilità di prendere solo l'andata o solo il ritorno che potresti fare a piedi ma è davvero molto molto stancante",
    taxi: "Dall'hotel alla base della funivia: circa 7.500 KRW. Myeongdong è raggiungibile a piedi dall'hotel in 10-15 minuti.",
    tips: "A Myeongdong, prova le 'Tornado Potato' o le fragole ricoperte di zucchero. Cerca il negozio 'Nature Republic' per merchandise esclusivo. Per vedere le impronte delle mani dei BTS le trovi da LINE FRIENDS appena entri sulla sinista.",
    image: "https://images.unsplash.com/photo-1578133671540-edad0b3d689e?auto=format&fit=crop&q=80&w=1000",
    mapLink: "https://naver.me/F36T7fWz"
  },
  {
    day: 4, date: "17 Maggio", title: "Dove Tutto è Iniziato", location: "Radici BTS: Hakdong & Gangnam",
    description: "Oggi è una giornata emozionante. Visiterai i luoghi dove i BTS hanno mosso i primi passi da trainee, quando erano ancora dei ragazzi con un grande sogno in una piccola agenzia. Respirerai la storia del K-Pop.",
    attractions: "Yoojung Sikdang: Pranza nel ristorante dove i membri mangiavano ogni giorno durante gli anni del debutto (potresti trovare molta fila quindi i consiglio di andarci presto). Il tavolo dove sedevano è ancora lì! Vecchia Sede Big Hit: L'edificio originale, ora un luogo di pellegrinaggio coperto dai messaggi dei fan di tutto il mondo. K-Star Road: Passeggia tra i 'Gangnamdol', i grandi orsetti decorati, incluso quello dei BTS. Gangnam è il quartiere più esclusivo di Seul, simbolo di lusso, modernità e innovazione. Qui si trovano grattacieli scintillanti, boutique di alta moda, ristoranti di alto livello e alcuni dei migliori locali della città. È anche un importante centro finanziario e tecnologico, con aziende e startup all’avanguardia. Oltre allo shopping e alla vita notturna, Gangnam è celebre per un altro aspetto: la chirurgia estetica. Il quartiere ospita centinaia di cliniche specializzate, attirando pazienti da tutto il mondo. ",
    logistics: "Spostamento in Metro Linea 3 verso la stazione di Sinsa o Hakdong. È un'area molto bella da girare a piedi.",
    taxi: "Dall'hotel a Gangnam: circa 22.000 KRW. Il traffico a Gangnam può essere intenso, meglio la metro nelle ore di punta.",
    tips: "Porta con te dei post-it o un pennarello per lasciare il tuo messaggio sulla parete della vecchia sede Big Hit!",
    image: "https://images.unsplash.com/photo-1623207537048-5504954950ce?auto=format&fit=crop&q=80&w=1000",
    mapLink: "https://naver.me/G6f9z0rE"
  },
  {
    day: 5, date: "18 Maggio", title: "Il Palazzo Reale e l'Estetica 'Idol'", location: "Gyeongbokgung & Bukchon",
    description: "Indossare l’hanbok al gyengobonguk dove è stato registrato il video di IDOL e Microcosmos per la “BTS Week” on American NBC’s “The Tonight Show Starring Jimmy Fallon”. ",
    attractions: "Palazzo Gyeongbokgung: Il cambio della guardia è alle 10.00 o alle 14:00 e dura circa 20 minuti. Bukchon Hanok Village: Un quartiere residenziale antico dove le persone vivono ancora nelle case tradizionali. Vista mozzafiato sui tetti di Seoul (attenzione anche se è considerato un quartiere aperto l'accesso è possibile solo dalle 10:00 alle 17:00 perchè è abitato. Spostati nel quartiere di Insadong dove potrai trovare tantissimi negozi dove poter fare shopping e soprattutto delle teahouse dove poter gustare il tea tradizionale coreano",
    logistics: "L'hotel è vicinissimo, potresti fare una passegiata fino ad arrivare alla piazza o prendere l'autobus (su naver potrai torvare varie opzione di autobus) Ti sconsiglio fortemente la metro perchè dovresti fare il cambio e ti allontaneresti.",
    taxi: "Corsa minima: 4.800 - 6.000 KRW.",
    tips: "Noleggiare l'Hanbok ti permette di entrare gratis al palazzo. Potrai scegliere tra i normal e i premium e una volta vestita potrai scegliere l'acconciatura che vorrai ma ricordati di completare l'outfit con la borsetta. Per gli uomini invece non è prevista acconciatura ma potrete scegliere fra vari oggetti come, la spada o il cappello, in base a chi si vuole interpretare. In questo shop puoi andare tranquillamente senza prenotazione: DAEHANHANBOK su naver ",
    image: "https://images.unsplash.com/photo-1548115184-bc6544d06a58?auto=format&fit=crop&q=80&w=1000",
    mapLink: "https://naver.me/G87n9Y6S"
  },
  {
    day: 6, date: "19 Maggio", title: "In Viaggio verso Busan", location: "KTX ➔ Haeundae Beach",
    description: "Salutiamo temporaneamente Seoul per dirigerci a sud, verso Busan, la seconda città della Corea e patria di Jimin e Jungkook. Viaggeremo sul KTX, il treno proiettile, attraversando le montagne coreane.",
    attractions: "Haeundae Beach: La spiaggia più iconica della Corea. Sky Capsule: Piccoli vagoncini colorati che viaggiano su un binario panoramico a picco sul mare. Un'esperienza magica al tramonto.",
    logistics: "Ritrovo a Seoul Station. Treno KTX (2 ore e 30 minuti). All'arrivo a Busan Station, prenderemo un taxi o la metro linea 2 per Haeundae.",
    taxi: "Dalla stazione di Busan all'hotel a Haeundae: circa 28.000 KRW (45 minuti).",
    tips: "I biglietti del KTX includono il Wi-Fi. Approfittane per caricare le foto di Seoul!",
    image: "https://images.unsplash.com/photo-1590604104215-54602f23240e?auto=format&fit=crop&q=80&w=1000",
    mapLink: "https://naver.me/G6f9z0rE"
  },
  {
    day: 7, date: "20 Maggio", title: "L'Anima di Busan & Jimin Appa", location: "Gamcheon & Café Magnate",
    description: "Esploreremo il lato più artistico e personale di Busan. Visiteremo il 'Machu Picchu della Corea' e faremo una sosta che ogni ARMY sogna.",
    attractions: "Gamcheon Culture Village: Un villaggio di case coloratissime arroccate sulla collina. Trova il murale gigante di Jimin e Jungkook! Café Magnate: Il caffè gestito dal papà di Jimin. È un luogo spazioso, elegante e pieno di piccoli riferimenti ai BTS.",
    logistics: "Metro Linea 2 fino a Toseong, poi un breve tragitto in taxi o bus locale per salire in cima al villaggio.",
    taxi: "Da Haeundae al Café Magnate: circa 15.000 KRW. Dal Café a Gamcheon: circa 12.000 KRW.",
    tips: "Al Café Magnate, prova il loro latte speciale. Se vedi un signore gentile che saluta tutti, potrebbe essere proprio il papà di Jimin!",
    image: "https://images.unsplash.com/photo-1623207537048-5504954950ce?auto=format&fit=crop&q=80&w=1000",
    mapLink: "https://naver.me/IMpZ6Z6A"
  },
  {
    day: 8, date: "21 Maggio", title: "Tempio sul Mare & Rientro", location: "Haedong Yonggungsa",
    description: "Visita al suggestivo tempio buddista costruito sulle scogliere. Rientro a Seoul in serata.",
    attractions: "Haedong Yonggungsa: il tempio più bello sulla costa.",
    logistics: "Taxi per il tempio, poi KTX per Seoul Station.",
    taxi: "Haeundae ➔ Tempio: circa 15.000 KRW.",
    tips: "Esprimi un desiderio al tempio, dicono si avveri sempre!",
    mapLink: "https://naver.me/G87n9Y6S"
  },
  {
    day: 9, date: "22 Maggio", title: "Seoul Forest & Seongsu", location: "Seongsu-dong",
    description: "Relax nel parco amato da Namjoon e visita al quartiere più trendy di Seoul.",
    attractions: "Panchine BTS alla Seoul Forest e caffè della sorella di RM a Seongsu.",
    logistics: "Metro Linea Suin-Bundang per Seoul Forest.",
    taxi: "Da Namdaemun a Seongsu: circa 16.000 KRW.",
    tips: "Seongsu è la 'Brooklyn di Seoul', perfetta per lo shopping indie.",
    mapLink: "https://naver.me/G87n9Y6S"
  },
  {
    day: 10, date: "23 Maggio", title: "HYBE HQ & Vita Notturna", location: "Yongsan / Apgujeong",
    description: "Giornata dedicata alla nuova sede HYBE e al quartiere delle celebrità.",
    attractions: "HYBE Headquarters e Apgujeong Rodeo (quartiere di lusso).",
    logistics: "Metro Linea 4 per Sinyongsan.",
    taxi: "Yongsan ➔ Apgujeong: circa 12.000 KRW.",
    tips: "Cerca i caffè a tema BTS intorno alla HYBE.",
    mapLink: "https://naver.me/xH2nO0z9"
  },
  {
    day: 11, date: "24 Maggio", title: "Giornata Libera", location: "Seoul",
    description: "Tempo libero per shopping dell'ultimo minuto o per tornare nei luoghi del cuore.",
    attractions: "Consigliato: Picnic al fiume Han con pollo fritto (Chimaek).",
    logistics: "Libera.",
    taxi: "Usa KakaoT per spostamenti personalizzati.",
    tips: "Noleggia una bici al fiume Han per un'esperienza local.",
    mapLink: "https://map.naver.com/"
  },
  {
    day: 12, date: "25 Maggio", title: "L'Ultimo Sguardo e il Rientro", location: "Lotte Tower ➔ Incheon",
    description: "È il momento dei saluti. Prima di dirigerci in aeroporto, saliremo sull'edificio più alto della Corea per vedere quanto lontano siamo arrivati in questo viaggio.",
    attractions: "Lotte World Tower: Salita al 121° piano (Seoul Sky). Vedrai tutta la città sotto i tuoi piedi. Shopping dell'ultimo minuto nel gigantesco mall della Lotte.",
    logistics: "Trasferimento verso l'aeroporto di Incheon tramite AREX Express Train da Seoul Station.",
    taxi: "Dall'hotel all'aeroporto: circa 75.000 - 85.000 KRW. Si consiglia la prenotazione tramite Kakao Taxi.",
    tips: "Ricordati di fare il Tax Refund alle macchinette elettroniche in aeroporto PRIMA di imbarcare le valigie per recuperare l'IVA sugli acquisti!",
    image: "https://images.unsplash.com/photo-1538481172324-48425d30f785?auto=format&fit=crop&q=80&w=1000",
    mapLink: "https://naver.me/G87n9Y6S"
  }
];

export default function App() {
  const [activeTab, setActiveTab] = useState('itinerario');
  const [selectedDay, setSelectedDay] = useState(itineraryData[0]);

  return (
    <div style={styles.container}>
      <nav style={styles.sidebar}>
       <div style={styles.logoContainer}>
        <img
          src="/Evertour-logo.png"
          alt="Evertour Logo"
        style={styles.logoImage}
     />

  </div>
        <div style={styles.menuList}>
          <button onClick={() => setActiveTab('itinerario')} style={{...styles.menuBtn, color: activeTab === 'itinerario' ? '#D4AF37' : '#FFFFFF', fontWeight: activeTab === 'itinerario' ? '800' : '400'}}>📅 ITINERARIO</button>
          <button onClick={() => setActiveTab('database')} style={{...styles.menuBtn, color: activeTab === 'database' ? '#D4AF37' : '#FFFFFF', fontWeight: activeTab === 'database' ? '800' : '400'}}>📍 LOCATION </button>
          <button onClick={() => setActiveTab('guide')} style={{...styles.menuBtn, color: activeTab === 'guide' ? '#D4AF37' : '#FFFFFF', fontWeight: activeTab === 'guide' ? '800' : '400'}}>📘 GUIDE PRATICHE</button>
        </div>
      </nav>

      <main style={styles.content}>
        {activeTab === 'itinerario' && (
          <div style={styles.itineraryWrapper}>
            <div style={styles.heroSection}>
              <img src={selectedDay.image} alt={selectedDay.title} style={styles.heroImage} />
              <div style={styles.heroOverlay}>
                 <span style={styles.topTag}>{selectedDay.date} | GIORNO {selectedDay.day}</span>
                 <h2 style={styles.heroTitle}>{selectedDay.title}</h2>
              </div>
            </div>

            <div style={styles.dayNav}>
              {itineraryData.map(d => (
                <button key={d.day} onClick={() => setSelectedDay(d)} style={{...styles.dayCircle, backgroundColor: selectedDay.day === d.day ? '#D4AF37' : '#1e293b', color: '#fff'}}>G{d.day}</button>
              ))}
            </div>

            <div style={styles.detailsGrid}>
              <section style={styles.card}>
                <h4 style={styles.cardLabel}>PROGRAMMA</h4>
                <p style={styles.cardText}>{selectedDay.description}</p>
              </section>
              <section style={styles.card}>
                <h4 style={styles.cardLabel}>COSA NON PERDERE</h4>
                <p style={styles.cardText}>{selectedDay.attractions}</p>
              </section>
              <section style={styles.card}>
                <h4 style={styles.cardLabel}>LOGISTICA E TRASPORTI</h4>
                <p style={styles.cardText}>{selectedDay.logistics}</p>
                <div style={{marginTop: '20px'}}>
                   <a href={selectedDay.mapLink} target="_blank" rel="noreferrer" style={styles.naverBtn}>📍 NAVIGATORE NAVER</a>
                </div>
              </section>
              <section style={{...styles.card, borderLeft: '4px solid #D4AF37'}}>
                <h4 style={styles.cardLabel}>🚕 OPZIONE TAXI</h4>
                <p style={styles.cardText}>{selectedDay.taxi}</p>
              </section>
              <section style={{...styles.card, backgroundColor: '#1e293b', border: '1px solid #D4AF37'}}>
                <h4 style={styles.cardLabel}>💡 CONSIGLIO ESPERTO</h4>
                <p style={styles.cardText}>{selectedDay.tips}</p>
              </section>
            </div>
          </div>
        )}

        {activeTab === 'database' && (
          <div>
            <h2 style={styles.sectionTitle}>Indirizzi Utili</h2>
            <p style={{color: '#94a3b8', marginBottom: '30px'}}>Clicca sul link per aprire la posizione esatta nell'app Naver Map.</p>
            <div style={styles.grid}>
              {naverDatabase.map((item, i) => (
                <div key={i} style={styles.card}>
                  <span style={styles.tag}>{item.category}</span>
                  <h4 style={{margin: '10px 0', color: '#fff'}}>{item.name}</h4>
                  <a href={item.link} target="_blank" rel="noreferrer" style={{color: '#03C75A', fontWeight: 'bold', textDecoration: 'none'}}>VAI ALLA MAPPA →</a>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'guide' && (
          <div style={{color: '#fff'}}>
            <h2 style={styles.sectionTitle}>Istruzioni di Viaggio</h2>
            <div style={styles.guideBox}>
              <h3 style={{color: '#D4AF37'}}>🚕 Come usare Kakao Taxi</h3>
              <p style={{lineHeight: '1.6'}}>In Corea non si usa Uber. Scarica **KakaoT**. Quando chiami un taxi, seleziona **General Taxi** (quelli blu o arancioni). Sulla schermata del pagamento, seleziona **Pay to the driver** per pagare comodamente con la tua carta fisica o in contanti a fine corsa.</p>
            </div>
            <div style={styles.guideBox}>
              <h3 style={{color: '#D4AF37'}}>💳 La Carta T-Money</h3>
              <p style={{lineHeight: '1.6'}}>È la tua chiave per la Corea. Acquistala in un GS25 o CU. Attenzione: si ricarica **solo con contanti** nelle macchinette gialle dentro la metro. Usala per bus, metro e anche per pagare piccoli acquisti nei negozi.</p>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}

const styles = {
  container: { display: 'flex', minHeight: '100vh', backgroundColor: '#0f172a', fontFamily: "'Inter', sans-serif" },
  sidebar: { width: '250px', backgroundColor: '#1e293b', padding: '40px 20px', borderRight: '2px solid #D4AF37', position: 'sticky', top: 0, height: '100vh' },
  logoContainer: { textAlign: 'center', marginBottom: '50px' },
  logoImage: {
    width: '180px',
    height: 'auto',
    objectFit: 'contain',
  },
  logoText: { letterSpacing: '4px', fontSize: '22px', margin: 0, fontWeight: '800', color: '#D4AF37' },
  logoSub: { fontSize: '9px', color: '#F0F8FF', letterSpacing: '2px' },
  menuList: { display: 'flex', flexDirection: 'column', gap: '30px' },
  menuBtn: { border: 'none', background: 'none', textAlign: 'left', cursor: 'pointer', fontSize: '13px', letterSpacing: '1px' },
  content: { flex: 1, padding: '40px', overflowY: 'auto' },
  heroSection: { position: 'relative', width: '100%', height: '350px', borderRadius: '25px', overflow: 'hidden', marginBottom: '30px', boxShadow: '0 15px 40px rgba(0,0,0,0.6)' },
  heroImage: { width: '100%', height: '100%', objectFit: 'cover' },
  heroOverlay: { position: 'absolute', bottom: 0, left: 0, width: '100%', padding: '40px', background: 'linear-gradient(transparent, rgba(15, 23, 42, 0.9))', color: '#fff' },
  heroTitle: { fontSize: '36px', margin: '10px 0', fontWeight: '800' },
  topTag: { fontSize: '14px', fontWeight: '800', color: '#D4AF37', letterSpacing: '2px' },
  dayNav: { display: 'flex', gap: '10px', marginBottom: '40px', overflowX: 'auto', paddingBottom: '15px' },
  dayCircle: { minWidth: '55px', height: '55px', borderRadius: '15px', border: '1px solid #D4AF37', cursor: 'pointer', fontSize: '14px', fontWeight: '800' },
  detailsGrid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))', gap: '25px' },
  card: { padding: '30px', backgroundColor: '#1e293b', border: '1px solid #334155', borderRadius: '20px', color: '#cbd5e1' },
  cardLabel: { fontSize: '11px', color: '#D4AF37', fontWeight: '900', marginBottom: '15px', marginTop: 0, letterSpacing: '1px' },
  cardText: { fontSize: '15px', lineHeight: '1.7', margin: 0 },
  naverBtn: { display: 'inline-block', padding: '14px 28px', backgroundColor: '#03C75A', color: '#fff', textDecoration: 'none', borderRadius: '35px', fontWeight: 'bold', fontSize: '13px', boxShadow: '0 4px 15px rgba(3, 199, 90, 0.3)' },
  sectionTitle: { fontSize: '42px', color: '#D4AF37', marginBottom: '15px', fontWeight: '800' },
  guideBox: { marginBottom: '30px', padding: '35px', backgroundColor: '#1e293b', borderRadius: '25px', border: '1px solid #334155' },
  grid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '25px' },
  tag: { fontSize: '10px', backgroundColor: '#334155', padding: '4px 10px', borderRadius: '6px', color: '#D4AF37', fontWeight: 'bold' }
};