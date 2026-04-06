const express = require('express');
const Monument = require('../models/Monument');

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
          englishText: 'Built by Raja Raja Chola I in 1010 AD',
          tamilText: 'ராஜ ராஜ சோழன் கட்டிய கோவில் (1010 AD)',
        },
        {
          year: 'UNESCO Heritage',
          image: '/images/thanj/2.jpg',
          englishText: 'Recognized as a UNESCO World Heritage Site',
          tamilText: 'யுனெஸ்கோ உலக பாரம்பரிய சின்னமாக அறிவிக்கப்பட்டது',
        },
        {
          year: 'Temple Scale',
          image: '/images/thanj/3.jpg',
          englishText: 'One of the largest temples in India',
          tamilText: 'இந்தியாவின் மிகவும் பெரிய கோவில்களில் ஒன்று',
        },
        {
          year: 'Shiva Lingam',
          image: '/images/thanj/4.jpg',
          englishText: 'Famous for its massive Shiva Lingam',
          tamilText: 'பெரிய சிவலிங்கத்திற்குப் புகழ் பெற்றது',
        },
        {
          year: 'Granite Marvel',
          image: '/images/thanj/5.jpg',
          englishText: 'Built entirely using granite stones',
          tamilText: 'முழுவதும் கிரானைட் கற்களால் கட்டப்பட்டது',
        },
        {
          year: 'Cultural Icon',
          image: '/images/thanj/6.jpg',
          englishText: 'A cultural icon of Chola architecture',
          tamilText: 'சோழர் கால கட்டிடக்கலையின் பாரம்பரிய சின்னம்',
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
          englishText: 'Built in 1912',
          tamilText: '1912ல் கட்டப்பட்டது',
        },
        {
          year: 'Wodeyar Dynasty',
          image: '/images/maharaj/2.jpg',
          englishText: 'Home of Wodeyar dynasty',
          tamilText: 'வோடியார் அரச குடும்பம் வாழ்ந்த இடம்',
        },
        {
          year: 'Architecture',
          image: '/images/maharaj/3.jpg',
          englishText: 'Built in Indo-Saracenic architectural style',
          tamilText: 'இந்தோ-சாரசெனிக் கட்டிடக்கலையில் கட்டப்பட்டது',
        },
        {
          year: 'Dussehra Lights',
          image: '/images/maharaj/4.jpg',
          englishText: 'Famous for its grand Dussehra illuminations',
          tamilText: 'தசரா திருவிழா விளக்குகளுக்கு பிரசித்தி பெற்றது',
        },
        {
          year: 'Tourism',
          image: '/images/maharaj/5.jpg',
          englishText: 'One of the major tourist attractions in India',
          tamilText: 'இந்தியாவின் முக்கிய சுற்றுலா தலங்களில் ஒன்றாக உள்ளது',
        },
        {
          year: 'Royal Heritage',
          image: '/images/maharaj/6.jpg',
          englishText: 'Symbol of royal heritage in Mysore',
          tamilText: 'மைசூரின் ராஜ பாரம்பரியத்தின் சின்னமாக விளங்குகிறது',
        },
      ],
    },
  ];

  for (const data of monuments) {
    await Monument.findOneAndUpdate({ id: data.id }, data, {
      upsert: true,
      new: true,
      setDefaultsOnInsert: true,
    });
  }
  console.log('Seeded / updated monument data');
}

router.get('/:id', async (req, res) => {
  try {
    await seedMonumentsIfNeeded();

    const { id } = req.params;
    const monument = await Monument.findOne({ id });

    if (!monument) {
      return res.status(404).json({ message: 'Monument not found' });
    }

    return res.json(monument);
  } catch (err) {
    console.error('Error fetching monument:', err);
    return res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;

