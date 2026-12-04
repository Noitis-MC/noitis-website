import type { NoitisLanguage } from '../i18n/LanguageContext'
import type { ProductSlug } from './productCatalog'

export type CompanyPageSlug = 'products' | 'how-we-build' | 'about' | 'contact'

export type CompanySection = {
  title: string
  paragraphs: string[]
  questions?: string[]
}

export type CompanyPageCopy = {
  eyebrow: string
  title: string
  intro: string
  sections: CompanySection[]
  /** Contact page only: a short reassurance shown next to the email button. */
  note?: string
}

export type DirectoryProductCopy = {
  category: string
  intro: string
  problemLabel: string
  problem: string
  cta: string
}

export const companyPageContent: Record<CompanyPageSlug, Record<NoitisLanguage, CompanyPageCopy>> = {
  products: {
    en: {
      eyebrow: 'Noitis products',
      title: 'Six products for six different problems',
      intro: 'Each product started with a different situation we thought could be handled better. Some are about running a business, some about money, some about software systems and one about everyday family life. They don’t need to merge into one product. Each one just needs to solve its own problem well.',
      sections: [],
    },
    el: {
      eyebrow: 'Προϊόντα Noitis',
      title: 'Έξι προϊόντα για έξι διαφορετικά προβλήματα',
      intro: 'Κάθε προϊόν ξεκίνησε από μια διαφορετική κατάσταση που πιστεύαμε ότι μπορεί να γίνει καλύτερα. Κάποια αφορούν τη λειτουργία μιας επιχείρησης, κάποια τα χρήματα, κάποια τα συστήματα λογισμικού και ένα την καθημερινή ζωή της οικογένειας. Δεν χρειάζεται να γίνουν ένα προϊόν. Αρκεί το καθένα να λύνει καλά το δικό του πρόβλημα.',
      sections: [],
    },
  },
  'how-we-build': {
    en: {
      eyebrow: 'How we build',
      title: 'The problem matters more than the feature list',
      intro: 'A product can have a long list of features and still make life harder for the people using it. We try to work the other way round. We start with the situation we want to improve and then decide what the product actually needs.',
      sections: [
        {
          title: 'We learn the workflow first',
          paragraphs: ['Before deciding what the system should do, we look at what people already do. These questions usually tell us more than any feature list.'],
          questions: ['What information do they need?', 'Where does it come from?', 'What happens when something goes wrong?', 'Which parts rely on memory?', 'Which parts are repeated by hand?', 'Where does a mistake become expensive?'],
        },
        {
          title: 'We want decisions people can understand',
          paragraphs: ['When a system produces an important result, the person using it should be able to understand why. The answer should live in the system, not only in the head of whoever built it.'],
          questions: ['Why was this booking rejected?', 'Why is this payment still pending?', 'Why did this pay amount change?', 'Why is this database object affected?', 'Why does this AI action need approval?'],
        },
        {
          title: 'We automate with care',
          paragraphs: ['Automation helps when it removes work nobody should have to repeat. That doesn’t mean every decision should vanish into an automated process. When something needs a person’s authority, the product should make that line obvious.'],
        },
        {
          title: 'We build for messy situations',
          paragraphs: ['Real systems don’t get perfect data or perfect users. Plans change, connections fail, people make mistakes, records are incomplete and resources become unavailable. We treat these cases as part of the product from the start instead of leaving them for later.'],
        },
      ],
    },
    el: {
      eyebrow: 'Πώς δημιουργούμε',
      title: 'Το πρόβλημα μετράει περισσότερο από τη λίστα λειτουργιών',
      intro: 'Ένα προϊόν μπορεί να έχει μεγάλη λίστα λειτουργιών και παρ’ όλα αυτά να δυσκολεύει όσους το χρησιμοποιούν. Εμείς δουλεύουμε ανάποδα. Ξεκινάμε από την κατάσταση που θέλουμε να βελτιώσουμε και μετά αποφασίζουμε τι χρειάζεται πραγματικά το προϊόν.',
      sections: [
        {
          title: 'Μαθαίνουμε πρώτα τη ροή της δουλειάς',
          paragraphs: ['Πριν αποφασίσουμε τι πρέπει να κάνει το σύστημα, κοιτάμε τι κάνουν ήδη οι άνθρωποι. Αυτές οι ερωτήσεις συνήθως μας λένε περισσότερα από οποιαδήποτε λίστα λειτουργιών.'],
          questions: ['Ποια πληροφορία χρειάζονται;', 'Από πού έρχεται;', 'Τι γίνεται όταν κάτι πάει στραβά;', 'Ποια σημεία βασίζονται στη μνήμη;', 'Τι επαναλαμβάνεται με το χέρι;', 'Πότε ένα λάθος γίνεται ακριβό;'],
        },
        {
          title: 'Θέλουμε αποφάσεις που εξηγούνται',
          paragraphs: ['Όταν ένα σύστημα βγάζει ένα σημαντικό αποτέλεσμα, ο χρήστης πρέπει να μπορεί να καταλάβει γιατί. Η απάντηση πρέπει να υπάρχει μέσα στο σύστημα και όχι μόνο στο μυαλό εκείνου που το έφτιαξε.'],
          questions: ['Γιατί απορρίφθηκε αυτή η κράτηση;', 'Γιατί εκκρεμεί ακόμη αυτή η πληρωμή;', 'Γιατί άλλαξε αυτό το ποσό αμοιβής;', 'Γιατί επηρεάζεται αυτό το αντικείμενο της βάσης δεδομένων;', 'Γιατί αυτή η ενέργεια τεχνητής νοημοσύνης χρειάζεται έγκριση;'],
        },
        {
          title: 'Αυτοματοποιούμε με μέτρο',
          paragraphs: ['Η αυτοματοποίηση βοηθά όταν αφαιρεί δουλειά που κανείς δεν θα έπρεπε να επαναλαμβάνει. Αυτό δεν σημαίνει ότι κάθε απόφαση πρέπει να χάνεται μέσα σε μια αυτόματη διαδικασία. Όταν κάτι χρειάζεται την έγκριση ενός ανθρώπου, το προϊόν πρέπει να το δείχνει καθαρά.'],
        },
        {
          title: 'Σχεδιάζουμε για την πραγματική ζωή',
          paragraphs: ['Τα πραγματικά συστήματα δεν έχουν τέλεια δεδομένα ούτε τέλειους χρήστες. Τα σχέδια αλλάζουν, οι συνδέσεις πέφτουν, οι άνθρωποι κάνουν λάθη, οι εγγραφές είναι ελλιπείς και οι πόροι δεν είναι πάντα διαθέσιμοι. Αυτές τις περιπτώσεις τις σχεδιάζουμε από την αρχή και δεν τις αφήνουμε για αργότερα.'],
        },
      ],
    },
  },
  about: {
    en: {
      eyebrow: 'About Noitis',
      title: 'We build things we think should already exist',
      intro: 'Noitis is a technology company being developed in Greece. The products are different, but the reason behind them is usually the same. We notice a problem people have learned to put up with, try to understand why existing tools don’t solve it and then build our own answer.',
      sections: [
        {
          title: 'The name',
          paragraphs: ['Noitis comes from the Greek words nous and noesis: mind, thought, understanding and the moment an idea takes shape.', 'We liked a name about understanding something first and then making something from that understanding. It still describes the company well.'],
        },
        {
          title: 'What we care about',
          paragraphs: ['We’re drawn to problems where better information or better coordination makes a real difference.', 'A schedule that knows about rooms and equipment as well as time. A finance tool that understands obligations as well as transactions. An AI system that respects an organisation’s limits. A pay system that can explain its numbers. A family tool that means less to remember. A database tool that shows engineers what a change will affect before they make it.', 'The industries are different. The idea behind them is the same.'],
        },
        {
          title: 'From Greece',
          paragraphs: ['Noitis is built in Greece, and that matters to us.', 'The problems we work on aren’t only Greek problems, though. Wherever the same problem exists, we want the product to work there too.'],
        },
      ],
    },
    el: {
      eyebrow: 'Η Noitis',
      title: 'Φτιάχνουμε πράγματα που πιστεύουμε ότι θα έπρεπε ήδη να υπάρχουν',
      intro: 'Η Noitis είναι μια εταιρεία τεχνολογίας που αναπτύσσεται στην Ελλάδα. Τα προϊόντα μας είναι διαφορετικά, αλλά ο λόγος πίσω τους είναι συνήθως ο ίδιος. Βλέπουμε ένα πρόβλημα που ο κόσμος έχει μάθει να ανέχεται, προσπαθούμε να καταλάβουμε γιατί τα υπάρχοντα εργαλεία δεν το λύνουν και μετά φτιάχνουμε τη δική μας λύση.',
      sections: [
        {
          title: 'Το όνομα',
          paragraphs: ['Το Noitis προέρχεται από τις ελληνικές λέξεις νους και νόηση: σκέψη, κατανόηση και η στιγμή που γεννιέται μια ιδέα.', 'Μας άρεσε ένα όνομα που μιλά για το να καταλαβαίνεις πρώτα κάτι και μετά να φτιάχνεις κάτι από αυτή την κατανόηση. Περιγράφει ακόμη καλά την εταιρεία.'],
        },
        {
          title: 'Τι μας ενδιαφέρει',
          paragraphs: ['Μας τραβούν προβλήματα όπου η καλύτερη πληροφόρηση ή ο καλύτερος συντονισμός κάνουν πραγματική διαφορά.', 'Ένα πρόγραμμα που ξέρει για χώρους και εξοπλισμό, όχι μόνο για ώρες. Ένα οικονομικό εργαλείο που καταλαβαίνει τις υποχρεώσεις, όχι μόνο τις συναλλαγές. Ένα σύστημα τεχνητής νοημοσύνης που σέβεται τα όρια ενός οργανισμού. Ένα σύστημα αμοιβών που μπορεί να εξηγήσει τα νούμερά του. Ένα οικογενειακό εργαλείο που σημαίνει λιγότερα να θυμάσαι. Ένα εργαλείο βάσεων δεδομένων που δείχνει στους μηχανικούς τι θα επηρεάσει μια αλλαγή πριν την κάνουν.', 'Οι κλάδοι είναι διαφορετικοί. Η ιδέα πίσω τους είναι η ίδια.'],
        },
        {
          title: 'Από την Ελλάδα',
          paragraphs: ['Η Noitis χτίζεται στην Ελλάδα και αυτό έχει σημασία για εμάς.', 'Τα προβλήματα όμως που μας απασχολούν δεν είναι μόνο ελληνικά. Όπου υπάρχει το ίδιο πρόβλημα, θέλουμε το προϊόν να λειτουργεί και εκεί.'],
        },
      ],
    },
  },
  contact: {
    en: {
      eyebrow: 'Contact',
      title: 'Talk to Noitis',
      intro: 'If you’d like to talk about one of our products, a possible use case, a pilot or a partnership, or you’re just curious about what we’re building, get in touch directly. An email is enough. There’s no form to fill in.',
      sections: [],
      note: 'You don’t need a formal proposal to start a conversation.',
    },
    el: {
      eyebrow: 'Επικοινωνία',
      title: 'Μιλήστε με τη Noitis',
      intro: 'Αν θέλετε να συζητήσουμε για κάποιο από τα προϊόντα μας, ένα πιθανό σενάριο χρήσης, μια πιλοτική εφαρμογή ή μια συνεργασία, ή απλώς σας ενδιαφέρει τι φτιάχνουμε, επικοινωνήστε μαζί μας απευθείας. Αρκεί ένα email. Δεν υπάρχει φόρμα να συμπληρώσετε.',
      sections: [],
      note: 'Δεν χρειάζεται επίσημη πρόταση για να ξεκινήσουμε μια συζήτηση.',
    },
  },
}

