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
 *    shopsConfirmed   true  = έχει ελεγχθεί (π.χ. από τη λίστα Wolt).
 *                     false = δεν ξέρουμε ακόμα -> βάλτε shops: [] και δεν
 *                             θα εμφανιστεί κανένα badge (δεν μαντεύουμε).
 *
 *    photo            Διαδρομή φωτογραφίας ή null. ΣΗΜ.: ο εξερευνητής γεύσεων δείχνει πλέον
 *                     εικονογραφήσεις (components/FlavorArt.tsx, με βάση το id) και ΔΕΝ
 *                     χρησιμοποιεί το πεδίο photo· μένει στον τύπο για μελλοντική χρήση.
 *                       photo: '/flavors/pistacchio.webp' -> εμφανίζεται η φωτογραφία
 *                       photo: null                         -> εμφανίζεται ουδέτερο εικονίδιο
 *
 *    desc             Περιγραφή { GR: '...', EN: '...' }.
 *
 *  ΠΡΟΣΘΗΚΗ ΦΩΤΟΓΡΑΦΙΑΣ (2 βήματα)
 *  1) Βάλτε το αρχείο στο  public/flavors/<id>.webp  (τετράγωνη, ~600x600, webp)
 *  2) Αλλάξτε  photo: null  σε  photo: '/flavors/<id>.webp'
 *
 *  ΝΕΑ ΓΕΥΣΗ: αντιγράψτε μια γραμμή μέσα στη σωστή κατηγορία
 *  (crema / chocolate / sorbet / nosugar) και αλλάξτε τα πεδία.
 *
 *  Κωδικοί καταστημάτων: Μ = Μητροπόλεως 88,  Φ = Τούμπα  (στον κώδικα 'M' και 'F').
 *  Πηγή τωρινών δεδομένων: λίστες γεύσεων Wolt (status enabled = στη βιτρίνα).
 *
 *  ΠΕΡΙΓΡΑΦΕΣ ΠΟΥ ΞΑΝΑΓΡΑΦΤΗΚΑΝ (GR + EN, μόνο από το όνομα/τα υλικά που υπήρχαν ήδη):
 *    fior-di-latte, cioccolato, ferrero, banana, mango, fragola, limone, passion-fruit.
 *  Όλες οι υπόλοιπες περιγραφές έμειναν ως είχαν.
 * ============================================================================
 */

export type FlavorCategory = 'crema' | 'chocolate' | 'sorbet' | 'nosugar';
export type ShopCode = 'M' | 'F';

export interface Flavor {
   id: string;
   name: string;
   shops: ShopCode[];
   shopsConfirmed: boolean;
   photo: string | null;
   /** Προαιρετικό: id εικονογράφησης (components/FlavorArt.tsx) αν διαφέρει από το id της γεύσης. */
   art?: string;
   desc: { GR: string; EN: string };
}

export const SHOPS: Record<ShopCode, { badge: string; GR: string; EN: string }> = {
   M: { badge: 'Μ', GR: 'Μητροπόλεως', EN: 'Mitropoleos' },
   F: { badge: 'Φ', GR: 'Τούμπα', EN: 'Toumba' },
};

