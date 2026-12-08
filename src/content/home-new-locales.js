function mergeItems(sourceItems, translatedItems) {
  return sourceItems.map((item, index) => ({
    ...item,
    ...translatedItems[index],
  }));
}

export function createFrenchHome(master) {
  return {
    ...master,
    key: "fr",
    path: "/fr",
    htmlLang: "fr-FR",
    hrefLang: "fr-FR",
    ogLocale: "fr_FR",
    metadata: {
      title: "Synthèse vocale pour écouter sans effort | Text To Speech",
      description:
        "Transformez textes, documents, pages web et scans en audio naturel avec la synthèse vocale. Écoutez partout—téléchargez l’app et commencez maintenant.",
      socialDescription:
        "Transformez vos contenus écrits en audio naturel et écoutez-les partout. Téléchargez l’app Text To Speech et commencez dès aujourd’hui.",
      imageAlt:
        "Application de synthèse vocale transformant les contenus écrits en audio naturel",
    },
    socialImage: {
      eyebrow: "SYNTHÈSE VOCALE",
      headline: "Transformez chaque mot en une écoute qui compte.",
      subline: "Un audio naturel pour vos documents, pages web, notes et plus.",
      badge: "TTS",
      action: "Écoutez partout",
    },
    hero: {
      titleHighlight: "Synthèse vocale",
      titleRest: "pour lire plus facilement",
      description:
        "La synthèse vocale transforme textes, documents, pages web, contenus scannés et vidéos YouTube en audio naturel à écouter partout et à tout moment.",
      primaryCta: "Télécharger l’app",
      appAria: "Télécharger Text To Speech sur l’App Store",
      secondaryCta: "Voir le fonctionnement",
      availability:
        "Téléchargement gratuit sur l’App Store pour iPhone, iPad, Mac et Apple Vision. Des achats intégrés sont proposés.",
      imageAlt: "Aperçu de l’application de synthèse vocale",
    },
    definition: {
      eyebrow: "La synthèse vocale expliquée",
      titlePrefix: "Qu’est-ce que la",
      titleHighlight: "synthèse vocale ?",
      paragraphs: [
        "La synthèse vocale, aussi appelée TTS, est une technologie qui transforme les mots écrits en audio parlé. Une voix numérique lit le texte à haute voix afin de rendre articles, notes et autres contenus plus faciles à écouter.",
        "Notre application permet de convertir en audio du texte saisi, des documents, des pages web, des images scannées et des vidéos compatibles. Choisissez une voix naturelle, réglez une vitesse confortable et écoutez en étudiant, dans les transports, au travail ou au repos.",
      ],
    },
    steps: {
      headingPrefix: "Comment fonctionne la",
      headingHighlight: "synthèse vocale",
      headingRest: "",
      intro:
        "Transformez un contenu écrit en audio naturel en trois étapes simples : ajoutez le contenu, choisissez une voix et lancez l’écoute.",
      items: mergeItems(master.steps.items, [
        {
          id: "ajouter-le-contenu",
          title: "Ajoutez votre contenu",
          description:
            "Saisissez ou collez du texte, importez un document, scannez une image ou ajoutez un lien web ou une vidéo YouTube compatible.",
        },
        {
          id: "choisir-une-voix",
          title: "Choisissez une voix",
          description:
            "Sélectionnez une voix naturelle et ajustez la vitesse de lecture selon votre façon d’écouter.",
        },
        {
          id: "creer-et-ecouter",
          title: "Créez et écoutez",
          description:
            "Générez la voix, lancez la lecture et écoutez votre audio de synthèse vocale où et quand vous le souhaitez.",
        },
      ]),
    },
    features: {
      headingPrefix: "Fonctionnalités et avantages de la",
      headingHighlight: "synthèse vocale",
      headingRest: "",
      intro:
        "Convertissez le texte en audio selon votre contenu : faites lire un texte saisi, écoutez des documents, rendez des pages web audibles ou scannez des mots imprimés.",
      items: mergeItems(master.features.items, [
        {
          title: "Importer des documents",
          description:
            "Transformez les fichiers compatibles en audio et écoutez de longs contenus sans rester devant un écran.",
          alt: "Importer des documents pour les convertir par synthèse vocale",
        },
        {
          title: "Saisir ou coller du texte",
          description:
            "Saisissez ou collez un contenu écrit, puis créez en quelques secondes un audio clair et naturel.",
          alt: "Saisir ou coller du texte pour créer un audio naturel",
        },
        {
          title: "Liens web",
          description:
            "Ajoutez un lien web compatible et transformez des articles ou pages en audio pour une écoute pratique et mains libres.",
          alt: "Convertir des liens web compatibles en audio parlé",
        },
        {
          title: "Scanner du texte",
          description:
            "Scannez des pages imprimées ou des images, extrayez les mots et convertissez-les en voix pour mieux les écouter.",
          alt: "Scanner un texte imprimé et le convertir en voix",
        },
        {
          title: "Vidéos YouTube",
          description:
            "Convertissez les vidéos YouTube compatibles en audio et écoutez tutoriels, cours et autres contenus lorsque regarder n’est pas pratique.",
          alt: "Convertir des vidéos YouTube compatibles en audio",
        },
      ]),
    },
    audience: {
      headingPrefix: "Donnez à chaque mot l’envie d’être",
      headingHighlight: "écouté",
      headingRest: "",
      intro:
        "Découvrez comment notre outil de synthèse vocale facilite la lecture quotidienne en transformant vos contenus en audio, où que vous soyez.",
      items: mergeItems(master.audience.items, [
        {
          title: "Pour les étudiants",
          description:
            "Transformez notes de cours, manuels et supports pédagogiques en audio pour réviser et apprendre plus facilement.",
        },
        {
          title: "Pour les créateurs",
          description:
            "Convertissez scripts, idées et contenus en ligne en audio pour simplifier les voix off et soutenir vos projets créatifs.",
        },
        {
          title: "Pour les professionnels",
          description:
            "Transformez rapports, documents professionnels et articles web en audio pour rester informé pendant vos activités.",
        },
        {
          title: "Pour les lecteurs",
          description:
            "Profitez des articles, blogs et autres textes en audio pendant vos trajets, promenades, pauses ou tâches quotidiennes.",
        },
      ]),
    },
    naturalAudio: {
      headingPrefix: "Une lecture simple grâce à un audio",
      headingHighlight: "naturel",
      headingRest: "",
      intro:
        "Nous transformons les mots écrits en une voix réaliste pour que les étudiants, créateurs, professionnels et lecteurs puissent écouter partout.",
      body:
        "Fixer un écran pendant des heures ralentit et fatigue inutilement les yeux. Notre plateforme offre une façon plus calme et plus rapide de parcourir articles, notes et documents. Collez votre texte, choisissez une voix IA naturelle et écoutez à votre rythme en marchant, dans les transports ou au travail.",
      imageAlt: "Personnes écoutant un contenu audio avec des écouteurs",
      points: mergeItems(master.naturalAudio.points, [
        {
          title: "Voix naturelles",
          description: "Une intonation expressive et un rythme vraiment humain.",
        },
        {
          title: "Vitesse flexible",
          description: "Passez d’une lecture détendue à une révision rapide.",
        },
        {
          title: "Création audio instantanée",
          description: "Collez le texte, lancez la lecture ou exportez l’audio.",
        },
      ]),
    },
    testimonials: {
      headingPrefix: "Apprécié par les",
      headingHighlight: "auditeurs",
      headingRest: "au quotidien",
      intro:
        "Découvrez comment étudiants, créateurs, professionnels et lecteurs transforment chaque jour le texte en audio sans effort.",
      reviews: mergeItems(master.testimonials.reviews, [
        {
          text: "Réviser mes notes en marchant à une vitesse de 1,25× m’aide à retenir les chapitres plus vite sans m’épuiser.",
        },
        {
          text: "Écouter mes brouillons avec une voix naturelle me permet de repérer les formulations maladroites avant l’enregistrement.",
        },
        {
          text: "Pendant mes trajets, je rattrape de longs rapports sans ajouter davantage de temps passé devant un écran.",
        },
      ]),
      ratingLabel: "5 étoiles sur 5",
    },
    faq: {
      headingPrefix: "FAQ sur la",
      headingHighlight: "synthèse vocale",
      intro:
        "Trouvez des réponses rapides sur la conversion du texte en voix, les contenus compatibles, les voix naturelles et l’enregistrement de vos audios.",
      items: mergeItems(master.faq.items, [
        {
          question: "Qu’est-ce que la synthèse vocale ?",
          answer:
            "La synthèse vocale, souvent appelée TTS, transforme les mots écrits en audio parlé. Elle permet d’écouter un texte au lieu de le lire sur un écran.",
        },
        {
          question: "Comment convertir du texte en voix ?",
          answer:
            "Ajoutez du texte, un document, un lien web ou une image scannée, choisissez une voix et lancez la conversion. Votre audio est prêt en quelques secondes.",
        },
        {
          question: "Quels types de contenus puis-je utiliser ?",
          answer:
            "Vous pouvez importer des documents compatibles, coller votre texte, scanner des pages ou images et ajouter des liens web ou vidéos YouTube compatibles.",
        },
        {
          question: "Puis-je utiliser la synthèse vocale pour des documents et pages web ?",
          answer:
            "Oui. Les documents et liens web compatibles peuvent devenir des fichiers audio à écouter pendant les études, le travail, les trajets ou les activités quotidiennes.",
        },
        {
          question: "Combien de temps faut-il pour créer une voix naturelle ?",
          answer:
            "La plupart des contenus sont convertis en quelques secondes. Les fichiers plus longs peuvent demander un peu plus de temps selon leur taille.",
        },
        {
          question: "Comment enregistrer ou partager le fichier audio ?",
          answer:
            "Une fois l’audio généré, vous pouvez l’enregistrer sur votre appareil et le partager avec d’autres personnes à tout moment.",
        },
      ]),
    },
    contact: {
      heading: "Nous contacter",
      intro:
        "Nous utilisons ces informations afin de vous contacter et d’échanger au sujet de votre projet.",
      successLabel: "Message reçu",
      successTitle: "Merci de nous avoir contactés",
      successBody:
        "Votre message a bien été envoyé. Merci d’avoir contacté Text To Speech.",
      fields: {
        name: { label: "Nom complet", placeholder: "nom complet..." },
        email: { label: "E-mail", placeholder: "e-mail..." },
        phone: { label: "Numéro de téléphone", placeholder: "numéro..." },
      },
      messageLabel: "Message",
      messagePlaceholder: "votre message...",
      securityLabel: "Vérification de sécurité",
      securityHelp:
        "Saisissez le code de sécurité à 6 caractères affiché ci-dessus. Il respecte les majuscules et les minuscules.",
      captchaAlt: "Image CAPTCHA contenant un code de sécurité à six caractères",
      refreshCaptcha: "Obtenir un nouveau code de sécurité",
      codePlaceholder: "Code",
      captchaVerified: "Code de sécurité validé.",
      captchaChecking: "Vérification du code...",
      captchaLoading: "Chargement du code de sécurité...",
      captchaMismatch: "Ce code ne correspond pas. Veuillez réessayer.",
      captchaLoadError:
        "Impossible de charger le code de sécurité. Veuillez réessayer.",
      captchaVerifyError: "Impossible de vérifier le code de sécurité.",
      submit: "Envoyer le message",
      submitting: "Envoi en cours...",
      submitError: "Votre message n’a pas pu être envoyé. Veuillez réessayer.",
      loadingLabel: "Chargement du formulaire de contact",
    },
    chrome: {
      nav: {
        home: "Accueil",
        features: "Fonctionnalités",
        about: "À propos",
        discover: "Découvrir",
        blog: "Blog",
        contact: "Contact",
        getApp: "Télécharger l’app",
        appAria: "Télécharger Text To Speech sur l’App Store",
        openMenu: "Ouvrir le menu",
        closeMenu: "Fermer le menu",
        logoAlt: "Accueil de Text To Speech",
      },
      footer: {
        ctaTitle: "Commencez à écouter avec la synthèse vocale",
        ctaBody:
          "Téléchargez l’app Text To Speech pour transformer textes, documents, pages web, scans et vidéos compatibles en audio, où que vous soyez.",
        ctaButton: "Obtenir l’app Text To Speech",
        appAria: "Télécharger Text To Speech sur l’App Store",
        privacy: "Politique de confidentialité",
        terms: "Conditions générales",
        about: "À propos",
        blog: "Blog",
        contact: "Nous contacter",
        logoAlt: "Text To Speech",
        copyright:
          "© 2026 Soulmate Art. Créé avec soin par Devsrank Pvt. Ltd. Tous droits réservés",
      },
    },
  };
}

