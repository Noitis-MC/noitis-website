import type { NoitisLanguage } from '../i18n/LanguageContext'
import type { ProductSlug } from './productCatalog'

export type ProductLandingContent = {
  category: string
  headline: string
  intro: string
  problem: string[]
  capabilities: Array<{ title: string; text: string }>
  boundary: string
  value: string
}

export type ProductLandingUiCopy = {
  back: string
  accessEyebrow: string
  accessTitle: string
  accessText: string
  liveAccessTitle: string
  liveAccessText: string
  earlyAccess: string
  problemEyebrow: string
  problemTitle: string
  capabilityEyebrow: string
  capabilityTitle: string
  boundaryEyebrow: string
  boundaryTitle: string
  valueEyebrow: string
  valueTitle: string
  contactEyebrow: string
  contactTitle: string
  valueText: string
}

export const landingUiCopy: Record<NoitisLanguage, ProductLandingUiCopy> = {
  en: {
    back: 'Back to Noitis products',
    accessEyebrow: 'Availability',
    accessTitle: 'Not publicly available yet',
    liveAccessTitle: 'Available to the public',
    liveAccessText: 'Open the app with the button above. Personal workspaces are protected by the app’s own sign-in.',
    earlyAccess: 'Ask about early access',
    accessText: 'The product is in active development. This page explains the problem, where the product is heading and what stays private, without showing any customer data.',
    problemEyebrow: 'The problem',
    problemTitle: 'Why we are building it',
    capabilityEyebrow: 'What it does',
    capabilityTitle: 'The product in practice',
    boundaryEyebrow: 'What stays private',
    boundaryTitle: 'What this website does not show',
    valueEyebrow: 'Why it matters',
    valueTitle: 'What we want the product to change',
    contactEyebrow: 'Interested',
    contactTitle: 'Talk to Noitis about this product',
    valueText: 'For a use case, a pilot, a partnership or just a conversation about the product, contact Noitis directly.',
  },
  el: {
    back: 'Πίσω στα προϊόντα της Noitis',
    accessEyebrow: 'Διαθεσιμότητα',
    accessTitle: 'Δεν είναι ακόμη διαθέσιμο στο κοινό',
    liveAccessTitle: 'Διαθέσιμο στο κοινό',
    liveAccessText: 'Ανοίξτε την εφαρμογή από το κουμπί παραπάνω. Οι προσωπικοί χώροι εργασίας προστατεύονται από τη σύνδεση της ίδιας της εφαρμογής.',
    earlyAccess: 'Ρωτήστε για πρώιμη πρόσβαση',
    accessText: 'Το προϊόν βρίσκεται σε ενεργή ανάπτυξη. Η σελίδα εξηγεί το πρόβλημα, προς τα πού πηγαίνει το προϊόν και τι μένει ιδιωτικό, χωρίς να δείχνει δεδομένα πελατών.',
    problemEyebrow: 'Το πρόβλημα',
    problemTitle: 'Γιατί το φτιάχνουμε',
    capabilityEyebrow: 'Τι κάνει',
    capabilityTitle: 'Το προϊόν στην πράξη',
    boundaryEyebrow: 'Τι μένει ιδιωτικό',
    boundaryTitle: 'Τι δεν δείχνει αυτός ο ιστότοπος',
    valueEyebrow: 'Γιατί έχει σημασία',
    valueTitle: 'Τι θέλουμε να αλλάξει το προϊόν',
    contactEyebrow: 'Σας ενδιαφέρει',
    contactTitle: 'Μιλήστε με τη Noitis για αυτό το προϊόν',
    valueText: 'Για ένα σενάριο χρήσης, μια πιλοτική εφαρμογή, μια συνεργασία ή απλώς μια συζήτηση για το προϊόν, επικοινωνήστε απευθείας με τη Noitis.',
  },
}

