const express = require('express');
const { pool } = require('../database');

const router = express.Router();

async function seedMonumentsIfNeeded() {
  const monuments = [
    {
      id: 'thanjavur',
      name: 'Brihadeeswarar Temple',
      timeline: [
        {
          year: '1010 AD',
          image: '/images/thanj/1.jpg',
          englishText: 'Built by Raja Raja Chola I in 1010 AD as a monumental symbol of Chola power and devotion.',
          tamilText: 'ராஜ ராஜ சோழன் 1010 AD-ல் சோழ அரசின் பெருமையையும் இறைபக்தியையும் வெளிப்படுத்தும் வகையில் இந்த கோவிலை கட்டினார்.',
          frenchText: 'Construit par Rajaraja Chola I en 1010, ce temple est un symbole monumental de la puissance et de la devotion chola.',
          russianText: 'Построенный Раджараджей Чолой I в 1010 году, храм стал монументальным символом силы и преданности династии Чола.',
        },
        {
          year: 'UNESCO Heritage',
          image: '/images/thanj/2.jpg',
          englishText: 'Recognized as a UNESCO World Heritage Site for its architectural brilliance and historical value.',
          tamilText: 'கட்டிடக்கலை மேன்மையும் வரலாற்று முக்கியத்துவமும் காரணமாக யுனெஸ்கோ உலக பாரம்பரிய சின்னமாக அறிவிக்கப்பட்டது.',
          frenchText: 'Classe au patrimoine mondial de l’UNESCO pour son excellence architecturale et sa valeur historique.',
          russianText: 'Признан объектом Всемирного наследия ЮНЕСКО за архитектурное великолепие и историческую ценность.',
        },
        {
          year: 'Temple Scale',
          image: '/images/thanj/3.jpg',
          englishText: 'One of the largest temples in India, designed with grand scale and precise geometry.',
          tamilText: 'மிகப்பெரிய அளவிலும் துல்லியமான வடிவமைப்பிலும் உருவாக்கப்பட்ட இந்தியாவின் பெரிய கோவில்களில் இதுவும் ஒன்று.',
          frenchText: 'L’un des plus grands temples d’Inde, concu avec une echelle imposante et une geometrie precise.',
          russianText: 'Один из крупнейших храмов Индии, спроектированный в грандиозном масштабе с точной геометрией.',
        },
        {
          year: 'Shiva Lingam',
          image: '/images/thanj/4.jpg',
          englishText: 'Famous for its massive Shiva Lingam, which remains a central point of worship.',
          tamilText: 'மகத்தான சிவலிங்கம் காரணமாக இது பக்தர்களின் முக்கிய வழிபாட்டு மையமாக திகழ்கிறது.',
          frenchText: 'Celebre pour son immense Shiva Lingam, qui demeure un centre majeur de devotion.',
          russianText: 'Известен своим огромным Шива-лингамом, который остается главным объектом поклонения.',
        },
        {
          year: 'Granite Marvel',
          image: '/images/thanj/5.jpg',
          englishText: 'Built largely using granite stones, showcasing extraordinary engineering for its time.',
          tamilText: 'அந்த காலத்திற்கே அசாதாரணமான பொறியியல் திறனை காட்டும் வகையில் பெரும்பாலும் கிரானைட் கற்களால் கட்டப்பட்டது.',
          frenchText: 'Construit en grande partie en granit, il illustre une ingenierie exceptionnelle pour son epoque.',
          russianText: 'В основном построен из гранита, что демонстрирует выдающееся инженерное мастерство своего времени.',
        },
        {
          year: 'Cultural Icon',
          image: '/images/thanj/6.jpg',
          englishText: 'A cultural icon of Chola architecture that continues to inspire art, dance, and devotion.',
          tamilText: 'கலை, நடனம், ஆன்மிகம் ஆகியவற்றை இன்னமும் ஊக்குவிக்கும் சோழர் கால கட்டிடக்கலையின் பாரம்பரிய சின்னமாக உள்ளது.',
          frenchText: 'Une icone culturelle de l’architecture chola qui inspire encore l’art, la danse et la spiritualite.',
          russianText: 'Культурный символ архитектуры Чола, который до сих пор вдохновляет искусство, танец и духовность.',
        },
      ],
    },
    {
      id: 'mysore',
      name: 'Mysore Palace',
      timeline: [
        {
          year: '1912',
          image: '/images/maharaj/1.jpg',
          englishText: 'Built in 1912, the palace reflects royal ambition and modern-era craftsmanship.',
          tamilText: '1912ல் கட்டப்பட்ட இந்த அரண்மனை, ராஜ மரபின் பெருமையையும் நவீன கால கைவினை நுட்பத்தையும் வெளிப்படுத்துகிறது.',
          frenchText: 'Construit en 1912, le palais reflete l’ambition royale et le savoir-faire de l’epoque moderne.',
          russianText: 'Построенный в 1912 году, дворец отражает королевские амбиции и мастерство современной эпохи.',
        },
        {
          year: 'Wodeyar Dynasty',
          image: '/images/maharaj/2.jpg',
          englishText: 'Home of the Wodeyar dynasty, who shaped Mysore’s political and cultural legacy.',
          tamilText: 'மைசூரின் அரசியல் மற்றும் கலாச்சார வரலாற்றை உருவாக்கிய வோடியார் அரச குடும்பம் வாழ்ந்த இடம்.',
          frenchText: 'Residence de la dynastie Wodeyar, qui a marque l’heritage politique et culturel de Mysore.',
          russianText: 'Резиденция династии Водеяров, сформировавшей политическое и культурное наследие Майсура.',
        },
        {
          year: 'Architecture',
          image: '/images/maharaj/3.jpg',
          englishText: 'Built in Indo-Saracenic style, blending Indian, Islamic, and European design elements.',
          tamilText: 'இந்திய, இஸ்லாமிய, ஐரோப்பிய அம்சங்கள் கலந்த இந்தோ-சாரசெனிக் கட்டிடக்கலையில் உருவாக்கப்பட்டது.',
          frenchText: 'Construit dans le style indo-saracenique, melangeant des elements indiens, islamiques et europeens.',
          russianText: 'Построен в индо-сарацинском стиле, сочетающем индийские, исламские и европейские элементы.',
        },
        {
          year: 'Dussehra Lights',
          image: '/images/maharaj/4.jpg',
          englishText: 'Famous for its grand Dussehra illuminations when the palace glows with thousands of lights.',
          tamilText: 'தசரா காலத்தில் ஆயிரக்கணக்கான விளக்குகளால் ஒளிரும் அதன் அழகுக்காக மிகவும் பிரசித்தி பெற்றது.',
          frenchText: 'Celebre pour ses illuminations grandioses de Dussehra, quand le palais brille de milliers de lumieres.',
          russianText: 'Известен грандиозной иллюминацией Дасары, когда дворец сияет тысячами огней.',
        },
        {
          year: 'Tourism',
          image: '/images/maharaj/5.jpg',
          englishText: 'One of the major tourist attractions in India, drawing visitors throughout the year.',
          tamilText: 'வருடம் முழுவதும் எண்ணற்ற பயணிகளை ஈர்க்கும் இந்தியாவின் முக்கிய சுற்றுலா தலங்களில் ஒன்றாக உள்ளது.',
          frenchText: 'L’une des principales attractions touristiques de l’Inde, attirant des visiteurs toute l’annee.',
          russianText: 'Одна из главных туристических достопримечательностей Индии, привлекающая гостей круглый год.',
        },
        {
          year: 'Royal Heritage',
          image: '/images/maharaj/6.jpg',
          englishText: 'A lasting symbol of Mysore’s royal heritage and ceremonial grandeur.',
          tamilText: 'மைசூரின் ராஜ பாரம்பரியத்தையும் விழாக்கால மகத்துவத்தையும் பிரதிபலிக்கும் நிலையான சின்னமாக திகழ்கிறது.',
          frenchText: 'Un symbole durable de l’heritage royal de Mysore et de sa grandeur ceremonielle.',
          russianText: 'Долговечный символ королевского наследия Майсура и его церемониального величия.',
        },
      ],
    },
  ];

  for (const data of monuments) {
    const placeResult = await pool.query(
      `
      INSERT INTO places (slug, name, description, location, qr_code)
      VALUES ($1, $2, $3, $4, $5)
      ON CONFLICT (slug)
      DO UPDATE SET
        name = EXCLUDED.name,
        description = EXCLUDED.description,
        location = EXCLUDED.location,
        qr_code = EXCLUDED.qr_code
      RETURNING id;
      `,
      [data.id, data.name, null, null, null]
    );

    const placeId = placeResult.rows[0].id;

    await pool.query('DELETE FROM timeline_events WHERE place_id = $1', [placeId]);

    for (let index = 0; index < data.timeline.length; index += 1) {
      const event = data.timeline[index];
      await pool.query(
        `
        INSERT INTO timeline_events (
          place_id,
          year,
          title,
          description,
          image_url,
          audio_url,
          event_order,
          tamil_text,
          french_text,
          russian_text
        )
        VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10);
        `,
        [
          placeId,
          event.year,
          null,
          event.englishText,
          event.image,
          null,
          index + 1,
          event.tamilText,
          event.frenchText,
          event.russianText,
        ]
      );
    }
  }
  console.log('Seeded / updated monument data');
}

router.get('/:id', async (req, res) => {
  try {
    await seedMonumentsIfNeeded();

    const { id } = req.params;
    const placeResult = await pool.query(
      'SELECT id, slug, name FROM places WHERE slug = $1 LIMIT 1',
      [id]
    );

    if (placeResult.rows.length === 0) {
      return res.status(404).json({ message: 'Monument not found' });
    }

    const place = placeResult.rows[0];

    const timelineResult = await pool.query(
      `
      SELECT year, image_url, description, tamil_text, french_text, russian_text
      FROM timeline_events
      WHERE place_id = $1
      ORDER BY event_order ASC, id ASC;
      `,
      [place.id]
    );

    const monument = {
      id: place.slug,
      name: place.name,
      timeline: timelineResult.rows.map((event) => ({
        year: event.year,
        image: event.image_url,
        englishText: event.description,
        tamilText: event.tamil_text,
        frenchText: event.french_text,
        russianText: event.russian_text,
      })),
    };

    return res.json(monument);
  } catch (err) {
    console.error('Error fetching monument:', err);
    return res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;