export function createRussianHome(master) {
  return {
    ...master,
    key: "ru",
    path: "/ru",
    htmlLang: "ru-RU",
    hrefLang: "ru-RU",
    ogLocale: "ru_RU",
    metadata: {
      title: "Синтез речи для комфортного прослушивания | Text To Speech",
      description:
        "Превращайте текст, документы, веб-страницы и отсканированный контент в естественный аудиоформат с помощью синтеза речи. Слушайте где угодно — скачайте приложение и начните прямо сейчас.",
      socialDescription:
        "Превращайте письменный контент в естественный аудиоформат и слушайте где угодно. Скачайте приложение Text To Speech и начните прямо сейчас.",
      imageAlt:
        "Приложение синтеза речи для преобразования текста в естественный аудиоформат",
    },
    socialImage: {
      eyebrow: "СИНТЕЗ РЕЧИ",
      headline: "Превратите каждое слово во что-то стоящее вашего внимания.",
      subline: "Естественный аудиоформат для документов, веб-страниц, заметок и многого другого.",
      badge: "TTS",
      action: "Слушайте где угодно",
    },
    hero: {
      titleHighlight: "Синтез речи",
      titleRest: "для лёгкого чтения",
      description:
        "Синтез речи превращает текст, документы, веб-страницы, отсканированный контент и видео YouTube в естественно звучащее аудио для прослушивания в любое время и в любом месте.",
      primaryCta: "Скачать приложение",
      appAria: "Скачать Text To Speech в App Store",
      secondaryCta: "Посмотреть, как это работает",
      availability:
        "Бесплатно в App Store для iPhone, iPad, Mac и Apple Vision. Доступны встроенные покупки.",
      imageAlt: "Предпросмотр приложения синтеза речи",
    },
    definition: {
      eyebrow: "Синтез речи простыми словами",
      titlePrefix: "Что такое",
      titleHighlight: "синтез речи?",
      paragraphs: [
        "Синтез речи, или технология TTS, преобразует написанные слова в озвученный аудиоформат. Цифровой голос читает текст вслух, поэтому статьи, заметки и другой письменный контент легче слушать.",
        "Наше приложение преобразует набранный текст, документы, веб-страницы, отсканированные изображения и поддерживаемые видео в аудио. Выберите естественный голос, задайте комфортную скорость и слушайте во время учёбы, поездок, работы или отдыха.",
      ],
    },
    steps: {
      headingPrefix: "Как работает",
      headingHighlight: "синтез речи",
      headingRest: "",
      intro:
        "Превратите письменный контент в естественно звучащее аудио за три простых шага: добавьте контент, выберите голос и начните прослушивание.",
      items: mergeItems(master.steps.items, [
        {
          id: "dobavit-kontent",
          title: "Добавьте контент",
          description:
            "Введите или вставьте текст, загрузите документ, отсканируйте изображение или добавьте поддерживаемую ссылку или видео YouTube.",
        },
        {
          id: "vybrat-golos",
          title: "Выберите голос",
          description:
            "Выберите естественно звучащий голос и настройте скорость воспроизведения так, как вам удобнее слушать.",
        },
        {
          id: "sozdat-i-proslushat",
          title: "Создайте и прослушайте",
          description:
            "Создайте озвучку, нажмите воспроизведение и слушайте аудио синтеза речи в удобное время и в любом месте.",
        },
      ]),
    },
    features: {
      headingPrefix: "Возможности и преимущества",
      headingHighlight: "синтеза речи",
      headingRest: "",
      intro:
        "Преобразуйте текст в аудио в удобном для контента формате: озвучивайте набранный текст, слушайте документы, превращайте веб-страницы в аудио или считывайте печатные слова.",
      items: mergeItems(master.features.items, [
        {
          title: "Загрузка документов",
          description:
            "Превращайте поддерживаемые файлы в аудио и слушайте объёмные материалы, не глядя в экран.",
          alt: "Загрузить документы для преобразования в аудио",
        },
        {
          title: "Ввод или вставка текста",
          description:
            "Введите или вставьте текст и за считанные секунды создайте ясное, естественное аудио.",
          alt: "Ввести или вставить текст для создания естественного аудио",
        },
        {
          title: "Веб-ссылки",
          description:
            "Добавьте поддерживаемую ссылку и превращайте статьи или страницы в удобное аудио для прослушивания без рук.",
          alt: "Преобразовать поддерживаемые веб-ссылки в озвученный аудиоформат",
        },
        {
          title: "Сканирование текста",
          description:
            "Сканируйте печатные страницы или изображения, извлекайте текст и превращайте его в речь для удобного прослушивания.",
          alt: "Сканировать печатный текст и преобразовать его в речь",
        },
        {
          title: "Видео YouTube",
          description:
            "Превращайте поддерживаемые видео YouTube в аудио и слушайте уроки и руководства, когда просмотр неудобен.",
          alt: "Преобразовать поддерживаемые видео YouTube в аудио",
        },
      ]),
    },
    audience: {
      headingPrefix: "Сделайте каждое слово",
      headingHighlight: "интересным",
      headingRest: "на слух",
      intro:
        "Узнайте, как синтез речи упрощает повседневное чтение, превращая контент в аудио, где бы вы ни находились.",
      items: mergeItems(master.audience.items, [
        {
          title: "Для студентов",
          description:
            "Преобразуйте конспекты, учебники и учебные материалы в аудио для более удобного повторения и обучения.",
        },
        {
          title: "Для авторов",
          description:
            "Превращайте сценарии, идеи и онлайн-контент в аудио для озвучивания проектов и творческой работы.",
        },
        {
          title: "Для специалистов",
          description:
            "Преобразуйте отчёты, деловые документы и веб-статьи в аудио, чтобы получать информацию по ходу дел.",
        },
        {
          title: "Для читателей",
          description:
            "Слушайте статьи, блоги и письменный контент в дороге, на прогулке или во время отдыха.",
        },
      ]),
    },
    naturalAudio: {
      headingPrefix: "Простое чтение с",
      headingHighlight: "естественным",
      headingRest: "аудио",
      intro:
        "Мы превращаем написанные слова в естественно звучащую речь, чтобы студенты, авторы, специалисты и читатели могли слушать где угодно.",
      body:
        "Долгое смотрение на экран мешает и вызывает усталость глаз. Наш сервис предлагает более спокойный и быстрый способ воспринимать статьи, конспекты и документы. Вставьте текст, выберите естественный голос ИИ и слушайте в удобном темпе на прогулке, в дороге или на работе.",
      imageAlt: "Люди слушают аудио в наушниках",
      points: mergeItems(master.naturalAudio.points, [
        {
          title: "Естественные голоса",
          description: "Выразительная интонация и темп с человеческим звучанием.",
        },
        {
          title: "Гибкая скорость",
          description: "Настройте темп от спокойного чтения до быстрого повторения.",
        },
        {
          title: "Мгновенное создание аудио",
          description: "Вставьте текст, запустите воспроизведение или экспортируйте аудио.",
        },
      ]),
    },
    testimonials: {
      headingPrefix: "Любимое приложение",
      headingHighlight: "ежедневных",
      headingRest: "слушателей",
      intro:
        "Узнайте, как студенты, авторы, специалисты и читатели каждый день легко превращают текст в аудио.",
      reviews: mergeItems(master.testimonials.reviews, [
        {
          text: "Повторение конспектов со скоростью 1,25× на прогулке помогает быстрее запоминать главы и не уставать.",
        },
        {
          text: "Прослушивание черновиков сценария естественным голосом помогает заметить неловкие формулировки до записи.",
        },
        {
          text: "По дороге я успеваю прослушать длинные отчёты, не добавляя лишнего времени перед экраном.",
        },
      ]),
      ratingLabel: "5 из 5 звёзд",
    },
    faq: {
      headingPrefix: "Частые вопросы о",
      headingHighlight: "синтезе речи",
      intro:
        "Найдите ответы о преобразовании текста в речь, поддерживаемом контенте, естественных голосах и сохранении аудио.",
      items: mergeItems(master.faq.items, [
        {
          question: "Что такое синтез речи?",
          answer:
            "Синтез речи, часто называемый TTS, преобразует написанные слова в озвученный аудиоформат. Он позволяет слушать текст вместо чтения с экрана.",
        },
        {
          question: "Как преобразовать текст в речь?",
          answer:
            "Добавьте текст, документ, веб-ссылку или отсканированное изображение, выберите голос и нажмите «Преобразовать». Аудио будет готово через несколько секунд.",
        },
        {
          question: "Какие форматы контента поддерживаются?",
          answer:
            "Можно загрузить поддерживаемые документы, вставить собственный текст, отсканировать печатные страницы или изображения и добавить поддерживаемые ссылки и видео YouTube.",
        },
        {
          question: "Можно ли использовать синтез речи для документов и веб-страниц?",
          answer:
            "Да. Поддерживаемые документы и веб-ссылки позволяют превратить объёмный текст в аудио для учёбы, работы, поездок или повседневного прослушивания.",
        },
        {
          question: "Как быстро создаётся естественная речь?",
          answer:
            "Большинство материалов преобразуются в аудио за несколько секунд. Для более длинных файлов может потребоваться немного больше времени.",
        },
        {
          question: "Как сохранить или отправить аудио?",
          answer:
            "После создания аудио его можно сохранить на устройстве и в любое время отправить другим пользователям.",
        },
      ]),
    },
    contact: {
      heading: "Связаться с нами",
      intro:
        "Мы используем предоставленные данные, чтобы связаться с вами и обсудить ваш проект.",
      successLabel: "Сообщение получено",
      successTitle: "Спасибо за обращение",
      successBody:
        "Ваше сообщение успешно отправлено. Спасибо, что связались с Text To Speech.",
      fields: {
        name: { label: "Полное имя", placeholder: "полное имя..." },
        email: { label: "Электронная почта", placeholder: "электронная почта..." },
        phone: { label: "Номер телефона", placeholder: "номер телефона..." },
      },
      messageLabel: "Сообщение",
      messagePlaceholder: "сообщение...",
      securityLabel: "Проверка безопасности",
      securityHelp:
        "Введите шестизначный код безопасности, показанный выше. Код учитывает регистр.",
      captchaAlt: "Изображение CAPTCHA с шестизначным кодом безопасности",
      refreshCaptcha: "Получить новый код безопасности",
      codePlaceholder: "Код",
      captchaVerified: "Код безопасности подтвержден.",
      captchaChecking: "Проверка кода...",
      captchaLoading: "Загрузка кода безопасности...",
      captchaMismatch: "Код не совпадает. Попробуйте ещё раз.",
      captchaLoadError:
        "Не удалось загрузить код безопасности. Попробуйте ещё раз.",
      captchaVerifyError: "Не удалось проверить код безопасности.",
      submit: "Отправить сообщение",
      submitting: "Отправка...",
      submitError: "Не удалось отправить сообщение. Попробуйте ещё раз.",
      loadingLabel: "Форма обратной связи загружается",
    },
    chrome: {
      nav: {
        home: "Главная",
        features: "Возможности",
        about: "О нас",
        discover: "Узнать больше",
        blog: "Блог",
        contact: "Контакты",
        getApp: "Скачать приложение",
        appAria: "Скачать Text To Speech в App Store",
        openMenu: "Открыть меню",
        closeMenu: "Закрыть меню",
        logoAlt: "Главная Text To Speech",
      },
      footer: {
        ctaTitle: "Начните слушать с помощью синтеза речи",
        ctaBody:
          "Скачайте приложение Text To Speech, чтобы превращать текст, документы, веб-страницы, отсканированный контент и поддерживаемые видео в аудио где угодно.",
        ctaButton: "Скачать приложение Text To Speech",
        appAria: "Скачать Text To Speech в App Store",
        privacy: "Политика конфиденциальности",
        terms: "Условия использования",
        about: "О нас",
        blog: "Блог",
        contact: "Связаться с нами",
        logoAlt: "Text To Speech",
        copyright:
          "© 2026 Soulmate Art. Разработано с любовью Devsrank Pvt. Ltd. Все права защищены",
      },
    },
  };
}

