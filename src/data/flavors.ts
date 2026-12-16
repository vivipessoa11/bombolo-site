/**
 * ============================================================================
 *  ΓΕΥΣΕΙΣ BOMBOLO — ΕΝΑ ΑΡΧΕΙΟ ΓΙΑ ΟΛΑ (src/data/flavors.ts)
 * ============================================================================
 *
 *  Εδώ ορίζονται: οι γεύσεις, ποιο κατάστημα τις έχει σήμερα στη βιτρίνα και
 *  η φωτογραφία τους. Δεν χρειάζεται να αγγίξετε άλλο αρχείο.
 *
 *  ΠΩΣ ΕΝΗΜΕΡΩΝΩ ΜΙΑ ΓΕΥΣΗ
 *  -----------------------
 *  Κάθε γεύση είναι μια γραμμή με αυτά τα πεδία:
 *
 *    id               Μοναδικό όνομα χωρίς κενά/τόνους (π.χ. 'pistacchio').
 *                     Το ίδιο όνομα έχει και η φωτογραφία: public/flavors/<id>.webp
 *
 *    name             Το όνομα όπως εμφανίζεται στον ιστότοπο. ΜΗΝ το αλλάζετε
 *                     εκτός αν αλλάξει πραγματικά το όνομα της γεύσης.
 *
 *    shops            Σε ποια καταστήματα υπάρχει ΣΗΜΕΡΑ στη βιτρίνα:
 *                       ['M']      -> μόνο Μητροπόλεως   (badge «Μ»)
 *                       ['F']      -> μόνο Τούμπα        (badge «Φ»)
 *                       ['M','F']  -> και στα δύο
 *                       []         -> σε κανένα / άγνωστο (δεν εμφανίζεται badge)
 *
 *    unavailable      Προαιρετικό. Καταστήματα όπου η γεύση ΑΝΗΚΕΙ στο ρεπερτόριο αλλά
 *                     ΔΕΝ είναι διαθέσιμη σήμερα. Εμφανίζεται στο τέλος της λίστας του
 *                     καταστήματος, διακριτικά σβησμένη, με την ένδειξη «Μη διαθέσιμο σήμερα»,
 *                     και ΔΕΝ μετράει στο «N γεύσεις σήμερα» ούτε στο «Βρες τη γεύση σου».
 *                       shops: ['M'], unavailable: ['F'] -> στη βιτρίνα του Μ, όχι σήμερα στο Φ
 *                       shops: [],    unavailable: ['F'] -> μόνο στο Φ, όχι σήμερα
 *                     ΠΡΟΣΟΧΗ: ο ίδιος κωδικός ΔΕΝ μπαίνει ποτέ και στα δύο (shops και
 *                     unavailable). Όταν η γεύση επιστρέψει στη βιτρίνα, μεταφέρετε τον
 *                     κωδικό από το unavailable στο shops.
 *
 *    shopsConfirmed   true  = έχει ελεγχθεί (π.χ. από φωτογραφία της βιτρίνας).
 *                     false = δεν ξέρουμε ακόμα -> βάλτε shops: [] και δεν
 *                             θα εμφανιστεί κανένα badge (δεν μαντεύουμε).
 *
 *    photo            Διαδρομή φωτογραφίας ή null. ΣΗΜ.: ο εξερευνητής γεύσεων δείχνει πλέον
 *                     τη σινιόρα του λογότυπου με το χρώμα της γεύσης (src/data/flavorColors.ts) και ΔΕΝ
 *                     χρησιμοποιεί το πεδίο photo· μένει στον τύπο για μελλοντική χρήση.
 *                       photo: '/flavors/pistacchio.webp' -> εμφανίζεται η φωτογραφία
 *                       photo: null                         -> εμφανίζεται ουδέτερο εικονίδιο
 *
 *    desc             Περιγραφή { GR: '...', EN: '...' }.
 *
 *    tag              Προαιρετικό. tag: 'seasonal' = εποχιακή (χριστουγεννιάτικη) γεύση·
 *                     εμφανίζεται η ένδειξη «Χριστουγεννιάτικο» στην κάρτα. Όταν τελειώσει
 *                     η εποχή, αφαιρέστε το 'M'/'F' από το shops (ή σβήστε τη γραμμή).
 *
 *  ΠΡΟΣΘΗΚΗ ΦΩΤΟΓΡΑΦΙΑΣ (2 βήματα)
 *  1) Βάλτε το αρχείο στο  public/flavors/<id>.webp  (τετράγωνη, ~600x600, webp)
 *  2) Αλλάξτε  photo: null  σε  photo: '/flavors/<id>.webp'
 *
 *  ΝΕΑ ΓΕΥΣΗ: αντιγράψτε μια γραμμή μέσα στη σωστή κατηγορία
 *  (crema / chocolate / sorbet / nosugar) και αλλάξτε τα πεδία.
 *
 *  Κωδικοί καταστημάτων: Μ = Μητροπόλεως 88,  Φ = Τούμπα  (στον κώδικα 'M' και 'F').
 *  Πηγή τωρινών δεδομένων:
 *    Μ (Μητροπόλεως 88): φωτογραφίες της βιτρίνας (3 Δεκ 2026) + δύο εποχιακές γεύσεις
 *                        (Μελομακάρονο, Κουραμπιές) που επιβεβαίωσε ο ιδιοκτήτης.
 *                        31 διαθέσιμες (συμπεριλαμβάνεται το Biscotto, επιβεβαιωμένο και για τα δύο καταστήματα), καμία στο unavailable.
 *    Φ (Τούμπα):         λίστα του ιδιοκτήτη με ημερομηνία 22.11.2026 + οι ίδιες δύο εποχιακές
 *                        γεύσεις (Μελομακάρονο, Κουραμπιές), εγκεκριμένες και για τα δύο
 *                        καταστήματα. 20 διαθέσιμες σήμερα και 8 μη διαθέσιμες σήμερα
 *                        (unavailable: ['F']): Ciocco & Frutti di Bosco, Dubai Chocolate, Mokka,
 *                        Banoffee, Mirtillo, Limone, Ciocco Mars, Carioca & Grand Marnier.
 *  Τα ονόματα ακολουθούν την ορθογραφία στα ταμπελάκια της βιτρίνας του Μ.
 *
 *  ΠΕΡΙΓΡΑΦΕΣ ΠΟΥ ΞΑΝΑΓΡΑΦΤΗΚΑΝ (GR + EN, μόνο από το όνομα/τα υλικά που υπήρχαν ήδη):
 *    fior-di-latte, cioccolato, ferrero, banana, mango, fragola, limone, passion-fruit.
 *  Όλες οι υπόλοιπες περιγραφές έμειναν ως είχαν.
 *
 *  ΝΕΕΣ ΠΕΡΙΓΡΑΦΕΣ (3 Δεκ 2026 — GR + EN, γραμμένες ΜΟΝΟ από το όνομα και όσα φαίνονται
 *  στο ταμπελάκι / στη λεκάνη· παρακαλούμε ελέγξτε τες):
 *    yogurt-frutti-di-bosco  Απαλή κρέμα γιαουρτιού με σάλτσα και φρούτα του δάσους.
 *                            Smooth yogurt cream with forest-fruit sauce and berries.
 *    cheese-cake             Κρέμα cheesecake με σάλτσα κόκκινων φρούτων και τρίμμα μπισκότου.
 *                            Cheesecake cream with red-fruit sauce and biscuit crumbs.
 *    lotus-biscoff           Κρέμα καραμελωμένου μπισκότου, με τριμμένο μπισκότο Lotus Biscoff.
 *                            Caramelised-biscuit cream with crushed Lotus Biscoff biscuit.
 *    melomakarono            Γιορτινή κρέμα εμπνευσμένη από το μελομακάρονο, με μέλι και καρύδι.
 *                            Festive cream inspired by melomakarono, the Greek Christmas cookie,
 *                            with honey and walnut.
 *    kourabies               Γιορτινή κρέμα εμπνευσμένη από τον κουραμπιέ, με καβουρδισμένο
 *                            αμύγδαλο και άχνη ζάχαρη.
 *                            Festive cream inspired by kourabies, the Greek Christmas shortbread,
 *                            with toasted almond and a dusting of icing sugar.
 *    ciocco-mars             Κρέμα σοκολάτας εμπνευσμένη από το Mars, με σοκολάτα και καραμέλα.
 *                            Chocolate cream inspired by Mars, with chocolate and caramel.
 *    kinder-bueno            Κρέμα εμπνευσμένη από το Kinder Bueno, με σοκολάτα και γκοφρέτα.
 *                            Cream inspired by Kinder Bueno, with chocolate and wafer.
 *    carioca-grand-marnier   Κρέμα σοκολάτας με καρύδι και Grand Marnier.
 *                            Chocolate cream with walnut and Grand Marnier.
 *    lila-pause              Κρέμα εμπνευσμένη από τη Lila Pause, με σοκολάτα και γκοφρέτα.
 *                            Cream inspired by Lila Pause, with chocolate and wafer.
 *
 *  ΝΕΕΣ ΠΕΡΙΓΡΑΦΕΣ ΓΙΑ ΤΗ ΛΙΣΤΑ ΤΗΣ ΤΟΥΜΠΑΣ (22.11.2026 — GR + EN, γραμμένες ΜΟΝΟ από το όνομα·
 *  παρακαλούμε ελέγξτε τες):
 *    yogurt-visciole         Κρέμα γιαουρτιού με βύσσινο (visciole).
 *                            Yogurt cream with visciole (sour cherries).
 *    ciocco-frutti-di-bosco  Κρέμα σοκολάτας με φρούτα του δάσους.
 *                            Chocolate cream with forest fruits.
 *    dubai-chocolate         Κρέμα σοκολάτας εμπνευσμένη από τη σοκολάτα Ντουμπάι, με φυστίκι
 *                            και κανταΐφι.
 *                            Chocolate cream inspired by Dubai chocolate, with pistachio and kataifi.
 *    mirtillo                Sorbet μύρτιλου, δροσερό και φρουτώδες.
 *                            Blueberry sorbet, refreshing and fruity.
 *  Επανήλθε επίσης το Biscotto (και στα δύο καταστήματα) με την παλιά του περιγραφή:
 *    biscotto                Λευκή κρέμα με κομμάτια σκούρου μπισκότου.
 *                            White cream with dark cookie pieces.
 * ============================================================================
 */

