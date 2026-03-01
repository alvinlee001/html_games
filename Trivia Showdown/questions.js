// TRIVIA SHOWDOWN - Geek Culture Question Bank

const QUESTIONS = [
    // MOVIES & TV (🎬)
    {
        category: "Movies & TV",
        question: "In 'The Matrix', what color pill does Neo take?",
        answers: ["Red", "Blue", "Green", "Purple"],
        correct: 0,
        difficulty: "easy",
        explanation: "Neo takes the red pill to see the truth about the Matrix."
    },
    {
        category: "Movies & TV",
        question: "Which studio created the Marvel Cinematic Universe?",
        answers: ["Marvel Studios", "DC Films", "Pixar", "DreamWorks"],
        correct: 0,
        difficulty: "easy"
    },
    {
        category: "Movies & TV",
        question: "In 'Breaking Bad', what is Walter White's alias?",
        answers: ["Heisenberg", "Einstein", "Oppenheimer", "Tesla"],
        correct: 0,
        difficulty: "medium"
    },
    {
        category: "Movies & TV",
        question: "What year was the first 'Star Wars' film released?",
        answers: ["1977", "1975", "1980", "1983"],
        correct: 0,
        difficulty: "medium"
    },
    {
        category: "Movies & TV",
        question: "In 'The Lord of the Rings', what is the name of Gandalf's horse?",
        answers: ["Shadowfax", "Brego", "Hasufel", "Asfaloth"],
        correct: 0,
        difficulty: "hard"
    },
    {
        category: "Movies & TV",
        question: "Which anime features a 'Death Note'?",
        answers: ["Death Note", "Naruto", "One Piece", "Attack on Titan"],
        correct: 0,
        difficulty: "easy"
    },
    {
        category: "Movies & TV",
        question: "In 'Stranger Things', what game do the kids play?",
        answers: ["Dungeons & Dragons", "Magic: The Gathering", "Pokemon", "Yu-Gi-Oh"],
        correct: 0,
        difficulty: "easy"
    },
    {
        category: "Movies & TV",
        question: "What is the name of the AI in 'Iron Man'?",
        answers: ["JARVIS", "FRIDAY", "ULTRON", "VISION"],
        correct: 0,
        difficulty: "medium"
    },
    {
        category: "Movies & TV",
        question: "In 'The Office', what does Jim put Dwight's stapler in?",
        answers: ["Jello", "Pudding", "Ice", "Cement"],
        correct: 0,
        difficulty: "easy"
    },
    {
        category: "Movies & TV",
        question: "Which Christopher Nolan film features 'time dilation'?",
        answers: ["Interstellar", "Inception", "Tenet", "The Prestige"],
        correct: 0,
        difficulty: "medium"
    },

    // VIDEO GAMES (🎮)
    {
        category: "Video Games",
        question: "What year was the original 'Super Mario Bros' released?",
        answers: ["1985", "1983", "1987", "1990"],
        correct: 0,
        difficulty: "medium"
    },
    {
        category: "Video Games",
        question: "In 'The Legend of Zelda', what is the protagonist's name?",
        answers: ["Link", "Zelda", "Ganon", "Epona"],
        correct: 0,
        difficulty: "easy"
    },
    {
        category: "Video Games",
        question: "Which game features the character 'Master Chief'?",
        answers: ["Halo", "Call of Duty", "Destiny", "Titanfall"],
        correct: 0,
        difficulty: "easy"
    },
    {
        category: "Video Games",
        question: "What is the best-selling video game of all time?",
        answers: ["Minecraft", "GTA V", "Tetris", "Wii Sports"],
        correct: 0,
        difficulty: "medium"
    },
    {
        category: "Video Games",
        question: "In 'Portal', what is the AI antagonist's name?",
        answers: ["GLaDOS", "Wheatley", "Cave Johnson", "Chell"],
        correct: 0,
        difficulty: "easy"
    },
    {
        category: "Video Games",
        question: "Which game popularized the 'Battle Royale' genre?",
        answers: ["PUBG / Fortnite", "Apex Legends", "Call of Duty Warzone", "H1Z1"],
        correct: 0,
        difficulty: "medium"
    },
    {
        category: "Video Games",
        question: "In 'Dark Souls', what message is famously associated with difficult boss fights?",
        answers: ["'You Died'", "'Game Over'", "'Try Again'", "'Failure'"],
        correct: 0,
        difficulty: "easy"
    },
    {
        category: "Video Games",
        question: "What is the name of the currency in 'Animal Crossing'?",
        answers: ["Bells", "Coins", "Dollars", "Nook Miles"],
        correct: 0,
        difficulty: "easy"
    },
    {
        category: "Video Games",
        question: "Which game studio created 'The Witcher' series?",
        answers: ["CD Projekt Red", "Bethesda", "BioWare", "Rockstar"],
        correct: 0,
        difficulty: "medium"
    },
    {
        category: "Video Games",
        question: "In 'Among Us', what is the name of the spaceship map?",
        answers: ["The Skeld", "MIRA HQ", "Polus", "The Airship"],
        correct: 0,
        difficulty: "medium"
    },

    // TECH & CODING (💻)
    {
        category: "Tech & Coding",
        question: "What does 'HTML' stand for?",
        answers: ["HyperText Markup Language", "High Tech Modern Language", "Home Tool Markup Language", "Hyperlink and Text Markup Language"],
        correct: 0,
        difficulty: "easy"
    },
    {
        category: "Tech & Coding",
        question: "Which company created the iPhone?",
        answers: ["Apple", "Samsung", "Google", "Microsoft"],
        correct: 0,
        difficulty: "easy"
    },
    {
        category: "Tech & Coding",
        question: "What does 'GPU' stand for?",
        answers: ["Graphics Processing Unit", "General Processing Unit", "Game Performance Unit", "Global Processing Unit"],
        correct: 0,
        difficulty: "medium"
    },
    {
        category: "Tech & Coding",
        question: "In programming, what does 'API' stand for?",
        answers: ["Application Programming Interface", "Advanced Program Integration", "Automated Programming Interface", "Application Process Integration"],
        correct: 0,
        difficulty: "medium"
    },
    {
        category: "Tech & Coding",
        question: "Which programming language is known as 'the language of the web'?",
        answers: ["JavaScript", "Python", "Java", "C++"],
        correct: 0,
        difficulty: "easy"
    },
    {
        category: "Tech & Coding",
        question: "What year was Google founded?",
        answers: ["1998", "1995", "2000", "2003"],
        correct: 0,
        difficulty: "medium"
    },
    {
        category: "Tech & Coding",
        question: "What does 'RAM' stand for?",
        answers: ["Random Access Memory", "Read Access Memory", "Rapid Access Memory", "Remote Access Memory"],
        correct: 0,
        difficulty: "easy"
    },
    {
        category: "Tech & Coding",
        question: "Which company developed the Android operating system?",
        answers: ["Google", "Samsung", "Apple", "Microsoft"],
        correct: 0,
        difficulty: "easy"
    },
    {
        category: "Tech & Coding",
        question: "What is the maximum number of characters in a tweet (as of 2023)?",
        answers: ["280", "140", "500", "200"],
        correct: 0,
        difficulty: "medium"
    },
    {
        category: "Tech & Coding",
        question: "Which tech company's motto was 'Don't be evil'?",
        answers: ["Google", "Facebook", "Apple", "Microsoft"],
        correct: 0,
        difficulty: "medium"
    },

    // SCI-FI & FANTASY (📚)
    {
        category: "Sci-Fi & Fantasy",
        question: "Who wrote 'The Hitchhiker's Guide to the Galaxy'?",
        answers: ["Douglas Adams", "Isaac Asimov", "Arthur C. Clarke", "Philip K. Dick"],
        correct: 0,
        difficulty: "medium"
    },
    {
        category: "Sci-Fi & Fantasy",
        question: "In 'Dune', what is the name of the desert planet?",
        answers: ["Arrakis", "Caladan", "Giedi Prime", "Kaitain"],
        correct: 0,
        difficulty: "medium"
    },
    {
        category: "Sci-Fi & Fantasy",
        question: "What is the answer to life, the universe, and everything?",
        answers: ["42", "24", "7", "101"],
        correct: 0,
        difficulty: "easy",
        explanation: "From 'The Hitchhiker's Guide to the Galaxy' by Douglas Adams."
    },
    {
        category: "Sci-Fi & Fantasy",
        question: "In 'Star Trek', what is the Prime Directive?",
        answers: ["Non-interference with other civilizations", "Explore new worlds", "Seek out new life", "Defend the Federation"],
        correct: 0,
        difficulty: "medium"
    },
    {
        category: "Sci-Fi & Fantasy",
        question: "Which author created the world of 'Middle-earth'?",
        answers: ["J.R.R. Tolkien", "C.S. Lewis", "George R.R. Martin", "Terry Pratchett"],
        correct: 0,
        difficulty: "easy"
    },
    {
        category: "Sci-Fi & Fantasy",
        question: "In 'Harry Potter', what platform does the Hogwarts Express leave from?",
        answers: ["9¾", "10½", "11", "8⅓"],
        correct: 0,
        difficulty: "easy"
    },
    {
        category: "Sci-Fi & Fantasy",
        question: "What is the name of Isaac Asimov's three laws?",
        answers: ["Laws of Robotics", "Laws of Physics", "Laws of Space", "Laws of AI"],
        correct: 0,
        difficulty: "medium"
    },
    {
        category: "Sci-Fi & Fantasy",
        question: "In 'Ender's Game', what is the name of the alien species?",
        answers: ["Formics (Buggers)", "Zerg", "Borg", "Xenomorphs"],
        correct: 0,
        difficulty: "hard"
    },
    {
        category: "Sci-Fi & Fantasy",
        question: "Which sci-fi series features 'spice' as a valuable resource?",
        answers: ["Dune", "Star Wars", "Foundation", "Hyperion"],
        correct: 0,
        difficulty: "medium"
    },
    {
        category: "Sci-Fi & Fantasy",
        question: "In 'The Expanse', what is the Protomolecule?",
        answers: ["Ancient alien technology", "A disease", "A spaceship", "A weapon"],
        correct: 0,
        difficulty: "hard"
    },

    // MEMES & INTERNET (🎵)
    {
        category: "Memes & Internet",
        question: "What does 'LOL' stand for?",
        answers: ["Laugh Out Loud", "Lots Of Love", "Living On Land", "Lord Of Light"],
        correct: 0,
        difficulty: "easy"
    },
    {
        category: "Memes & Internet",
        question: "Which meme features a distracted boyfriend?",
        answers: ["Distracted Boyfriend", "Hide the Pain Harold", "Disaster Girl", "Success Kid"],
        correct: 0,
        difficulty: "easy"
    },
    {
        category: "Memes & Internet",
        question: "What year did 'Rickrolling' become popular?",
        answers: ["2007", "2005", "2010", "2012"],
        correct: 0,
        difficulty: "medium"
    },
    {
        category: "Memes & Internet",
        question: "Which social media platform has a 'For You' page?",
        answers: ["TikTok", "Instagram", "Twitter", "Facebook"],
        correct: 0,
        difficulty: "easy"
    },
    {
        category: "Memes & Internet",
        question: "What does 'FOMO' stand for?",
        answers: ["Fear Of Missing Out", "Friends Of My Own", "Follow On My Orders", "Fun On My Own"],
        correct: 0,
        difficulty: "easy"
    },
    {
        category: "Memes & Internet",
        question: "Which doge became a cryptocurrency?",
        answers: ["Dogecoin", "Shibacoin", "Catcoin", "Memecoin"],
        correct: 0,
        difficulty: "easy"
    },
    {
        category: "Memes & Internet",
        question: "What is the name of the 'Press F to pay respects' meme origin?",
        answers: ["Call of Duty: Advanced Warfare", "Battlefield", "Halo", "Fortnite"],
        correct: 0,
        difficulty: "medium"
    },
    {
        category: "Memes & Internet",
        question: "Which cat became famous for being 'grumpy'?",
        answers: ["Grumpy Cat (Tardar Sauce)", "Keyboard Cat", "Nyan Cat", "Lil Bub"],
        correct: 0,
        difficulty: "easy"
    },
    {
        category: "Memes & Internet",
        question: "What does 'NPC' stand for in internet slang?",
        answers: ["Non-Player Character", "Not Particularly Cool", "New Public Content", "Never Pretend Care"],
        correct: 0,
        difficulty: "medium"
    },
    {
        category: "Memes & Internet",
        question: "Which phrase means 'before anyone else'?",
        answers: ["Bae", "Bro", "Bestie", "Buddy"],
        correct: 0,
        difficulty: "easy"
    },

    // RANDOM GEEK (🤓)
    {
        category: "Random Geek",
        question: "What is the airspeed velocity of an unladen swallow?",
        answers: ["African or European?", "20 mph", "30 mph", "Unknown"],
        correct: 0,
        difficulty: "easy",
        explanation: "Famous line from 'Monty Python and the Holy Grail'."
    },
    {
        category: "Random Geek",
        question: "In 'Rick and Morty', what is Rick's catchphrase?",
        answers: ["Wubba Lubba Dub Dub", "Oh Geez", "Pickle Rick", "Get Schwifty"],
        correct: 0,
        difficulty: "easy"
    },
    {
        category: "Random Geek",
        question: "What is the name of the fictional metal in 'Black Panther'?",
        answers: ["Vibranium", "Adamantium", "Unobtanium", "Mithril"],
        correct: 0,
        difficulty: "easy"
    },
    {
        category: "Random Geek",
        question: "Which convention is known as 'Comic-Con'?",
        answers: ["San Diego Comic-Con", "New York Comic-Con", "Dragon Con", "PAX"],
        correct: 0,
        difficulty: "easy"
    },
    {
        category: "Random Geek",
        question: "What is the name of Elon Musk's space company?",
        answers: ["SpaceX", "Blue Origin", "Virgin Galactic", "Tesla Space"],
        correct: 0,
        difficulty: "easy"
    },
    {
        category: "Random Geek",
        question: "In 'Doctor Who', what is the TARDIS?",
        answers: ["Time machine", "Spaceship", "Portal", "Dimension"],
        correct: 0,
        difficulty: "easy"
    },
    {
        category: "Random Geek",
        question: "What does 'STEM' stand for?",
        answers: ["Science, Technology, Engineering, Math", "Study, Test, Evaluate, Master", "Standard Technology Education Method", "Scientific Technical Educational Material"],
        correct: 0,
        difficulty: "easy"
    },
    {
        category: "Random Geek",
        question: "Which company created the Oculus VR headset?",
        answers: ["Meta (Facebook)", "Sony", "HTC", "Valve"],
        correct: 0,
        difficulty: "medium"
    },
    {
        category: "Random Geek",
        question: "What is the name of the first computer programmer?",
        answers: ["Ada Lovelace", "Grace Hopper", "Alan Turing", "Charles Babbage"],
        correct: 0,
        difficulty: "hard"
    },
    {
        category: "Random Geek",
        question: "In 'Futurama', what is Fry's first name?",
        answers: ["Philip", "John", "James", "William"],
        correct: 0,
        difficulty: "medium"
    }
];

// Shuffle function
function shuffleArray(array) {
    const newArray = [...array];
    for (let i = newArray.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [newArray[i], newArray[j]] = [newArray[j], newArray[i]];
    }
    return newArray;
}

// Get random questions
function getRandomQuestions(count) {
    const shuffled = shuffleArray(QUESTIONS);
    return shuffled.slice(0, count);
}