export function createChineseHome(master) {
  return {
    ...master,
    key: "cn",
    path: "/cn",
    htmlLang: "zh-CN",
    hrefLang: "zh-CN",
    ogLocale: "zh_CN",
    metadata: {
      title: "轻松聆听的文字转语音 | Text To Speech",
      description:
        "使用文字转语音将文本、文档、网页和扫描内容转换为自然音频，随时随地聆听，立即下载应用开始使用。",
      socialDescription:
        "将书面内容转换为自然音频，随时随地轻松聆听。立即下载 Text To Speech 应用并开始使用。",
      imageAlt: "将书面内容转换为自然音频的 Text To Speech 应用",
    },
    socialImage: {
      eyebrow: "文字转语音",
      headline: "让每一个字都值得聆听。",
      subline: "为文档、网页、笔记及更多内容提供自然音频。",
      badge: "TTS",
      action: "随时随地聆听",
    },
    hero: {
      titleHighlight: "文字转语音",
      titleRest: "让阅读更轻松",
      description:
        "文字转语音可将文本、文档、网页、扫描内容和 YouTube 视频转换为自然流畅的音频，方便您随时随地聆听。",
      primaryCta: "获取应用",
      appAria: "在 App Store 下载 Text To Speech",
      secondaryCta: "查看使用方法",
      availability:
        "可在 iPhone、iPad、Mac 和 Apple Vision 的 App Store 免费下载，并提供应用内购买。",
      imageAlt: "文字转语音应用预览",
    },
    definition: {
      eyebrow: "文字转语音简介",
      titlePrefix: "什么是",
      titleHighlight: "文字转语音？",
      paragraphs: [
        "文字转语音（Text to Speech，简称 TTS）是一项将书面文字转换为口语音频的技术。数字语音可朗读文本，让文章、笔记和其他书面内容更容易聆听。",
        "我们的文字转语音应用可将键入文本、文档、网页、扫描图片和受支持的视频转换为音频。选择自然的声音，调整舒适的语速，在学习、通勤、工作或休息时聆听。",
      ],
    },
    steps: {
      headingPrefix: "文字转语音",
      headingHighlight: "使用方法",
      headingRest: "",
      intro:
        "只需三个简单步骤，即可将书面内容转换为自然流畅的音频：添加内容、选择声音并开始聆听。",
      items: mergeItems(master.steps.items, [
        {
          id: "tianjia-neirong",
          title: "添加内容",
          description:
            "输入或粘贴文本、上传文档、扫描图片，或添加受支持的网页链接或 YouTube 视频。",
        },
        {
          id: "xuanzhe-shengyin",
          title: "选择声音",
          description:
            "选择自然流畅的声音，并根据您的聆听习惯调整播放速度。",
        },
        {
          id: "shengcheng-bing-ting",
          title: "生成并聆听",
          description:
            "生成语音、点击播放，即可随时随地聆听文字转语音音频。",
        },
      ]),
    },
    features: {
      headingPrefix: "文字转语音",
      headingHighlight: "功能",
      headingRest: "与优势",
      intro:
        "根据您的内容选择合适的方式将文本转换为音频：朗读输入文本、聆听文档、将网页转为音频或扫描印刷文字。",
      items: mergeItems(master.features.items, [
        {
          title: "上传文档",
          description:
            "将受支持的文件转换为文档语音音频，无需一直盯着屏幕即可聆听长篇内容。",
          alt: "上传文档进行文字转语音转换",
        },
        {
          title: "输入或粘贴文本",
          description:
            "输入或粘贴书面内容，只需几秒钟即可创建清晰自然的音频。",
          alt: "输入或粘贴文本以创建自然音频",
        },
        {
          title: "网页链接",
          description:
            "添加受支持的网页链接，将在线文章或页面转换为方便解放双手的音频。",
          alt: "将受支持的网页链接转换为口语音频",
        },
        {
          title: "扫描文本",
          description:
            "扫描印刷页面或图片，提取文字并转换为语音，方便聆听。",
          alt: "扫描印刷文本并转换为语音",
        },
        {
          title: "YouTube 视频",
          description:
            "将受支持的 YouTube 视频转换为音频，在不方便观看时聆听教程、课程和其他内容。",
          alt: "将受支持的 YouTube 视频转换为音频",
        },
      ]),
    },
    audience: {
      headingPrefix: "让每一个字都",
      headingHighlight: "值得",
      headingRest: "聆听",
      intro:
        "了解我们的文字转语音工具如何将您的内容转换为音频，让日常阅读更轻松。",
      items: mergeItems(master.audience.items, [
        {
          title: "面向学生",
          description:
            "将学习笔记、教材和学习资料转换为音频，更轻松地复习和学习。",
        },
        {
          title: "面向创作者",
          description:
            "将脚本、创意和在线内容转换为音频，简化配音并支持创作项目。",
        },
        {
          title: "面向专业人士",
          description:
            "将报告、商务文档和网页文章转换为音频，在处理日常事务时继续获取信息。",
        },
        {
          title: "面向读者",
          description:
            "在通勤、散步、休息或完成日常活动时，以音频形式享受文章、博客和书面内容。",
        },
      ]),
    },
    naturalAudio: {
      headingPrefix: "通过",
      headingHighlight: "自然",
      headingRest: "音频轻松阅读",
      intro:
        "我们将书面文字转换为栩栩如生、听起来自然的语音，让学生、创作者、专业人士和读者随时随地聆听。",
      body:
        "长时间盯着屏幕会影响效率并造成不必要的眼睛疲劳。我们打造的文字转语音平台提供更轻松、更快速的方式来处理文章、学习笔记和文档。粘贴文本、选择自然的 AI 声音，在步行、通勤或工作时按自己的节奏聆听。",
      imageAlt: "戴着耳机聆听音频的人",
      points: mergeItems(master.naturalAudio.points, [
        {
          title: "自然声音",
          description: "富有表现力的语调和节奏，听起来更加真实自然。",
        },
        {
          title: "灵活的速度控制",
          description: "从轻松阅读调整到快速复习。",
        },
        {
          title: "即时音频流程",
          description: "粘贴文本、点击播放或在几秒钟内导出清晰音频。",
        },
      ]),
    },
    testimonials: {
      headingPrefix: "深受",
      headingHighlight: "日常听众",
      headingRest: "喜爱",
      intro:
        "了解学生、创作者、专业人士和读者每天如何轻松地将文本转换为音频。",
      reviews: mergeItems(master.testimonials.reviews, [
        {
          text: "边走路边以 1.25 倍速度复习笔记，能更快记住章节，又不会感到疲惫。",
        },
        {
          text: "用自然声音聆听我的稿件草稿，能在录制前发现生硬的表述。",
        },
        {
          text: "通勤时我可以听完长篇报告，无需额外增加面对屏幕的时间。",
        },
      ]),
      ratingLabel: "满分 5 星",
    },
    faq: {
      headingPrefix: "文字转语音",
      headingHighlight: "常见问题",
      intro:
        "快速了解文本转语音、支持的内容、自然语音以及保存生成音频的方法。",
      items: mergeItems(master.faq.items, [
        {
          question: "什么是文字转语音？",
          answer:
            "文字转语音（通常称为 TTS）是一项将书面文字转换为口语音频的技术，让您无需盯着屏幕阅读即可聆听文本。",
        },
        {
          question: "如何将文本转换为语音？",
          answer:
            "添加文本、文档、网页链接或扫描图片，选择声音并点击转换。音频将在几秒内生成。",
        },
        {
          question: "可以使用哪些类型的内容？",
          answer:
            "您可以上传受支持的文档、粘贴自己的文本、扫描印刷页面或图片，并添加受支持的网页链接和 YouTube 视频。",
        },
        {
          question: "可以将文字转语音用于文档和网页吗？",
          answer:
            "可以。受支持的文档和网页链接可将较长的书面内容转换为音频，方便学习、工作、通勤或日常聆听。",
        },
        {
          question: "生成自然语音需要多长时间？",
          answer:
            "大多数内容可在几秒内转换为音频。较长的文件可能需要更长时间，具体取决于其长度。",
        },
        {
          question: "如何保存或分享音频？",
          answer:
            "音频生成后，可将其保存到您的设备，并随时分享给其他人。",
        },
      ]),
    },
    contact: {
      heading: "联系我们",
      intro:
        "我们将处理您提供的信息，以便与您取得联系并讨论您的项目。",
      successLabel: "消息已收到",
      successTitle: "感谢您的留言",
      successBody:
        "您的消息已成功发送，感谢您联系 Text To Speech。",
      fields: {
        name: { label: "姓名", placeholder: "姓名..." },
        email: { label: "电子邮箱", placeholder: "电子邮箱..." },
        phone: { label: "电话号码", placeholder: "电话号码..." },
      },
      messageLabel: "消息",
      messagePlaceholder: "消息...",
      securityLabel: "安全验证",
      securityHelp: "请输入上方显示的六位安全码。安全码区分大小写。",
      captchaAlt: "包含六位安全码的验证码图片",
      refreshCaptcha: "获取新安全码",
      codePlaceholder: "安全码",
      captchaVerified: "安全码验证成功。",
      captchaChecking: "正在检查安全码...",
      captchaLoading: "正在加载安全码...",
      captchaMismatch: "安全码不匹配，请重试。",
      captchaLoadError: "无法加载安全码，请重试。",
      captchaVerifyError: "无法验证安全码。",
      submit: "发送消息",
      submitting: "正在发送...",
      submitError: "消息无法发送，请重试。",
      loadingLabel: "联系表单加载中",
    },
    chrome: {
      nav: {
        home: "首页",
        features: "功能",
        about: "关于",
        discover: "了解更多",
        blog: "博客",
        contact: "联系",
        getApp: "获取应用",
        appAria: "在 App Store 下载 Text To Speech",
        openMenu: "打开菜单",
        closeMenu: "关闭菜单",
        logoAlt: "Text To Speech 首页",
      },
      footer: {
        ctaTitle: "开始使用文字转语音聆听",
        ctaBody:
          "下载 Text To Speech 应用，将文本、文档、网页、扫描内容和受支持的视频转换为音频，随时随地聆听。",
        ctaButton: "获取 Text To Speech 应用",
        appAria: "在 App Store 下载 Text To Speech",
        privacy: "隐私政策",
        terms: "条款与条件",
        about: "关于我们",
        blog: "博客",
        contact: "联系我们",
        logoAlt: "Text To Speech",
        copyright:
          "© 2026 Soulmate Art。由 Devsrank Pvt. Ltd. 用心打造。保留所有权利",
      },
    },
  };
}

