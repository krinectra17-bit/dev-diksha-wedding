export const weddingData = {
  couple: {
    groom: {
      en: 'DEV',
      hi: 'देव',
    },
    bride: {
      en: 'DIKSHA',
      hi: 'दीक्षा',
    },
    displayPair: {
      en: 'DEV & DIKSHA',
      hi: 'देव एवं दीक्षा',
    },
    displayHeartsPair: {
      en: 'DEV ❤️ DIKSHA',
      hi: 'देव ❤️ दीक्षा',
    },
  },

  weddingDate: {
    isoIST: '2027-01-04T00:00:00+05:30',
    display: {
      en: '4 JANUARY 2027',
      hi: '4 जनवरी 2027',
    },
    day: {
      en: 'MONDAY',
      hi: 'सोमवार',
    },
  },

  audio: {
    musicSrc: '/audio/royal-wedding-theme.mp3',
    trackTitle: {
      en: 'Modern Royal Wedding Theme',
      hi: 'मॉडर्न रॉयल वेडिंग थीम',
    },
    defaultVolume: 0.45,
  },

  welcomePhoto: {
    src: '/photos/couple-welcome.jpg',
    alt: {
      en: 'Dev and Diksha in an intimate evening portrait beneath golden trees',
      hi: 'सुनहरे वृक्षों के नीचे देव और दीक्षा की एक सुंदर सायंकालीन तस्वीर',
    },
    width: 1080,
    height: 1440,
  },

  galleryPhotos: [
    {
      id: 'palace-arch',
      src: '/photos/couple-palace-arch.jpg',
      width: 1080,
      height: 1440,
      category: 'heritage',
      featured: true,
      objectPosition: 'center 35%',
      caption: {
        en: 'Framed Beneath Royal Palace Arches',
        hi: 'शाही महल के झरोखों के बीच एक यादगार पल',
      },
      alt: {
        en: 'Dev and Diksha embracing in red attire beneath carved Rajasthani palace arches',
        hi: 'राजस्थानी महल की नक्काशीदार मेहराब के नीचे पारंपरिक लाल परिधान में देव और दीक्षा',
      },
    },
    {
      id: 'red-walk',
      src: '/photos/couple-red-walk.jpg',
      width: 1080,
      height: 1440,
      category: 'traditional',
      featured: true,
      objectPosition: 'center 25%',
      caption: {
        en: 'Hand in Hand Through Heritage Courtyards',
        hi: 'विरासत के आँगन में हाथों में हाथ थामे',
      },
      alt: {
        en: 'Diksha in a traditional red embroidered saree walking hand in hand with Dev by a historic fort',
        hi: 'ऐतिहासिक किले के सामने लाल कढ़ाई वाली साड़ी में दीक्षा और देव',
      },
    },
    {
      id: 'heritage-tower',
      src: '/photos/couple-heritage-tower.jpg',
      width: 1080,
      height: 1440,
      category: 'heritage',
      featured: false,
      objectPosition: 'center 30%',
      caption: {
        en: 'Timeless Promise Beside Sandstone Heritage',
        hi: 'ऐतिहासिक धरोहर के साये में एक अनमोल वादा',
      },
      alt: {
        en: 'Dev and Diksha forehead to forehead in front of an ornate red sandstone heritage monument',
        hi: 'भव्य लाल बलुआ पत्थर की धरोहर के सामने देव और दीक्षा',
      },
    },
    {
      id: 'picnic-smile',
      src: '/photos/couple-picnic-smile.jpg',
      width: 1012,
      height: 673,
      category: 'candid',
      featured: false,
      objectPosition: 'center center',
      caption: {
        en: 'Golden Afternoons & Shared Laughter',
        hi: 'सुनहरी दोपहर और साझा की गई मुस्कान',
      },
      alt: {
        en: 'Dev and Diksha smiling warmly together in blue outfits on a sunlit picnic blanket',
        hi: 'नीले परिधान में पिकनिक पर मुस्कुराते हुए देव और दीक्षा',
      },
    },
    {
      id: 'picnic-apple',
      src: '/photos/couple-picnic-apple.jpg',
      width: 1012,
      height: 674,
      category: 'candid',
      featured: false,
      objectPosition: 'center center',
      caption: {
        en: 'Playful Moments & Joyful Hearts',
        hi: 'चंचल पल और खुशियों से भरे दिल',
      },
      alt: {
        en: 'Candid picnic moment of Diksha playfully tossing a fruit while Dev laughs beside her',
        hi: 'पिकनिक पर हंसते हुए देव और दीक्षा का एक स्वाभाविक खुशहाल पल',
      },
    },
    {
      id: 'evening-portrait',
      src: '/photos/couple-welcome.jpg',
      width: 1080,
      height: 1440,
      category: 'portrait',
      featured: false,
      objectPosition: 'center 22%',
      caption: {
        en: 'Quiet Warmth Under Evening Lights',
        hi: 'शाम की सुनहरी रोशनी में स्नेह और अपनापन',
      },
      alt: {
        en: 'Romantic evening close-up of Dev kissing Diksha on the forehead beneath warm tree lights',
        hi: 'रोशनी से सजे वृक्षों के नीचे देव और दीक्षा की रोमेंटिक तस्वीर',
      },
    },
  ],

  eventDays: [
    {
      id: 'sunday',
      dayTitle: {
        en: 'SUNDAY – 3 JANUARY 2027',
        hi: 'रविवार – 3 जनवरी 2027',
      },
      subtitle: {
        en: 'Sacred Beginnings, Turmeric Hues & Musical Festivities',
        hi: 'शुभ आरंभ, हल्दी की रस्म एवं संगीतमय संध्या',
      },
      events: [
        {
          id: 'saath',
          icon: 'kalash',
          name: {
            en: 'Saath',
            hi: 'साथ (Saath)',
          },
          time: {
            en: '11:00 AM',
            hi: 'प्रातः 11:00 बजे',
          },
          description: {
            en: 'Auspicious traditional rites invoking divine blessings for the sacred union.',
            hi: 'शुभ मंगल की कामना और पारंपरिक विधि-विधान के साथ पावन शुभारंभ।',
          },
        },
        {
          id: 'haldi',
          icon: 'haldi',
          name: {
            en: 'Haldi Carnival',
            hi: 'हल्दी कार्निवल (Haldi Carnival)',
          },
          time: {
            en: '12:15 PM',
            hi: 'दोपहर 12:15 बजे',
          },
          description: {
            en: 'Radiant golden turmeric, marigold showers, laughter, and festive joy.',
            hi: 'सुनहरी हल्दी, गेंदे के फूलों की वर्षा, हंसी-खुशी और उत्सव का रंग।',
          },
        },
        {
          id: 'behrana-sangeet',
          icon: 'sangeet',
          name: {
            en: 'Pujya Behrana Sahab & Ladies Sangeet',
            hi: 'पूज्य बहराणा साहब एवं लेडीज संगीत',
          },
          time: {
            en: '4:15 PM onwards',
            hi: 'सायं 4:15 बजे से आगे',
          },
          description: {
            en: 'Sacred Jyot prayers followed by melodies, folk rhythms, and joyful dance.',
            hi: 'पावन ज्योत पूजन के पश्चात मधुर संगीत, पारंपरिक गीत एवं नृत्य संध्या।',
          },
        },
      ],
    },
    {
      id: 'monday',
      dayTitle: {
        en: 'MONDAY – 4 JANUARY 2027',
        hi: 'सोमवार – 4 जनवरी 2027',
      },
      subtitle: {
        en: 'The Royal Procession, Sacred Vows & Grand Celebration',
        hi: 'शाही बारात, पावन फेरे एवं भव्य प्रीतिभोज',
      },
      events: [
        {
          id: 'dikh',
          icon: 'sehra',
          name: {
            en: 'Dikh (Sehra Bandi)',
            hi: 'दिख (सेहरा बंदी)',
          },
          time: {
            en: '5:00 AM',
            hi: 'प्रातः 5:00 बजे',
          },
          description: {
            en: 'Dawn ceremonial adorning of the royal Sehra with blessings at sunrise.',
            hi: 'प्रातःकाल की पावन बेला में मंगल आशीर्वाद के साथ सेहरा बंदी की रस्म।',
          },
        },
        {
          id: 'phere',
          icon: 'phere',
          name: {
            en: 'Phere (Parinay)',
            hi: 'फेरे (परिणय)',
          },
          time: {
            en: '2:00 PM',
            hi: 'दोपहर 2:00 बजे',
          },
          description: {
            en: 'Seven sacred vows around the holy fire uniting two souls forever.',
            hi: 'पावन अग्नि के समक्ष सात वचनों के साथ दो हृदय का अनंत बंधन।',
          },
        },
        {
          id: 'reception',
          icon: 'banquet',
          name: {
            en: 'Reception & Dinner',
            hi: 'रिसेप्शन एवं रात्रि भोज',
          },
          time: {
            en: '6:30 PM onwards',
            hi: 'सायं 6:30 बजे से आगे',
          },
          description: {
            en: 'An evening of royal hospitality, warm blessings, music, and celebratory feast.',
            hi: 'शाही आतिथ्य, स्नेहिल आशीर्वाद और भव्य प्रीतिभोज की सुनहरी शाम।',
          },
        },
      ],
    },
  ],

  venue: {
    name: {
      en: 'TAPARIA MARRIAGE HALL',
      hi: 'तापड़िया मैरिज हॉल (Taparia Marriage Hall)',
    },
    address: {
      en: 'LADNUN ROAD, JASWANTGARH, RAJASTHAN',
      hi: 'लाडनूं रोड, जसवंतगढ़, राजस्थान',
    },
    mapsUrl: 'https://maps.app.goo.gl/Y7tfQyvGsQnV2mGv5',
  },

  rsvpTarget: {
    display: '+91 90792 62278',
    waNumber: '919079262278',
  },

  contacts: [
    {
      id: 'contact-1',
      display: '+91 63759 72068',
      telHref: 'tel:+916375972068',
      waNumber: '916375972068',
      label: {
        en: 'Wedding Desk I',
        hi: 'संपर्क सूत्र I',
      },
    },
    {
      id: 'contact-2',
      display: '+91 90792 62278',
      telHref: 'tel:+919079262278',
      waNumber: '919079262278',
      label: {
        en: 'Wedding Desk II',
        hi: 'संपर्क सूत्र II',
      },
    },
  ],

  translations: {
    en: {
      nav: {
        welcome: 'Welcome',
        reveal: 'Date Reveal',
        events: 'Events',
        gallery: 'Memories',
        venue: 'Venue',
        rsvp: 'RSVP',
      },
      opening: {
        tagline: 'A Celebration of Love',
        enterBtn: 'ENTER INVITATION',
        skipHint: 'Royal Rajasthani Palace Invitation',
      },
      music: {
        play: 'Play Music',
        pause: 'Pause Music',
        enable: 'Enable Music',
        mute: 'Mute Audio',
        unmute: 'Unmute Audio',
        volume: 'Volume',
        nowPlaying: 'Royal Wedding Instrumental',
      },
      welcome: {
        heading: 'WITH JOYFUL HEARTS & ROYAL BLESSINGS',
        subtitle: 'Together, we invite you to celebrate our beautiful beginning.',
        datePill: '3 – 4 JANUARY 2027 • JASWANTGARH',
      },
      scratch: {
        heading: 'OUR FOREVER BEGINS',
        instruction: 'SCRATCH BELOW TO REVEAL OUR WEDDING DATE',
        canvasHint: 'Scratch gently with finger or cursor',
        progressLabel: 'Revealed',
        invited: "YOU'RE INVITED",
        celebrationBanner: 'Save the Royal Date • Bless Us With Your Presence',
        replay: 'Scratch Again',
      },
      timeline: {
        heading: 'THE ROYAL CELEBRATIONS',
        subtitle: 'Two auspicious days of sacred rituals, joy, and togetherness.',
      },
      gallery: {
        heading: 'OUR BEAUTIFUL MEMORIES',
        subtitle: 'Every picture tells a beautiful story.',
        tapToView: 'Tap any portrait to view full screen',
        close: 'Close gallery',
        prev: 'Previous photograph',
        next: 'Next photograph',
      },
      countdown: {
        heading: 'COUNTING DOWN TO FOREVER',
        subtitle: 'Until the sacred wedding day arrives (IST)',
        days: 'DAYS',
        hours: 'HOURS',
        minutes: 'MINUTES',
        seconds: 'SECONDS',
        arrivedTitle: 'THE ROYAL WEDDING DAY HAS ARRIVED!',
        arrivedSubtitle: 'Welcome to the wedding celebration of Dev & Diksha.',
      },
      venue: {
        heading: 'CELEBRATE WITH US',
        subLabel: 'ROYAL WEDDING VENUE',
        openMaps: 'Open in Google Maps',
        cardHint: 'Tap anywhere on the card for directions',
        heritageNote: 'Jaswantgarh • Rajasthan',
      },
      contact: {
        heading: 'WITH WARM REGARDS',
        subtitle: 'For travel assistance or wedding inquiries, please reach out to us.',
        callBtn: 'Call Now',
        whatsappBtn: 'WhatsApp',
      },
      rsvp: {
        heading: 'WE WOULD LOVE TO SEE YOU THERE',
        subtitle: 'Kindly confirm your presence and send your warm wishes directly on WhatsApp.',
        nameLabel: 'Guest Name',
        namePlaceholder: 'Enter your full name',
        attendanceLabel: 'Will you be joining us?',
        yesOption: 'Joyfully Attending',
        noOption: 'Regretfully Unable to Attend',
        guestsLabel: 'Number of Guests',
        messageLabel: 'Personal Message & Blessings (Optional)',
        messagePlaceholder: 'Write a warm blessing or note for Dev & Diksha...',
        submitBtn: 'Send RSVP on WhatsApp',
        errorName: 'Please enter your name before sending your RSVP.',
        noDbNote: 'Clicking the button opens WhatsApp directly to send your RSVP.',
      },
      closing: {
        heading: 'TWO HEARTS, ONE BEAUTIFUL JOURNEY',
        subtitle: 'Your presence and blessings will make our celebration unforgettable.',
        backToTop: 'Return to Palace Gates',
      },
    },
    hi: {
      nav: {
        welcome: 'स्वागत',
        reveal: 'शुभ तिथि',
        events: 'कार्यक्रम',
        gallery: 'स्मृतियाँ',
        venue: 'विवाह स्थल',
        rsvp: 'आरएसवीपी',
      },
      opening: {
        tagline: 'प्रेम और पावन मिलन का उत्सव',
        enterBtn: 'निमंत्रण खोलें',
        skipHint: 'शाही राजस्थानी महल निमंत्रण',
      },
      music: {
        play: 'संगीत चलाएं',
        pause: 'संगीत रोकें',
        enable: 'संगीत चालू करें',
        mute: 'ध्वनि बंद करें',
        unmute: 'ध्वनि चालू करें',
        volume: 'आवाज़',
        nowPlaying: 'शाही विवाह वाद्य संगीत',
      },
      welcome: {
        heading: 'हर्षित हृदयों एवं पावन आशीर्वाद के साथ',
        subtitle: 'हम आपको अपने जीवन के इस सुंदर नए अध्याय का साक्षी बनने के लिए सादर आमंत्रित करते हैं।',
        datePill: '3 – 4 जनवरी 2027 • जसवंतगढ़',
      },
      scratch: {
        heading: 'हमारे अनंत साथ की शुरुआत',
        instruction: 'हमारी विवाह तिथि जानने के लिए नीचे स्क्रैच करें',
        canvasHint: 'उंगली या माउस से धीरे से स्क्रैच करें',
        progressLabel: 'अनावरण',
        invited: 'आप सादर आमंत्रित हैं',
        celebrationBanner: 'शुभ तिथि सुरक्षित करें • अपने स्नेह और आशीर्वाद से हमें अनुग्रहित करें',
        replay: 'पुनः स्क्रैच करें',
      },
      timeline: {
        heading: 'पावन विवाह समारोह',
        subtitle: 'पवित्र रस्मों, उमंग और आत्मीयता के दो मंगलमय दिवस।',
      },
      gallery: {
        heading: 'हमारी खूबसूरत स्मृतियाँ',
        subtitle: 'हर तस्वीर एक प्यारी कहानी कहती है।',
        tapToView: 'पूर्ण स्क्रीन पर देखने के लिए तस्वीर पर टैप करें',
        close: 'गैलरी बंद करें',
        prev: 'पिछली तस्वीर',
        next: 'अगली तस्वीर',
      },
      countdown: {
        heading: 'शुभ घड़ी की प्रतीक्षा',
        subtitle: 'पावन विवाह दिवस के आगमन तक (भारतीय मानक समय)',
        days: 'दिन',
        hours: 'घंटे',
        minutes: 'मिनट',
        seconds: 'सेकंड',
        arrivedTitle: 'शुभ विवाह दिवस आ गया है!',
        arrivedSubtitle: 'देव एवं दीक्षा के पावन विवाह उत्सव में आपका हार्दिक स्वागत है।',
      },
      venue: {
        heading: 'समारोह में पधारें',
        subLabel: 'शाही विवाह स्थल',
        openMaps: 'Google Maps में खोलें',
        cardHint: 'दिशा-निर्देश के लिए कार्ड पर क्लिक करें',
        heritageNote: 'जसवंतगढ़ • राजस्थान',
      },
      contact: {
        heading: 'स्नेहिल संपर्क',
        subtitle: 'यात्रा सहायता या विवाह संबंधी किसी भी जानकारी के लिए कृपया संपर्क करें।',
        callBtn: 'कॉल करें',
        whatsappBtn: 'व्हाट्सएप',
      },
      rsvp: {
        heading: 'आपकी उपस्थिति हमारे लिए अमूल्य है',
        subtitle: 'कृपया व्हाट्सएप के माध्यम से सीधे अपनी उपस्थिति की पुष्टि और शुभकामनाएं भेजें।',
        nameLabel: 'अतिथि का नाम',
        namePlaceholder: 'अपना पूरा नाम लिखें',
        attendanceLabel: 'क्या आप समारोह में पधारेंगे?',
        yesOption: 'सहर्ष उपस्थित होंगे',
        noOption: 'खेद है, उपस्थित नहीं हो सकेंगे',
        guestsLabel: 'अतिथियों की संख्या',
        messageLabel: 'शुभकामना संदेश एवं आशीर्वाद (वैकल्पिक)',
        messagePlaceholder: 'देव और दीक्षा के लिए अपना स्नेहभरा संदेश लिखें...',
        submitBtn: 'व्हाट्सएप पर RSVP भेजें',
        errorName: 'कृपया RSVP भेजने से पहले अपना नाम दर्ज करें।',
        noDbNote: 'बटन पर क्लिक करते ही आपका RSVP संदेश सीधे व्हाट्सएप में खुल जाएगा।',
      },
      closing: {
        heading: 'दो हृदय, एक सुंदर जीवन यात्रा',
        subtitle: 'आपकी गरिमामयी उपस्थिति और आशीर्वाद हमारे इस उत्सव को अविस्मरणीय बना देंगे।',
        backToTop: 'शीर्ष पर लौटें',
      },
    },
  },
};
