// MURDER AT DEVCON 2026 - Game Data
// This contains all suspects, clues, and the solution

// THE SOLUTION (Hidden from players)
const SOLUTION = {
    killer: 'sarah',
    weapon: 'coffee',
    motive: 'theft',
    explanation: `Sarah Martinez, the CTO, poisoned Dr. Chen's coffee to steal the AI breakthrough and sell it to competitors. 
    
KEY EVIDENCE:
- Sarah had access to cyanide (chemical engineering background)
- She entered the suite at 11:10 PM (security footage)
- Her alibi about being in the conference room was false (confirmed by witness)
- Financial records show suspicious offshore accounts
- She had the motive: Chen was about to fire her for leaking secrets
- The coffee cup has traces of her lipstick (different shade than victim's)
- Her keycard shows suite access at exact time of death`
};

// SUSPECTS DATA
const SUSPECTS = {
    sarah: {
        id: 'sarah',
        name: 'Sarah Martinez',
        role: 'CTO of QuantumCore AI',
        age: 38,
        image: '👩‍💼',
        motive: 'Chen was about to fire her for suspected corporate espionage. She needed the AI tech to start her own company.',
        alibi: 'Claims she was in the conference room reviewing tomorrow\'s presentation from 10:45 PM to 11:45 PM.',
        background: 'PhD in Computer Science and Chemical Engineering. Joined QuantumCore 3 years ago. Recently divorced, heavy debts.',
        suspiciousFactors: [
            'Has chemistry background (access to poisons)',
            'Was seen arguing with Chen yesterday',
            'Financial troubles (divorce settlement)',
            'Keycard shows suite access at 11:10 PM (she denies this)'
        ],
        personality: 'Cold, calculated, defensive when questioned',
        clues: ['keycard-sarah', 'financial-records', 'conference-empty', 'chemistry-degree']
    },
    james: {
        id: 'james',
        name: 'James Park',
        role: 'Lead Investor',
        age: 55,
        image: '👨‍💼',
        motive: 'Chen refused to go public with the company. Park needed an IPO to pay off gambling debts.',
        alibi: 'Claims he was on a phone call with Asian investors from 10:30 PM to 12:00 AM (timezone differences).',
        background: 'Former hedge fund manager. Invested $50M in QuantumCore. Known for aggressive business tactics.',
        suspiciousFactors: [
            'Massive gambling debts ($12M)',
            'Overheard threatening Chen about the IPO',
            'Benefits from Chen\'s death (new CEO might go public)',
            'Phone records show call ended at 11:05 PM, not midnight'
        ],
        personality: 'Nervous, sweaty, evasive',
        clues: ['phone-records', 'gambling-debt', 'investor-threat']
    },
    emily: {
        id: 'emily',
        name: 'Emily Rodriguez',
        role: 'Ex-Business Partner & Former Fiancée',
        age: 40,
        image: '👩‍🔬',
        motive: 'Chen stole her AI research and broke off their engagement. She wanted revenge and credit for the technology.',
        alibi: 'Claims she was at the hotel bar from 10:00 PM to midnight, with witnesses.',
        background: 'Co-founded QuantumCore with Chen, forced out 2 years ago. Multiple patents in Chen\'s name were originally hers.',
        suspiciousFactors: [
            'Multiple lawsuits against Chen',
            'Sent threatening emails last week',
            'Bar staff confirm she left at 10:50 PM, not midnight',
            'Was seen near Chen\'s floor at 11:00 PM'
        ],
        personality: 'Bitter, angry, confrontational',
        clues: ['bar-receipt', 'threatening-email', 'patent-lawsuit', 'elevator-footage']
    },
    david: {
        id: 'david',
        name: 'David Kim',
        role: 'CEO of Rival Company (NexusAI)',
        age: 45,
        image: '👨‍💻',
        motive: 'Chen\'s announcement would destroy NexusAI. Industrial espionage to steal or stop the technology.',
        alibi: 'Claims he was in his own suite preparing a counter-announcement, alone.',
        background: 'Former colleague of Chen. Their companies are in a bitter legal battle over trade secrets.',
        suspiciousFactors: [
            'Registered under fake name at hotel',
            'No witnesses for his alibi',
            'Has history of corporate sabotage accusations',
            'Found with notes about Chen\'s AI project'
        ],
        personality: 'Smooth, overly friendly, hiding something',
        clues: ['fake-registration', 'competitor-notes', 'no-alibi']
    },
    lisa: {
        id: 'lisa',
        name: 'Lisa Thompson',
        role: 'Personal Assistant',
        age: 28,
        image: '👩‍💼',
        motive: 'Chen was sexually harassing her and threatening to ruin her career if she spoke up.',
        alibi: 'Claims she was in the business center printing materials from 10:30 PM to 11:30 PM.',
        background: 'MBA graduate, worked for Chen for 18 months. Applied to other jobs recently but Chen blocked her references.',
        suspiciousFactors: [
            'Made coffee for Chen earlier that evening',
            'Has been visibly distressed lately',
            'Business center logs show she left at 11:00 PM',
            'Diary entries mention "ending this nightmare"'
        ],
        personality: 'Nervous, traumatized, reluctant to talk',
        clues: ['diary-entry', 'business-center-log', 'coffee-service', 'harassment-evidence']
    },
    alex: {
        id: 'alex',
        name: 'Alex Zhang',
        role: 'Head of Security',
        age: 50,
        image: '👮',
        motive: 'Chen discovered Alex was selling security details to competitors. Blackmail and job loss.',
        alibi: 'Claims he was monitoring security feeds in the control room all night.',
        background: 'Former military, 20 years in private security. Recently bought expensive car despite modest salary.',
        suspiciousFactors: [
            'Control room footage shows him leaving at 11:05 PM',
            'Unexplained wealth (offshore accounts)',
            'Had master keycard access to all suites',
            'Security footage from 11:10-11:20 PM is "corrupted"'
        ],
        personality: 'Professional, controlled, lying about something',
        clues: ['corrupted-footage', 'master-keycard', 'unexplained-wealth', 'security-absence']
    }
};

