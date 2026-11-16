// Landing page strings, EN and FR. Every visible string, aria-label and
// live-region sentence on the pay-once landing lives here.
// French strings must be reviewed by Martin before launch (EXPERIENCE.md, Launch Blockers).
// `{name}` placeholders are filled by $t(key, { name: value }).
export const locales = {
    en: {
        skip: "Skip to content",
        founderBar: {
            label: "Founder price:",
            text: "Pro is $149 CAD, once, for the first 100 buyers."
        },
        nav: {
            label: "Main",
            home: "ocr-receipt, home",
            homeHref: "/",
            how: "How it works",
            math: "The math",
            pricing: "Pricing",
            faq: "FAQ",
            menu: "Menu",
            darkTheme: "Dark theme",
            lang: { label: "Français", href: "/fr", code: "fr" }
        },
        download: {
            label: "Download free",
            labelFor: "Download free for {os}",
            forSr: "Download for",
            chooserLabel: "Other platforms",
            macos: "macOS (.dmg)",
            windows: "Windows (.exe)",
            linux: "Linux (.AppImage)"
        },
        hero: {
            kicker: "Local AI for freelancers and solo contractors",
            titleLine1: "Your receipts,",
            titleLine2: "your computer,",
            titleLine3: "your software.",
            pitch: "Your own AI, running on your own computer. It's a small model built for one job: reading the vendor, date and total on your receipts and documents. That's why it needs no cloud, and why you only pay for it once.",
            proCta: "Pro: pay once",
            microDesktop: "The free version stays free. It isn't a trial, and you don't need an email or a card. Up to 15 receipts a month.",
            microPhone: "No account needed.",
            runsOn: "Runs on",
            trustLabel: "What you don't need",
            trust: ["No subscription", "No account", "Nothing uploaded"],
            peekAlt: "OCR Receipt batch screen",
            sealTitle: "Local AI",
            sealText: "Runs on your computer",
            aiTitle: "The AI runs on your computer, not in someone's cloud",
            ai: [
                { title: "On your machine", body: "Your receipts are read right on your computer. Nothing is uploaded, ever." },
                { title: "Small and focused", body: "A compact model trained for one job: pulling the vendor, date and total out of receipts and documents." },
                { title: "Works offline", body: "No internet needed to read your receipts. Your files never leave your disk." }
            ],
            confession: "At one point I was paying for half a dozen apps, up to $100 a month, just to keep a one-person business running. This app is how I got out of that. — Martin",
            receipt: {
                header: "Card statement",
                example: "Example",
                lines: [
                    ["RECEIPT SCANNER APP", "$12.00/mo"],
                    ["EXPENSE ADD-ON", "$9.00/mo"],
                    ["CLOUD DOC STORAGE", "$4.99/mo"],
                    ["\"PRICE ADJUSTMENT\"", "+$3.00/mo"]
                ],
                proName: "OCR RECEIPT PRO",
                proAmount: "$199.00",
                nextCharge: "NEXT CHARGE",
                never: "NEVER",
                cancelled: "CANCELLED",
                paidOnce: "PAID ONCE",
                caption: "An example card statement with four monthly subscriptions crossed out and stamped cancelled, and OCR Receipt Pro paid once at $199 with the next charge listed as never."
            }
        },
        tour: {
            title: "Drop in your receipts. Get back a file your accountant can use.",
            sub: "When you're the whole company, tax season shouldn't take your whole weekend.",
            more: "Not just receipts: invoices, bank statements, quotes, tax documents and business cards are read, renamed and filed the same way.",
            tablistLabel: "Tour steps",
            stepPrefix: "Step {n}:",
            note: "Real screenshots of the app, with sample receipts.",
            steps: [
                {
                    kicker: "STEP 1 · DROP",
                    title: "Drop a whole folder",
                    body: "Drag in PDFs or photos. They line up in a queue and get read one after another.",
                    caption: "Batches: five bills in the queue, scanned on your machine.",
                    alt: "Batch screen: five receipts read and ready to rename, with vendor, date, total and the new file name"
                },
                {
                    kicker: "STEP 2 · CHECK",
                    title: "Check what the AI read",
                    body: "The receipt is on the left, and what the app read is on the right: vendor, date, total and category. Fix anything in one click.",
                    caption: "Single PDF: load, OCR, extract, rename, archive.",
                    alt: "Single PDF screen: a Gordon Food Service invoice on the left, the vendor, date and total the app read on the right"
                },
                {
                    kicker: "STEP 3 · FILE",
                    title: "Find anything later",
                    body: "Each receipt is renamed and filed in a folder you choose. Search by vendor, project or category.",
                    caption: "Library: your archive, stored on your own disk.",
                    alt: "Library screen: a search for \"home\" finds the Home Depot receipt among ten archived receipts"
                },
                {
                    kicker: "AT A GLANCE",
                    title: "See what is left to do",
                    body: "How many receipts are done, which ones need a look, and whether the reader is ready.",
                    caption: "Dashboard: totals, queue and scanner status.",
                    alt: "Dashboard screen: total receipts, validation queue and OCR status at a glance"
                }
            ]
        },
        calc: {
            kicker: "What subscriptions cost",
            title: "Stop paying subscriptions that line Big Tech's pockets.",
            intro: "Pick roughly what you pay now for receipt software, and how long you expect to keep working for yourself.",
            monthlyLegend: "You pay per month",
            yearsLegend: "For how long",
            perMonthSr: "CAD per month",
            year: "1 year",
            years: "{n} years",
            footnote: "Amounts in CAD, before tax. Monthly prices are examples.",
            rentingFor: "Renting receipt software for {years}",
            subscription: "Subscription",
            pro: "OCR Receipt Pro",
            keepBefore: "You keep ",
            keepAfter: ". Pro pays for itself in month {month}.",
            cheaper: "Over a short stretch, renting costs less. Pro pays for itself in month {month}, then every month after is yours.",
            keepPlain: "You keep {amount}. Pro pays for itself in month {month}.",
            free: "Or keep using the free version and pay nothing.",
            live: "Renting for {years}: {total} CAD. Pro: {pro} once. {verdict}"
        },
        founder: {
            photoLabel: "Photo placeholder: Martin at his home desk",
            photoPlaceholder: "[YOUR PHOTO]",
            stats: "1 developer · 0 investors · 0 subscriptions",
            kicker: "From the person who built it",
            title: "Why there's no monthly fee",
            paragraphs: [
                "I run a one-person business. A while back I added up every app that billed me each month, and the total was hard to justify.",
                "So I built the receipt tool I wanted. It does one job well, it runs on my computer, and I paid for it once. You get the same deal.",
                "There are no investors pushing me to raise prices every year. Your receipts stay in a folder on your own disk, and if I ever stop working on OCR Receipt, the copy you bought keeps working."
            ],
            signature: "Martin Fournier, maker of OCR Receipt, Québec",
            supportStrong: "No sales team.",
            supportText: " When you write, you reach me. I handle sales, development and support."
        },
        pricing: {
            title: "Two plans. Neither is a subscription.",
            intro: "Over five years, a typical receipt-app subscription adds up to $1,176 to $2,201 CAD. Here is what OCR Receipt costs.",
            compareLabel: "Compare:",
            free: {
                name: "Free",
                price: "$0",
                tagline: "Free for good. It isn't a trial.",
                features: ["15 receipts a month", "Local AI, works offline", "CSV export"],
                platformsAll: "macOS, Windows and Linux",
                platformsNoLinux: "macOS and Windows",
                noEmailDesktop: "No email, no card",
                noEmailPhone: "No account needed"
            },
            pro: {
                name: "Pro",
                paidOnce: "PAID ONCE",
                wasSr: "Was ",
                regular: "$199",
                regularSuffix: " regular price",
                nowSr: "now ",
                price: "$149",
                priceSuffix: "CAD, once",
                founderLine: "Founder price for the first 100 buyers.",
                after: "After that, the regular price is $199.",
                features: [
                    "Unlimited receipts and batch processing",
                    "Local AI models on your machine",
                    "PDF and CSV reports by project",
                    "2 devices",
                    "2 years of updates included; your version works forever after"
                ],
                upgrade: "Need more than 15 receipts a month? That's a good sign for your business.",
                buy: "Buy Pro for $149"
            },
            shareText: "Can't pay? You can still help: tell a freelancer you know about OCR Receipt.",
            shareButton: "Send the link to a freelancer",
            shareCopied: "Link copied. Thanks for passing it on.",
            shareTitle: "OCR Receipt: receipt software you pay for once",
            fairUse: "We're all solo business owners here: if money's tight, take the free version, and once it starts paying off, going Pro helps one of us grow too.",
            firmBefore: "Running a bookkeeping firm? ",
            firmLink: "See the Firm licence",
            firmAfter: ".",
            cancelButton: "Looking for the cancel button?",
            cancelReveal: "There isn't one. You own it."
        },
        checkout: {
            titlePro: "Buy OCR Receipt Pro",
            titleFirm: "Firm licence",
            intro: "Enter your email address. Your licence key is sent there after purchase.",
            emailLabel: "Email address",
            close: "Close",
            cancel: "Cancel",
            submit: "Continue to payment",
            redirecting: "Redirecting…",
            error: "Something went wrong. Try again, or write to support@ocrreceipt.com.",
            emailRequired: "Enter your email address, for example name@example.com."
        },
        faq: {
            title: "Questions you might ask a one-person company",
            items: [
                {
                    q: "What happens if you get hit by a bus?",
                    a: "The app runs on your computer and your receipts are ordinary files in a folder you choose. Your licence is activated offline and never checks in with a server. If I stopped making ocr-receipt tomorrow, the version you own would keep working, and your files would stay yours."
                },
                {
                    q: "How do updates work if I only pay once?",
                    a: "Every update released in your first 2 years is included. After that, the version you have keeps working forever. If you want newer versions, you can renew for 2 more years of updates for $79 CAD. It's optional, and nobody bills you automatically."
                },
                {
                    q: "How can an AI run on my computer?",
                    a: "Because it's small and does one thing. The big chatbots know a little about everything and need a data centre. The model in OCR Receipt is about half a billion parameters, and it only learned to pull fields like vendor, date, total and invoice number out of documents. That fits on an ordinary computer, works offline, and nothing leaves your machine."
                },
                {
                    q: "Where does my data go?",
                    a: "Nowhere. The AI reads your receipts on your own machine. There is no account to create and nothing to upload, and your receipts aren't training anyone's AI."
                },
                {
                    q: "What if Pro isn't for me?",
                    a: "Email <a href=\"mailto:support@ocrreceipt.com\">support@ocrreceipt.com</a> within 30 days and I'll refund you, no questions asked. I read every message myself."
                },
                {
                    q: "Who is this not for?",
                    a: "Teams that need everyone syncing receipts to the same cloud workspace. OCR Receipt is built for a team of one."
                }
            ]
        },
        closing: {
            line1: "Own your tools.",
            line2: "Own your business.",
            subAll: "Use the computer you already own and make it work for you. One licence covers macOS, Windows and Linux.",
            subNoLinux: "Use the computer you already own and make it work for you. One licence covers macOS and Windows.",
            micro: "No account needed. Upgrade to Pro whenever you want."
        },
        footer: {
            madeIn: "Conçu au Québec par un travailleur autonome, pour les travailleurs autonomes.",
            madeInLang: "fr",
            noPopup: "No popup. No newsletter. You're welcome.",
            linksLabel: "Footer",
            blog: "Blog",
            blogHref: "/blog"
        }
    },
    fr: {
        skip: "Aller au contenu",
        founderBar: {
            label: "Prix fondateur :",
            text: "Pro est à 149 $ CA (paiement unique) pour les 100 premiers acheteurs."
        },
        nav: {
            label: "Principal",
            home: "ocr-receipt, accueil",
            homeHref: "/fr",
            how: "Comment ça marche",
            math: "Le calcul",
            pricing: "Tarifs",
            faq: "FAQ",
            menu: "Menu",
            darkTheme: "Thème sombre",
            lang: { label: "English", href: "/", code: "en" }
        },
        download: {
            label: "Télécharger gratuitement",
            labelFor: "Télécharger gratuitement pour {os}",
            forSr: "Télécharger pour",
            chooserLabel: "Autres plateformes",
            macos: "macOS (.dmg)",
            windows: "Windows (.exe)",
            linux: "Linux (.AppImage)"
        },
        hero: {
            kicker: "IA locale pour les pigistes et les travailleurs autonomes",
            titleLine1: "Vos reçus,",
            titleLine2: "votre ordinateur,",
            titleLine3: "votre logiciel.",
            pitch: "Votre propre IA, directement sur votre ordinateur. C'est un petit modèle conçu pour une seule tâche : extraire le fournisseur, la date et le total de vos reçus et documents. C'est pourquoi il fonctionne sans le nuage et se paie une seule fois.",
            proCta: "Pro : paiement unique",
            microDesktop: "La version gratuite l'est pour vrai. Ce n'est pas un essai, et nous ne demandons ni courriel ni carte de crédit. Jusqu'à 15 reçus par mois.",
            microPhone: "Aucun compte à créer.",
            runsOn: "Compatible avec :",
            trustLabel: "Ce dont vous n'avez pas besoin",
            trust: ["Aucun abonnement", "Aucun compte requis", "Aucun fichier envoyé dans le nuage"],
            peekAlt: "Écran des lots d'OCR Receipt",
            sealTitle: "IA locale",
            sealText: "Fonctionne sur votre ordinateur",
            aiTitle: "L'IA fonctionne sur votre ordinateur, pas sur des serveurs tiers",
            ai: [
                { title: "Sur votre machine", body: "Vos reçus sont analysés directement sur votre ordinateur. Rien n'est envoyé en ligne, jamais." },
                { title: "Compacte et spécialisée", body: "Un modèle léger entraîné pour une seule tâche : extraire le fournisseur, la date et le total de vos reçus et documents." },
                { title: "100 % hors ligne", body: "Pas besoin d'Internet pour traiter vos reçus. Vos fichiers ne quittent jamais votre disque dur." }
            ],
            confession: "« À un moment donné, je payais une demi-douzaine d'applications — jusqu'à 100 $ par mois — juste pour faire rouler mon entreprise. C'est en créant cet outil que j'ai mis fin à tout ça. » — Martin",
            receipt: {
                header: "Relevé de carte",
                example: "Exemple",
                lines: [
                    ["APPLI DE NUMÉRISATION", "12,00 $/mois"],
                    ["MODULE DE DÉPENSES", "9,00 $/mois"],
                    ["STOCKAGE INFONUAGIQUE", "4,99 $/mois"],
                    ["« AJUSTEMENT TARIFAIRE »", "+3,00 $/mois"]
                ],
                proName: "OCR RECEIPT PRO",
                proAmount: "199,00 $",
                nextCharge: "PROCHAIN PRÉLÈVEMENT",
                never: "JAMAIS",
                cancelled: "ANNULÉ",
                paidOnce: "PAYÉ UNE SEULE FOIS",
                caption: "Exemple de relevé de carte de crédit : quatre abonnements mensuels rayés avec la mention « annulé », et OCR Receipt Pro payé une seule fois à 199 $, avec « jamais » comme prochain prélèvement."
            }
        },
        tour: {
            title: "Vous déposez vos reçus. Vous obtenez un fichier prêt pour votre comptable.",
            sub: "Quand on porte tous les chapeaux dans son entreprise, la comptabilité ne devrait pas gruger toute la fin de semaine.",
            more: "Pas seulement pour les reçus : factures, relevés bancaires, soumissions, documents fiscaux et cartes professionnelles sont lus, renommés et classés de la même façon.",
            tablistLabel: "Étapes de la visite",
            stepPrefix: "Étape {n} :",
            note: "Vraies captures d'écran de l'application avec des reçus fictifs.",
            steps: [
                {
                    kicker: "ÉTAPE 1 · DÉPOSER",
                    title: "Déposez un dossier complet",
                    body: "Glissez-déposez vos PDF ou vos photos. Ils sont mis en file d'attente et traités l'un après l'autre.",
                    caption: "Traitement par lots : cinq factures en file d'attente, analysées localement sur votre machine.",
                    alt: "Écran des lots : cinq reçus lus et prêts à renommer, avec fournisseur, date, total et nouveau nom de fichier"
                },
                {
                    kicker: "ÉTAPE 2 · VÉRIFIER",
                    title: "Vérifiez les données extraites",
                    body: "Le reçu s'affiche à gauche, les données extraites à droite : fournisseur, date, total et catégorie. Un clic suffit pour corriger un détail.",
                    caption: "PDF unique : charger, numériser, extraire, renommer, archiver.",
                    alt: "Écran PDF unique : une facture Gordon Food Service à gauche, le fournisseur, la date et le total lus par l'application à droite"
                },
                {
                    kicker: "ÉTAPE 3 · CLASSER",
                    title: "Retrouvez tout facilement",
                    body: "Chaque reçu est renommé et classé automatiquement dans le dossier de votre choix. Recherchez par fournisseur, projet ou catégorie.",
                    caption: "Bibliothèque : vos archives, sur votre propre disque.",
                    alt: "Écran Bibliothèque : une recherche « home » trouve le reçu Home Depot parmi dix reçus archivés"
                },
                {
                    kicker: "EN UN COUP D'ŒIL",
                    title: "Voyez ce qui reste à faire",
                    body: "Voyez combien de reçus sont traités, lesquels demandent une vérification, et si le moteur de lecture est prêt.",
                    caption: "Tableau de bord : totaux, file d'attente et état du numériseur.",
                    alt: "Écran Tableau de bord : total des reçus, file de validation et état de l'OCR en un coup d'œil"
                }
            ]
        },
        calc: {
            kicker: "Le vrai coût des abonnements",
            title: "Arrêtez de payer des loyers mensuels qui engraissent les géants de la techno.",
            intro: "Estimez ce que vous coûte actuellement votre logiciel de gestion de reçus et le nombre d'années où vous comptez rester à votre compte.",
            monthlyLegend: "Coût mensuel actuel",
            yearsLegend: "Durée prévue",
            perMonthSr: "CA par mois",
            year: "1 an",
            years: "{n} ans",
            footnote: "Montants en dollars canadiens, avant taxes. Les tarifs mensuels sont présentés à titre d'exemple.",
            rentingFor: "Louer un logiciel de reçus pendant {years}",
            subscription: "Abonnement",
            pro: "OCR Receipt Pro",
            keepBefore: "Vous économisez ",
            keepAfter: ". Pro est rentabilisé dès le {month}e mois.",
            cheaper: "Sur une courte période, louer coûte moins cher. Pro est rentabilisé dès le {month}e mois; chaque mois suivant est à vous.",
            keepPlain: "Vous économisez {amount}. Pro est rentabilisé dès le {month}e mois.",
            free: "Ou restez sur la version gratuite, sans débourser un sou.",
            live: "Location pendant {years} : {total} CA. Pro : {pro}, une seule fois. {verdict}"
        },
        founder: {
            photoLabel: "Photo à venir : Martin à son bureau, à la maison",
            photoPlaceholder: "[YOUR PHOTO]",
            stats: "1 développeur · 0 investisseur · 0 abonnement",
            kicker: "Un mot du créateur",
            title: "Pourquoi il n'y a aucuns frais mensuels",
            paragraphs: [
                "Je suis à la tête d'une entreprise d'une seule personne. Un jour, j'ai additionné toutes les applications qui me facturaient chaque mois, et le total n'avait plus aucun sens.",
                "J'ai donc bâti l'outil de gestion de reçus que j'aurais aimé acheter. Il fait une seule chose et la fait bien, il tourne sur mon ordinateur, et il ne se paie qu'une fois. Je vous offre exactement la même formule.",
                "Aucun investisseur ne me met de pression pour hausser les tarifs chaque année. Vos reçus restent dans un dossier sur votre propre disque dur — et même si je devais un jour cesser le développement d'OCR Receipt, votre copie continuera de fonctionner indéfiniment."
            ],
            signature: "Martin Fournier, créateur d'OCR Receipt, Québec",
            supportStrong: "Pas d'équipe de vente.",
            supportText: " Quand vous m'écrivez, c'est moi qui vous réponds. Je m'occupe du développement, du soutien technique et du reste."
        },
        pricing: {
            title: "Deux forfaits. Aucun abonnement.",
            intro: "Sur cinq ans, un abonnement à une application de reçus coûte habituellement entre 1 176 $ et 2 201 $ CA. Voici les tarifs d'OCR Receipt.",
            compareLabel: "Comparer :",
            free: {
                name: "Gratuit",
                price: "0 $",
                tagline: "Gratuit pour de bon. Ce n'est pas une version d'essai.",
                features: ["15 reçus par mois", "IA locale, fonctionne hors ligne", "Exportation CSV"],
                platformsAll: "macOS, Windows et Linux",
                platformsNoLinux: "macOS et Windows",
                noEmailDesktop: "Aucun courriel ni carte de crédit requis",
                noEmailPhone: "Aucun compte à créer"
            },
            pro: {
                name: "Pro",
                paidOnce: "PAIEMENT UNIQUE",
                wasSr: "Avant ",
                regular: "199 $",
                regularSuffix: " prix régulier",
                nowSr: "maintenant ",
                price: "149 $",
                priceSuffix: "CA, une seule fois",
                founderLine: "Prix fondateur réservé aux 100 premiers acheteurs.",
                after: "Le tarif passera ensuite au prix régulier de 199 $.",
                features: [
                    "Reçus illimités et traitement par lots",
                    "Modèles d'IA locaux sur votre machine",
                    "Rapports PDF et CSV par projet",
                    "Valide sur 2 appareils",
                    "2 ans de mises à jour incluses (votre version reste fonctionnelle à vie par la suite)"
                ],
                upgrade: "Plus de 15 reçus par mois? C'est signe que les affaires vont bien.",
                buy: "Acheter Pro pour 149 $"
            },
            shareText: "Budget serré? Vous pouvez quand même donner un coup de main : parlez d'OCR Receipt à un pigiste de votre réseau.",
            shareButton: "Partager le lien avec un pigiste",
            shareCopied: "Lien copié. Merci de le faire circuler.",
            shareTitle: "OCR Receipt : un logiciel de reçus qu'on paie une seule fois",
            fairUse: "On est tous des travailleurs autonomes ici : si le budget est serré, utilisez la version gratuite. Le jour où elle vous fera gagner du temps et de l'argent, passer à Pro donnera un coup de pouce à l'un des nôtres.",
            firmBefore: "Vous avez un cabinet de tenue de livres? ",
            firmLink: "Découvrir la licence Cabinet",
            firmAfter: ".",
            cancelButton: "Vous cherchez le bouton d'annulation?",
            cancelReveal: "Il n'y en a pas. C'est à vous."
        },
        checkout: {
            titlePro: "Acheter OCR Receipt Pro",
            titleFirm: "Licence Cabinet",
            intro: "Entrez votre adresse courriel. Votre clé de licence y sera envoyée après l'achat.",
            emailLabel: "Adresse courriel",
            close: "Fermer",
            cancel: "Annuler",
            submit: "Continuer vers le paiement",
            redirecting: "Redirection…",
            error: "Une erreur est survenue. Réessayez, ou écrivez à support@ocrreceipt.com.",
            emailRequired: "Entrez votre adresse courriel, par exemple nom@exemple.com."
        },
        faq: {
            title: "Les vraies questions à poser à une entreprise solo",
            items: [
                {
                    q: "Que se passe-t-il s'il vous arrive un pépin demain matin?",
                    a: "L'application fonctionne directement sur votre ordinateur et vos reçus restent de simples fichiers rangés dans le dossier de votre choix. Votre licence s'active hors ligne et n'a jamais besoin de contacter un serveur. Si je devais arrêter le développement d'OCR Receipt demain matin, votre version continuerait de fonctionner normalement et vos fichiers resteraient entre vos mains."
                },
                {
                    q: "Comment fonctionnent les mises à jour avec un paiement unique?",
                    a: "Toutes les mises à jour publiées pendant vos 2 premières années sont incluses. Ensuite, votre version continue de fonctionner pour toujours. Si vous voulez les nouvelles versions, vous pouvez renouveler 2 autres années de mises à jour pour 79 $ CA. C'est facultatif, et personne ne vous facture automatiquement."
                },
                {
                    q: "Comment une IA peut-elle fonctionner directement sur mon ordinateur?",
                    a: "Parce qu'elle est petite et qu'elle fait une seule chose. Les grands robots conversationnels savent un peu de tout et ont besoin d'un centre de données. Le modèle d'OCR Receipt compte environ un demi-milliard de paramètres, et il a seulement appris à extraire des champs comme le fournisseur, la date, le total et le numéro de facture. Ça tient sur un ordinateur ordinaire, ça fonctionne hors ligne, et rien ne sort de votre machine."
                },
                {
                    q: "Où vont mes données?",
                    a: "Nulle part. L'IA lit vos reçus sur votre propre machine. Il n'y a aucun compte à créer, rien à téléverser, et vos reçus n'entraînent l'IA de personne."
                },
                {
                    q: "Et si la version Pro ne me convient pas?",
                    a: "Écrivez à <a href=\"mailto:support@ocrreceipt.com\">support@ocrreceipt.com</a> dans les 30 jours et je vous rembourse, sans poser de questions. Je lis chaque message moi-même."
                },
                {
                    q: "À qui cet outil ne s'adresse-t-il pas?",
                    a: "Les équipes qui ont besoin que tout le monde synchronise ses reçus dans le même espace infonuagique. OCR Receipt est fait pour une équipe d'une personne."
                }
            ]
        },
        closing: {
            line1: "Vos outils vous appartiennent.",
            line2: "Votre entreprise aussi.",
            subAll: "Faites travailler l'ordinateur que vous possédez déjà. Une seule licence compatible avec macOS, Windows et Linux.",
            subNoLinux: "Faites travailler l'ordinateur que vous possédez déjà. Une seule licence compatible avec macOS et Windows.",
            micro: "Aucun compte à créer. Passez à Pro quand vous voulez."
        },
        footer: {
            madeIn: "Conçu au Québec par un travailleur autonome, pour les travailleurs autonomes.",
            madeInLang: "",
            noPopup: "Pas de fenêtre surgissante (pop-up) ni d'infolettre. Bonne journée!",
            linksLabel: "Pied de page",
            blog: "Blogue",
            blogHref: "/fr/blog"
        }
    }
};