export type FlavorCategory = 'crema' | 'chocolate' | 'sorbet' | 'nosugar';
export type ShopCode = 'M' | 'F';

export interface Flavor {
   id: string;
   name: string;
   /** Καταστήματα όπου η γεύση είναι ΔΙΑΘΕΣΙΜΗ σήμερα. */
   shops: ShopCode[];
   /** Προαιρετικό: καταστήματα όπου η γεύση ανήκει στο ρεπερτόριο αλλά ΔΕΝ είναι διαθέσιμη σήμερα.
    *  Ένας κωδικός δεν εμφανίζεται ποτέ ταυτόχρονα στο shops και στο unavailable. */
   unavailable?: ShopCode[];
   shopsConfirmed: boolean;
   photo: string | null;
   /** Προαιρετικό: 'seasonal' = εποχιακή (χριστουγεννιάτικη) γεύση — ένδειξη «Χριστουγεννιάτικο» στην κάρτα. */
   tag?: 'seasonal';
   /** Προαιρετικό: θερμίδες ανά 100 g (κατά προσέγγιση). Εμφανίζεται μόνο αν συμπληρωθεί. */
   kcal?: number;
   desc: { GR: string; EN: string };
}

export const SHOPS: Record<ShopCode, { badge: string; GR: string; EN: string }> = {
   M: { badge: 'Μ', GR: 'Μητροπόλεως', EN: 'Mitropoleos' },
   F: { badge: 'Φ', GR: 'Τούμπα', EN: 'Toumba' },
};

