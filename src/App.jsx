import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { HiArrowDownRight, HiArrowUpRight, HiBars2, HiChevronLeft, HiChevronRight, HiOutlineArrowsPointingOut, HiOutlineArrowTrendingUp, HiOutlineBuildingOffice2, HiOutlineCurrencyEuro, HiOutlineHomeModern, HiOutlineKey, HiXMark } from 'react-icons/hi2';

const filmUrl = 'https://costa-adeje-villa-tour.dewypepper32.chatgpt.site/';
const holidayLettingUrl = 'https://www.gobiernodecanarias.org/turismo/dir_gral_ordenacion_promocion/viviendas_vacacionales/';
const quotedPrice = 1750000;
const sellerBenchmark = [2150000, 2200000];
const exampleAdditionalCosts = 100000;

const eur = new Intl.NumberFormat('en-IE', {
  style: 'currency',
  currency: 'EUR',
  maximumFractionDigits: 0,
});

function compactEuro(amount) {
  return amount >= 1000000 ? `€${(amount / 1000000).toFixed(2)}M` : `€${amount / 1000}k`;
}

function euroRange(amounts) {
  return amounts.map(compactEuro).join('–');
}

const photos = {
  daylight: {
    file: '/images/pool-sunlight.webp',
    alt: 'White cantilevered villa seen from the water of its private pool',
    title: 'Poolside in daylight',
  },
  dusk: {
    file: '/images/pool-blue-hour.webp',
    alt: 'The villa and pool at dusk with warm light behind the glazing',
    title: 'The villa at blue hour',
  },
  terrace: {
    file: '/images/terrace-detail.webp',
    alt: 'The white cantilever and glass terrace against a clear blue sky',
    title: 'The upper terrace',
  },
  garden: {
    file: '/images/garden.webp',
    alt: 'Agaves and palms frame a path beside the villa',
    title: 'The garden approach',
  },
  living: {
    file: '/images/living-coast.webp',
    alt: 'A concept for the villa’s open living area, with warm timber and large sliding windows',
    title: 'The living space',
    type: 'Interior concept',
  },
};
const photoOrder = Object.keys(photos);

const architectureCards = [
  { id: 'concrete', title: 'Concrete, glass and timber', copy: 'White concrete frames full-height glazing, with warm timber beneath the overhang.' },
  { id: 'terrace', title: 'A shaded terrace', copy: 'The deep roof overhang shelters a place to sit outside through the afternoon.' },
  { id: 'garden', title: 'A planted retreat', copy: 'Agaves and sculptural planting soften the edges of the pool terrace.' },
];

const plans = {
  upper: {
    label: 'Upper floor',
    file: '/plans/upper-plan.png',
    description: 'A 71.43 m² living, dining and kitchen area opens onto a 29.81 m² terrace.',
  },
  ground: {
    label: 'Ground floor',
    file: '/plans/ground-plan.png',
    description: 'Three bedrooms and three bathrooms occupy the garden level.',
  },
  basement: {
    label: 'Basement',
    file: '/plans/basement-plan.png',
    description: 'Explore the lower-level layout in the original architectural drawing.',
  },
  site: {
    label: 'Site plan',
    file: '/plans/plot.png',
    description: 'See how the villa, pool and tandem parking are arranged on the 620 m² plot.',
  },
};

const outdoorCards = [
  { id: 'pool', photo: 'daylight', image: '/images/villa-cutout.webp', title: 'Private pool', copy: '32 m² of water beside a sun terrace.' },
  ...[
    { plan: 'upper', copy: 'Open-plan living, dining and a wraparound terrace.' },
    { plan: 'ground', copy: 'Three bedrooms and three bathrooms on the garden level.' },
    { plan: 'basement', copy: 'Architectural layout of the villa’s lower level.' },
  ].map(({ plan, copy }) => ({
    id: plan,
    plan,
    image: plans[plan].file,
    title: plans[plan].label,
    copy,
  })),
];

