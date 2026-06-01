/* ============================================================
   Anna Lascu — i18n (FR / EN / RO)
   Dictionnaire extensible : ajoutez une langue en copiant un bloc.
   Usage HTML :
     data-i18n="key"        -> textContent
     data-i18n-html="key"   -> innerHTML (autorise <em>, <br>)
     data-i18n-ph="key"     -> placeholder
     data-i18n-aria="key"   -> aria-label
   ============================================================ */
(function () {
  const LANGS = [
    { code: 'fr', label: 'Français',  flag: '🇫🇷' },
    { code: 'en', label: 'English',   flag: '🇬🇧' },
    { code: 'ro', label: 'Română',    flag: '🇷🇴' },
  ];

  const T = {
    fr: {
      'nav.home': 'Accueil',
      'nav.gallery': 'Galerie',
      'nav.order': 'Commander',
      'nav.about': 'À propos',
      'nav.contact': 'Contact',
      'nav.cta': 'Commander un gâteau',
      'brand.tag': 'Pâtisserie créative',

      'hero.eyebrow': 'Pâtisserie créative · Fontenay-le-Fleury',
      'hero.title': 'Des gâteaux<br>sur-mesure, faits<br><em>avec le cœur</em>',
      'hero.lead': 'Anniversaires, baptêmes, mariages, baby showers… Chaque création est imaginée pour votre occasion, pétrie main et décorée avec tendresse.',
      'hero.cta1': 'Composer mon gâteau',
      'hero.cta2': 'Voir les réalisations',
      'hero.badge': 'Ouvert 7j/7 · 7h – 21h',

      'marquee': 'Number cakes · Bento cakes · Gâteaux à thème · Cupcakes · Macarons · Wedding cakes · Baby shower · Baptême',

      'cats.eyebrow': 'Nos créations',
      'cats.title': 'Pour chaque occasion, une douceur',
      'cats.lead': 'Du gâteau d’anniversaire haut en couleur à la pièce de mariage élégante — explorez par envie.',
      'cats.c1': 'Anniversaires', 'cats.c1s': 'Enfants & adultes',
      'cats.c2': 'Mariages', 'cats.c2s': 'Wedding & engagement cakes',
      'cats.c3': 'Baptêmes & baby showers', 'cats.c3s': 'Douceur des grands jours',
      'cats.c4': 'Gâteaux à thème', 'cats.c4s': 'Foot, dessins animés, pop-culture',
      'cats.all': 'Voir toute la galerie',

      'feat.eyebrow': 'Coups de cœur',
      'feat.title': 'Quelques créations récentes',
      'feat.lead': 'Un aperçu de l’atelier. Chaque gâteau est unique — le vôtre le sera aussi.',

      'how.eyebrow': 'Commande sur-mesure',
      'how.title': 'Comment ça se passe ?',
      'how.lead': 'Une commande sur-mesure, simple et sereine, en quatre temps.',
      'how.s1t': 'On échange', 'how.s1p': 'Dites-moi l’occasion, la date, le nombre de parts et vos envies de thème et de saveurs.',
      'how.s2t': 'On imagine', 'how.s2p': 'Je vous propose un design, des parfums et un devis adaptés à votre projet.',
      'how.s3t': 'On réserve', 'how.s3p': 'On valide ensemble la création ; un acompte réserve votre date à l’atelier.',
      'how.s4t': 'Le grand jour', 'how.s4p': 'Vous récupérez votre gâteau frais à Fontenay-le-Fleury, prêt à émerveiller.',
      'how.cta': 'Démarrer ma commande',

      'about.eyebrow': 'À propos',
      'about.title': 'Bonjour, moi c’est Anna',
      'about.p1': 'Passionnée de pâtisserie depuis toujours, j’ai fait de la gourmandise mon métier. Dans mon atelier de Fontenay-le-Fleury, je crée des gâteaux personnalisés où le goût compte autant que le décor.',
      'about.p2': 'Chaque commande est une rencontre : j’écoute votre histoire, votre thème, vos couleurs, et je les transforme en une pièce unique, généreuse et soignée jusqu’au moindre détail.',
      'about.sig': 'Anna Lascu',
      'about.stat1': 'gâteaux créés', 'about.stat2': 'ans de passion', 'about.stat3': 'sur-mesure',

      'tmoni.eyebrow': 'Vos mots',
      'tmoni.title': 'Ils ont fêté avec un gâteau Anna Lascu',
      'tmoni.q1': 'Un number cake magnifique pour les 7 ans de ma fille, et un goût à tomber. Tout le monde a adoré !',
      'tmoni.r1': 'Anniversaire enfant',
      'tmoni.q2': 'Anna a compris exactement ce qu’on voulait pour notre mariage. Élégant, délicat, et délicieux. Merci pour tout.',
      'tmoni.r2': 'Wedding cake',
      'tmoni.q3': 'Bento cake commandé à la dernière minute pour une surprise — réactive, adorable et un rendu parfait.',
      'tmoni.r3': 'Bento cake',

      'cta.title': 'Envie d’un gâteau qui vous ressemble ?',
      'cta.lead': 'Racontez-moi votre projet : je vous réponds rapidement avec une proposition gourmande.',
      'cta.btn': 'Demander un devis',
      'cta.or': 'ou écrivez-moi sur',

      'foot.tagline': 'Pâtisserie créative & gâteaux sur-mesure à Fontenay-le-Fleury (78).',
      'foot.explore': 'Explorer',
      'foot.contact': 'Contact',
      'foot.hours': 'Horaires',
      'foot.everyday': 'Tous les jours',
      'foot.follow': 'Suivez l’atelier',
      'foot.rights': '© 2026 Anna Lascu — Pâtisserie créative. Tous droits réservés.',
      'foot.legal': 'Mentions légales',

      /* Galerie */
      'gal.eyebrow': 'Galerie',
      'gal.title': 'Le carnet de réalisations',
      'gal.lead': 'Filtrez par occasion ou par type de création. Toutes les photos sont des exemples — votre gâteau sera fait pour vous.',
      'gal.all': 'Tout',
      'gal.empty': 'Aucune création dans cette sélection pour l’instant.',
      'gal.cta': 'Un modèle vous inspire ? Composez le vôtre',

      'filt.anniv': 'Anniversaire',
      'filt.mariage': 'Mariage',
      'filt.bapteme': 'Baptême',
      'filt.baby': 'Baby shower',
      'filt.number': 'Number & Lettre',
      'filt.bento': 'Bento cakes',
      'filt.theme': 'Gâteaux à thème',
      'filt.cupcakes': 'Cupcakes',
      'filt.macarons': 'Macarons & douceurs',

      /* Commande */
      'ord.eyebrow': 'Commande sur-mesure',
      'ord.title': 'Composons votre gâteau',
      'ord.lead': 'Remplissez ce formulaire en quelques minutes. Je reviens vers vous rapidement avec une proposition et un devis, sans engagement.',
      'ord.formtitle': 'Votre demande',
      'ord.delay': 'Pensez à commander idéalement 5 à 7 jours à l’avance (plus tôt pour les pièces de mariage). Pour une demande urgente, appelez-moi directement.',
      'form.name': 'Votre nom', 'form.name_ph': 'Prénom et nom',
      'form.email': 'E-mail', 'form.email_ph': 'vous@exemple.com',
      'form.phone': 'Téléphone', 'form.phone_ph': '06 12 34 56 78',
      'form.occasion': 'Occasion',
      'form.occ_choose': 'Choisissez…',
      'form.occ_anniv': 'Anniversaire', 'form.occ_mariage': 'Mariage', 'form.occ_bapteme': 'Baptême',
      'form.occ_baby': 'Baby shower', 'form.occ_other': 'Autre / entreprise',
      'form.date': 'Date souhaitée',
      'form.parts': 'Nombre de parts',
      'form.parts_ph': 'ex. 12 personnes',
      'form.type': 'Type de création',
      'form.type_choose': 'Peu importe / à définir',
      'form.budget': 'Budget indicatif', 'form.budget_opt': '(optionnel)',
      'form.message': 'Votre projet', 'form.message_opt': '(thème, couleurs, saveurs, allergies…)',
      'form.message_ph': 'Décrivez l’univers de votre gâteau : thème, couleurs, parfums, inspiration…',
      'form.consent': 'J’accepte d’être recontacté(e) au sujet de ma demande.',
      'form.send': 'Envoyer ma demande',
      'form.ok': 'Merci ! Votre demande est bien partie. Je vous réponds très vite. 🎂',
      'form.sub': 'Envoyer le message',

      /* Contact */
      'con.eyebrow': 'Contact & infos pratiques',
      'con.title': 'Venez, appelez, écrivez',
      'con.lead': 'L’atelier vous accueille tous les jours. Le plus simple pour une commande reste le formulaire ou un message direct.',
      'con.addr': 'Adresse', 'con.addr_v': '9, square François Couperin\n78330 Fontenay-le-Fleury',
      'con.addr_link': 'Itinéraire',
      'con.phone': 'Téléphone',
      'con.email': 'E-mail',
      'con.hours_t': 'Horaires d’ouverture',
      'con.open_now': 'Ouvert maintenant',
      'con.pay': 'Moyens de paiement acceptés : virement, espèces, chèque.',
      'con.formtitle': 'Un message ?',
      'con.subject': 'Objet', 'con.subject_ph': 'L’objet de votre message',
      'con.findus': 'Nous trouver',
      'days.mon': 'Lundi', 'days.tue': 'Mardi', 'days.wed': 'Mercredi', 'days.thu': 'Jeudi',
      'days.fri': 'Vendredi', 'days.sat': 'Samedi', 'days.sun': 'Dimanche',
      'days.everyday': '7 jours / 7',
    },

    en: {
      'nav.home': 'Home', 'nav.gallery': 'Gallery', 'nav.order': 'Order', 'nav.about': 'About', 'nav.contact': 'Contact',
      'nav.cta': 'Order a cake',
      'brand.tag': 'Creative bakery',
      'hero.eyebrow': 'Creative bakery · Fontenay-le-Fleury',
      'hero.title': 'Custom cakes,<br>handcrafted<br><em>with love</em>',
      'hero.lead': 'Birthdays, christenings, weddings, baby showers… Every creation is imagined for your occasion, kneaded by hand and decorated with care.',
      'hero.cta1': 'Design my cake', 'hero.cta2': 'See the work',
      'hero.badge': 'Open daily · 7am – 9pm',
      'marquee': 'Number cakes · Bento cakes · Themed cakes · Cupcakes · Macarons · Wedding cakes · Baby shower · Christening',
      'cats.eyebrow': 'Our creations', 'cats.title': 'A treat for every occasion',
      'cats.lead': 'From a colourful birthday cake to an elegant wedding piece — explore by mood.',
      'cats.c1': 'Birthdays', 'cats.c1s': 'Kids & grown-ups',
      'cats.c2': 'Weddings', 'cats.c2s': 'Wedding & engagement cakes',
      'cats.c3': 'Christenings & baby showers', 'cats.c3s': 'Sweetness for big days',
      'cats.c4': 'Themed cakes', 'cats.c4s': 'Football, cartoons, pop-culture',
      'cats.all': 'See the full gallery',
      'feat.eyebrow': 'Favourites', 'feat.title': 'A few recent creations',
      'feat.lead': 'A glimpse of the atelier. Every cake is one of a kind — yours will be too.',
      'how.eyebrow': 'Custom orders', 'how.title': 'How it works',
      'how.lead': 'A custom order, simple and stress-free, in four steps.',
      'how.s1t': 'We talk', 'how.s1p': 'Tell me the occasion, the date, the number of servings and your theme and flavour wishes.',
      'how.s2t': 'I design', 'how.s2p': 'I propose a design, flavours and a quote tailored to your project.',
      'how.s3t': 'We book', 'how.s3p': 'We confirm the creation together; a deposit reserves your date at the atelier.',
      'how.s4t': 'The big day', 'how.s4p': 'You collect your fresh cake in Fontenay-le-Fleury, ready to wow.',
      'how.cta': 'Start my order',
      'about.eyebrow': 'About', 'about.title': 'Hello, I’m Anna',
      'about.p1': 'A lifelong baking enthusiast, I turned my sweet tooth into my craft. In my Fontenay-le-Fleury atelier I create custom cakes where taste matters as much as decoration.',
      'about.p2': 'Every order is a meeting: I listen to your story, your theme, your colours, and turn them into a unique, generous piece, cared for down to the last detail.',
      'about.sig': 'Anna Lascu',
      'about.stat1': 'cakes created', 'about.stat2': 'years of passion', 'about.stat3': 'made to order',
      'tmoni.eyebrow': 'Your words', 'tmoni.title': 'They celebrated with an Anna Lascu cake',
      'tmoni.q1': 'A gorgeous number cake for my daughter’s 7th birthday, and a taste to die for. Everyone loved it!',
      'tmoni.r1': 'Kids birthday',
      'tmoni.q2': 'Anna understood exactly what we wanted for our wedding. Elegant, delicate and delicious. Thank you for everything.',
      'tmoni.r2': 'Wedding cake',
      'tmoni.q3': 'A bento cake ordered last minute for a surprise — responsive, lovely and a perfect result.',
      'tmoni.r3': 'Bento cake',
      'cta.title': 'Want a cake that’s truly you?',
      'cta.lead': 'Tell me about your project: I’ll reply quickly with a tasty proposal.',
      'cta.btn': 'Request a quote', 'cta.or': 'or message me on',
      'foot.tagline': 'Creative bakery & custom cakes in Fontenay-le-Fleury (78), France.',
      'foot.explore': 'Explore', 'foot.contact': 'Contact', 'foot.hours': 'Hours',
      'foot.everyday': 'Every day', 'foot.follow': 'Follow the atelier',
      'foot.rights': '© 2026 Anna Lascu — Creative bakery. All rights reserved.',
      'foot.legal': 'Legal notice',
      'gal.eyebrow': 'Gallery', 'gal.title': 'The book of creations',
      'gal.lead': 'Filter by occasion or by type. All photos are examples — your cake will be made for you.',
      'gal.all': 'All', 'gal.empty': 'No creation in this selection yet.',
      'gal.cta': 'Inspired by a design? Compose your own',
      'filt.anniv': 'Birthday', 'filt.mariage': 'Wedding', 'filt.bapteme': 'Christening', 'filt.baby': 'Baby shower',
      'filt.number': 'Number & Letter', 'filt.bento': 'Bento cakes', 'filt.theme': 'Themed cakes',
      'filt.cupcakes': 'Cupcakes', 'filt.macarons': 'Macarons & treats',
      'ord.eyebrow': 'Custom order', 'ord.title': 'Let’s design your cake',
      'ord.lead': 'Fill in this short form. I’ll get back to you quickly with a proposal and a quote, no commitment.',
      'ord.formtitle': 'Your request',
      'ord.delay': 'Ideally order 5 to 7 days ahead (earlier for wedding pieces). For an urgent request, call me directly.',
      'form.name': 'Your name', 'form.name_ph': 'First and last name',
      'form.email': 'Email', 'form.email_ph': 'you@example.com',
      'form.phone': 'Phone', 'form.phone_ph': '+33 6 12 34 56 78',
      'form.occasion': 'Occasion', 'form.occ_choose': 'Choose…',
      'form.occ_anniv': 'Birthday', 'form.occ_mariage': 'Wedding', 'form.occ_bapteme': 'Christening',
      'form.occ_baby': 'Baby shower', 'form.occ_other': 'Other / business',
      'form.date': 'Preferred date', 'form.parts': 'Servings', 'form.parts_ph': 'e.g. 12 people',
      'form.type': 'Type of creation', 'form.type_choose': 'Any / to be defined',
      'form.budget': 'Indicative budget', 'form.budget_opt': '(optional)',
      'form.message': 'Your project', 'form.message_opt': '(theme, colours, flavours, allergies…)',
      'form.message_ph': 'Describe your cake’s world: theme, colours, flavours, inspiration…',
      'form.consent': 'I agree to be contacted about my request.',
      'form.send': 'Send my request', 'form.ok': 'Thank you! Your request is on its way. I’ll reply very soon. 🎂',
      'form.sub': 'Send message',
      'con.eyebrow': 'Contact & practical info', 'con.title': 'Drop by, call, write',
      'con.lead': 'The atelier welcomes you every day. For an order, the form or a direct message is easiest.',
      'con.addr': 'Address', 'con.addr_v': '9, square François Couperin\n78330 Fontenay-le-Fleury, France',
      'con.addr_link': 'Directions', 'con.phone': 'Phone', 'con.email': 'Email',
      'con.hours_t': 'Opening hours', 'con.open_now': 'Open now',
      'con.pay': 'Accepted payments: bank transfer, cash, cheque.',
      'con.formtitle': 'A message?', 'con.subject': 'Subject', 'con.subject_ph': 'What is it about?',
      'con.findus': 'Find us',
      'days.mon': 'Monday', 'days.tue': 'Tuesday', 'days.wed': 'Wednesday', 'days.thu': 'Thursday',
      'days.fri': 'Friday', 'days.sat': 'Saturday', 'days.sun': 'Sunday', 'days.everyday': '7 days a week',
    },

    ro: {
      'nav.home': 'Acasă', 'nav.gallery': 'Galerie', 'nav.order': 'Comandă', 'nav.about': 'Despre', 'nav.contact': 'Contact',
      'nav.cta': 'Comandă un tort',
      'brand.tag': 'Cofetărie creativă',
      'hero.eyebrow': 'Cofetărie creativă · Fontenay-le-Fleury',
      'hero.title': 'Torturi<br>personalizate,<br><em>cu suflet</em>',
      'hero.lead': 'Aniversări, botezuri, nunți, baby showers… Fiecare creație este gândită pentru ocazia ta, frământată manual și decorată cu drag.',
      'hero.cta1': 'Creează-mi tortul', 'hero.cta2': 'Vezi realizările',
      'hero.badge': 'Deschis zilnic · 7 – 21',
      'marquee': 'Number cakes · Bento cakes · Torturi tematice · Cupcakes · Macarons · Torturi de nuntă · Baby shower · Botez',
      'cats.eyebrow': 'Creațiile noastre', 'cats.title': 'Pentru fiecare ocazie, o dulceață',
      'cats.lead': 'De la tortul de aniversare plin de culoare la piesa elegantă de nuntă — explorează după inspirație.',
      'cats.c1': 'Aniversări', 'cats.c1s': 'Copii & adulți',
      'cats.c2': 'Nunți', 'cats.c2s': 'Torturi de nuntă & logodnă',
      'cats.c3': 'Botezuri & baby showers', 'cats.c3s': 'Dulceața zilelor mari',
      'cats.c4': 'Torturi tematice', 'cats.c4s': 'Fotbal, desene, pop-culture',
      'cats.all': 'Vezi toată galeria',
      'feat.eyebrow': 'Preferate', 'feat.title': 'Câteva creații recente',
      'feat.lead': 'O privire în atelier. Fiecare tort este unic — și al tău va fi.',
      'how.eyebrow': 'Comandă personalizată', 'how.title': 'Cum decurge?',
      'how.lead': 'O comandă personalizată, simplă și liniștită, în patru pași.',
      'how.s1t': 'Discutăm', 'how.s1p': 'Spune-mi ocazia, data, numărul de porții și dorințele de temă și arome.',
      'how.s2t': 'Imaginez', 'how.s2p': 'Îți propun un design, arome și o ofertă potrivite proiectului tău.',
      'how.s3t': 'Rezervăm', 'how.s3p': 'Confirmăm împreună creația; un avans îți rezervă data în atelier.',
      'how.s4t': 'Ziua cea mare', 'how.s4p': 'Îți ridici tortul proaspăt din Fontenay-le-Fleury, gata să uimească.',
      'how.cta': 'Începe comanda',
      'about.eyebrow': 'Despre', 'about.title': 'Bună, eu sunt Anna',
      'about.p1': 'Pasionată de cofetărie dintotdeauna, mi-am transformat dragostea pentru dulce în meserie. În atelierul meu din Fontenay-le-Fleury creez torturi personalizate în care gustul contează la fel de mult ca decorul.',
      'about.p2': 'Fiecare comandă este o întâlnire: ascult povestea ta, tema, culorile tale, și le transform într-o piesă unică, generoasă, îngrijită până la cel mai mic detaliu.',
      'about.sig': 'Anna Lascu',
      'about.stat1': 'torturi create', 'about.stat2': 'ani de pasiune', 'about.stat3': 'la comandă',
      'tmoni.eyebrow': 'Cuvintele voastre', 'tmoni.title': 'Au sărbătorit cu un tort Anna Lascu',
      'tmoni.q1': 'Un number cake superb pentru ziua fiicei mele de 7 ani, și un gust de neuitat. Tuturor le-a plăcut!',
      'tmoni.r1': 'Aniversare copil',
      'tmoni.q2': 'Anna a înțeles exact ce ne doream pentru nunta noastră. Elegant, delicat și delicios. Mulțumim pentru tot.',
      'tmoni.r2': 'Tort de nuntă',
      'tmoni.q3': 'Un bento cake comandat în ultimul moment pentru o surpriză — promptă, drăguță și un rezultat perfect.',
      'tmoni.r3': 'Bento cake',
      'cta.title': 'Vrei un tort care îți seamănă?',
      'cta.lead': 'Spune-mi despre proiectul tău: îți răspund rapid cu o propunere delicioasă.',
      'cta.btn': 'Cere o ofertă', 'cta.or': 'sau scrie-mi pe',
      'foot.tagline': 'Cofetărie creativă & torturi la comandă în Fontenay-le-Fleury (78).',
      'foot.explore': 'Explorează', 'foot.contact': 'Contact', 'foot.hours': 'Program',
      'foot.everyday': 'În fiecare zi', 'foot.follow': 'Urmărește atelierul',
      'foot.rights': '© 2026 Anna Lascu — Cofetărie creativă. Toate drepturile rezervate.',
      'foot.legal': 'Mențiuni legale',
      'gal.eyebrow': 'Galerie', 'gal.title': 'Caietul de realizări',
      'gal.lead': 'Filtrează după ocazie sau tip. Toate fotografiile sunt exemple — tortul tău va fi făcut pentru tine.',
      'gal.all': 'Toate', 'gal.empty': 'Nicio creație în această selecție deocamdată.',
      'gal.cta': 'Te inspiră un model? Creează-l pe al tău',
      'filt.anniv': 'Aniversare', 'filt.mariage': 'Nuntă', 'filt.bapteme': 'Botez', 'filt.baby': 'Baby shower',
      'filt.number': 'Number & Litere', 'filt.bento': 'Bento cakes', 'filt.theme': 'Torturi tematice',
      'filt.cupcakes': 'Cupcakes', 'filt.macarons': 'Macarons & dulciuri',
      'ord.eyebrow': 'Comandă personalizată', 'ord.title': 'Hai să-ți creăm tortul',
      'ord.lead': 'Completează acest formular scurt. Revin rapid cu o propunere și o ofertă, fără obligații.',
      'ord.formtitle': 'Cererea ta',
      'ord.delay': 'Ideal comandă cu 5–7 zile înainte (mai devreme pentru torturi de nuntă). Pentru urgențe, sună-mă direct.',
      'form.name': 'Numele tău', 'form.name_ph': 'Prenume și nume',
      'form.email': 'E-mail', 'form.email_ph': 'tu@exemplu.com',
      'form.phone': 'Telefon', 'form.phone_ph': '+33 6 12 34 56 78',
      'form.occasion': 'Ocazie', 'form.occ_choose': 'Alege…',
      'form.occ_anniv': 'Aniversare', 'form.occ_mariage': 'Nuntă', 'form.occ_bapteme': 'Botez',
      'form.occ_baby': 'Baby shower', 'form.occ_other': 'Altele / firmă',
      'form.date': 'Data dorită', 'form.parts': 'Număr de porții', 'form.parts_ph': 'ex. 12 persoane',
      'form.type': 'Tip de creație', 'form.type_choose': 'Oricare / de stabilit',
      'form.budget': 'Buget orientativ', 'form.budget_opt': '(opțional)',
      'form.message': 'Proiectul tău', 'form.message_opt': '(temă, culori, arome, alergii…)',
      'form.message_ph': 'Descrie universul tortului: temă, culori, arome, inspirație…',
      'form.consent': 'Sunt de acord să fiu contactat(ă) despre cererea mea.',
      'form.send': 'Trimite cererea', 'form.ok': 'Mulțumesc! Cererea ta a plecat. Revin foarte curând. 🎂',
      'form.sub': 'Trimite mesajul',
      'con.eyebrow': 'Contact & informații', 'con.title': 'Vino, sună, scrie',
      'con.lead': 'Atelierul te așteaptă în fiecare zi. Pentru o comandă, cel mai simplu e formularul sau un mesaj direct.',
      'con.addr': 'Adresă', 'con.addr_v': '9, square François Couperin\n78330 Fontenay-le-Fleury, Franța',
      'con.addr_link': 'Indicații', 'con.phone': 'Telefon', 'con.email': 'E-mail',
      'con.hours_t': 'Program', 'con.open_now': 'Deschis acum',
      'con.pay': 'Plăți acceptate: transfer bancar, numerar, cec.',
      'con.formtitle': 'Un mesaj?', 'con.subject': 'Subiect', 'con.subject_ph': 'Despre ce este vorba?',
      'con.findus': 'Unde ne găsești',
      'days.mon': 'Luni', 'days.tue': 'Marți', 'days.wed': 'Miercuri', 'days.thu': 'Joi',
      'days.fri': 'Vineri', 'days.sat': 'Sâmbătă', 'days.sun': 'Duminică', 'days.everyday': '7 zile / 7',
    },
  };

  const STORE = 'al_lang';
  function getLang() {
    const saved = localStorage.getItem(STORE);
    if (saved && T[saved]) return saved;
    const nav = (navigator.language || 'fr').slice(0, 2);
    return T[nav] ? nav : 'fr';
  }
  function t(key, lang) { lang = lang || getLang(); return (T[lang] && T[lang][key]) || (T.fr[key]) || key; }

  function apply(lang) {
    lang = lang || getLang();
    document.documentElement.lang = lang;
    document.querySelectorAll('[data-i18n]').forEach(el => { el.textContent = t(el.getAttribute('data-i18n'), lang); });
    document.querySelectorAll('[data-i18n-html]').forEach(el => { el.innerHTML = t(el.getAttribute('data-i18n-html'), lang); });
    document.querySelectorAll('[data-i18n-ph]').forEach(el => { el.setAttribute('placeholder', t(el.getAttribute('data-i18n-ph'), lang)); });
    document.querySelectorAll('[data-i18n-aria]').forEach(el => { el.setAttribute('aria-label', t(el.getAttribute('data-i18n-aria'), lang)); });
    document.querySelectorAll('[data-i18n-val]').forEach(el => { el.value = t(el.getAttribute('data-i18n-val'), lang); });
    // current lang label in switcher
    document.querySelectorAll('[data-lang-current]').forEach(el => {
      const L = LANGS.find(x => x.code === lang); if (L) el.textContent = L.code.toUpperCase();
    });
    document.querySelectorAll('[data-lang-opt]').forEach(b => {
      b.setAttribute('aria-current', b.getAttribute('data-lang-opt') === lang ? 'true' : 'false');
    });
    window.dispatchEvent(new CustomEvent('langchange', { detail: { lang } }));
  }
  function setLang(lang) { if (!T[lang]) return; localStorage.setItem(STORE, lang); apply(lang); }

  // Build switcher menus from a container with [data-lang-menu]
  function buildMenus() {
    document.querySelectorAll('[data-lang-menu]').forEach(menu => {
      menu.innerHTML = LANGS.map(L =>
        `<button data-lang-opt="${L.code}" type="button"><span class="flag">${L.flag}</span>${L.label}</button>`
      ).join('');
    });
    document.querySelectorAll('[data-lang-menu-mobile]').forEach(menu => {
      menu.innerHTML = LANGS.map(L =>
        `<button data-lang-opt="${L.code}" type="button">${L.flag} ${L.code.toUpperCase()}</button>`
      ).join('');
    });
    document.addEventListener('click', e => {
      const opt = e.target.closest('[data-lang-opt]');
      if (opt) { setLang(opt.getAttribute('data-lang-opt')); document.querySelectorAll('.lang').forEach(l => l.classList.remove('open')); }
    });
  }

  window.AL_I18N = { apply, setLang, getLang, t, LANGS };
  document.addEventListener('DOMContentLoaded', () => { buildMenus(); apply(getLang()); });
})();