export const productLandingContent: Record<ProductSlug, Record<NoitisLanguage, ProductLandingContent>> = {
  agentgate: {
    en: {
      category: 'AI governance',
      headline: 'AI agents can do real work without unlimited authority',
      intro: 'AgentGate is a governance layer for the actions AI agents take. It gives organisations a clear way to decide what can happen automatically, what needs a person to approve it and what should be refused.',
      problem: [
        'The more useful an AI agent becomes, the more access it usually needs. That is a real operational problem.',
        'If the agent can’t do anything meaningful, most of the value of automation is lost. If it can do everything freely, the organisation can lose control of decisions that should stay governed.',
        'Asking a person to approve every action doesn’t work either. It just turns automation into another manual queue. AgentGate is being built for the space between those two extremes.',
      ],
      capabilities: [
        { title: 'Decisions based on policy', text: 'Rules can set what an agent may do depending on the organisation, the environment, the type of action and other relevant conditions.' },
        { title: 'Human approval', text: 'Actions that shouldn’t happen automatically can be sent to the right person for review.' },
        { title: 'Identities and permissions', text: 'People, AI agents and services can be treated as separate identities, each with its own level of authority.' },
        { title: 'Decision history', text: 'Important actions and approvals are recorded, so the organisation can see later what happened and why.' },
      ],
      value: 'We don’t want to slow AI down for the sake of it. We want organisations to be able to hand AI more useful work while keeping the controls they still need.',
      boundary: 'This public page does not show any AgentGate workspaces, credentials, policy data, approval queues, provider secrets, integrations or operational activity.',
    },
    el: {
      category: 'Διακυβέρνηση τεχνητής νοημοσύνης',
      headline: 'Οι πράκτορες τεχνητής νοημοσύνης μπορούν να δουλεύουν χωρίς απεριόριστη εξουσία',
      intro: 'Το AgentGate είναι ένα επίπεδο διακυβέρνησης για τις ενέργειες των πρακτόρων τεχνητής νοημοσύνης. Δίνει στους οργανισμούς έναν καθαρό τρόπο να αποφασίζουν τι μπορεί να γίνει αυτόματα, τι χρειάζεται έγκριση από άνθρωπο και τι πρέπει να απορριφθεί.',
      problem: [
        'Όσο πιο χρήσιμος γίνεται ένας πράκτορας τεχνητής νοημοσύνης, τόσο περισσότερη πρόσβαση χρειάζεται συνήθως. Αυτό είναι ένα πραγματικό επιχειρησιακό πρόβλημα.',
        'Αν ο πράκτορας δεν μπορεί να κάνει τίποτα ουσιαστικό, χάνεται το μεγαλύτερο μέρος της αξίας της αυτοματοποίησης. Αν μπορεί να κάνει τα πάντα ελεύθερα, ο οργανισμός μπορεί να χάσει τον έλεγχο αποφάσεων που πρέπει να παραμένουν ελεγχόμενες.',
        'Ούτε η έγκριση κάθε ενέργειας από άνθρωπο είναι λύση. Απλώς μετατρέπει την αυτοματοποίηση σε άλλη μια χειροκίνητη ουρά. Το AgentGate φτιάχνεται για τον χώρο ανάμεσα σε αυτά τα δύο άκρα.',
      ],
      capabilities: [
        { title: 'Αποφάσεις με βάση πολιτικές', text: 'Οι κανόνες μπορούν να ορίζουν τι επιτρέπεται σε έναν πράκτορα ανάλογα με τον οργανισμό, το περιβάλλον, το είδος της ενέργειας και άλλες σχετικές συνθήκες.' },
        { title: 'Ανθρώπινη έγκριση', text: 'Οι ενέργειες που δεν πρέπει να γίνονται αυτόματα μπορούν να πηγαίνουν στον κατάλληλο άνθρωπο για έλεγχο.' },
        { title: 'Ταυτότητες και δικαιώματα', text: 'Άνθρωποι, πράκτορες τεχνητής νοημοσύνης και υπηρεσίες μπορούν να αντιμετωπίζονται ως ξεχωριστές ταυτότητες, η καθεμία με το δικό της επίπεδο εξουσιοδότησης.' },
        { title: 'Ιστορικό αποφάσεων', text: 'Οι σημαντικές ενέργειες και εγκρίσεις καταγράφονται, ώστε ο οργανισμός να μπορεί να δει αργότερα τι έγινε και γιατί.' },
      ],
      value: 'Δεν θέλουμε να φρενάρουμε την τεχνητή νοημοσύνη χωρίς λόγο. Θέλουμε οι οργανισμοί να μπορούν να της αναθέτουν περισσότερη χρήσιμη δουλειά, κρατώντας τους ελέγχους που εξακολουθούν να χρειάζονται.',
      boundary: 'Η δημόσια σελίδα δεν δείχνει χώρους εργασίας του AgentGate, διαπιστευτήρια, δεδομένα πολιτικών, ουρές εγκρίσεων, μυστικά παρόχων, διασυνδέσεις ή λειτουργική δραστηριότητα.',
    },
  },
  autopaylot: {
    en: {
      category: 'Financial obligations',
      headline: 'Paying one bill is easy but keeping all of them in order is not',
      intro: 'AutoPaylot is designed to organise recurring financial obligations and help you decide what to pay before any money moves.',
      problem: [
        'Most financial obligations are simple on their own. A bill has an amount and a due date. The difficulty starts when you look at all of them together.',
        'Electricity, rent, subscriptions, loan repayments, savings and everyday spending can all be legitimate and all be due, but they still compete for the same money.',
        'When that information is spread across banking apps, emails, reminders and memory, keeping on top of it becomes a chore of its own. That leads to late payments, badly timed payments and stress nobody needs.',
      ],
      capabilities: [
        { title: 'All obligations in one place', text: 'Recurring commitments, amounts, due dates and status can be seen together.' },
        { title: 'Payment planning', text: 'Upcoming obligations can be weighed against the money available and other priorities before anything is paid.' },
        { title: 'A clear financial picture', text: 'Account information can give a clearer picture without read access ever counting as permission to move money.' },
        { title: 'A controlled payment process', text: 'Consent, readiness, provider results and failures stay visible throughout the process.' },
      ],
      value: 'We don’t want to automate money blindly. We want to take some of the recurring financial admin off people’s minds.',
      boundary: 'No real bank payments can be made from this website. It doesn’t collect banking credentials, show financial profiles or give access to customer workspaces.',
    },
    el: {
      category: 'Οικονομικές υποχρεώσεις',
      headline: 'Ένας λογαριασμός πληρώνεται εύκολα ενώ η οργάνωση όλων είναι το δύσκολο κομμάτι',
      intro: 'Το AutoPaylot σχεδιάζεται για να οργανώνει τις επαναλαμβανόμενες οικονομικές υποχρεώσεις και να σας βοηθά να αποφασίζετε τι θα πληρωθεί πριν μετακινηθούν χρήματα.',
      problem: [
        'Οι περισσότερες οικονομικές υποχρεώσεις είναι απλές από μόνες τους. Ένας λογαριασμός έχει ένα ποσό και μια ημερομηνία λήξης. Η δυσκολία ξεκινά όταν τις δεις όλες μαζί.',
        'Ρεύμα, ενοίκιο, συνδρομές, δόσεις, αποταμίευση και καθημερινά έξοδα μπορεί να είναι όλα απολύτως λογικά και να λήγουν όλα, αλλά εξακολουθούν να διεκδικούν τα ίδια χρήματα.',
        'Όταν οι πληροφορίες αυτές είναι σκορπισμένες σε τραπεζικές εφαρμογές, email, υπενθυμίσεις και στη μνήμη μας, η παρακολούθησή τους γίνεται μια ακόμη αγγαρεία. Έτσι προκύπτουν καθυστερημένες πληρωμές, πληρωμές τη λάθος στιγμή και άγχος που κανείς δεν χρειάζεται.',
      ],
      capabilities: [
        { title: 'Όλες οι υποχρεώσεις σε ένα σημείο', text: 'Επαναλαμβανόμενες δεσμεύσεις, ποσά, ημερομηνίες λήξης και κατάσταση φαίνονται μαζί.' },
        { title: 'Προγραμματισμός πληρωμών', text: 'Οι επόμενες υποχρεώσεις μπορούν να εξετάζονται σε σχέση με τα διαθέσιμα χρήματα και τις άλλες προτεραιότητες πριν πληρωθεί οτιδήποτε.' },
        { title: 'Καθαρή οικονομική εικόνα', text: 'Τα στοιχεία των λογαριασμών δίνουν πιο καθαρή εικόνα, χωρίς η πρόσβαση ανάγνωσης να θεωρείται ποτέ άδεια για μετακίνηση χρημάτων.' },
        { title: 'Ελεγχόμενη διαδικασία πληρωμής', text: 'Η συναίνεση, η ετοιμότητα, τα αποτελέσματα του παρόχου και οι αποτυχίες μένουν ορατά σε όλη τη διαδικασία.' },
      ],
      value: 'Δεν θέλουμε να αυτοματοποιήσουμε τα χρήματα στα τυφλά. Θέλουμε να βγάλουμε από το μυαλό των ανθρώπων ένα μέρος από την επαναλαμβανόμενη οικονομική διαχείριση.',
      boundary: 'Από αυτόν τον ιστότοπο δεν γίνονται πραγματικές τραπεζικές πληρωμές. Δεν συλλέγει τραπεζικά διαπιστευτήρια, δεν δείχνει οικονομικά προφίλ και δεν δίνει πρόσβαση σε χώρους εργασίας πελατών.',
    },
  },
  'business-resource-scheduler': {
    en: {
      category: 'Operational scheduling',
      headline: 'Scheduling work means more than finding a free hour',
      intro: 'Business Resource Scheduler plans work around the resources it actually takes to do it.',
      problem: [
        'Traditional calendars mostly understand time. Businesses have more constraints than that.',
        'A booking may need a specific employee, skill, room, chair or station, machine, location or preparation time, or several of these at once.',
        'So a calendar can say “available” when the business can’t actually deliver the service. That’s where delays, conflicts and needless rescheduling start.',
      ],
      capabilities: [
        { title: 'Scheduling across resources', text: 'A booking can depend on several resources, not only on time.' },
        { title: 'Feasibility checks', text: 'The system can check that everything needed is really available before it accepts a booking.' },
        { title: 'Recurring work and changes', text: 'Repeated work can be planned in advance, and one-off exceptions handled when plans change.' },
        { title: 'A clear view of operations', text: 'Teams can see upcoming work, conflicts and capacity more clearly.' },
      ],
      value: 'Bad scheduling wastes two valuable things at once: the customer’s time and the business’s capacity. BRS is designed to reduce both.',
      boundary: 'This page does not show customer calendars, bookings, staff rosters, resource inventories, scheduling APIs or operational records.',
    },
    el: {
      category: 'Επιχειρησιακός προγραμματισμός',
      headline: 'Ο προγραμματισμός της δουλειάς είναι κάτι παραπάνω από μια κενή ώρα στο ημερολόγιο',
      intro: 'Το Business Resource Scheduler οργανώνει τη δουλειά γύρω από τους πόρους που χρειάζονται πραγματικά για να γίνει.',
      problem: [
        'Τα κλασικά ημερολόγια καταλαβαίνουν κυρίως τον χρόνο. Οι επιχειρήσεις έχουν πολύ περισσότερους περιορισμούς.',
        'Μια κράτηση μπορεί να χρειάζεται συγκεκριμένο εργαζόμενο, ειδικότητα, χώρο, καρέκλα ή θέση εργασίας, μηχάνημα, τοποθεσία ή χρόνο προετοιμασίας, ή αρκετά από αυτά μαζί.',
        'Έτσι το ημερολόγιο μπορεί να γράφει «διαθέσιμο» ενώ η επιχείρηση δεν μπορεί στην πράξη να εξυπηρετήσει. Εκεί ξεκινούν οι καθυστερήσεις, οι συγκρούσεις και οι άσκοπες αλλαγές προγράμματος.',
      ],
      capabilities: [
        { title: 'Προγραμματισμός με πολλούς πόρους', text: 'Μια κράτηση μπορεί να εξαρτάται από πολλούς πόρους και όχι μόνο από την ώρα.' },
        { title: 'Έλεγχος εφικτότητας', text: 'Το σύστημα μπορεί να ελέγχει ότι όλα όσα χρειάζονται είναι πραγματικά διαθέσιμα πριν δεχτεί μια κράτηση.' },
        { title: 'Επαναλαμβανόμενη δουλειά και αλλαγές', text: 'Η επαναλαμβανόμενη δουλειά προγραμματίζεται εκ των προτέρων και οι μεμονωμένες εξαιρέσεις αντιμετωπίζονται όταν αλλάζουν τα σχέδια.' },
        { title: 'Καθαρή εικόνα της λειτουργίας', text: 'Οι ομάδες βλέπουν πιο καθαρά την επόμενη δουλειά, τις συγκρούσεις και τη διαθέσιμη δυναμικότητα.' },
      ],
      value: 'Ο κακός προγραμματισμός σπαταλά ταυτόχρονα δύο πολύτιμα πράγματα: τον χρόνο του πελάτη και τη δυναμικότητα της επιχείρησης. Το BRS σχεδιάζεται για να μειώσει και τα δύο.',
      boundary: 'Η σελίδα δεν δείχνει ημερολόγια πελατών, κρατήσεις, βάρδιες προσωπικού, καταλόγους πόρων, API προγραμματισμού ή λειτουργικές εγγραφές.',
    },
  },
  earnlogic: {
    en: {
      category: 'Compensation intelligence',
      headline: 'Pay should make sense to the people who calculate it and the people who receive it',
      intro: 'EarnLogic connects sales activity, pay rules and calculation results in one controlled process.',
      problem: [
        'Variable pay usually starts in spreadsheets, and that can work for a while. Then plans change, exceptions appear, manual fixes are added, data arrives from several systems and more people get involved.',
        'Eventually a simple question becomes hard to answer: “Why is it this amount?”',
        'Finding out may take several files, several versions and someone who remembers how the calculation used to work. That costs time and wears down trust.',
      ],
      capabilities: [
        { title: 'Controlled calculation rules', text: 'Pay can be calculated against defined versions of the plan and its settings.' },
        { title: 'Calculation lineage', text: 'Any result can be traced back to the data, rules and adjustments behind it.' },
        { title: 'Statements and history', text: 'People can see their results while the organisation keeps the full calculation history.' },
        { title: 'Planning', text: 'Future scenarios can be explored without rewriting results that are already final.' },
      ],
      value: 'When money is involved, an unexplained number is rarely good enough. EarnLogic is designed so a calculation can be followed step by step instead of simply taken on trust.',
      boundary: 'This page does not show employee or payee data, compensation records, customer integrations, statements, exports, provider credentials or tenant workspaces.',
    },
    el: {
      category: 'Αμοιβές και κίνητρα',
      headline: 'Οι αμοιβές πρέπει να βγάζουν νόημα για όσους τις υπολογίζουν και για όσους τις παίρνουν',
      intro: 'Το EarnLogic συνδέει την εμπορική δραστηριότητα, τους κανόνες αμοιβών και τα αποτελέσματα των υπολογισμών σε μία ελεγχόμενη διαδικασία.',
      problem: [
        'Οι μεταβλητές αμοιβές συνήθως ξεκινούν σε υπολογιστικά φύλλα, και για ένα διάστημα αυτό δουλεύει. Μετά αλλάζουν τα προγράμματα, εμφανίζονται εξαιρέσεις, μπαίνουν χειροκίνητες διορθώσεις, τα δεδομένα έρχονται από διάφορα συστήματα και εμπλέκονται περισσότεροι άνθρωποι.',
        'Κάποια στιγμή μια απλή ερώτηση γίνεται δύσκολη: «Γιατί είναι αυτό το ποσό;»',
        'Για να βρεθεί η απάντηση μπορεί να χρειαστούν πολλά αρχεία, πολλές εκδόσεις και κάποιος που θυμάται πώς δούλευε ο υπολογισμός. Αυτό κοστίζει χρόνο και φθείρει την εμπιστοσύνη.',
      ],
      capabilities: [
        { title: 'Ελεγχόμενοι κανόνες υπολογισμού', text: 'Οι αμοιβές υπολογίζονται με βάση συγκεκριμένες εκδόσεις του προγράμματος και των ρυθμίσεών του.' },
        { title: 'Διαδρομή υπολογισμού', text: 'Κάθε αποτέλεσμα μπορεί να συνδεθεί με τα δεδομένα, τους κανόνες και τις διορθώσεις που το δημιούργησαν.' },
        { title: 'Καταστάσεις και ιστορικό', text: 'Οι άνθρωποι βλέπουν τα αποτελέσματά τους και ο οργανισμός κρατά ολόκληρο το ιστορικό των υπολογισμών.' },
        { title: 'Σχεδιασμός', text: 'Μελλοντικά σενάρια μπορούν να εξετάζονται χωρίς να αλλάζουν αποτελέσματα που έχουν ήδη οριστικοποιηθεί.' },
      ],
      value: 'Όταν μιλάμε για χρήματα, ένας αριθμός χωρίς εξήγηση σπάνια αρκεί. Το EarnLogic σχεδιάζεται ώστε ο υπολογισμός να μπορεί να ακολουθηθεί βήμα βήμα και να μη χρειάζεται να τον δεχτεί κανείς στα τυφλά.',
      boundary: 'Η σελίδα δεν δείχνει δεδομένα εργαζομένων ή δικαιούχων, αρχεία αμοιβών, διασυνδέσεις πελατών, καταστάσεις, εξαγωγές, διαπιστευτήρια παρόχων ή χώρους εργασίας οργανισμών.',
    },
  },
  familyos: {
    en: {
      category: 'Family coordination',
      headline: 'Running a family should not depend on one person remembering everything',
      intro: 'FamilyOS brings family schedules, responsibilities, bookings, places and useful information into one shared space.',
      problem: [
        'Family information rarely lives in one place. One appointment is in a calendar, another came by message, a good provider is saved somewhere and school updates sit in yet another system. Someone remembers a deadline. Someone else assumes it’s already taken care of.',
        'None of this is hard on its own. Together it adds up to a constant coordination job.',
        'The cost is time and attention. People search for the same information again, repeat the same conversations and keep track of things the software around them should be helping with.',
      ],
      capabilities: [
        { title: 'A shared family space', text: 'Family members, schedules, responsibilities and useful information can all sit in the same household view.' },
        { title: 'Discovery and bookings', text: 'Useful places and services can be linked to the family’s real schedule.' },
        { title: 'Calendar and history', text: 'Upcoming events and past activity stay connected instead of disappearing once they’re over.' },
        { title: 'Parents stay in control', text: 'Family permissions and anything involving children stay within clear limits set by parents.' },
      ],
      value: 'We don’t want FamilyOS to make family life feel like running an office. We want the opposite: less admin around the family.',
      boundary: 'This page does not show family profiles, data about children or teenagers, private schedules, provider accounts, bookings, saved locations, payment information, documents or household activity.',
    },
    el: {
      category: 'Οικογενειακός συντονισμός',
      headline: 'Η οργάνωση μιας οικογένειας δεν θα έπρεπε να βασίζεται σε έναν άνθρωπο που θυμάται τα πάντα',
      intro: 'Το FamilyOS συγκεντρώνει τα προγράμματα, τις υποχρεώσεις, τις κρατήσεις, τα μέρη και τις χρήσιμες πληροφορίες της οικογένειας σε έναν κοινό χώρο.',
      problem: [
        'Οι πληροφορίες μιας οικογένειας σπάνια βρίσκονται σε ένα σημείο. Ένα ραντεβού είναι στο ημερολόγιο, ένα άλλο ήρθε με μήνυμα, ένας καλός επαγγελματίας είναι αποθηκευμένος κάπου και τα νέα του σχολείου βρίσκονται σε άλλο σύστημα. Κάποιος θυμάται μια προθεσμία. Κάποιος άλλος θεωρεί ότι έχει ήδη τακτοποιηθεί.',
        'Τίποτα από αυτά δεν είναι δύσκολο από μόνο του. Όλα μαζί όμως γίνονται μια συνεχής δουλειά συντονισμού.',
        'Το κόστος είναι χρόνος και προσοχή. Ψάχνουμε ξανά τις ίδιες πληροφορίες, κάνουμε τις ίδιες συζητήσεις και προσπαθούμε να θυμόμαστε πράγματα στα οποία θα έπρεπε να μας βοηθά το λογισμικό.',
      ],
      capabilities: [
        { title: 'Κοινός οικογενειακός χώρος', text: 'Μέλη, προγράμματα, υποχρεώσεις και χρήσιμες πληροφορίες μπορούν να βρίσκονται στην ίδια εικόνα του σπιτιού.' },
        { title: 'Αναζήτηση και κρατήσεις', text: 'Χρήσιμα μέρη και υπηρεσίες μπορούν να συνδέονται με το πραγματικό πρόγραμμα της οικογένειας.' },
        { title: 'Ημερολόγιο και ιστορικό', text: 'Τα επόμενα γεγονότα και όσα έχουν ήδη γίνει μένουν συνδεδεμένα αντί να χάνονται μόλις περάσουν.' },
        { title: 'Τον έλεγχο τον έχουν οι γονείς', text: 'Τα δικαιώματα της οικογένειας και ό,τι αφορά τα παιδιά μένουν μέσα σε σαφή όρια που ορίζουν οι γονείς.' },
      ],
      value: 'Δεν θέλουμε το FamilyOS να κάνει την οικογενειακή ζωή να μοιάζει με γραφείο. Θέλουμε το αντίθετο: λιγότερη διαχείριση γύρω από την οικογένεια.',
      boundary: 'Η σελίδα δεν δείχνει οικογενειακά προφίλ, δεδομένα παιδιών ή εφήβων, ιδιωτικά προγράμματα, λογαριασμούς παρόχων, κρατήσεις, αποθηκευμένες τοποθεσίες, στοιχεία πληρωμών, έγγραφα ή δραστηριότητα του νοικοκυριού.',
    },
  },
  legacyci: {
    en: {
      category: 'Database change intelligence',
      headline: 'Database changes are easy to write and their consequences are hard to see',
      intro: 'LegacyCI helps engineering teams understand database dependencies and what a change might affect downstream before it is deployed.',
      problem: [
        'Databases get complicated gradually. Tables are created, views are added, procedures come to depend on them, applications start using them and reports appear.',
        'Years later some of the original engineers have moved on and parts of the dependency structure are no longer obvious. Then somebody needs to change a column, a table or another object.',
        'The SQL may be simple. The hard question is “What else depends on this?” If the answer is incomplete, the result can be failed deployments, broken reports, application errors or production incidents.',
      ],
      capabilities: [
        { title: 'Analysis that only reads', text: 'LegacyCI analyses metadata without needing permission to change the production source.' },
        { title: 'Dependency and lineage analysis', text: 'Supported relationships between database objects can be mapped and explored.' },
        { title: 'Impact analysis before a change', text: 'A proposed structural change can be analysed before it runs against the source database.' },
        { title: 'Evidence and uncertainty', text: 'The system shows what it has evidence for and where the dependency picture is still incomplete.' },
      ],
      value: 'Engineers still make the call. LegacyCI gives them a clearer picture before they do.',
      boundary: 'This page does not show database connections, credentials, metadata snapshots, SQL proposals, impact reports, customer schemas, private agents, enterprise configuration or data from source systems.',
    },
    el: {
      category: 'Ανάλυση αλλαγών βάσεων δεδομένων',
      headline: 'Οι αλλαγές σε μια βάση δεδομένων γράφονται εύκολα ενώ οι συνέπειές τους φαίνονται δύσκολα',
      intro: 'Το LegacyCI βοηθά τις ομάδες λογισμικού να καταλαβαίνουν τις εξαρτήσεις μιας βάσης δεδομένων και τι μπορεί να επηρεάσει μια αλλαγή πριν φτάσει στην παραγωγή.',
      problem: [
        'Οι βάσεις δεδομένων γίνονται σύνθετες σιγά σιγά. Δημιουργούνται πίνακες, προστίθενται προβολές, διαδικασίες αρχίζουν να εξαρτώνται από αυτές, εφαρμογές τις χρησιμοποιούν και εμφανίζονται αναφορές.',
        'Χρόνια μετά, κάποιοι από τους αρχικούς μηχανικούς έχουν φύγει και μέρος της δομής των εξαρτήσεων δεν είναι πια προφανές. Και τότε κάποιος χρειάζεται να αλλάξει μια στήλη, έναν πίνακα ή κάποιο άλλο αντικείμενο.',
        'Το SQL μπορεί να είναι απλό. Η δύσκολη ερώτηση είναι «Τι άλλο εξαρτάται από αυτό;» Αν η απάντηση είναι ελλιπής, το αποτέλεσμα μπορεί να είναι αποτυχημένες αναπτύξεις, αναφορές που χαλάνε, σφάλματα εφαρμογών ή περιστατικά στην παραγωγή.',
      ],
      capabilities: [
        { title: 'Ανάλυση μόνο με ανάγνωση', text: 'Το LegacyCI αναλύει μεταδεδομένα χωρίς να χρειάζεται δικαίωμα αλλαγής στην πηγή παραγωγής.' },
        { title: 'Ανάλυση εξαρτήσεων και προέλευσης', text: 'Οι υποστηριζόμενες σχέσεις ανάμεσα σε αντικείμενα της βάσης μπορούν να χαρτογραφούνται και να εξερευνώνται.' },
        { title: 'Ανάλυση επιπτώσεων πριν από την αλλαγή', text: 'Μια προτεινόμενη δομική αλλαγή μπορεί να αναλυθεί πριν εκτελεστεί στη βάση προέλευσης.' },
        { title: 'Τεκμήρια και αβεβαιότητα', text: 'Το σύστημα δείχνει για τι έχει τεκμήρια και πού η εικόνα των εξαρτήσεων είναι ακόμη ελλιπής.' },
      ],
      value: 'Την απόφαση την παίρνουν πάντα οι μηχανικοί. Το LegacyCI τους δίνει πιο καθαρή εικόνα πριν την πάρουν.',
      boundary: 'Η σελίδα δεν δείχνει συνδέσεις βάσεων δεδομένων, διαπιστευτήρια, στιγμιότυπα μεταδεδομένων, προτάσεις SQL, αναφορές επιπτώσεων, σχήματα πελατών, ιδιωτικούς πράκτορες, εταιρικές ρυθμίσεις ή δεδομένα συστημάτων προέλευσης.',
    },
  },
}