export function createBrazilianPortugueseHome(master) {
  return {
    ...master,
    key: "br",
    path: "/br",
    htmlLang: "pt-BR",
    hrefLang: "pt-BR",
    ogLocale: "pt_BR",
    metadata: {
      title: "Text-to-Speech para ouvir com facilidade | Text To Speech",
      description:
        "Transforme textos, documentos, páginas da web e conteúdo escaneado em áudio natural com Text-to-Speech. Ouça em qualquer lugar—baixe o app e comece hoje.",
      socialDescription:
        "Transforme conteúdo escrito em áudio natural e ouça com facilidade em qualquer lugar. Baixe o app Text To Speech e comece hoje.",
      imageAlt:
        "App Text To Speech que transforma conteúdo escrito em áudio natural",
    },
    socialImage: {
      eyebrow: "TEXT-TO-SPEECH",
      headline: "Transforme cada palavra em algo que vale a pena ouvir.",
      subline: "Áudio natural para documentos, páginas da web, notas e muito mais.",
      badge: "TTS",
      action: "Ouça em qualquer lugar",
    },
    hero: {
      titleHighlight: "Text-to-Speech",
      titleRest: "que facilita a leitura",
      description:
        "O text-to-speech transforma textos, documentos, páginas da web, conteúdo escaneado e vídeos do YouTube em áudio natural que você pode ouvir a qualquer hora e em qualquer lugar.",
      primaryCta: "Baixar o app",
      appAria: "Baixar Text To Speech na App Store",
      secondaryCta: "Ver como funciona",
      availability:
        "Gratuito na App Store para iPhone, iPad, Mac e Apple Vision. Compras no app estão disponíveis.",
      imageAlt: "Prévia do app Text-to-Speech",
    },
    definition: {
      eyebrow: "Text-to-Speech explicado",
      titlePrefix: "O que é",
      titleHighlight: "Text-to-Speech?",
      paragraphs: [
        "Text-to-Speech, também conhecido como TTS, é uma tecnologia que transforma palavras escritas em áudio falado. Uma voz digital lê o texto em voz alta, tornando artigos, notas e outros conteúdos escritos mais fáceis de ouvir.",
        "Nosso app de text-to-speech converte palavras digitadas, documentos, páginas da web, imagens escaneadas e vídeos compatíveis em áudio. Escolha uma voz natural, ajuste uma velocidade confortável e ouça enquanto estuda, viaja, trabalha ou relaxa.",
      ],
    },
    steps: {
      headingPrefix: "Como funciona o",
      headingHighlight: "Text-to-Speech",
      headingRest: "",
      intro:
        "Transforme conteúdo escrito em áudio natural em três passos simples: adicione o conteúdo, escolha uma voz e comece a ouvir.",
      items: mergeItems(master.steps.items, [
        {
          id: "adicionar-conteudo",
          title: "Adicione seu conteúdo",
          description:
            "Digite ou cole texto, envie um documento, escaneie uma imagem ou adicione um link compatível ou vídeo do YouTube.",
        },
        {
          id: "escolher-sua-voz",
          title: "Escolha sua voz",
          description:
            "Selecione uma voz natural e ajuste a velocidade de reprodução da forma que preferir ouvir.",
        },
        {
          id: "gerar-e-ouvir",
          title: "Gerar e ouvir",
          description:
            "Gere a fala, aperte play e ouça seu áudio de text-to-speech quando e onde quiser.",
        },
      ]),
    },
    features: {
      headingPrefix: "Recursos e benefícios do",
      headingHighlight: "Text-to-Speech",
      headingRest: "",
      intro:
        "Converta texto em áudio da maneira ideal para seu conteúdo: leia texto digitado, ouça documentos, transforme páginas da web em áudio ou escaneie palavras impressas.",
      items: mergeItems(master.features.items, [
        { title: "Enviar documentos", description: "Transforme arquivos compatíveis em áudio e ouça conteúdos longos sem ficar olhando para a tela.", alt: "Enviar documentos para conversão em text-to-speech" },
        { title: "Digitar ou colar texto", description: "Digite ou cole conteúdo escrito e crie áudio natural e claro em segundos.", alt: "Digitar ou colar texto para criar áudio natural" },
        { title: "Links da web", description: "Adicione um link compatível e transforme artigos ou páginas em áudio para ouvir sem usar as mãos.", alt: "Converter links compatíveis da web em áudio falado" },
        { title: "Escanear texto", description: "Escaneie páginas ou imagens impressas, extraia palavras e converta-as em voz.", alt: "Escanear texto impresso e converter em voz" },
        { title: "Vídeos do YouTube", description: "Converta vídeos compatíveis do YouTube em áudio e ouça tutoriais, aulas e mais.", alt: "Converter vídeos compatíveis do YouTube em áudio" },
      ]),
    },
    audience: {
      headingPrefix: "Faça cada palavra valer",
      headingHighlight: "a pena ouvir",
      headingRest: "",
      intro:
        "Descubra como nosso text-to-speech facilita a leitura diária, transformando seu conteúdo em áudio onde quer que você esteja.",
      items: mergeItems(master.audience.items, [
        { title: "Para estudantes", description: "Transforme notas de estudo, livros didáticos e materiais de aprendizagem em áudio para revisar e aprender." },
        { title: "Para criadores", description: "Converta roteiros, ideias e conteúdo online em áudio para simplificar narrações e apoiar projetos criativos." },
        { title: "Para profissionais", description: "Transforme relatórios, documentos comerciais e artigos em áudio para se manter informado nas tarefas diárias." },
        { title: "Para leitores", description: "Ouça artigos, blogs e conteúdo escrito durante viagens, caminhadas, momentos de descanso ou tarefas do dia." },
      ]),
    },
    naturalAudio: {
      headingPrefix: "Leitura simples com",
      headingHighlight: "áudio natural",
      headingRest: "",
      intro:
        "Transformamos palavras escritas em fala realista e natural para que estudantes, criadores, profissionais e leitores possam ouvir em qualquer lugar.",
      body:
        "Ficar horas olhando para telas atrasa suas tarefas e causa cansaço visual desnecessário. Criamos uma plataforma de text-to-speech mais calma e rápida para consumir artigos, notas de estudo e documentos. Cole seu texto, escolha uma voz natural de IA e ouça no seu ritmo enquanto caminha, viaja ou trabalha.",
      imageAlt: "Pessoas ouvindo áudio com fones de ouvido",
      points: mergeItems(master.naturalAudio.points, [
        { title: "Vozes naturais", description: "Tom expressivo e ritmo que parecem genuinamente humanos." },
        { title: "Velocidade flexível", description: "Ajuste de leitura relaxada até revisão rápida." },
        { title: "Fluxo de áudio instantâneo", description: "Cole o texto, aperte play ou exporte áudio em segundos." },
      ]),
    },
    testimonials: {
      headingPrefix: "Adorado por",
      headingHighlight: "ouvintes",
      headingRest: "todos os dias",
      intro:
        "Veja como estudantes, criadores, profissionais e leitores transformam texto em áudio sem esforço todos os dias.",
      reviews: mergeItems(master.testimonials.reviews, [
        { text: "Revisar minhas notas a 1,25x enquanto caminho me ajuda a lembrar dos capítulos sem cansar." },
        { text: "Ouvir meus roteiros com uma voz natural ajuda a identificar frases ruins antes da gravação." },
        { text: "Eu acompanho relatórios longos no trajeto sem adicionar mais tempo olhando para telas." },
      ]),
      ratingLabel: "5 de 5 estrelas",
    },
    faq: {
      headingPrefix: "Perguntas frequentes sobre",
      headingHighlight: "Text-to-Speech",
      intro:
        "Encontre respostas rápidas sobre conversão de texto em voz, conteúdo compatível, fala natural e salvamento de áudio.",
      items: mergeItems(master.faq.items, [
        { question: "O que é text-to-speech?", answer: "Text-to-Speech, muitas vezes chamado de TTS, transforma palavras escritas em áudio falado. Permite ouvir textos em vez de lê-los na tela." },
        { question: "Como converter texto em voz?", answer: "Adicione seu texto, documento, link da web ou imagem escaneada, escolha sua voz e toque em converter. Seu áudio fica pronto em segundos." },
        { question: "Quais tipos de conteúdo posso usar?", answer: "Você pode enviar documentos compatíveis, colar seu texto, escanear páginas ou imagens e adicionar links da web e vídeos do YouTube compatíveis." },
        { question: "Posso usar text-to-speech em documentos e páginas da web?", answer: "Sim. Documentos e links compatíveis podem transformar conteúdo escrito longo em áudio para estudo, trabalho, viagens ou uso diário." },
        { question: "Quanto tempo leva para gerar voz natural?", answer: "A maioria dos conteúdos é convertida em áudio em segundos. Arquivos maiores podem levar um pouco mais, dependendo do tamanho." },
        { question: "Como salvar ou compartilhar o áudio?", answer: "Depois de gerar o áudio, você pode salvá-lo no dispositivo e compartilhá-lo com outras pessoas quando quiser." },
      ]),
    },
    contact: {
      heading: "Fale conosco",
      intro: "Processamos suas informações para entrar em contato e conversar sobre seu projeto.",
      successLabel: "Mensagem recebida",
      successTitle: "Obrigado por entrar em contato",
      successBody: "Sua mensagem foi enviada com sucesso. Agradecemos seu contato com o Text To Speech.",
      fields: {
        name: { label: "Nome completo", placeholder: "nome completo..." },
        email: { label: "E-mail", placeholder: "e-mail..." },
        phone: { label: "Telefone", placeholder: "número de telefone..." },
      },
      messageLabel: "Mensagem",
      messagePlaceholder: "mensagem...",
      securityLabel: "Verificação de segurança",
      securityHelp: "Digite o código de segurança de 6 caracteres mostrado acima. O código diferencia maiúsculas de minúsculas.",
      captchaAlt: "Imagem CAPTCHA com um código de segurança de seis caracteres",
      refreshCaptcha: "Gerar novo código de segurança",
      codePlaceholder: "Código",
      captchaVerified: "Código de segurança confirmado.",
      captchaChecking: "Verificando código...",
      captchaLoading: "Carregando código de segurança...",
      captchaMismatch: "O código não corresponde. Tente novamente.",
      captchaLoadError: "Não foi possível carregar o código de segurança. Tente novamente.",
      captchaVerifyError: "Não foi possível verificar o código de segurança.",
      submit: "Enviar mensagem",
      submitting: "Enviando...",
      submitError: "Sua mensagem não pôde ser enviada. Tente novamente.",
      loadingLabel: "Carregando formulário de contato",
    },
    chrome: {
      nav: { home: "Início", features: "Recursos", about: "Sobre", discover: "Descobrir", blog: "Blog", contact: "Contato", getApp: "Baixar o app", appAria: "Baixar Text To Speech na App Store", openMenu: "Abrir menu", closeMenu: "Fechar menu", logoAlt: "Início do Text To Speech" },
      footer: { ctaTitle: "Comece a ouvir com Text-to-Speech", ctaBody: "Baixe o app Text To Speech para transformar textos, documentos, páginas da web, conteúdo escaneado e vídeos compatíveis em áudio onde estiver.", ctaButton: "Baixar o app Text To Speech", appAria: "Baixar Text To Speech na App Store", privacy: "Política de Privacidade", terms: "Termos e Condições", about: "Sobre nós", blog: "Blogs", contact: "Fale conosco", logoAlt: "Text To Speech", copyright: "© 2026 Soulmate Art. Criado com carinho pela Devsrank Pvt. Ltd. Todos os direitos reservados" },
    },
  };
}

export function createJapaneseHome(master) {
  return {
    ...master,
    key: "jp",
    path: "/jp",
    htmlLang: "ja-JP",
    hrefLang: "ja-JP",
    ogLocale: "ja_JP",
    metadata: {
      title: "簡単に聞けるテキスト読み上げ | Text To Speech",
      description:
        "テキスト、文書、Webページ、スキャンしたコンテンツをテキスト読み上げで自然な音声に変換。いつでもどこでも聞けます。アプリをダウンロードして今すぐ始めましょう。",
      socialDescription:
        "書かれたコンテンツを自然な音声に変換し、いつでもどこでも簡単に聞けます。Text To Speechアプリをダウンロードして今すぐ始めましょう。",
      imageAlt: "書かれたコンテンツを自然な音声に変換するText To Speechアプリ",
    },
    socialImage: {
      eyebrow: "テキスト読み上げ",
      headline: "すべての言葉を、聞く価値のあるものに。",
      subline: "文書、Webページ、メモなどに自然な音声を。",
      badge: "TTS",
      action: "いつでもどこでも聞く",
    },
    hero: {
      titleHighlight: "テキスト読み上げ",
      titleRest: "で読書をもっと簡単に",
      description:
        "テキスト読み上げは、テキスト、文書、Webページ、スキャンしたコンテンツ、YouTube動画を自然な音声に変換し、いつでもどこでも聞けます。",
      primaryCta: "アプリを入手",
      appAria: "App StoreでText To Speechをダウンロード",
      secondaryCta: "使い方を見る",
      availability:
        "iPhone、iPad、Mac、Apple Vision向けにApp Storeで無料ダウンロードできます。アプリ内課金があります。",
      imageAlt: "テキスト読み上げアプリのプレビュー",
    },
    definition: {
      eyebrow: "テキスト読み上げについて",
      titlePrefix: "テキスト読み上げとは",
      titleHighlight: "何ですか？",
      paragraphs: [
        "テキスト読み上げ（TTS）は、書かれた言葉を話す音声に変換する技術です。デジタル音声がテキストを読み上げ、記事、メモなどの書面コンテンツを聞きやすくします。",
        "当社のテキスト読み上げアプリでは、入力した文字、文書、Webページ、スキャン画像、対応動画を音声に変換できます。自然な声を選び、快適な速度を設定して、学習中、移動中、仕事中、休憩中に聞けます。",
      ],
    },
    steps: {
      headingPrefix: "テキスト読み上げ",
      headingHighlight: "の使い方",
      headingRest: "",
      intro:
        "コンテンツを追加し、声を選び、再生を開始するだけで、書面コンテンツを自然な音声に変換できます。",
      items: mergeItems(master.steps.items, [
        { id: "kontentsu-o-tsuika", title: "コンテンツを追加", description: "テキストを入力または貼り付け、文書をアップロード、画像をスキャン、または対応するWebリンクやYouTube動画を追加します。" },
        { id: "koe-o-sentaku", title: "声を選ぶ", description: "自然な声を選び、自分に合った再生速度に調整します。" },
        { id: "seisei-to-saisei", title: "生成して再生", description: "音声を生成し再生ボタンを押すと、テキスト読み上げ音声をいつでもどこでも聞けます。" },
      ]),
    },
    features: {
      headingPrefix: "テキスト読み上げ",
      headingHighlight: "の機能",
      headingRest: "とメリット",
      intro:
        "コンテンツに合わせてテキストを音声に変換できます。入力したテキストの読み上げ、文書の再生、Webページの音声化、印刷された文字のスキャンが可能です。",
      items: mergeItems(master.features.items, [
        { title: "文書をアップロード", description: "対応ファイルを音声に変換し、画面を見続けずに長いコンテンツを聞けます。", alt: "テキスト読み上げ用に文書をアップロード" },
        { title: "テキストを入力・貼り付け", description: "書面コンテンツを入力または貼り付け、数秒で明瞭な自然な音声を作成します。", alt: "テキストを入力または貼り付けて自然な音声を作成" },
        { title: "Webリンク", description: "対応するWebリンクを追加し、記事やページを便利なハンズフリー音声に変換します。", alt: "対応するWebリンクを音声に変換" },
        { title: "テキストをスキャン", description: "印刷されたページや画像をスキャンし、文字を抽出して読み上げ音声に変換します。", alt: "印刷されたテキストをスキャンして音声に変換" },
        { title: "YouTube動画", description: "対応するYouTube動画を音声に変換し、チュートリアルや講義などを視聴しなくても聞けます。", alt: "対応するYouTube動画を音声に変換" },
      ]),
    },
    audience: {
      headingPrefix: "すべての言葉を",
      headingHighlight: "聞く価値",
      headingRest: "のあるものに",
      intro:
        "テキスト読み上げツールがコンテンツを音声に変換し、どこにいても日常の読書をより簡単にする方法をご紹介します。",
      items: mergeItems(master.audience.items, [
        { title: "学生向け", description: "学習ノート、教科書、教材を音声に変換し、復習や学習をしやすくします。" },
        { title: "クリエイター向け", description: "台本、アイデア、オンラインコンテンツを音声に変換し、ナレーションや制作をサポートします。" },
        { title: "ビジネスパーソン向け", description: "レポート、ビジネス文書、Web記事を音声に変換し、日常業務中も情報を得られます。" },
        { title: "読者向け", description: "移動中、散歩中、休憩中、日常の作業中に記事やブログを音声で楽しめます。" },
      ]),
    },
    naturalAudio: {
      headingPrefix: "自然な音声で",
      headingHighlight: "簡単",
      headingRest: "に読み上げ",
      intro:
        "書かれた言葉を人間らしい自然な音声に変換し、学生、クリエイター、ビジネスパーソン、読者がどこでも聞けるようにします。",
      body:
        "長時間画面を見続けると集中力が落ち、目にも負担がかかります。テキスト読み上げプラットフォームなら、記事、学習ノート、文書をより落ち着いて速く読めます。テキストを貼り付け、自然なAI音声を選び、散歩、移動、仕事中などに自分のペースで聞けます。",
      imageAlt: "ヘッドホンで音声を聞いている人々",
      points: mergeItems(master.naturalAudio.points, [
        { title: "自然な声", description: "表現豊かで人間らしいトーンとテンポ。" },
        { title: "柔軟な速度調整", description: "ゆっくり読む場合から高速な復習まで調整できます。" },
        { title: "瞬時に音声生成", description: "テキストを貼り付け、再生するか数秒で音声を出力します。" },
      ]),
    },
    testimonials: {
      headingPrefix: "毎日のリスナーに",
      headingHighlight: "愛される",
      headingRest: "アプリ",
      intro:
        "学生、クリエイター、ビジネスパーソン、読者が毎日テキストを簡単に音声へ変換する様子をご覧ください。",
      reviews: mergeItems(master.testimonials.reviews, [
        { text: "散歩中にノートを1.25倍速で復習すると、疲れずに章をより早く覚えられます。" },
        { text: "台本の草稿を自然な声で聞くと、録音前に不自然な文章を見つけられます。" },
        { text: "通勤中に長いレポートを聞けば、画面を見る時間を増やさずに済みます。" },
      ]),
      ratingLabel: "5つ星中5つ星",
    },
    faq: {
      headingPrefix: "テキスト読み上げ",
      headingHighlight: "よくある質問",
      intro:
        "テキストの音声変換、対応コンテンツ、自然な読み上げ、生成した音声の保存について確認できます。",
      items: mergeItems(master.faq.items, [
        { question: "テキスト読み上げとは何ですか？", answer: "テキスト読み上げ（TTS）は、書かれた言葉を話す音声に変換する技術です。画面で読む代わりにテキストを聞けます。" },
        { question: "テキストを音声に変換するには？", answer: "テキスト、文書、Webリンク、スキャン画像を追加し、声を選んで変換をタップします。数秒で音声が作成されます。" },
        { question: "どのようなコンテンツが使えますか？", answer: "対応する文書、独自のテキスト、印刷ページや画像、対応するWebリンクやYouTube動画を使用できます。" },
        { question: "文書やWebページでもテキスト読み上げは使えますか？", answer: "はい。対応する文書やWebリンクで、長い文章を学習、仕事、移動、日常のリスニング用音声にできます。" },
        { question: "自然な読み上げの生成にはどれくらいかかりますか？", answer: "多くのコンテンツは数秒で音声に変換されます。長いファイルは長さによって少し時間がかかる場合があります。" },
        { question: "音声を保存または共有するには？", answer: "音声を生成したら、端末に保存して、いつでも他の人と共有できます。" },
      ]),
    },
    contact: {
      heading: "お問い合わせ",
      intro: "ご連絡とプロジェクトについてのお話しのため、入力された情報を処理します。",
      successLabel: "メッセージを受信しました",
      successTitle: "お問い合わせありがとうございます",
      successBody: "メッセージが正常に送信されました。Text To Speechへのご連絡ありがとうございます。",
      fields: {
        name: { label: "氏名", placeholder: "氏名..." },
        email: { label: "メールアドレス", placeholder: "メールアドレス..." },
        phone: { label: "電話番号", placeholder: "電話番号..." },
      },
      messageLabel: "メッセージ",
      messagePlaceholder: "メッセージ...",
      securityLabel: "セキュリティチェック",
      securityHelp: "上に表示される6文字のセキュリティコードを入力してください。コードは大文字と小文字を区別します。",
      captchaAlt: "6文字のセキュリティコードが表示されたCAPTCHA画像",
      refreshCaptcha: "新しいセキュリティコードを取得",
      codePlaceholder: "コード",
      captchaVerified: "セキュリティコードを確認しました。",
      captchaChecking: "コードを確認しています...",
      captchaLoading: "セキュリティコードを読み込んでいます...",
      captchaMismatch: "コードが一致しません。もう一度お試しください。",
      captchaLoadError: "セキュリティコードを読み込めませんでした。もう一度お試しください。",
      captchaVerifyError: "セキュリティコードを確認できませんでした。",
      submit: "メッセージを送信",
      submitting: "送信中...",
      submitError: "メッセージを送信できませんでした。もう一度お試しください。",
      loadingLabel: "お問い合わせフォームを読み込み中",
    },
    chrome: {
      nav: { home: "ホーム", features: "機能", about: "概要", discover: "詳細", blog: "ブログ", contact: "お問い合わせ", getApp: "アプリを入手", appAria: "App StoreでText To Speechをダウンロード", openMenu: "メニューを開く", closeMenu: "メニューを閉じる", logoAlt: "Text To Speechホーム" },
      footer: { ctaTitle: "テキスト読み上げで聞き始めましょう", ctaBody: "Text To Speechアプリをダウンロードして、テキスト、文書、Webページ、スキャンコンテンツ、対応動画をどこでも音声に変換できます。", ctaButton: "Text To Speechアプリを入手", appAria: "App StoreでText To Speechをダウンロード", privacy: "プライバシーポリシー", terms: "利用規約", about: "会社概要", blog: "ブログ", contact: "お問い合わせ", logoAlt: "Text To Speech", copyright: "© 2026 Soulmate Art。Devsrank Pvt. Ltd.が心を込めて制作。無断転載を禁じます" },
    },
  };
}