export const directoryProductCopy: Record<ProductSlug, Record<NoitisLanguage, DirectoryProductCopy>> = {
  agentgate: {
    en: { category: 'AI governance', intro: 'AI agents are useful because they can take action, and that’s exactly why they need oversight. AgentGate gives an organisation one place to decide which actions happen automatically, which need a person to approve them and which are blocked.', problemLabel: 'The problem it solves', problem: 'Without a clear control layer, organisations end up choosing between giving AI too little authority to be useful or more than they’re comfortable with. AgentGate is being built for the practical middle ground.', cta: 'Explore AgentGate' },
    el: { category: 'Διακυβέρνηση τεχνητής νοημοσύνης', intro: 'Οι πράκτορες τεχνητής νοημοσύνης είναι χρήσιμοι επειδή μπορούν να κάνουν ενέργειες, και γι’ αυτό ακριβώς χρειάζονται έλεγχο. Το AgentGate δίνει σε έναν οργανισμό ένα σημείο για να ορίζει ποιες ενέργειες γίνονται αυτόματα, ποιες χρειάζονται έγκριση από άνθρωπο και ποιες απαγορεύονται.', problemLabel: 'Το πρόβλημα που λύνει', problem: 'Χωρίς ένα καθαρό επίπεδο ελέγχου, οι οργανισμοί καταλήγουν να διαλέγουν ανάμεσα σε δύο κακές επιλογές: δίνουν στην τεχνητή νοημοσύνη τόσο λίγη ελευθερία που δεν είναι χρήσιμη ή τόση πολλή που δεν νιώθουν άνετα. Το AgentGate φτιάχνεται για τη λογική μέση λύση.', cta: 'Δείτε το AgentGate' },
  },
  autopaylot: {
    en: { category: 'Financial obligations', intro: 'Each recurring payment is simple on its own. All of them together are not. Rent, electricity, subscriptions, loan repayments, savings and everyday spending can all be pulling at the same income. AutoPaylot puts them in one view and helps you organise them before any money moves.', problemLabel: 'The problem it solves', problem: 'Late fees are only part of the cost. There’s also the time and attention it takes every month to work out what’s been paid, what’s coming up and whether paying one thing now causes a problem somewhere else.', cta: 'Explore AutoPaylot' },
    el: { category: 'Οικονομικές υποχρεώσεις', intro: 'Κάθε επαναλαμβανόμενη πληρωμή είναι απλή όταν τη βλέπεις μόνη της. Όλες μαζί δεν είναι. Ενοίκιο, ρεύμα, συνδρομές, δόσεις, αποταμίευση και καθημερινά έξοδα μπορεί να διεκδικούν το ίδιο εισόδημα. Το AutoPaylot τα δείχνει όλα σε μία εικόνα και σας βοηθά να τα οργανώσετε πριν μετακινηθούν χρήματα.', problemLabel: 'Το πρόβλημα που λύνει', problem: 'Οι προσαυξήσεις είναι μόνο ένα μέρος του κόστους. Υπάρχει και ο χρόνος και η προσοχή που χρειάζεται κάθε μήνα για να βρεις τι έχει πληρωθεί, τι έρχεται και αν μια πληρωμή σήμερα θα δημιουργήσει πρόβλημα κάπου αλλού.', cta: 'Δείτε το AutoPaylot' },
  },
  'business-resource-scheduler': {
    en: { category: 'Operational scheduling', intro: 'A booking rarely depends on time alone. It may also need the right person, skill, room, equipment or location, or enough time to prepare. Business Resource Scheduler treats all of these as part of the schedule.', problemLabel: 'The problem it solves', problem: 'A calendar can show a free slot even when the business doesn’t have what it needs to do the work. The result is double bookings, delays, idle capacity and rescheduling that could have been avoided.', cta: 'Explore Business Resource Scheduler' },
    el: { category: 'Επιχειρησιακός προγραμματισμός', intro: 'Μια κράτηση σπάνια εξαρτάται μόνο από την ώρα. Μπορεί να χρειάζεται το σωστό άτομο, την κατάλληλη ειδικότητα, συγκεκριμένο χώρο, εξοπλισμό ή τοποθεσία, ή αρκετό χρόνο προετοιμασίας. Το Business Resource Scheduler τα λαμβάνει όλα υπόψη ως μέρος του προγράμματος.', problemLabel: 'Το πρόβλημα που λύνει', problem: 'Ένα ημερολόγιο μπορεί να δείχνει κενό ακόμη κι όταν η επιχείρηση δεν έχει ό,τι χρειάζεται για να γίνει η δουλειά. Το αποτέλεσμα είναι διπλές κρατήσεις, καθυστερήσεις, ανεκμετάλλευτη δυναμικότητα και αλλαγές προγράμματος που θα μπορούσαν να είχαν αποφευχθεί.', cta: 'Δείτε το Business Resource Scheduler' },
  },
  earnlogic: {
    en: { category: 'Compensation intelligence', intro: 'Variable pay gets hard to manage when sales data, targets, plans, exceptions and calculations all live in different places. EarnLogic brings them together.', problemLabel: 'The problem it solves', problem: 'When someone asks why their pay came out the way it did, the answer shouldn’t depend on a pile of spreadsheets and the one person who built them. The calculation should be repeatable and easy to follow.', cta: 'Explore EarnLogic' },
    el: { category: 'Αμοιβές και κίνητρα', intro: 'Οι μεταβλητές αμοιβές γίνονται δύσκολες όταν τα δεδομένα πωλήσεων, οι στόχοι, τα προγράμματα, οι εξαιρέσεις και οι υπολογισμοί βρίσκονται σε διαφορετικά σημεία. Το EarnLogic τα φέρνει μαζί.', problemLabel: 'Το πρόβλημα που λύνει', problem: 'Όταν κάποιος ρωτά γιατί η αμοιβή του βγήκε έτσι, η απάντηση δεν θα έπρεπε να εξαρτάται από ένα σωρό υπολογιστικά φύλλα και τον έναν άνθρωπο που τα έφτιαξε. Ο υπολογισμός πρέπει να μπορεί να επαναληφθεί και να γίνεται εύκολα κατανοητός.', cta: 'Δείτε το EarnLogic' },
  },
  familyos: {
    en: { category: 'Family coordination', intro: 'Families juggle more information than they realise. Appointments, school activities, bookings, service providers, chores, reminders and shared decisions usually end up in different places. FamilyOS brings them together in one household space.', problemLabel: 'The problem it solves', problem: 'Most of the cost isn’t money. It’s time, repetition and mental load: looking up something someone already found, asking who’s handling what, or realising too late that everyone thought someone else had it covered.', cta: 'Explore FamilyOS' },
    el: { category: 'Οικογενειακός συντονισμός', intro: 'Μια οικογένεια διαχειρίζεται πολύ περισσότερες πληροφορίες απ’ όσο φαντάζεται. Ραντεβού, σχολικές δραστηριότητες, κρατήσεις, επαγγελματίες, δουλειές του σπιτιού, υπενθυμίσεις και κοινές αποφάσεις καταλήγουν συνήθως σε διαφορετικά σημεία. Το FamilyOS τα συγκεντρώνει σε έναν κοινό χώρο για όλο το σπίτι.', problemLabel: 'Το πρόβλημα που λύνει', problem: 'Το μεγαλύτερο κόστος δεν είναι τα χρήματα. Είναι ο χρόνος, η επανάληψη και το νοητικό φορτίο: να ψάχνεις ξανά κάτι που κάποιος είχε ήδη βρει, να ρωτάς ποιος έχει αναλάβει τι ή να καταλαβαίνεις αργά ότι όλοι νόμιζαν πως το είχε αναλάβει κάποιος άλλος.', cta: 'Δείτε το FamilyOS' },
  },
  legacyci: {
    en: { category: 'Database change intelligence', intro: 'Older database systems pile up years of dependencies. A table feeds a view, the view feeds another object, an application relies on it and an old report still uses it. LegacyCI is designed to make those links easier to see before anything changes.', problemLabel: 'The problem it solves', problem: 'Writing the SQL change might take minutes. Working out everything it could affect can take much longer. When that picture is incomplete, the cost shows up as failed deployments, broken applications, emergency fixes and production incidents.', cta: 'Explore LegacyCI' },
    el: { category: 'Ανάλυση αλλαγών βάσεων δεδομένων', intro: 'Τα παλαιότερα συστήματα βάσεων δεδομένων μαζεύουν χρόνια εξαρτήσεων. Ένας πίνακας τροφοδοτεί μια προβολή, η προβολή ένα άλλο αντικείμενο, μια εφαρμογή βασίζεται σε αυτό και μια παλιά αναφορά το χρησιμοποιεί ακόμη. Το LegacyCI σχεδιάζεται ώστε αυτές οι σχέσεις να φαίνονται πιο εύκολα πριν αλλάξει οτιδήποτε.', problemLabel: 'Το πρόβλημα που λύνει', problem: 'Η αλλαγή στο SQL μπορεί να γραφτεί σε λίγα λεπτά. Το να βρεις όλα όσα μπορεί να επηρεάσει παίρνει πολύ περισσότερο. Όταν η εικόνα αυτή είναι ελλιπής, το κόστος έρχεται με τη μορφή αποτυχημένων αναπτύξεων, εφαρμογών που χαλάνε, επειγουσών διορθώσεων και περιστατικών στην παραγωγή.', cta: 'Δείτε το LegacyCI' },
  },
}