// ROOM DATA WITH INTERACTIVE CLUES
const ROOMS = {
    suite: {
        id: 'suite',
        name: 'Hotel Suite (Crime Scene)',
        description: 'Dr. Chen\'s luxury suite. The body has been removed, but evidence remains.',
        clues: [
            {
                id: 'coffee-cup',
                name: 'Coffee Cup',
                position: 'On the desk',
                icon: '☕',
                description: 'Half-empty coffee cup. Lab analysis confirms cyanide poisoning.',
                details: 'The cup shows lipstick marks in shade "Crimson Rose" - a luxury brand. The coffee was made from the suite\'s machine at 11:12 PM (timestamp on machine). Chen was known to drink coffee black, but this has traces of cream.',
                importance: 'critical',
                connects: ['sarah', 'lisa']
            },
            {
                id: 'laptop',
                name: 'Laptop Computer',
                position: 'Open on desk',
                icon: '💻',
                description: 'Chen\'s laptop, still logged in. Last activity at 11:14 PM.',
                details: 'Email draft unsent: "Sarah - I know about the Nexus deal. Meeting tomorrow at 9 AM. This is your last chance to explain before I go to the board." Browser history shows Chen researching cyanide symptoms at 11:13 PM.',
                importance: 'critical',
                connects: ['sarah']
            },
            {
                id: 'phone',
                name: 'Mobile Phone',
                position: 'On nightstand',
                icon: '📱',
                description: 'Chen\'s phone. Last call at 10:58 PM.',
                details: 'Last call: Emily Rodriguez (10:58 PM, 2 min duration). Text messages show Emily threatening: "You stole everything from me. Tomorrow the world will know the truth." Received at 10:45 PM.',
                importance: 'high',
                connects: ['emily']
            },
            {
                id: 'keycard-log',
                name: 'Keycard Access Log',
                position: 'Security printout',
                icon: '🔑',
                description: 'Suite access log for the evening.',
                details: 'Access times: Lisa 7:45 PM (room service), Alex 9:30 PM (security check), Sarah 11:10 PM (unauthorized - she claims she wasn\'t there), Chen 10:30 PM (return from dinner).',
                importance: 'critical',
                connects: ['sarah', 'alex', 'lisa']
            },
            {
                id: 'pill-bottle',
                name: 'Prescription Bottle',
                position: 'Bathroom counter',
                icon: '💊',
                description: 'Blood pressure medication, prescribed to Chen.',
                details: 'Bottle appears tampered with. Pills are correct color but analysis needed. However, cause of death is confirmed as cyanide in coffee, not medication. Red herring.',
                importance: 'low',
                connects: []
            },
            {
                id: 'lipstick',
                name: 'Lipstick',
                position: 'Fallen near couch',
                icon: '💄',
                description: 'Expensive lipstick, shade "Crimson Rose".',
                details: 'Same brand as the marks on coffee cup. Sarah Martinez was seen wearing this shade earlier. Lisa Thompson uses drugstore makeup. Emily Rodriguez doesn\'t wear lipstick.',
                importance: 'critical',
                connects: ['sarah']
            }
        ]
    },
    hallway: {
        id: 'hallway',
        name: 'Hotel Hallway (10th Floor)',
        description: 'The corridor outside Chen\'s suite. Security cameras cover most areas.',
        clues: [
            {
                id: 'security-footage',
                name: 'Security Camera Footage',
                position: 'Review terminal',
                icon: '📹',
                description: 'Hallway camera footage from 10:00 PM to midnight.',
                details: 'Footage shows: Lisa entering at 7:45 PM (room service), Alex at 9:30 PM (security check), Emily exiting elevator at 11:00 PM (she pauses, doesn\'t enter suite, leaves at 11:03 PM), Sarah entering suite at 11:10 PM, exiting at 11:18 PM. Footage from 11:10-11:20 PM has brief "glitch" but this was after Sarah already entered.',
                importance: 'critical',
                connects: ['sarah', 'emily', 'alex']
            },
            {
                id: 'room-service-cart',
                name: 'Abandoned Room Service Cart',
                position: 'Near elevator',
                icon: '🛒',
                description: 'Cart with coffee service items.',
                details: 'Cart belongs to Lisa Thompson. Contains coffee supplies, cream, sugar. Notably has a second coffee cup that\'s unused. Timestamp shows cart was left here at 7:50 PM, but Lisa says she returned to kitchen immediately after delivering to Chen.',
                importance: 'medium',
                connects: ['lisa']
            },
            {
                id: 'cleaning-schedule',
                name: 'Cleaning Schedule',
                position: 'Staff notice board',
                icon: '📋',
                description: 'Housekeeping schedule for the floor.',
                details: 'Floor was scheduled for cleaning at 11:00 PM but was postponed to midnight due to VIP request (requested by Alex Zhang). This meant hallway was empty during critical time.',
                importance: 'medium',
                connects: ['alex']
            },
            {
                id: 'fire-exit-door',
                name: 'Fire Exit Door',
                position: 'End of hallway',
                icon: '🚪',
                description: 'Emergency exit, alarmed.',
                details: 'Door shows no signs of use. Alarm system log confirms no emergency exits were opened between 10:00 PM and midnight. All suspects used main elevator.',
                importance: 'low',
                connects: []
            }
        ]
    },
    conference: {
        id: 'conference',
        name: 'Conference Room B',
        description: 'Private conference room where Chen was supposed to practice his presentation.',
        clues: [
            {
                id: 'presentation-slides',
                name: 'Presentation Files',
                position: 'Left on projector computer',
                icon: '📊',
                description: 'Chen\'s revolutionary AI presentation.',
                details: 'Files show groundbreaking AI algorithm. Last modified: 10:45 PM by Chen. File properties show they were accessed at 11:25 PM (after Chen died) by user "S.Martinez". Sarah claims she never opened them.',
                importance: 'critical',
                connects: ['sarah']
            },
            {
                id: 'conference-log',
                name: 'Room Booking System',
                position: 'Check-in terminal',
                icon: '📝',
                description: 'Electronic log of room usage.',
                details: 'Room was booked by Sarah Martinez from 10:30 PM to midnight for "presentation review." However, motion sensors show room was empty from 10:50 PM to 11:45 PM. Sarah lied about her alibi.',
                importance: 'critical',
                connects: ['sarah']
            },
            {
                id: 'coffee-station',
                name: 'Coffee Station',
                position: 'Side table',
                icon: '☕',
                description: 'Self-serve coffee and tea station.',
                details: 'Station has same coffee brand as used in Chen\'s suite. One cup is missing from the stack (normally has 20, now has 19). Sugar packets appear disturbed. Station is regularly used by all executives.',
                importance: 'medium',
                connects: ['sarah', 'james', 'david']
            },
            {
                id: 'whiteboard-notes',
                name: 'Whiteboard',
                position: 'Front of room',
                icon: '⬜',
                description: 'Whiteboard with notes and diagrams.',
                details: 'Technical diagrams about AI architecture. In corner, someone wrote "11:15 - Suite" in red marker. Handwriting analysis needed, but appears rushed and anxious.',
                importance: 'medium',
                connects: []
            },
            {
                id: 'chen-notes',
                name: 'Chen\'s Notepad',
                position: 'Left at head of table',
                icon: '📓',
                description: 'Personal notes from Chen.',
                details: 'Notes include: "Fire Sarah - evidence collected", "Call lawyer re: Emily\'s lawsuit - strong case", "James - tell him NO to IPO one final time", "Security breach - talk to Alex tomorrow". Chen was planning major changes.',
                importance: 'high',
                connects: ['sarah', 'emily', 'james', 'alex']
            }
        ]
    },
    lobby: {
        id: 'lobby',
        name: 'Hotel Lobby',
        description: 'Main lobby with reception desk, bar entrance, and seating areas.',
        clues: [
            {
                id: 'guest-register',
                name: 'Guest Registration',
                position: 'Front desk computer',
                icon: '📖',
                description: 'Hotel guest records.',
                details: 'David Kim registered under alias "Daniel Park" - discovered when cross-checking credit cards. He had a suite on the 8th floor. Front desk staff noticed he seemed nervous during check-in.',
                importance: 'high',
                connects: ['david']
            },
            {
                id: 'bar-receipts',
                name: 'Bar Receipts',
                position: 'Bar manager\'s office',
                icon: '🧾',
                description: 'Credit card receipts from hotel bar.',
                details: 'Emily Rodriguez: drinks from 10:05 PM, tab closed at 10:52 PM (NOT midnight as she claimed). Bartender notes: "Left in hurry, seemed agitated." James Park: drinks from 9:30 PM to 11:30 PM.',
                importance: 'high',
                connects: ['emily', 'james']
            },
            {
                id: 'security-desk-log',
                name: 'Security Desk Log',
                position: 'Security station',
                icon: '🛡️',
                description: 'Security officer\'s manual log.',
                details: 'Notes indicate: "11:07 PM - Alex left control room, said going for coffee. Returned 11:22 PM." This contradicts Alex\'s claim he monitored feeds all night. Also notes suspicious person (later identified as David Kim) asking about Chen\'s floor.',
                importance: 'critical',
                connects: ['alex', 'david']
            }
        ]
    }
};