export function createMexicanSpanishHome(master) {
  return {
    ...master,
    key: "mx",
    path: "/mx",
    htmlLang: "es-MX",
    hrefLang: "es-MX",
    ogLocale: "es_MX",
    metadata: {
      title: "Texto a voz para escuchar sin esfuerzo | Text To Speech",
      description:
        "Convierte texto, documentos, páginas web y contenido escaneado en audio natural con Texto a voz. Escucha en cualquier lugar—descarga la app y empieza hoy.",
      socialDescription:
        "Convierte contenido escrito en audio natural y escucha con facilidad desde cualquier lugar. Descarga la app Text To Speech y empieza hoy.",
      imageAlt:
        "App Text To Speech que convierte contenido escrito en audio natural",
    },
    socialImage: {
      eyebrow: "TEXTO A VOZ",
      headline: "Convierte cada palabra en algo que valga la pena escuchar.",
      subline: "Audio natural para documentos, páginas web, notas y más.",
      badge: "TTS",
      action: "Escucha en cualquier lugar",
    },
    hero: {
      titleHighlight: "Texto a voz",
      titleRest: "que facilita la lectura",
      description:
        "Texto a voz convierte textos, documentos, páginas web, contenido escaneado y videos de YouTube en audio natural que puedes escuchar en cualquier momento y lugar.",
      primaryCta: "Descargar la app",
      appAria: "Descargar Text To Speech en el App Store",
      secondaryCta: "Ver cómo funciona",
      availability:
        "Descarga gratuita en el App Store para iPhone, iPad, Mac y Apple Vision. Hay compras integradas disponibles.",
      imageAlt: "Vista previa de la app Texto a voz",
    },
    definition: {
      eyebrow: "Texto a voz explicado",
      titlePrefix: "¿Qué es",
      titleHighlight: "Texto a voz?",
      paragraphs: [
        "Texto a voz, también conocido como TTS, es una tecnología que convierte palabras escritas en audio hablado. Una voz digital lee el texto en voz alta para facilitar la escucha de artículos, notas y otros contenidos.",
        "Nuestra app de texto a voz convierte texto escrito, documentos, páginas web, imágenes escaneadas y videos compatibles en audio. Elige una voz natural, ajusta una velocidad cómoda y escucha mientras estudias, viajas, trabajas o descansas.",
      ],
    },
    steps: {
      headingPrefix: "Cómo funciona",
      headingHighlight: "Texto a voz",
      headingRest: "",
      intro:
        "Convierte contenido escrito en audio natural en tres pasos sencillos: agrega el contenido, elige una voz y empieza a escuchar.",
      items: mergeItems(master.steps.items, [
        { id: "agregar-contenido", title: "Agrega tu contenido", description: "Escribe o pega texto, sube un documento, escanea una imagen o agrega un enlace compatible o video de YouTube." },
        { id: "elegir-tu-voz", title: "Elige tu voz", description: "Selecciona una voz natural y ajusta la velocidad de reproducción a tu manera preferida de escuchar." },
        { id: "generar-y-escuchar", title: "Generar y escuchar", description: "Genera la voz, pulsa reproducir y escucha tu audio de texto a voz cuando y donde quieras." },
      ]),
    },
    features: {
      headingPrefix: "Funciones y beneficios de",
      headingHighlight: "Texto a voz",
      headingRest: "",
      intro:
        "Convierte texto en audio según tu contenido: lee texto escrito, escucha documentos, transforma páginas web en audio o escanea palabras impresas.",
      items: mergeItems(master.features.items, [
        { title: "Subir documentos", description: "Convierte archivos compatibles en audio y escucha contenido extenso sin estar frente a una pantalla.", alt: "Subir documentos para convertirlos con texto a voz" },
        { title: "Escribir o pegar texto", description: "Escribe o pega contenido escrito y crea audio claro y natural en segundos.", alt: "Escribir o pegar texto para crear audio natural" },
        { title: "Enlaces web", description: "Agrega un enlace compatible y convierte artículos o páginas en audio para escuchar sin manos.", alt: "Convertir enlaces web compatibles en audio hablado" },
        { title: "Escanear texto", description: "Escanea páginas o imágenes impresas, extrae las palabras y conviértelas en voz.", alt: "Escanear texto impreso y convertirlo en voz" },
        { title: "Videos de YouTube", description: "Convierte videos compatibles de YouTube en audio y escucha tutoriales, clases y más.", alt: "Convertir videos compatibles de YouTube en audio" },
      ]),
    },
    audience: {
      headingPrefix: "Haz que cada palabra valga",
      headingHighlight: "la pena escuchar",
      headingRest: "",
      intro:
        "Descubre cómo nuestra herramienta de texto a voz facilita la lectura diaria al convertir tu contenido en audio, sin importar dónde estés.",
      items: mergeItems(master.audience.items, [
        { title: "Para estudiantes", description: "Convierte apuntes, libros y materiales de aprendizaje en audio para repasar y estudiar con facilidad." },
        { title: "Para creadores", description: "Convierte guiones, ideas y contenido en línea en audio para simplificar locuciones y apoyar proyectos creativos." },
        { title: "Para profesionales", description: "Transforma informes, documentos de trabajo y artículos web en audio para seguir informado durante tus tareas." },
        { title: "Para lectores", description: "Disfruta artículos, blogs y contenido escrito en audio durante viajes, caminatas, descansos o actividades diarias." },
      ]),
    },
    naturalAudio: {
      headingPrefix: "Lectura sencilla con",
      headingHighlight: "audio natural",
      headingRest: "",
      intro:
        "Convertimos palabras escritas en voz realista y natural para que estudiantes, creadores, profesionales y lectores puedan escuchar en cualquier lugar.",
      body:
        "Pasar horas frente a una pantalla te hace ir más lento y provoca fatiga visual innecesaria. Nuestra plataforma de texto a voz ofrece una forma más tranquila y rápida de consumir artículos, apuntes y documentos. Pega el texto, elige una voz natural de IA y escucha a tu ritmo mientras caminas, viajas o trabajas.",
      imageAlt: "Personas escuchando audio con audífonos",
      points: mergeItems(master.naturalAudio.points, [
        { title: "Voces naturales", description: "Tono expresivo y ritmo que suenan genuinamente humanos." },
        { title: "Velocidad flexible", description: "Ajusta de lectura relajada a revisión rápida." },
        { title: "Creación de audio instantánea", description: "Pega texto, pulsa reproducir o exporta audio en segundos." },
      ]),
    },
    testimonials: {
      headingPrefix: "Preferido por",
      headingHighlight: "oyentes",
      headingRest: "cotidianos",
      intro:
        "Descubre cómo estudiantes, creadores, profesionales y lectores convierten texto en audio sin esfuerzo todos los días.",
      reviews: mergeItems(master.testimonials.reviews, [
        { text: "Repasar apuntes a 1.25x mientras camino me ayuda a recordar capítulos más rápido sin agotarme." },
        { text: "Escuchar mis borradores con una voz natural me permite detectar frases incómodas antes de grabar." },
        { text: "Me pongo al día con informes largos durante el viaje sin añadir más tiempo frente a una pantalla." },
      ]),
      ratingLabel: "5 de 5 estrellas",
    },
    faq: {
      headingPrefix: "Preguntas frecuentes sobre",
      headingHighlight: "Texto a voz",
      intro:
        "Encuentra respuestas rápidas sobre convertir texto a voz, contenido compatible, voz natural y guardado de audio.",
      items: mergeItems(master.faq.items, [
        { question: "¿Qué es texto a voz?", answer: "Texto a voz, también llamado TTS, es una tecnología que convierte palabras escritas en audio hablado. Te permite escuchar texto en lugar de leerlo en una pantalla." },
        { question: "¿Cómo convierto texto a voz?", answer: "Agrega tu texto, documento, enlace web o imagen escaneada, elige una voz y pulsa convertir. El audio estará listo en segundos." },
        { question: "¿Qué tipos de contenido puedo usar?", answer: "Puedes subir documentos compatibles, pegar tu propio texto, escanear páginas o imágenes y agregar enlaces web y videos de YouTube compatibles." },
        { question: "¿Puedo usar texto a voz con documentos y páginas web?", answer: "Sí. Los documentos y enlaces compatibles permiten convertir contenido escrito largo en audio para estudiar, trabajar, viajar o escuchar a diario." },
        { question: "¿Qué tan rápido puedo generar una voz natural?", answer: "La mayoría del contenido se convierte en audio en segundos. Los archivos largos pueden tardar un poco más según su duración." },
        { question: "¿Cómo guardo o comparto el audio?", answer: "Cuando se haya generado el audio, puedes guardarlo en tu dispositivo y compartirlo con otras personas cuando quieras." },
      ]),
    },
    contact: {
      heading: "Contáctanos",
      intro: "Procesamos la información para comunicarnos contigo y hablar sobre tu proyecto.",
      successLabel: "Mensaje recibido",
      successTitle: "Gracias por escribirnos",
      successBody: "Tu mensaje se envió correctamente. Gracias por contactar a Text To Speech.",
      fields: {
        name: { label: "Nombre completo", placeholder: "nombre completo..." },
        email: { label: "Correo electrónico", placeholder: "correo electrónico..." },
        phone: { label: "Número de teléfono", placeholder: "número..." },
      },
      messageLabel: "Mensaje",
      messagePlaceholder: "mensaje...",
      securityLabel: "Verificación de seguridad",
      securityHelp: "Ingresa el código de seguridad de 6 caracteres mostrado arriba. El código distingue mayúsculas y minúsculas.",
      captchaAlt: "Imagen CAPTCHA con un código de seguridad de seis caracteres",
      refreshCaptcha: "Obtener un código nuevo",
      codePlaceholder: "Código",
      captchaVerified: "Código de seguridad confirmado.",
      captchaChecking: "Verificando el código...",
      captchaLoading: "Cargando el código de seguridad...",
      captchaMismatch: "El código no coincide. Inténtalo de nuevo.",
      captchaLoadError: "No se pudo cargar el código de seguridad. Inténtalo de nuevo.",
      captchaVerifyError: "No se pudo verificar el código de seguridad.",
      submit: "Enviar mensaje",
      submitting: "Enviando...",
      submitError: "Tu mensaje no pudo enviarse. Inténtalo de nuevo.",
      loadingLabel: "Cargando el formulario de contacto",
    },
    chrome: {
      nav: { home: "Inicio", features: "Funciones", about: "Acerca de", discover: "Descubrir", blog: "Blog", contact: "Contacto", getApp: "Descargar app", appAria: "Descargar Text To Speech en el App Store", openMenu: "Abrir menú", closeMenu: "Cerrar menú", logoAlt: "Inicio de Text To Speech" },
      footer: { ctaTitle: "Empieza a escuchar con Texto a voz", ctaBody: "Descarga la app Text To Speech para convertir texto, documentos, páginas web, contenido escaneado y videos compatibles en audio desde donde estés.", ctaButton: "Obtener la app Text To Speech", appAria: "Descargar Text To Speech en el App Store", privacy: "Aviso de privacidad", terms: "Términos y condiciones", about: "Sobre nosotros", blog: "Blogs", contact: "Contáctanos", logoAlt: "Text To Speech", copyright: "© 2026 Soulmate Art. Creado con cariño por Devsrank Pvt. Ltd. Todos los derechos reservados" },
    },
  };
}