function Menu() {
  const drawer = useRef(null);

  return (
    <>
      <button className="menu-button" type="button" aria-label="Open navigation" aria-haspopup="dialog" onClick={() => drawer.current.showModal()}>
        <HiBars2 aria-hidden="true" />
      </button>
      <dialog ref={drawer} className="menu-drawer" aria-label="Navigation" onClick={(event) => {
        if (event.target === event.currentTarget) drawer.current.close();
      }}>
        <div className="menu-content">
          <div className="menu-heading">
            <span className="wordmark">COSTA ADEJE</span>
            <button className="icon-button" type="button" aria-label="Close navigation" onClick={() => drawer.current.close()}>
              <HiXMark aria-hidden="true" />
            </button>
          </div>
          <nav>
            <a href="#villa" onClick={() => drawer.current.close()}>The villa <HiArrowDownRight aria-hidden="true" /></a>
            <a href="#gallery" onClick={() => drawer.current.close()}>Gallery <HiArrowDownRight aria-hidden="true" /></a>
            <a href="#outdoors-title" onClick={() => drawer.current.close()}>Floor plans <HiArrowDownRight aria-hidden="true" /></a>
            <a href="#investment" onClick={() => drawer.current.close()}>Investment <HiArrowDownRight aria-hidden="true" /></a>
            <a href={filmUrl} target="_blank" rel="noreferrer" onClick={() => drawer.current.close()}>Scroll film <HiArrowUpRight aria-hidden="true" /></a>
          </nav>
        </div>
      </dialog>
    </>
  );
}

function PhotoButton({ id, className = '', onOpen }) {
  const photo = photos[id];

  return (
    <button type="button" className={`photo-button ${className}`} aria-haspopup="dialog" aria-label={`View ${photo.title.toLowerCase()}`} onClick={() => onOpen(id)}>
      <img src={photo.file} loading="lazy" decoding="async" alt={photo.alt} />
    </button>
  );
}

function Lightbox({ active, onChange, onClose, dialogRef }) {
  const photo = photos[active];
  const index = photoOrder.indexOf(active);

  function step(offset) {
    onChange(photoOrder[(index + offset + photoOrder.length) % photoOrder.length]);
  }

  return (
    <dialog
      ref={dialogRef}
      className="lightbox"
      aria-label="Villa image gallery"
      onClose={onClose}
      onClick={(event) => {
        if (event.target === event.currentTarget) event.currentTarget.close();
      }}
      onKeyDown={(event) => {
        if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
          event.preventDefault();
          step(event.key === 'ArrowRight' ? 1 : -1);
        }
      }}
    >
      {photo && (
        <div className="lightbox-content">
          <button className="icon-button lightbox-close" type="button" aria-label="Close gallery" onClick={() => dialogRef.current.close()}>
            <HiXMark aria-hidden="true" />
          </button>
          <figure>
            <img src={photo.file} alt={photo.alt} />
            <figcaption aria-live="polite">
              <span>{photo.title} <small>{photo.type ?? 'Architectural visualization'}</small></span>
              <span>{index + 1} / {photoOrder.length}</span>
            </figcaption>
          </figure>
          <button className="icon-button lightbox-prev" type="button" aria-label="Previous image" onClick={() => step(-1)}>
            <HiChevronLeft aria-hidden="true" />
          </button>
          <button className="icon-button lightbox-next" type="button" aria-label="Next image" onClick={() => step(1)}>
            <HiChevronRight aria-hidden="true" />
          </button>
        </div>
      )}
    </dialog>
  );
}