// Timeline of Events (reconstructed from evidence)
const TIMELINE = [
    { time: '7:45 PM', event: 'Lisa delivers room service to Chen\'s suite', person: 'Lisa Thompson' },
    { time: '9:30 PM', event: 'Alex conducts security check of Chen\'s suite', person: 'Alex Zhang' },
    { time: '10:05 PM', event: 'Emily arrives at hotel bar', person: 'Emily Rodriguez' },
    { time: '10:30 PM', event: 'Chen returns to his suite from dinner', person: 'Dr. Chen' },
    { time: '10:45 PM', event: 'Chen modifies presentation files', person: 'Dr. Chen' },
    { time: '10:50 PM', event: 'Sarah leaves conference room (motion sensors)', person: 'Sarah Martinez' },
    { time: '10:52 PM', event: 'Emily leaves bar (receipt shows)', person: 'Emily Rodriguez' },
    { time: '10:58 PM', event: 'Emily calls Chen (2 min call)', person: 'Emily Rodriguez' },
    { time: '11:00 PM', event: 'Emily appears on 10th floor, doesn\'t enter suite', person: 'Emily Rodriguez' },
    { time: '11:03 PM', event: 'Emily leaves 10th floor', person: 'Emily Rodriguez' },
    { time: '11:05 PM', event: 'James\'s investor call ends (phone records)', person: 'James Park' },
    { time: '11:07 PM', event: 'Alex leaves control room', person: 'Alex Zhang' },
    { time: '11:10 PM', event: 'Sarah enters Chen\'s suite (keycard log)', person: 'Sarah Martinez', critical: true },
    { time: '11:12 PM', event: 'Coffee machine used in suite (timestamp)', critical: true },
    { time: '11:13 PM', event: 'Chen searches "cyanide symptoms" online', person: 'Dr. Chen', critical: true },
    { time: '11:14 PM', event: 'Chen types email draft to Sarah (unsent)', person: 'Dr. Chen', critical: true },
    { time: '11:15 PM', event: 'Estimated time of death', critical: true },
    { time: '11:18 PM', event: 'Sarah exits Chen\'s suite (security footage)', person: 'Sarah Martinez', critical: true },
    { time: '11:22 PM', event: 'Alex returns to control room', person: 'Alex Zhang' },
    { time: '11:25 PM', event: 'Presentation files accessed by S.Martinez', person: 'Sarah Martinez', critical: true },
    { time: '11:47 PM', event: 'Body discovered by hotel staff' }
];