export const flavorData: Record<FlavorCategory, Flavor[]> = {
   crema: [
      // Εποχιακές (Χριστούγεννα) — πρώτες, για να φαίνονται νωρίς στο πλέγμα.
      { id: 'melomakarono', name: 'Μελομακάρονο', shops: ['M', 'F'], shopsConfirmed: true, photo: null, tag: 'seasonal',
        desc: { GR: 'Γιορτινή κρέμα εμπνευσμένη από το μελομακάρονο, με μέλι και καρύδι.', EN: 'Festive cream inspired by melomakarono, the Greek Christmas cookie, with honey and walnut.' } },
      { id: 'kourabies', name: 'Κουραμπιές', shops: ['M', 'F'], shopsConfirmed: true, photo: null, tag: 'seasonal',
        desc: { GR: 'Γιορτινή κρέμα εμπνευσμένη από τον κουραμπιέ, με καβουρδισμένο αμύγδαλο και άχνη ζάχαρη.', EN: 'Festive cream inspired by kourabies, the Greek Christmas shortbread, with toasted almond and a dusting of icing sugar.' } },
      { id: 'pistacchio', name: 'Pistacchio Siciliano', shops: ['M', 'F'], shopsConfirmed: true, photo: null,
        desc: { GR: 'Κρέμα φυστικιού βιολογικής καλλιέργειας από το Bronte της Σικελίας.', EN: 'Organic Pistachio cream from Bronte, Sicily.' } },
      { id: 'nocciolla', name: 'Nocciola di Piemonte', shops: ['M'], shopsConfirmed: true, photo: null,
        desc: { GR: 'Καθαρό φουντούκι από το Πιεμόντε, Ιταλία.', EN: 'Pure Hazelnut originating from Piedmont, Italy.' } },
      { id: 'tiramisu', name: 'Tiramisu', shops: ['M', 'F'], shopsConfirmed: true, photo: null,
        desc: { GR: 'Ιταλικό γλυκό με τυρί Μασκαρπόνε και λικέρ καφέ.', EN: 'Italian dessert with Mascarpone cheese and coffee liqueur.' } },
      { id: 'mokka', name: 'Mokka', shops: ['M'], unavailable: ['F'], shopsConfirmed: true, photo: null,
        desc: { GR: 'Κρέμα με καφέ Espresso και Nescafe.', EN: 'Cream with Espresso coffee and Nescafe.' } },
      { id: 'stracciatella', name: 'Stracciatella', shops: ['M', 'F'], shopsConfirmed: true, photo: null,
        desc: { GR: 'Κρέμα με κομμάτια σοκολάτας.', EN: 'Cream with chocolate pieces.' } },
      { id: 'biscotto', name: 'Biscotto', shops: ['M', 'F'], shopsConfirmed: true, photo: null,
        desc: { GR: 'Λευκή κρέμα με κομμάτια σκούρου μπισκότου.', EN: 'White cream with dark cookie pieces.' } },
      { id: 'kaimaki', name: 'Kaimaki', shops: [], shopsConfirmed: true, photo: null,
        desc: { GR: 'Κρέμα με σαλέπι και άρωμα μαστίχας.', EN: 'Cream with salepi and mastic aroma.' } },
      { id: 'fior-di-latte', name: 'Fior di Latte', shops: ['M'], shopsConfirmed: true, photo: null,
        desc: { GR: 'Βελούδινη λευκή κρέμα από ανθόγαλα, στην πιο καθαρή της γεύση.', EN: 'Velvety white milk-cream gelato, in its purest taste.' } },
      { id: 'malaga', name: 'Malaga', shops: ['M'], shopsConfirmed: true, photo: null,
        desc: { GR: 'Κρέμα με Ρούμι και σταφίδες.', EN: 'Cream with Rum and raisins.' } },
      { id: 'crema-di-nona', name: 'Crema di Nonna', shops: ['M'], shopsConfirmed: true, photo: null,
        desc: { GR: 'Κρέμα με αυγά, πατισερί λεμονιού και μπισκότο κανέλας.', EN: 'Cream with eggs, lemon patisserie, and cinnamon cookie.' } },
      { id: 'pavlova', name: 'Pavlova', shops: ['M', 'F'], shopsConfirmed: true, photo: null,
        desc: { GR: 'Γλυκό μαρέγκας με σάλτσα φράουλας.', EN: 'Meringue sweet with Strawberry Sauce.' } },
      { id: 'belem', name: 'Belem', shops: ['M', 'F'], shopsConfirmed: true, photo: null,
        desc: { GR: 'Αλατισμένη Καραμέλα.', EN: 'Salted Caramel.' } },
      { id: 'banoffee', name: 'Banoffee', shops: ['M'], unavailable: ['F'], shopsConfirmed: true, photo: null,
        desc: { GR: 'Καραμέλα Toffee και Μπανάνα.', EN: 'Toffee Caramel and Banana.' } },
      { id: 'vanilla', name: 'Vaniglia', shops: ['M', 'F'], shopsConfirmed: true, photo: null,
        desc: { GR: 'Κρέμα με εκχύλισμα Βανίλιας Μαδαγασκάρης.', EN: 'Cream with Madagascar Vanilla extract.' } },
      { id: 'yogurt-frutti-di-bosco', name: 'Yogurt & Frutti di Bosco', shops: ['M'], shopsConfirmed: true, photo: null,
        desc: { GR: 'Απαλή κρέμα γιαουρτιού με σάλτσα και φρούτα του δάσους.', EN: 'Smooth yogurt cream with forest-fruit sauce and berries.' } },
      { id: 'yogurt-visciole', name: 'Yogurt & Visciole', shops: ['F'], shopsConfirmed: true, photo: null,
        desc: { GR: 'Κρέμα γιαουρτιού με βύσσινο (visciole).', EN: 'Yogurt cream with visciole (sour cherries).' } },
      { id: 'cheese-cake', name: 'Cheese Cake', shops: ['M', 'F'], shopsConfirmed: true, photo: null,
        desc: { GR: 'Κρέμα cheesecake με σάλτσα κόκκινων φρούτων και τρίμμα μπισκότου.', EN: 'Cheesecake cream with red-fruit sauce and biscuit crumbs.' } },
      { id: 'lotus-biscoff', name: 'Lotus Biscoff', shops: ['M', 'F'], shopsConfirmed: true, photo: null,
        desc: { GR: 'Κρέμα καραμελωμένου μπισκότου, με τριμμένο μπισκότο Lotus Biscoff.', EN: 'Caramelised-biscuit cream with crushed Lotus Biscoff biscuit.' } },
   ],
   chocolate: [
      { id: 'cioccolato', name: 'Cioccolato', shops: ['M', 'F'], shopsConfirmed: true, photo: null,
        desc: { GR: 'Κλασική σοκολάτα, πλούσια και βελούδινη.', EN: 'Classic chocolate, rich and velvety.' } },
      { id: 'gianduja', name: 'Gianduia', shops: ['M', 'F'], shopsConfirmed: true, photo: null,
        desc: { GR: 'Πραλίνα σοκολάτας με φουντούκι.', EN: 'Chocolate praline with hazelnut.' } },
      { id: 'ferrero', name: 'Ferrero Rocher', shops: ['M', 'F'], shopsConfirmed: true, photo: null,
        desc: { GR: 'Βελούδινη κρέμα σοκολάτας, εμπνευσμένη από το αγαπημένο πραλινάκι Ferrero.', EN: 'Velvety chocolate cream inspired by the much-loved Ferrero praline.' } },
      { id: 'nutella', name: 'Nutella', shops: ['M', 'F'], shopsConfirmed: true, photo: null,
        desc: { GR: 'Απαλή σοκολάτα με κρέμα φουντουκιού.', EN: 'Smooth chocolate with hazelnut cream.' } },
      { id: 'bounty', name: 'Bounty', shops: ['M'], shopsConfirmed: true, photo: null,
        desc: { GR: 'Παγωτό καρύδας με σάλτσα σοκολάτας.', EN: 'Coconut ice cream with chocolate sauce.' } },
      { id: 'snickers', name: 'Snickers', shops: ['M'], shopsConfirmed: true, photo: null,
        desc: { GR: 'Κρέμα με φυστίκι, καραμέλα και επικάλυψη σοκολάτας.', EN: 'Cream with peanut, caramel and chocolate coating.' } },
      { id: 'bitter', name: 'Cioccolato Bitter', shops: ['M', 'F'], shopsConfirmed: true, photo: null,
        desc: { GR: 'Sorbet Σοκολάτας 58% (Χωρίς Γάλα).', EN: '58% Chocolate Sorbet (Dairy Free).' } },
      { id: 'ciocco-mars', name: 'Ciocco Mars', shops: ['M'], unavailable: ['F'], shopsConfirmed: true, photo: null,
        desc: { GR: 'Κρέμα σοκολάτας εμπνευσμένη από το Mars, με σοκολάτα και καραμέλα.', EN: 'Chocolate cream inspired by Mars, with chocolate and caramel.' } },
      { id: 'kinder-bueno', name: 'Kinder Bueno', shops: ['M', 'F'], shopsConfirmed: true, photo: null,
        desc: { GR: 'Κρέμα εμπνευσμένη από το Kinder Bueno, με σοκολάτα και γκοφρέτα.', EN: 'Cream inspired by Kinder Bueno, with chocolate and wafer.' } },
      { id: 'carioca-grand-marnier', name: 'Carioca & Grand Marnier', shops: ['M'], unavailable: ['F'], shopsConfirmed: true, photo: null,
        desc: { GR: 'Κρέμα σοκολάτας με καρύδι και Grand Marnier.', EN: 'Chocolate cream with walnut and Grand Marnier.' } },
      { id: 'lila-pause', name: 'Lila Pause', shops: ['M'], shopsConfirmed: true, photo: null,
        desc: { GR: 'Κρέμα εμπνευσμένη από τη Lila Pause, με σοκολάτα και γκοφρέτα.', EN: 'Cream inspired by Lila Pause, with chocolate and wafer.' } },
      { id: 'ciocco-frutti-di-bosco', name: 'Ciocco & Frutti di Bosco', shops: [], unavailable: ['F'], shopsConfirmed: true, photo: null,
        desc: { GR: 'Κρέμα σοκολάτας με φρούτα του δάσους.', EN: 'Chocolate cream with forest fruits.' } },
      { id: 'dubai-chocolate', name: 'Dubai Chocolate', shops: [], unavailable: ['F'], shopsConfirmed: true, photo: null,
        desc: { GR: 'Κρέμα σοκολάτας εμπνευσμένη από τη σοκολάτα Ντουμπάι, με φυστίκι και κανταΐφι.', EN: 'Chocolate cream inspired by Dubai chocolate, with pistachio and kataifi.' } },
   ],
   sorbet: [
      { id: 'banana', name: 'Banana', shops: [], shopsConfirmed: true, photo: null,
        desc: { GR: 'Sorbet μπανάνας, απαλό και αρωματικό.', EN: 'Banana sorbet, smooth and aromatic.' } },
      { id: 'mango', name: 'Mango', shops: ['M', 'F'], shopsConfirmed: true, photo: null,
        desc: { GR: 'Sorbet μάνγκο, δροσερό και εξωτικό.', EN: 'Mango sorbet, refreshing and exotic.' } },
      { id: 'fragola', name: 'Fragola', shops: ['M', 'F'], shopsConfirmed: true, photo: null,
        desc: { GR: 'Sorbet φράουλας, δροσερό και αρωματικό.', EN: 'Strawberry sorbet, refreshing and fragrant.' } },
      { id: 'limone', name: 'Limone', shops: [], unavailable: ['F'], shopsConfirmed: true, photo: null,
        desc: { GR: 'Sorbet λεμονιού, δροσερό και ζωηρό.', EN: 'Lemon sorbet, refreshing and zesty.' } },
      { id: 'framboise', name: 'Framboise', shops: [], shopsConfirmed: true, photo: null,
        desc: { GR: 'Sorbet βατόμουρου.', EN: 'Raspberry fruit based sorbet.' } },
      { id: 'passion-fruit', name: 'Passion Fruit', shops: [], shopsConfirmed: true, photo: null,
        desc: { GR: 'Sorbet passion fruit, δροσερό και αρωματικό.', EN: 'Passion fruit sorbet, refreshing and aromatic.' } },
      { id: 'mirtillo', name: 'Mirtillo', shops: [], unavailable: ['F'], shopsConfirmed: true, photo: null,
        desc: { GR: 'Sorbet μύρτιλου, δροσερό και φρουτώδες.', EN: 'Blueberry sorbet, refreshing and fruity.' } },
   ],
   nosugar: [
      { id: 'pistacchio-0', name: 'Pistacchio 0%', shops: [], shopsConfirmed: false, photo: null,
        desc: { GR: 'Κρέμα φυστικιού χωρίς ζάχαρη.', EN: 'Pistachio cream, no added sugar.' } },
      { id: 'cioccolato-0', name: 'Cioccolato 0%', shops: [], shopsConfirmed: false, photo: null,
        desc: { GR: 'Σοκολάτα χωρίς ζάχαρη.', EN: 'Chocolate, no added sugar.' } },
      { id: 'fior-di-latte-0', name: 'Fior di Latte 0%', shops: [], shopsConfirmed: false, photo: null,
        desc: { GR: 'ΑΝΘΟΓΑΛΑ χωρίς ζάχαρη.', EN: 'Fior di Latte, no added sugar.' } },
      { id: 'fragola-0', name: 'Fragola 0%', shops: [], shopsConfirmed: false, photo: null,
        desc: { GR: 'Φράουλα χωρίς ζάχαρη.', EN: 'Strawberry, no added sugar.' } },
   ],
};
