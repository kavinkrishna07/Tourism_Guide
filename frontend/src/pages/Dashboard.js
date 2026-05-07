import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';

const Dashboard = () => {
  const navigate = useNavigate();
  const [revealed, setRevealed] = useState(false);
  const [selectedQr, setSelectedQr] = useState('/qr-codes/great-wall.svg');
  const [language, setLanguage] = useState('en');

  const presetQrs = [
    { key: 'great-wall', label: 'Great Wall', src: '/qr-codes/great-wall.svg' },
    { key: 'petra', label: 'Petra', src: '/qr-codes/petra.svg' },
    { key: 'colosseum', label: 'Colosseum', src: '/qr-codes/colosseum.svg' },
  ];
  const historicalNotes = {
    'great-wall': {
      en: 'Construction of major sections began as early as the 7th century BCE and expanded significantly under the Qin and Ming dynasties. It served as a defensive system, border control route, and communication network using signal towers. During major northern invasions, the wall became central to military strategy and state protection.',
      ta: 'மகத்தான சுவரின் முக்கிய பகுதிகள் கிமு 7ஆம் நூற்றாண்டிலேயே தொடங்கப்பட்டு, கின் மற்றும் மிங் அரசவம்ச காலங்களில் பெரிதாக விரிவாக்கப்பட்டன. இது பாதுகாப்பு சுவர், எல்லை கண்காணிப்பு பாதை மற்றும் சிக்னல் கோபுரங்கள் மூலம் தகவல் பரிமாற்ற அமைப்பாக பயன்படுத்தப்பட்டது. வடக்கு படையெடுப்புகள் நேரத்தில், இது இராணுவத் திட்டங்களில் முக்கிய இடம் பெற்றது.',
      fr: "Les principales sections ont commence des le VIIe siecle av. J.-C. et ont ete largement etendues sous les dynasties Qin et Ming. Elle servait de systeme defensif, de controle des frontieres et de reseau de communication via des tours de signal. Lors des invasions du nord, la muraille etait essentielle a la strategie militaire.",
      ru: 'Основные участки стены начали строить еще в VII веке до н.э., а при династиях Цинь и Мин она была значительно расширена. Она служила оборонительной системой, маршрутом пограничного контроля и сетью связи через сигнальные башни. Во время северных вторжений стена играла ключевую роль в военной стратегии.',
    },
    petra: {
      en: 'Petra developed from around the 4th century BCE as the capital of the Nabataean Kingdom and a major trade hub connecting Arabia, Egypt, and the Mediterranean. In 106 CE, it came under Roman control, leading to urban and architectural changes. Later earthquakes and shifting trade routes reduced its importance, but its rock-cut monuments remain historically significant.',
      ta: 'பெட்ரா கிமு 4ஆம் நூற்றாண்டில் நபாத்திய அரசின் தலைநகரமாக வளர்ந்து, அரேபியா, எகிப்து, மெடிட்டரேனியன் பகுதிகளை இணைத்த வர்த்தக மையமாக இருந்தது. கி.பி 106ல் ரோம பேரரசு கட்டுப்பாட்டுக்குள் சென்றபின் நகரமைப்பு மாற்றங்கள் ஏற்பட்டன. பின்னர் நிலநடுக்கங்களும் வர்த்தக பாதை மாற்றங்களும் அதன் முக்கியத்துவத்தை குறைத்தாலும், கன்மலைக் கட்டிடங்கள் இன்று வரலாற்றுச் சான்றாக உள்ளன.',
      fr: 'Petra s’est developpee vers le IVe siecle av. J.-C. comme capitale du royaume nabateen et grand centre commercial entre l’Arabie, l’Egypte et la Mediterranee. En 106 ap. J.-C., la ville est passee sous controle romain, entrainant des transformations urbaines. Plus tard, les seismes et les changements de routes commerciales ont reduit son role, mais ses monuments rupestres restent majeurs.',
      ru: 'Петра начала развиваться примерно с IV века до н.э. как столица Набатейского царства и важный торговый узел между Аравией, Египтом и Средиземноморьем. В 106 году н.э. город перешел под власть Рима, что привело к архитектурным изменениям. Позже землетрясения и изменение торговых путей снизили его значение, но высеченные в скалах памятники сохранили историческую ценность.',
    },
    colosseum: {
      en: 'The Colosseum was started in 72 CE under Emperor Vespasian and inaugurated in 80 CE by Titus. It hosted gladiatorial games, public spectacles, and imperial ceremonies that reflected Roman social and political power. Over centuries, earthquakes and material reuse damaged the structure, yet it remains a defining symbol of Roman engineering and civic life.',
      ta: 'கோலோசியம் கி.பி 72ல் வேஸ்பேசியன் மன்னனால் தொடங்கப்பட்டு, கி.பி 80ல் டைட்டஸ் காலத்தில் திறக்கப்பட்டது. களரியோர்கள் போட்டி, பொதுக் காட்சிகள், அரச விழாக்கள் போன்றவை ரோம பேரரசின் அரசியல் மற்றும் சமூக வலிமையை வெளிப்படுத்தின. பல நூற்றாண்டுகளில் நிலநடுக்கங்களும் கற்கள் மீள்பயன்பாடும் கட்டிடத்தை சேதப்படுத்தினாலும், இது இன்னும் ரோமப் பொறியியல் திறனின் பிரதான சின்னமாக உள்ளது.',
      fr: 'Le Colisee a ete commence en 72 ap. J.-C. sous Vespasien et inaugure en 80 ap. J.-C. par Titus. Il accueillait des combats de gladiateurs, de grands spectacles publics et des ceremonies imperiales illustrant la puissance romaine. Malgre les seismes et le remploi des materiaux au fil des siecles, il reste un symbole majeur de l’ingenierie romaine.',
      ru: 'Колизей начали строить в 72 году н.э. при императоре Веспасиане и открыли в 80 году н.э. при Тите. Здесь проводились гладиаторские бои, массовые представления и императорские церемонии, отражавшие мощь Рима. Несмотря на повреждения от землетрясений и разбор материалов в последующие века, он остается ключевым символом римской инженерии.',
    },
    custom: {
      en: 'Custom QR selected. You can upload any heritage QR image and map it to historical information in your project workflow.',
      ta: 'தனிப்பயன் QR தேர்ந்தெடுக்கப்பட்டுள்ளது. உங்கள் திட்டத்தில் வரலாற்று தகவலுடன் இணைக்க எந்த பாரம்பரிய QR படத்தையும் பதிவேற்றலாம்.',
      fr: 'QR personnalise selectionne. Vous pouvez televerser n’importe quelle image QR patrimoniale et l’associer aux informations historiques de votre projet.',
      ru: 'Выбран пользовательский QR. Вы можете загрузить любое QR-изображение и связать его с исторической информацией в проекте.',
    },
  };

  useEffect(() => {
    const onScroll = () => {
      setRevealed(window.scrollY > 80);
    };

    window.addEventListener('scroll', onScroll);
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const selectedPreset = presetQrs.find((qr) => qr.src === selectedQr);
  const selectedKey = selectedPreset ? selectedPreset.key : 'custom';
  const note = historicalNotes[selectedKey][language];

  return (
    <div className="dashboard-page">
      <section className={`dashboard-hero ${revealed ? 'hero-hidden' : ''}`}>
        <div className="hero-sun" />
        <div className="hero-cloud cloud-one" />
        <div className="hero-cloud cloud-two" />
        <div className="hero-leaf leaf-one" />
        <div className="hero-leaf leaf-two" />
        <div className="hero-leaf leaf-three" />
        <div className="hero-leaf leaf-four" />
        <div className="hero-hill hill-back" />
        <div className="hero-hill hill-front" />
        <div className="hero-bush bush-left">
          <span className="bush-lobe lobe-one" />
          <span className="bush-lobe lobe-two" />
          <span className="bush-lobe lobe-three" />
        </div>
        <div className="hero-bush bush-right">
          <span className="bush-lobe lobe-one" />
          <span className="bush-lobe lobe-two" />
          <span className="bush-lobe lobe-three" />
        </div>
        <div className="hero-content">
          <h1 className="hero-title">Smart Heritage Guide</h1>
          <p className="hero-subtitle">
            Scroll down to scan QR and explore monuments
          </p>
        </div>
      </section>

      <section className={`floating-panel-wrap ${revealed ? 'panel-visible' : ''}`}>
        <div className="floating-panel">
          <h2 className="title">Explore Heritage</h2>
          <p className="subtitle">Scan QR or choose a monument</p>
          <select
            className="language-select dashboard-language-select"
            value={language}
            onChange={(e) => setLanguage(e.target.value)}
          >
            <option value="en">English</option>
            <option value="ta">Tamil</option>
            <option value="fr">French</option>
            <option value="ru">Russian</option>
          </select>

          <div className="qr-box">
            <button
              className="qr-clickable"
              onClick={() =>
                navigate('/qr-details', {
                  state: {
                    title: selectedPreset ? selectedPreset.label : 'Custom QR',
                    content: note,
                    qrImage: selectedQr,
                  },
                })
              }
            >
              <img className="qr-image" src={selectedQr} alt="Selected QR code" />
            </button>
          </div>

          <p className="qr-helper-text">Upload or click a preset QR</p>
          <label className="upload-btn" htmlFor="qr-upload">
            Upload QR
          </label>
          <input
            id="qr-upload"
            type="file"
            accept="image/*"
            className="hidden-upload"
            onChange={(e) => {
              const file = e.target.files && e.target.files[0];
              if (file) {
                setSelectedQr(URL.createObjectURL(file));
              }
            }}
          />

          <div className="qr-preset-row">
            {presetQrs.map((qr) => (
              <button
                key={qr.key}
                className={`qr-preset-chip ${
                  selectedQr === qr.src ? 'qr-preset-chip-active' : ''
                }`}
                onClick={() => setSelectedQr(qr.src)}
              >
                {qr.label}
              </button>
            ))}
          </div>

          <div className="qr-content-card">
            <p className="qr-content-title">
              {selectedPreset ? selectedPreset.label : 'Custom QR'}
            </p>
            <p className="qr-content-text">{note}</p>
          </div>

          <div className="button-row">
            <button
              className="btn btn-secondary"
              onClick={() => navigate('/monument/thanjavur')}
            >
              Thanjavur Temple
            </button>
            <button
              className="btn btn-secondary"
              onClick={() => navigate('/monument/mysore')}
            >
              Mysore Palace
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Dashboard;