export function createVietnameseHome(master) {
  return {
    ...master,
    key: "vn",
    path: "/vn",
    htmlLang: "vi-VN",
    hrefLang: "vi-VN",
    ogLocale: "vi_VN",
    metadata: {
      title: "Chuyển văn bản thành giọng nói để nghe dễ dàng | Text To Speech",
      description:
        "Chuyển văn bản, tài liệu, trang web và nội dung đã quét thành âm thanh tự nhiên bằng chuyển văn bản thành giọng nói. Nghe mọi lúc mọi nơi—tải ứng dụng và bắt đầu ngay hôm nay.",
      socialDescription:
        "Chuyển nội dung văn bản thành âm thanh tự nhiên và nghe dễ dàng mọi nơi. Tải ứng dụng Text To Speech và bắt đầu ngay hôm nay.",
      imageAlt: "Ứng dụng Text To Speech chuyển nội dung văn bản thành âm thanh tự nhiên",
    },
    socialImage: {
      eyebrow: "CHUYỂN VĂN BẢN THÀNH GIỌN NÓI",
      headline: "Biến mỗi chữ thành điều đáng để nghe.",
      subline: "Âm thanh tự nhiên cho tài liệu, trang web, ghi chú và nhiều nội dung khác.",
      badge: "TTS",
      action: "Nghe ở mọi nơi",
    },
    hero: {
      titleHighlight: "Chuyển văn bản thành giọng nói",
      titleRest: "giúp việc đọc dễ hơn",
      description:
        "Chuyển văn bản thành giọng nói biến văn bản, tài liệu, trang web, nội dung đã quét và video YouTube thành âm thanh tự nhiên để bạn nghe mọi lúc mọi nơi.",
      primaryCta: "Tải ứng dụng",
      appAria: "Tải Text To Speech trên App Store",
      secondaryCta: "Xem cách hoạt động",
      availability:
        "Tải miễn phí trên App Store cho iPhone, iPad, Mac và Apple Vision. Có các giao dịch mua trong ứng dụng.",
      imageAlt: "Xem trước ứng dụng chuyển văn bản thành giọng nói",
    },
    definition: {
      eyebrow: "Giải thích chuyển văn bản thành giọng nói",
      titlePrefix: "Chuyển văn bản thành giọng nói",
      titleHighlight: "là gì?",
      paragraphs: [
        "Chuyển văn bản thành giọng nói, còn gọi là TTS, là công nghệ biến từ ngữ viết thành âm thanh nói. Giọng số đọc văn bản to, giúp bài viết, ghi chú và nội dung khác dễ nghe hơn.",
        "Ứng dụng chuyển văn bản thành giọng nói của chúng tôi có thể chuyển văn bản nhập trực tiếp, tài liệu, trang web, hình ảnh đã quét và video được hỗ trợ thành âm thanh. Chọn giọng tự nhiên, điều chỉnh tốc độ phù hợp và nghe khi học tập, di chuyển, làm việc hoặc thư giãn.",
      ],
    },
    steps: {
      headingPrefix: "Cách",
      headingHighlight: "chuyển văn bản thành giọng nói",
      headingRest: "hoạt động",
      intro:
        "Biến nội dung viết thành âm thanh tự nhiên qua ba bước đơn giản: thêm nội dung, chọn giọng và bắt đầu nghe.",
      items: mergeItems(master.steps.items, [
        { id: "them-noi-dung", title: "Thêm nội dung", description: "Nhập hoặc dán văn bản, tải tài liệu lên, quét ảnh hoặc thêm liên kết web hoặc video YouTube được hỗ trợ." },
        { id: "chon-giong", title: "Chọn giọng đọc", description: "Chọn giọng tự nhiên và điều chỉnh tốc độ phát phù hợp với cách bạn muốn nghe." },
        { id: "tao-va-nghe", title: "Tạo và nghe", description: "Tạo giọng nói, nhấn phát và nghe âm thanh chuyển văn bản thành giọng nói mọi lúc mọi nơi." },
      ]),
    },
    features: {
      headingPrefix: "Tính năng và lợi ích của",
      headingHighlight: "chuyển văn bản thành giọng nói",
      headingRest: "",
      intro:
        "Chuyển văn bản thành âm thanh phù hợp với nội dung: đọc văn bản đã nhập, nghe tài liệu, biến trang web thành âm thanh hoặc quét chữ in để nghe tiện lợi.",
      items: mergeItems(master.features.items, [
        { title: "Tải tài liệu lên", description: "Chuyển các tệp được hỗ trợ thành âm thanh tài liệu để nghe nội dung dài mà không cần nhìn màn hình.", alt: "Tải tài liệu để chuyển đổi bằng chuyển văn bản thành giọng nói" },
        { title: "Nhập hoặc dán văn bản", description: "Nhập hoặc dán nội dung viết rồi tạo âm thanh rõ ràng, tự nhiên trong vài giây.", alt: "Nhập hoặc dán văn bản để tạo âm thanh tự nhiên" },
        { title: "Liên kết web", description: "Thêm liên kết web được hỗ trợ để biến bài viết hoặc trang thành âm thanh thuận tiện, không cần dùng tay.", alt: "Chuyển liên kết web được hỗ trợ thành âm thanh nói" },
        { title: "Quét văn bản", description: "Quét trang in hoặc hình ảnh, trích xuất chữ và chuyển thành giọng nói để nghe dễ hơn.", alt: "Quét văn bản in và chuyển thành giọng nói" },
        { title: "Video YouTube", description: "Chuyển video YouTube được hỗ trợ thành âm thanh để nghe hướng dẫn, bài học và nội dung khác khi không tiện xem.", alt: "Chuyển video YouTube được hỗ trợ thành âm thanh" },
      ]),
    },
    audience: {
      headingPrefix: "Biến mỗi chữ thành điều",
      headingHighlight: "đáng nghe",
      headingRest: "",
      intro:
        "Khám phá cách công cụ chuyển văn bản thành giọng nói của chúng tôi giúp việc đọc hằng ngày trở nên dễ dàng bằng cách biến nội dung thành âm thanh ở mọi nơi.",
      items: mergeItems(master.audience.items, [
        { title: "Dành cho sinh viên", description: "Chuyển ghi chú, sách giáo khoa và tài liệu học tập thành âm thanh để ôn tập và học tập dễ dàng." },
        { title: "Dành cho nhà sáng tạo", description: "Chuyển kịch bản, ý tưởng và nội dung trực tuyến thành âm thanh để hỗ trợ lồng tiếng và dự án sáng tạo." },
        { title: "Dành cho chuyên gia", description: "Chuyển báo cáo, tài liệu công việc và bài viết web thành âm thanh để luôn cập nhật trong khi xử lý công việc." },
        { title: "Dành cho người đọc", description: "Nghe bài viết, blog và nội dung văn bản khi di chuyển, đi bộ, thư giãn hoặc làm việc hằng ngày." },
      ]),
    },
    naturalAudio: {
      headingPrefix: "Đọc đơn giản bằng",
      headingHighlight: "âm thanh tự nhiên",
      headingRest: "",
      intro:
        "Chúng tôi biến chữ viết thành giọng nói sống động để sinh viên, nhà sáng tạo, chuyên gia và người đọc nghe ở mọi nơi.",
      body:
        "Nhìn màn hình trong nhiều giờ làm bạn chậm lại và gây mỏi mắt không cần thiết. Nền tảng chuyển văn bản thành giọng nói của chúng tôi mang đến cách tiếp nhận bài viết, ghi chú và tài liệu nhanh hơn, thư thái hơn. Chỉ cần dán văn bản, chọn giọng AI tự nhiên và nghe theo tốc độ của bạn khi đi bộ, di chuyển hoặc làm việc.",
      imageAlt: "Người nghe âm thanh bằng tai nghe",
      points: mergeItems(master.naturalAudio.points, [
        { title: "Giọng đọc tự nhiên", description: "Ngữ điệu biểu cảm và tốc độ nghe chân thực." },
        { title: "Điều chỉnh tốc độ linh hoạt", description: "Từ đọc thư giãn đến ôn tập nhanh." },
        { title: "Tạo âm thanh tức thì", description: "Dán văn bản, nhấn phát hoặc xuất âm thanh trong vài giây." },
      ]),
    },
    testimonials: {
      headingPrefix: "Được yêu thích bởi",
      headingHighlight: "người nghe",
      headingRest: "hằng ngày",
      intro:
        "Xem cách sinh viên, nhà sáng tạo, chuyên gia và người đọc biến văn bản thành âm thanh dễ dàng mỗi ngày.",
      reviews: mergeItems(master.testimonials.reviews, [
        { text: "Ôn ghi chú ở tốc độ 1,25 lần khi đi bộ giúp tôi nhớ các chương nhanh hơn mà không bị quá tải." },
        { text: "Nghe bản thảo kịch bản bằng giọng tự nhiên giúp tôi phát hiện câu văn vụng về trước khi ghi âm." },
        { text: "Tôi nghe các báo cáo dài trong lúc di chuyển mà không cần thêm thời gian nhìn màn hình." },
      ]),
      ratingLabel: "5 trên 5 sao",
    },
    faq: {
      headingPrefix: "Câu hỏi thường gặp về",
      headingHighlight: "chuyển văn bản thành giọng nói",
      intro:
        "Tìm câu trả lời nhanh về chuyển văn bản thành giọng, nội dung hỗ trợ, giọng tự nhiên và lưu âm thanh.",
      items: mergeItems(master.faq.items, [
        { question: "Chuyển văn bản thành giọng nói là gì?", answer: "Chuyển văn bản thành giọng nói, thường gọi là TTS, là công nghệ biến chữ viết thành âm thanh nói. Công nghệ này cho phép bạn nghe văn bản thay vì đọc trên màn hình." },
        { question: "Làm thế nào để chuyển văn bản thành giọng?", answer: "Thêm văn bản, tài liệu, liên kết web hoặc ảnh đã quét, chọn giọng và nhấn chuyển đổi. Âm thanh sẽ sẵn sàng trong vài giây." },
        { question: "Tôi có thể sử dụng những loại nội dung nào?", answer: "Bạn có thể tải tài liệu được hỗ trợ, dán văn bản, quét trang hoặc hình in và thêm liên kết web với video YouTube được hỗ trợ." },
        { question: "Có thể dùng chuyển văn bản thành giọng nói cho tài liệu và trang web không?", answer: "Có. Tài liệu và liên kết được hỗ trợ có thể biến nội dung viết dài thành âm thanh để học tập, làm việc, di chuyển hoặc nghe hằng ngày." },
        { question: "Tạo giọng nói tự nhiên mất bao lâu?", answer: "Hầu hết nội dung được chuyển thành âm thanh trong vài giây. Tệp dài hơn có thể mất thêm chút thời gian tùy kích thước." },
        { question: "Làm thế nào để lưu hoặc chia sẻ âm thanh?", answer: "Sau khi tạo âm thanh, bạn có thể lưu vào thiết bị và chia sẻ với người khác bất cứ lúc nào." },
      ]),
    },
    contact: {
      heading: "Liên hệ",
      intro: "Chúng tôi xử lý thông tin để liên hệ với bạn và thảo luận về dự án.",
      successLabel: "Đã nhận tin nhắn",
      successTitle: "Cảm ơn bạn đã liên hệ",
      successBody: "Tin nhắn của bạn đã được gửi thành công. Cảm ơn bạn đã liên hệ Text To Speech.",
      fields: {
        name: { label: "Họ và tên", placeholder: "họ và tên..." },
        email: { label: "Email", placeholder: "email..." },
        phone: { label: "Số điện thoại", placeholder: "số điện thoại..." },
      },
      messageLabel: "Tin nhắn",
      messagePlaceholder: "tin nhắn...",
      securityLabel: "Kiểm tra bảo mật",
      securityHelp: "Nhập mã bảo mật 6 ký tự hiển thị ở trên. Mã phân biệt chữ hoa và chữ thường.",
      captchaAlt: "Hình CAPTCHA có mã bảo mật sáu ký tự",
      refreshCaptcha: "Tạo mã bảo mật mới",
      codePlaceholder: "Mã",
      captchaVerified: "Đã xác minh mã bảo mật.",
      captchaChecking: "Đang kiểm tra mã...",
      captchaLoading: "Đang tải mã bảo mật...",
      captchaMismatch: "Mã không khớp. Vui lòng thử lại.",
      captchaLoadError: "Không thể tải mã bảo mật. Vui lòng thử lại.",
      captchaVerifyError: "Không thể xác minh mã bảo mật.",
      submit: "Gửi tin nhắn",
      submitting: "Đang gửi...",
      submitError: "Không thể gửi tin nhắn. Vui lòng thử lại.",
      loadingLabel: "Đang tải biểu mẫu liên hệ",
    },
    chrome: {
      nav: { home: "Trang chủ", features: "Tính năng", about: "Giới thiệu", discover: "Khám phá", blog: "Blog", contact: "Liên hệ", getApp: "Tải ứng dụng", appAria: "Tải Text To Speech trên App Store", openMenu: "Mở menu", closeMenu: "Đóng menu", logoAlt: "Trang chủ Text To Speech" },
      footer: { ctaTitle: "Bắt đầu nghe bằng chuyển văn bản thành giọng nói", ctaBody: "Tải ứng dụng Text To Speech để chuyển văn bản, tài liệu, trang web, nội dung đã quét và video được hỗ trợ thành âm thanh mọi lúc mọi nơi.", ctaButton: "Tải ứng dụng Text To Speech", appAria: "Tải Text To Speech trên App Store", privacy: "Chính sách bảo mật", terms: "Điều khoản và điều kiện", about: "Về chúng tôi", blog: "Blog", contact: "Liên hệ", logoAlt: "Text To Speech", copyright: "© 2026 Soulmate Art. Được xây dựng với tình yêu bởi Devsrank Pvt. Ltd. Bảo lưu mọi quyền" },
    },
  };
}