export const flavorData: Record<FlavorCategory, Flavor[]> = {
   crema: [
      { id: 'pistacchio', name: 'Pistacchio', shops: ['M', 'F'], shopsConfirmed: true, photo: null,
        desc: { GR: 'Κρέμα φυστικιού βιολογικής καλλιέργειας από το Bronte της Σικελίας.', EN: 'Organic Pistachio cream from Bronte, Sicily.' } },
      { id: 'nocciolla', name: 'Nocciolla', shops: ['M'], shopsConfirmed: true, photo: null,
        desc: { GR: 'Καθαρό φουντούκι από το Πιεμόντε, Ιταλία.', EN: 'Pure Hazelnut originating from Piedmont, Italy.' } },
      { id: 'tiramisu', name: 'Tiramisu', shops: ['M', 'F'], shopsConfirmed: true, photo: null,
        desc: { GR: 'Ιταλικό γλυκό με τυρί Μασκαρπόνε και λικέρ καφέ.', EN: 'Italian dessert with Mascarpone cheese and coffee liqueur.' } },
      { id: 'mokka', name: 'Mokka', shops: ['M', 'F'], shopsConfirmed: true, photo: null,
        desc: { GR: 'Κρέμα με καφέ Espresso και Nescafe.', EN: 'Cream with Espresso coffee and Nescafe.' } },
      { id: 'stracciatella', name: 'Stracciatella', shops: ['M'], shopsConfirmed: true, photo: null,
        desc: { GR: 'Κρέμα με κομμάτια σοκολάτας.', EN: 'Cream with chocolate pieces.' } },
      { id: 'kaimaki', name: 'Kaimaki', shops: [], shopsConfirmed: true, photo: null,
        desc: { GR: 'Κρέμα με σαλέπι και άρωμα μαστίχας.', EN: 'Cream with salepi and mastic aroma.' } },
      { id: 'fior-di-latte', name: 'Fior di Latte', shops: ['M'], shopsConfirmed: true, photo: null,
        desc: { GR: 'Βελούδινη λευκή κρέμα από ανθόγαλα, στην πιο καθαρή της γεύση.', EN: 'Velvety white milk-cream gelato, in its purest taste.' } },
      { id: 'malaga', name: 'Malaga', shops: ['M'], shopsConfirmed: true, photo: null,
        desc: { GR: 'Κρέμα με Ρούμι και σταφίδες.', EN: 'Cream with Rum and raisins.' } },
      { id: 'crema-di-nona', name: 'Crema di Nona', shops: ['M'], shopsConfirmed: true, photo: null,
        desc: { GR: 'Κρέμα με αυγά, πατισερί λεμονιού και μπισκότο κανέλας.', EN: 'Cream with eggs, lemon patisserie, and cinnamon cookie.' } },
      { id: 'pavlova', name: 'Pavlova', shops: ['M', 'F'], shopsConfirmed: true, photo: null,
        desc: { GR: 'Γλυκό μαρέγκας με σάλτσα φράουλας.', EN: 'Meringue sweet with Strawberry Sauce.' } },
      { id: 'belem', name: 'Belem', shops: ['M'], shopsConfirmed: true, photo: null,
        desc: { GR: 'Αλατισμένη Καραμέλα.', EN: 'Salted Caramel.' } },
      { id: 'banoffee', name: 'Banoffee', shops: ['M', 'F'], shopsConfirmed: true, photo: null,
        desc: { GR: 'Καραμέλα Toffee και Μπανάνα.', EN: 'Toffee Caramel and Banana.' } },
      { id: 'vanilla', name: 'Vanilla', shops: ['M', 'F'], shopsConfirmed: true, photo: null,
        desc: { GR: 'Κρέμα με εκχύλισμα Βανίλιας Μαδαγασκάρης.', EN: 'Cream with Madagascar Vanilla extract.' } },
   ],
   chocolate: [
      { id: 'cioccolato', name: 'Cioccolato / Ciocco', shops: ['M', 'F'], shopsConfirmed: true, photo: null,
        desc: { GR: 'Κλασική σοκολάτα, πλούσια και βελούδινη.', EN: 'Classic chocolate, rich and velvety.' } },
      { id: 'gianduja', name: 'Gianduja', shops: ['M', 'F'], shopsConfirmed: true, photo: null,
        desc: { GR: 'Πραλίνα σοκολάτας με φουντούκι.', EN: 'Chocolate praline with hazelnut.' } },
      { id: 'ferrero', name: 'Ferrero', shops: ['M', 'F'], shopsConfirmed: true, photo: null,
        desc: { GR: 'Βελούδινη κρέμα σοκολάτας, εμπνευσμένη από το αγαπημένο πραλινάκι Ferrero.', EN: 'Velvety chocolate cream inspired by the much-loved Ferrero praline.' } },
      { id: 'nutella', name: 'Nutella', shops: ['F'], shopsConfirmed: true, photo: null,  // Μ: ασυμφωνία στο Wolt (1 λίστα ανενεργό, 1 ενεργό) -> δεν δηλώνεται
        desc: { GR: 'Απαλή σοκολάτα με κρέμα φουντουκιού.', EN: 'Smooth chocolate with hazelnut cream.' } },
      { id: 'bounty', name: 'Bounty', shops: [], shopsConfirmed: true, photo: null,
        desc: { GR: 'Παγωτό καρύδας με σάλτσα σοκολάτας.', EN: 'Coconut ice cream with chocolate sauce.' } },
      { id: 'snickers', name: 'Snickers', shops: ['M'], shopsConfirmed: true, photo: null,
        desc: { GR: 'Κρέμα με φυστίκι, καραμέλα και επικάλυψη σοκολάτας.', EN: 'Cream with peanut, caramel and chocolate coating.' } },
      { id: 'bitter', name: 'Bitter', shops: ['M', 'F'], shopsConfirmed: true, photo: null,
        desc: { GR: 'Sorbet Σοκολάτας 62% (Χωρίς Γάλα).', EN: '62% Chocolate Sorbet (Dairy Free).' } },
   ],
   sorbet: [
      { id: 'banana', name: 'Banana', shops: [], shopsConfirmed: true, photo: null,
        desc: { GR: 'Sorbet μπανάνας, απαλό και αρωματικό.', EN: 'Banana sorbet, smooth and aromatic.' } },
      { id: 'mango', name: 'Mango', shops: ['M', 'F'], shopsConfirmed: true, photo: null,
        desc: { GR: 'Sorbet μάνγκο, δροσερό και εξωτικό.', EN: 'Mango sorbet, refreshing and exotic.' } },
      { id: 'fragola', name: 'Fragola', shops: ['M', 'F'], shopsConfirmed: true, photo: null,
        desc: { GR: 'Sorbet φράουλας, δροσερό και αρωματικό.', EN: 'Strawberry sorbet, refreshing and fragrant.' } },
      { id: 'limone', name: 'Limone', shops: ['F'], shopsConfirmed: true, photo: null,
        desc: { GR: 'Sorbet λεμονιού, δροσερό και ζωηρό.', EN: 'Lemon sorbet, refreshing and zesty.' } },
      { id: 'framboise', name: 'Framboise', shops: [], shopsConfirmed: true, photo: null,
        desc: { GR: 'Sorbet βατόμουρου.', EN: 'Raspberry fruit based sorbet.' } },
      { id: 'passion-fruit', name: 'Passion Fruit', shops: [], shopsConfirmed: true, photo: null,
        desc: { GR: 'Sorbet passion fruit, δροσερό και αρωματικό.', EN: 'Passion fruit sorbet, refreshing and aromatic.' } },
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