function VillaDetails({ onPhoto }) {
  const [activePlan, setActivePlan] = useState('upper');
  const planDialog = useRef(null);
  const plan = plans[activePlan];

  function openPlan(id) {
    setActivePlan(id);
    planDialog.current.showModal();
  }

  return (
    <section id="plans" className="villa-details" aria-labelledby="details-title">
      <div className="shell">
        <div className="architecture">
          <h2 id="details-title">A villa designed for<br className="desktop-break" /> life in Tenerife</h2>
          <ul className="architecture-cards">
            {architectureCards.map((card) => (
              <li key={card.id} className="architecture-card">
                <img src={`/images/feature-${card.id}.webp`} loading="lazy" decoding="async" alt="" />
                <div className="architecture-card-copy">
                  <h3 className="detail-card-title">{card.title}</h3>
                  <p>{card.copy}</p>
                </div>
              </li>
            ))}
          </ul>
          <div className="architecture-story">
            <h3>At home on the Atlantic coast</h3>
            <div className="architecture-story-copy">
              <p>Start the day beside the pool, move lunch into the shade and open the terrace doors for dinner. The villa is designed around time spent outdoors, with places to enjoy the sun and a sheltered terrace for the warmest part of the day.</p>
              <p>In Callao Salvaje, the dark volcanic shore of Playa de Ajabo is part of the neighbourhood. Before construction, agree the finishes with the developer so the house reflects how you want to live.</p>
              <a href="https://www.webtenerife.co.uk/what-see/beaches/playa-ajabo/" target="_blank" rel="noreferrer">
                Explore Ajabo Beach <HiArrowUpRight aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
        <div className="outdoors" aria-labelledby="outdoors-title">
          <h2 id="outdoors-title">Life around the<br className="desktop-break" /> villa</h2>
          <p>Explore the private pool and the villa’s floor plans.</p>
          <ul className="outdoor-cards">
            {outdoorCards.map((card) => (
              <li key={card.id}>
                <button
                  type="button"
                  className={`outdoor-card outdoor-card--${card.plan ? 'plan' : 'pool'}`}
                  aria-haspopup="dialog"
                  onClick={() => card.plan ? openPlan(card.plan) : onPhoto(card.photo)}
                >
                  <img src={card.image} loading="lazy" decoding="async" alt="" />
                  <span className="outdoor-card-copy">
                    <span className="detail-card-title">{card.title}</span>
                    <span>{card.copy}</span>
                  </span>
                  <span className="detail-icon"><HiArrowUpRight aria-hidden="true" /></span>
                </button>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <dialog
        ref={planDialog}
        className="plan-dialog"
        aria-labelledby="plan-dialog-title"
        onClick={(event) => {
          if (event.target === event.currentTarget) event.currentTarget.close();
        }}
      >
        <div className="plan-viewer">
          <div className="plan-dialog-header">
            <h2 id="plan-dialog-title">Floor plans</h2>
            <button className="icon-button" type="button" aria-label="Close floor plans" onClick={() => planDialog.current.close()}>
              <HiXMark aria-hidden="true" />
            </button>
          </div>
          <div className="plan-controls" role="group" aria-label="Select a plan">
            {Object.entries(plans).map(([key, item]) => (
              <button key={key} type="button" aria-pressed={activePlan === key} onClick={() => setActivePlan(key)}>{item.label}</button>
            ))}
          </div>
          <figure aria-live="polite">
            <img src={plan.file} loading="lazy" decoding="async" alt={`${plan.label} architectural drawing`} />
            <figcaption>
              {plan.description}
              <a href={plan.file} target="_blank" rel="noreferrer">Open original drawing <HiOutlineArrowsPointingOut aria-hidden="true" /></a>
            </figcaption>
          </figure>
        </div>
      </dialog>
    </section>
  );
}

function VillaInvestment() {
  const indicativeSpread = sellerBenchmark.map((value) => value - quotedPrice);

  return (
    <section id="investment" className="investment shell" aria-labelledby="investment-title">
      <header className="investment-heading">
        <h2 id="investment-title">A turnkey villa development</h2>
        <p>Enter at the design stage in Callao Salvaje, then decide whether to sell the finished villa or hold it as a rental.</p>
      </header>

      <div className="investment-overview">
        <article className="investment-card investment-price">
          <HiOutlineCurrencyEuro className="investment-icon" aria-hidden="true" />
          <h3>Turnkey price</h3>
          <p>Seller’s pre-construction offer.</p>
          <dl className="investment-inset">
            <div className="investment-value">
              <dt>Quoted turnkey price</dt>
              <dd>{eur.format(quotedPrice)}</dd>
            </div>
            <div className="investment-line">
              <dt>Format</dt>
              <dd>Plot and project</dd>
            </div>
            <div className="investment-line">
              <dt>Location</dt>
              <dd>Callao Salvaje</dd>
            </div>
          </dl>
        </article>

        <article className="investment-card investment-development">
          <img src="/images/development-team.webp" alt="Illustration of an architect and client reviewing plans beside the villa." width="1122" height="1402" loading="lazy" decoding="async" />
          <div className="investment-development-copy">
            <HiOutlineBuildingOffice2 className="investment-icon" aria-hidden="true" />
            <h3>Buy before construction</h3>
            <p>Agree the final layout, finishes and delivery terms before work begins.</p>
          </div>
        </article>

        <article className="investment-card investment-resale">
          <HiOutlineArrowTrendingUp className="investment-icon" aria-hidden="true" />
          <h3>Resale potential</h3>
          <p>Compare the quote with the seller’s benchmark for a finished villa.</p>
          <dl className="investment-inset">
            <div className="investment-value">
              <dt>Completed value · seller benchmark</dt>
              <dd>{euroRange(sellerBenchmark)}</dd>
            </div>
            <div className="investment-line investment-spread">
              <dt>Difference before costs</dt>
              <dd>{euroRange(indicativeSpread)}</dd>
            </div>
          </dl>
        </article>
      </div>
      <p className="investment-source">Source for price and completed value: seller’s project dossier, pages 7–9. Actual resale proceeds and total costs determine the outcome.</p>
    </section>
  );
}

function VillaInvestmentStrategies() {
  const exampleResult = sellerBenchmark[0] - quotedPrice - exampleAdditionalCosts;

  return (
    <section id="investment-strategies" className="investment-strategies shell" aria-labelledby="investment-strategies-title">
      <header className="section-heading investment-strategy-heading">
        <h2 id="investment-strategies-title">Two ways to earn<br className="desktop-break" /> from the finished villa</h2>
        <p>Resale and rental depend on different inputs. Compare the net proceeds before choosing a route.</p>
      </header>
      <div className="investment-route-grid">
        <article className="investment-card investment-route">
          <div className="investment-route-copy">
            <div className="investment-route-intro">
              <div className="investment-route-title">
                <HiOutlineHomeModern className="investment-icon" aria-hidden="true" />
                <h3>Complete and resell</h3>
              </div>
              <p>Estimate the resale price, then deduct the turnkey price plus taxes, fees, financing, holding and selling costs.</p>
            </div>
            <div className="investment-example">
              <span>Illustrative resale calculation</span>
              <strong>{compactEuro(sellerBenchmark[0])} − {compactEuro(quotedPrice)} − {compactEuro(exampleAdditionalCosts)} = {compactEuro(exampleResult)}</strong>
              <p>Assumes {compactEuro(exampleAdditionalCosts)} in total additional costs.</p>
            </div>
          </div>
          <img src="/images/development-model.webp" alt="Architectural scale model of the villa and its private pool." width="1536" height="1024" loading="lazy" decoding="async" />
        </article>

        <article className="investment-card investment-route">
          <div className="investment-route-copy">
            <div className="investment-route-intro">
              <div className="investment-route-title">
                <HiOutlineKey className="investment-icon" aria-hidden="true" />
                <h3>Hold and rent</h3>
              </div>
              <p>Estimate collected rent after vacancy, then deduct management, maintenance, insurance and other ownership costs.</p>
            </div>
            <div className="investment-example">
              <span>Holiday letting</span>
              <p>Confirm the completed villa is eligible before projecting short-stay income.</p>
              <a href={holidayLettingUrl} target="_blank" rel="noreferrer">Canary Islands requirements <HiArrowUpRight aria-hidden="true" /></a>
            </div>
          </div>
          <img src="/images/rental-terrace.webp" alt="Sunlit loungers beside the villa’s turquoise pool." width="1536" height="1024" loading="lazy" decoding="async" />
        </article>
      </div>
    </section>
  );
}


export default function App() {
  const [activePhoto, setActivePhoto] = useState(null);
  const galleryDialog = useRef(null);

  useLayoutEffect(() => {
    const target = document.getElementById(window.location.hash.slice(1));
    target?.scrollIntoView({ behavior: 'instant' });
  }, []);

  useEffect(() => {
    if (activePhoto && !galleryDialog.current.open) {
      galleryDialog.current.showModal();
    }
  }, [activePhoto]);

  return (
    <div className="site">
      <main>
        <section id="top" className="hero" aria-labelledby="hero-title">
          <picture className="hero-picture">
            <source media="(max-width: 640px)" srcSet="/images/hero-mobile.webp" />
            <img src="/images/hero.webp" fetchPriority="high" alt="A low-angle visualization of Costa Adeje Villa under a clear Atlantic sky" />
          </picture>
          <header className="masthead">
            <a className="wordmark" href="#top" aria-label="Costa Adeje Villa home">COSTA ADEJE</a>
            <Menu />
          </header>
          <div className="hero-copy">
            <h1 id="hero-title">A Villa Shaped<br />by the Atlantic</h1>
            <p>A contemporary villa in Callao Salvaje, where sculptural architecture opens to the light of Tenerife.</p>
          </div>
        </section>

        <VillaInvestment />

        <section id="villa" className="feature" aria-labelledby="feature-title">
          <img className="feature-image" src="/images/villa-cutout.webp" width="1536" height="1024" alt="A three-quarter view of the two-storey villa, glass terrace, and landscaped pool deck" decoding="async" />
          <div className="shell">
            <div className="feature-copy">
              <h2 id="feature-title">A Home Shaped<br className="desktop-break" /> by Light and<br className="desktop-break" /> Landscape</h2>
              <p>White concrete frames shaded terraces and full-height glazing. A private pool and planted garden bring daily life outdoors on Tenerife’s southwest coast.</p>
              <div className="feature-thumbnails">
                <PhotoButton id="daylight" onOpen={setActivePhoto} />
                <PhotoButton id="dusk" onOpen={setActivePhoto} />
              </div>
            </div>
          </div>
        </section>

        <section id="gallery" className="gallery shell" aria-labelledby="gallery-title">
          <div className="section-heading">
            <h2 id="gallery-title">A closer look at life<br className="desktop-break" /> inside and out</h2>
            <p>Explore the terrace, garden and living spaces in a series of architectural visualizations.</p>
          </div>
          <div className="gallery-grid">
            <PhotoButton id="terrace" className="gallery-terrace" onOpen={setActivePhoto} />
            <PhotoButton id="garden" className="gallery-garden" onOpen={setActivePhoto} />
            <PhotoButton id="living" className="gallery-living" onOpen={setActivePhoto} />
          </div>
        </section>

        <dl className="facts shell" aria-label="Villa at a glance">
          <div><dt>Plot</dt><dd>620 <small>m²</small></dd></div>
          <div><dt>Bedrooms</dt><dd>3</dd></div>
          <div><dt>Private pool</dt><dd>32 <small>m²</small></dd></div>
          <div><dt>Upper terrace</dt><dd>29.81 <small>m²</small></dd></div>
        </dl>

        <VillaDetails onPhoto={setActivePhoto} />

        <VillaInvestmentStrategies />

        <section id="evening" className="evening" aria-labelledby="evening-title">
          <img
            className="evening-image"
            src="/images/villa-evening.webp"
            width="1795"
            height="876"
            alt="At dusk, three people share dinner behind the villa’s illuminated windows, with the pool below."
            loading="lazy"
            decoding="async"
          />
          <div className="shell">
            <div className="evening-copy">
              <h2 id="evening-title">An evening<br /><em>at home</em></h2>
              <p>As the sky darkens over Callao Salvaje, the dining room glows and warm light reflects in the pool.</p>
              <a className="evening-link" href={filmUrl} target="_blank" rel="noreferrer">
                Explore the villa tour <HiArrowUpRight aria-hidden="true" />
              </a>
            </div>
          </div>
          <small className="evening-caption">Architectural visualization</small>
        </section>
      </main>

      <footer className="footer shell">
        <a className="wordmark" href="#top">COSTA ADEJE</a>
        <span>Callao Salvaje, Tenerife</span>
      </footer>
      <Lightbox active={activePhoto} onChange={setActivePhoto} onClose={() => setActivePhoto(null)} dialogRef={galleryDialog} />
    </div>
  );
}