export function createItalianHome(master) {
  return {
    ...master,
    key: "it",
    path: "/it",
    htmlLang: "it-IT",
    hrefLang: "it-IT",
    ogLocale: "it_IT",
    metadata: {
      title: "Sintesi vocale per ascoltare con facilità | Text To Speech",
      description:
        "Trasforma testi, documenti, pagine web e contenuti acquisiti in audio naturale con la sintesi vocale. Ascolta ovunque—scarica l’app e iniziare subito.",
      socialDescription:
        "Trasforma i contenuti scritti in audio naturale e ascoltali ovunque con facilità. Scarica l’app Text To Speech e inizia subito.",
      imageAlt:
        "App Text To Speech che trasforma i contenuti scritti in audio naturale",
    },
    socialImage: {
      eyebrow: "SINTESI VOCALE",
      headline: "Trasforma ogni parola in qualcosa che vale la pena ascoltare.",
      subline: "Audio naturale per documenti, pagine web, appunti e molto altro.",
      badge: "TTS",
      action: "Ascolta ovunque",
    },
    hero: {
      titleHighlight: "Sintesi vocale",
      titleRest: "che rende la lettura più semplice",
      description:
        "La sintesi vocale trasforma testi, documenti, pagine web, contenuti acquisiti e video YouTube in audio naturale da ascoltare sempre e ovunque.",
      primaryCta: "Scarica l’app",
      appAria: "Scarica Text To Speech sull’App Store",
      secondaryCta: "Scopri come funziona",
      availability:
        "Scaricabile gratuitamente sull’App Store per iPhone, iPad, Mac e Apple Vision. Sono disponibili acquisti in-app.",
      imageAlt: "Anteprima dell’app di sintesi vocale",
    },
    definition: {
      eyebrow: "Sintesi vocale spiegata",
      titlePrefix: "Cos’è la",
      titleHighlight: "sintesi vocale?",
      paragraphs: [
        "La sintesi vocale, nota anche come TTS, è una tecnologia che trasforma parole scritte in audio parlato. Una voce digitale legge il testo ad alta voce, rendendo articoli, appunti e altri contenuti più facili da ascoltare.",
        "La nostra app converte in audio testo digitato, documenti, pagine web, immagini acquisite e video supportati. Scegli una voce naturale, imposta una velocità comoda e ascolta mentre studi, viaggi, lavori o ti rilassi.",
      ],
    },
    steps: {
      headingPrefix: "Come funziona la",
      headingHighlight: "sintesi vocale",
      headingRest: "",
      intro:
        "Trasforma i contenuti scritti in audio naturale in tre semplici passaggi: aggiungi il contenuto, scegli una voce e inizia ad ascoltare.",
      items: mergeItems(master.steps.items, [
        { id: "aggiungi-contenuto", title: "Aggiungi il contenuto", description: "Digita o incolla testo, carica un documento, acquisisci un’immagine oppure aggiungi un link web o un video YouTube supportato." },
        { id: "scegli-la-tua-voce", title: "Scegli la tua voce", description: "Seleziona una voce naturale e regola la velocità di riproduzione in base alle tue preferenze." },
        { id: "genera-e-ascolta", title: "Genera e ascolta", description: "Genera la voce, premi Riproduci e ascolta il tuo audio in sintesi vocale quando e dove preferisci." },
      ]),
    },
    features: {
      headingPrefix: "Funzioni e vantaggi della",
      headingHighlight: "sintesi vocale",
      headingRest: "",
      intro:
        "Converti il testo in audio in base al contenuto: leggi testo digitato, ascolta documenti, trasforma pagine web in audio o acquisisci parole stampate.",
      items: mergeItems(master.features.items, [
        { title: "Carica documenti", description: "Trasforma i file supportati in audio e ascolta contenuti lunghi senza restare davanti allo schermo.", alt: "Carica documenti per la conversione in sintesi vocale" },
        { title: "Digita o incolla testo", description: "Digita o incolla contenuti scritti e crea in pochi secondi un audio naturale e chiaro.", alt: "Digita o incolla testo per creare audio naturale" },
        { title: "Link web", description: "Aggiungi un link supportato e trasforma articoli o pagine in audio per l’ascolto a mani libere.", alt: "Converti link web supportati in audio parlato" },
        { title: "Acquisisci testo", description: "Acquisisci pagine stampate o immagini, estrai le parole e convertili in voce.", alt: "Acquisisci testo stampato e converti in voce" },
        { title: "Video YouTube", description: "Converti video YouTube supportati in audio e ascolta tutorial, lezioni e altro.", alt: "Converti video YouTube supportati in audio" },
      ]),
    },
    audience: {
      headingPrefix: "Rendi ogni parola degna di essere",
      headingHighlight: "ascoltata",
      headingRest: "",
      intro:
        "Scopri come il nostro strumento di sintesi vocale semplifica la lettura quotidiana trasformando i contenuti in audio ovunque ti trovi.",
      items: mergeItems(master.audience.items, [
        { title: "Per studenti", description: "Trasforma appunti, libri e materiali di studio in audio per ripassare e imparare con facilità." },
        { title: "Per creativi", description: "Trasforma script, idee e contenuti online in audio per semplificare le voci fuori campo e i progetti creativi." },
        { title: "Per professionisti", description: "Trasforma report, documenti aziendali e articoli web in audio per restare informato durante le attività quotidiane." },
        { title: "Per lettori", description: "Ascolta articoli, blog e testi durante viaggi, passeggiate, pause o attività quotidiane." },
      ]),
    },
    naturalAudio: {
      headingPrefix: "Lettura semplice con",
      headingHighlight: "audio naturale",
      headingRest: "",
      intro:
        "Trasformiamo parole scritte in sintesi vocale realistica e naturale affinché studenti, creativi, professionisti e lettori possano ascoltare ovunque.",
      body:
        "Restare ore davanti allo schermo rallenta e provoca affaticamento inutile degli occhi. La nostra piattaforma offre un modo più tranquillo e rapido per leggere articoli, appunti e documenti. Incolla il testo, scegli una voce AI naturale e ascolta al tuo ritmo camminando, viaggiando o lavorando.",
      imageAlt: "Persone che ascoltano audio con le cuffie",
      points: mergeItems(master.naturalAudio.points, [
        { title: "Voci naturali", description: "Tono espressivo e ritmo dall’aspetto autenticamente umano." },
        { title: "Velocità flessibile", description: "Dalla lettura rilassata alla revisione rapida." },
        { title: "Creazione audio istantanea", description: "Incolla il testo, premi Riproduci o esporta l’audio in pochi secondi." },
      ]),
    },
    testimonials: {
      headingPrefix: "Amata dagli",
      headingHighlight: "ascoltatori",
      headingRest: "quotidiani",
      intro:
        "Scopri come studenti, creativi, professionisti e lettori trasformano ogni giorno il testo in audio senza fatica.",
      reviews: mergeItems(master.testimonials.reviews, [
        { text: "Ripassare gli appunti a 1,25x mentre cammino mi permette di ricordare i capitoli più rapidamente senza stancarmi." },
        { text: "Ascoltare le bozze in una voce naturale mi permette di individuare frasi poco fluide prima della registrazione." },
        { text: "Durante il tragitto recupero report lunghi senza aggiungere tempo davanti allo schermo." },
      ]),
      ratingLabel: "5 su 5 stelle",
    },
    faq: {
      headingPrefix: "Domande frequenti sulla",
      headingHighlight: "sintesi vocale",
      intro:
        "Trova risposte rapide su conversione del testo in voce, contenuti supportati, voce naturale e salvataggio dell’audio.",
      items: mergeItems(master.faq.items, [
        { question: "Cos’è la sintesi vocale?", answer: "La sintesi vocale, spesso chiamata TTS, trasforma parole scritte in audio parlato. Ti permette di ascoltare il testo invece di leggerlo sullo schermo." },
        { question: "Come converto il testo in voce?", answer: "Aggiungi testo, documenti, link web o immagini acquisite, scegli una voce e premi Converti. Il tuo audio sarà pronto in pochi secondi." },
        { question: "Quali tipi di contenuto posso usare?", answer: "Puoi caricare documenti supportati, incollare testo, acquisire pagine o immagini e aggiungere link web e video YouTube supportati." },
        { question: "Posso usare la sintesi vocale per documenti e pagine web?", answer: "Sì. Documenti e link supportati possono trasformare contenuti scritti lunghi in audio per studio, lavoro, viaggi o ascolto quotidiano." },
        { question: "Quanto rapidamente posso generare una voce naturale?", answer: "La maggior parte dei contenuti viene convertita in audio in pochi secondi. I file più lunghi possono richiedere più tempo in base alla durata." },
        { question: "Come salvo o condivido l’audio?", answer: "Una volta generato l’audio, puoi salvarlo sul dispositivo e condividerlo con altri ogni volta che vuoi." },
      ]),
    },
    contact: {
      heading: "Contattaci",
      intro: "Utilizziamo le informazioni per contattarti e parlare del tuo progetto.",
      successLabel: "Messaggio ricevuto",
      successTitle: "Grazie per averci contattato",
      successBody: "Il tuo messaggio è stato inviato correttamente. Grazie per aver contattato Text To Speech.",
      fields: {
        name: { label: "Nome completo", placeholder: "nome completo..." },
        email: { label: "Email", placeholder: "email..." },
        phone: { label: "Numero di telefono", placeholder: "numero..." },
      },
      messageLabel: "Messaggio",
      messagePlaceholder: "messaggio...",
      securityLabel: "Verifica di sicurezza",
      securityHelp: "Inserisci il codice di sicurezza di 6 caratteri mostrato sopra. Il codice distingue maiuscole e minuscole.",
      captchaAlt: "Immagine CAPTCHA con un codice di sicurezza di sei caratteri",
      refreshCaptcha: "Ottieni un nuovo codice",
      codePlaceholder: "Codice",
      captchaVerified: "Codice di sicurezza verificato.",
      captchaChecking: "Verifica del codice...",
      captchaLoading: "Caricamento del codice di sicurezza...",
      captchaMismatch: "Il codice non corrisponde. Riprova.",
      captchaLoadError: "Impossibile caricare il codice di sicurezza. Riprova.",
      captchaVerifyError: "Impossibile verificare il codice di sicurezza.",
      submit: "Invia messaggio",
      submitting: "Invio in corso...",
      submitError: "Il messaggio non può essere inviato. Riprova.",
      loadingLabel: "Caricamento modulo di contatto",
    },
    chrome: {
      nav: { home: "Home", features: "Funzioni", about: "Chi siamo", discover: "Scopri", blog: "Blog", contact: "Contatti", getApp: "Scarica l’app", appAria: "Scarica Text To Speech sull’App Store", openMenu: "Apri menu", closeMenu: "Chiudi menu", logoAlt: "Home di Text To Speech" },
      footer: { ctaTitle: "Inizia ad ascoltare con la sintesi vocale", ctaBody: "Scarica l’app Text To Speech per trasformare testi, documenti, pagine web, contenuti acquisiti e video supportati in audio ovunque ti trovi.", ctaButton: "Scarica l’app Text To Speech", appAria: "Scarica Text To Speech sull’App Store", privacy: "Informativa sulla privacy", terms: "Termini e condizioni", about: "Chi siamo", blog: "Blog", contact: "Contattaci", logoAlt: "Text To Speech", copyright: "© 2026 Soulmate Art. Creato con amore da Devsrank Pvt. Ltd. Tutti i diritti riservati" },
    },
  };
}

export function createSaudiArabicHome(master) {
  return {
    ...master,
    key: "sa",
    path: "/sa",
    htmlLang: "ar-SA",
    hrefLang: "ar-SA",
    ogLocale: "ar_SA",
    metadata: {
      title: "تحويل النص إلى كلام للاستماع بسهولة | Text To Speech",
      description:
        "حوّل النصوص والمستندات وصفحات الويب والمحتوى الممسوح ضوئيًا إلى صوت طبيعي باستخدام تحويل النص إلى كلام. استمع أينما كنت — نزّل التطبيق وابدأ اليوم.",
      socialDescription:
        "حوّل المحتوى المكتوب إلى صوت طبيعي واستمع إليه بسهولة أينما كنت. نزّل تطبيق Text To Speech وابدأ اليوم.",
      imageAlt: "تطبيق Text To Speech لتحويل المحتوى المكتوب إلى صوت طبيعي",
    },
    socialImage: {
      eyebrow: "تحويل النص إلى كلام",
      headline: "حوّل كل كلمة إلى شيء يستحق الاستماع إليه.",
      subline: "صوت طبيعي للمستندات وصفحات الويب والملاحظات والمزيد.",
      badge: "TTS",
      action: "استمع أينما كنت",
    },
    hero: {
      titleHighlight: "تحويل النص إلى كلام",
      titleRest: "يجعل القراءة أسهل",
      description:
        "حوّل تقنية تحويل النص إلى كلام النصوص والمستندات وصفحات الويب والمحتوى الممسوح ضوئيًا ومقاطع YouTube إلى صوت طبيعي يمكن الاستماع إليه في أي وقت ومن أي مكان.",
      primaryCta: "نزّل التطبيق",
      appAria: "نزّل Text To Speech من App Store",
      secondaryCta: "شاهد كيفية الاستخدام",
      availability:
        "متاح للتنزيل المجاني على App Store لأجهزة iPhone وiPad وMac وApple Vision. تتوفر مشتريات داخل التطبيق.",
      imageAlt: "معاينة تطبيق تحويل النص إلى كلام",
    },
    definition: {
      eyebrow: "شرح تحويل النص إلى كلام",
      titlePrefix: "ما هو",
      titleHighlight: "تحويل النص إلى كلام؟",
      paragraphs: [
        "تحويل النص إلى كلام، المعروف أيضًا باسم TTS، هو تقنية تحوّل الكلمات المكتوبة إلى صوت منطوق. يقرأ صوت رقمي النص بصوت مرتفع ليجعل المقالات والملاحظات والمحتوى المكتوب أسهل للاستماع.",
        "يتيح تطبيقنا تحويل النصوص المكتوبة والمستندات وصفحات الويب والصور الممسوحة والمقاطع المدعومة إلى صوت. اختر صوتًا طبيعيًا وحدد سرعة مريحة واستمع أثناء الدراسة والتنقل والعمل والاسترخاء.",
      ],
    },
    steps: {
      headingPrefix: "كيف يعمل",
      headingHighlight: "تحويل النص إلى كلام",
      headingRest: "",
      intro:
        "حوّل المحتوى المكتوب إلى صوت طبيعي في ثلاث خطوات بسيطة: أضف المحتوى، واختر الصوت، وابدأ الاستماع.",
      items: mergeItems(master.steps.items, [
        { id: "add-content-ar", title: "أضف المحتوى", description: "اكتب النص أو الصقه، أو ارفع مستندًا، أو امسح صورة ضوئيًا، أو أضف رابط ويب أو مقطع YouTube مدعومًا." },
        { id: "choose-voice-ar", title: "اختر الصوت", description: "اختر صوتًا طبيعيًا واضبط سرعة التشغيل بما يناسب طريقة استماعك." },
        { id: "generate-listen-ar", title: "أنشئ واستمع", description: "أنشئ الكلام واضغط تشغيل واستمع إلى صوت تحويل النص إلى كلام أينما وحينما يناسبك." },
      ]),
    },
    features: {
      headingPrefix: "ميزات وفوائد",
      headingHighlight: "تحويل النص إلى كلام",
      headingRest: "",
      intro:
        "حوّل النص إلى صوت بما يناسب محتواك: اقرأ النص المكتوب بصوت مرتفع، واستمع للمستندات، وحوّل صفحات الويب إلى صوت، أو امسح الكلمات المطبوعة.",
      items: mergeItems(master.features.items, [
        { title: "رفع المستندات", description: "حوّل الملفات المدعومة إلى صوت واستمع للمحتوى الطويل دون البقاء أمام الشاشة.", alt: "رفع المستندات للتحويل إلى صوت باستخدام تحويل النص إلى كلام" },
        { title: "كتابة أو لصق النص", description: "اكتب النص أو الصقه ثم أنشئ صوتًا واضحًا وطبيعيًا خلال ثوانٍ.", alt: "كتابة أو لصق النص لإنشاء صوت طبيعي" },
        { title: "روابط الويب", description: "أضف رابطًا مدعومًا وحوّل المقالات أو الصفحات إلى صوت للاستماع بسهولة ودون استخدام اليدين.", alt: "تحويل روابط الويب المدعومة إلى صوت منطوق" },
        { title: "مسح النص ضوئيًا", description: "امسح الصفحات المطبوعة أو الصور ضوئيًا، واستخرج الكلمات وحوّلها إلى صوت.", alt: "مسح النص المطبوعة ضوئيًا وتحويله إلى كلام" },
        { title: "مقاطع YouTube", description: "حوّل مقاطع YouTube المدعومة إلى صوت واستمع للشروحات والدروس والمحتوى الآخر عندما لا يناسبك المشاهدة.", alt: "تحويل مقاطع YouTube المدعومة إلى صوت" },
      ]),
    },
    audience: {
      headingPrefix: "اجعل كل كلمة تستحق",
      headingHighlight: "الاستماع",
      headingRest: "",
      intro:
        "اكتشف كيف تجعل تقنية تحويل النص إلى كلام القراءة اليومية أسهل بتحويل المحتوى إلى صوت أينما كنت.",
      items: mergeItems(master.audience.items, [
        { title: "للطلاب", description: "حوّل الملاحظات الدراسية والكتب والمواد التعليمية إلى صوت للمراجعة والتعلم بسهولة." },
        { title: "للمبدعين", description: "حوّل النصوص والأفكار والمحتوى عبر الإنترنت إلى صوت لتسهيل التعليق الصوتي ودعم المشاريع الإبداعية." },
        { title: "للمحترفين", description: "حوّل التقارير والمستندات التجارية ومقالات الويب إلى صوت للبقاء على اطلاع أثناء المهام اليومية." },
        { title: "للقراء", description: "استمتع بالمقالات والمدونات والمحتوى المكتوب بصوت أثناء التنقل والمشي والاسترخاء أو تنفيذ المهام اليومية." },
      ]),
    },
    naturalAudio: {
      headingPrefix: "قراءة بسيطة بواسطة",
      headingHighlight: "صوت طبيعي",
      headingRest: "",
      intro:
        "نحوّل الكلمات المكتوبة إلى كلام واقعي وصوت طبيعي ليتمكن الطلاب والمبدعون والمحترفون والقراء من الاستماع أينما كانوا.",
      body:
        "النظر إلى الشاشات لساعات يؤخر إنجازك ويسبب إجهادًا للعينين دون داعٍ. صممنا منصة لتحويل النص إلى كلام توفر طريقة أسرع وأكثر راحة للاطلاع على المقالات والملاحظات والمستندات. الصق النص واختر صوت ذكاء اصطناعي طبيعي واستمع بوتيرتك أثناء المشي والتنقل والعمل.",
      imageAlt: "أشخاص يستمعون إلى صوت باستخدام سماعات الرأس",
      points: mergeItems(master.naturalAudio.points, [
        { title: "أصوات طبيعية", description: "نبرة وإيقاع تعبيريان يبدو أنهما إنسانيان حقًا." },
        { title: "تحكم مرن بالسرعة", description: "اضبط السرعة من القراءة الهادئة إلى المراجعة السريعة." },
        { title: "إنشاء الصوت فورًا", description: "الصق النص واضغط تشغيل أو صدّر الصوت خلال ثوانٍ." },
      ]),
    },
    testimonials: {
      headingPrefix: "محبوب لدى",
      headingHighlight: "المستمعين",
      headingRest: "يوميًا",
      intro:
        "شاهد كيف يحول الطلاب والمبدعون والمحترفون والقراء النص إلى صوت بسهولة كل يوم.",
      reviews: mergeItems(master.testimonials.reviews, [
        { text: "تساعدني مراجعة الملاحظات بسرعة 1.25x أثناء المشي على تذكر الفصول أسرع دون الإرهاق." },
        { text: "يساعدني الاستماع إلى مسودات النصوص بصوت طبيعي على اكتشاف الجمل غير المناسبة قبل التسجيل." },
        { text: "أتابع التقارير الطويلة أثناء التنقل دون إضافة وقت أمام الشاشة." },
      ]),
      ratingLabel: "5 من 5 نجوم",
    },
    faq: {
      headingPrefix: "الأسئلة الشائعة حول",
      headingHighlight: "تحويل النص إلى كلام",
      intro:
        "اعثر على إجابات سريعة حول تحويل النص إلى صوت والمحتوى المدعوم والصوت الطبيعي وحفظ الصوت الناتج.",
      items: mergeItems(master.faq.items, [
        { question: "ما هو تحويل النص إلى كلام؟", answer: "تحويل النص إلى كلام، المعروف باسم TTS، هو تقنية تحوّل الكلمات المكتوبة إلى صوت منطوق. يتيح لك الاستماع إلى النص بدل قراءته على الشاشة." },
        { question: "كيف أحول النص إلى كلام؟", answer: "أضف النص أو المستند أو رابط الويب أو الصورة الممسوحة، واختر صوتًا، واضغط تحويل. يصبح الصوت جاهزًا خلال ثوانٍ." },
        { question: "ما أنواع المحتوى التي يمكنني استخدامها؟", answer: "يمكنك رفع مستندات مدعومة، ولصق نصك، ومسح الصفحات أو الصور ضوئيًا، وإضافة روابط ويب ومقاطع YouTube مدعومة." },
        { question: "هل يمكنني استخدام تحويل النص إلى كلام للمستندات وصفحات الويب؟", answer: "نعم. يمكن للمستندات والروابط المدعومة تحويل المحتوى المكتوب الطويل إلى صوت للدراسة والعمل والتنقل والاستماع اليومي." },
        { question: "كم يستغرق إنشاء صوت طبيعي؟", answer: "يتم تحويل معظم المحتوى إلى صوت خلال ثوانٍ. قد تحتاج الملفات الأطول إلى وقت قليل إضافي حسب طولها." },
        { question: "كيف أحفظ الصوت أو أشاركه؟", answer: "بعد إنشاء الصوت، يمكنك حفظه على جهازك ومشاركته مع الآخرين متى شئت." },
      ]),
    },
    contact: {
      heading: "تواصل معنا",
      intro: "نستخدم المعلومات للاتصال بك والتحدث عن مشروعك.",
      successLabel: "تم استلام الرسالة",
      successTitle: "شكرًا لتواصلك معنا",
      successBody: "تم إرسال رسالتك بنجاح. نشكرك على التواصل مع Text To Speech.",
      fields: {
        name: { label: "الاسم الكامل", placeholder: "الاسم الكامل..." },
        email: { label: "البريد الإلكتروني", placeholder: "البريد الإلكتروني..." },
        phone: { label: "رقم الهاتف", placeholder: "رقم الهاتف..." },
      },
      messageLabel: "الرسالة",
      messagePlaceholder: "الرسالة...",
      securityLabel: "التحقق الأمني",
      securityHelp: "أدخل رمز الأمان المكوّن من 6 أحرف الظاهر أعلاه. رمز الأمان حساس لحالة الأحرف.",
      captchaAlt: "صورة CAPTCHA تحتوي على رمز أمان مكوّن من ستة أحرف",
      refreshCaptcha: "احصل على رمز أمان جديد",
      codePlaceholder: "الرمز",
      captchaVerified: "تم التحقق من رمز الأمان.",
      captchaChecking: "جارٍ التحقق من الرمز...",
      captchaLoading: "جارٍ تحميل رمز الأمان...",
      captchaMismatch: "الرمز غير مطابق. يرجى المحاولة مرة أخرى.",
      captchaLoadError: "تعذّر تحميل رمز الأمان. يرجى المحاولة مرة أخرى.",
      captchaVerifyError: "تعذّر التحقق من رمز الأمان.",
      submit: "إرسال الرسالة",
      submitting: "جارٍ الإرسال...",
      submitError: "تعذّر إرسال رسالتك. يرجى المحاولة مرة أخرى.",
      loadingLabel: "جارٍ تحميل نموذج التواصل",
    },
    chrome: {
      nav: { home: "الرئيسية", features: "الميزات", about: "من نحن", discover: "استكشف", blog: "المدونة", contact: "تواصل معنا", getApp: "نزّل التطبيق", appAria: "نزّل Text To Speech من App Store", openMenu: "فتح القائمة", closeMenu: "إغلاق القائمة", logoAlt: "الصفحة الرئيسية لـ Text To Speech" },
      footer: { ctaTitle: "ابدأ الاستماع باستخدام تحويل النص إلى كلام", ctaBody: "نزّل تطبيق Text To Speech لتحويل النصوص والمستندات وصفحات الويب والمحتوى الممسوح والمقاطع المدعومة إلى صوت أينما كنت.", ctaButton: "احصل على تطبيق Text To Speech", appAria: "نزّل Text To Speech من App Store", privacy: "سياسة الخصوصية", terms: "الشروط والأحكام", about: "من نحن", blog: "المدونات", contact: "تواصل معنا", logoAlt: "Text To Speech", copyright: "© 2026 Soulmate Art. صُنع بحب بواسطة Devsrank Pvt. Ltd. جميع الحقوق محفوظة" },
    },
  };
}
