// SITE SEARCH
  // Shared by every page. Add, edit or remove search entries here only.
  // To link straight to a card, put its id after the page name: gamedesign.html#game-boids

const searchIndex = [
  { 
    title: 'About Alexandra Curry', 
    page: 'index.html', 
    section: 'Home · About', 
    snippet: 'Storyteller first and designer second — narrative design, world-building, collaborative fiction, NAU IMG.' 
  },
  
  { 
    title: 'Contact', 
    page: 'index.html', 
    section: 'Home · Contact', 
    snippet: 'Open to opportunities in game design, narrative design, and world-building roles.' 
  },

  { 
    title: 'Sparring Arc — Aura General', 
    page: 'writing.html', 
    section: 'Writing · Roleplay', 
    snippet: 'Morgan, Lyra, Simon and Ethan in a combat exchange establishing character dynamic through movement and restraint.' 
  },

  { 
    title: 'Haikus — Five of Them', 
    page: 'writing.html', 
    section: 'Writing · Poetry', 
    snippet: 'A set of five haikus: Spaghetti, Pepe the Frog, Pizza Rolls, Friendship, and The Three Scotsman. Sincere to chaotic.' 
  },
  
  { 
    title: 'The Wallflower', 
    page: 'writing.html', 
    section: 'Writing · Poetry', 
    snippet: 'Free verse poem about existing on the margins — unseen, underestimated, and quietly promising to prove otherwise.' 
  },

  { 
    title: 'April Showers', 
    page: 'writing.html', 
    section: 'Writing · Poetry', 
    snippet: 'A contrast of warmth and cold. A narrator who brings spring wherever she goes, until someone freezes her heart entirely.' 
  },

  { 
    title: 'Mischievous Melodies', 
    page: 'writing.html', 
    section: 'Writing · Poetry', 
    snippet: 'A memory poem about recognizing Africa by Toto and sharing a quiet musical moment with a father. Nostalgic and tender.' 
  },

  { 
    title: 'Darkness & Despair', 
    page: 'writing.html', 
    section: 'Writing · Poetry', 
    snippet: 'Persona poem voiced by Death herself — duty without joy, labor without favor. Dark and wry.' 
  },

  { 
    title: 'The Girl I Used to Be', 
    page: 'writing.html', 
    section: 'Writing · Poetry', 
    snippet: 'A lyric poem about outgrowing or losing a former self. Repetition and resolution.' 
  },

  { 
    title: 'No Talking', 
    page: 'writing.html', 
    section: 'Writing · Poetry', 
    snippet: 'A poem about chosen silence — every painful day at school, every friend lost, kept locked away in the mind.' 
  },

  { 
    title: 'Wren & Eden — Midnight Kitchen', 
    page: 'writing.html', 
    section: 'Writing · Roleplay', 
    snippet: 'Wren Svendson sneaks out for a midnight snack and stumbles into a first meeting in the dark. Anxious, soft, and clumsy.' 
  },

  { 
    title: 'Danganronpa: Killing Floor — Three Scenes', 
    page: 'writing.html', 
    section: 'Writing · Roleplay', 
    snippet: 'Three excerpts: Ryota and Wren\'s first impression at Hope\'s Peak, Ambrose\'s cold calculation, and Eden\'s death — the gut-wrenching aftermath of loss in a killing game setting.' 
  },

  { 
    title: 'The Indestructibles: Flashback', 
    page: 'writing.html', 
    section: 'Writing · Original Fiction', 
    snippet: 'A council trial told through physical sensation and symbolic space. Architecture as judgment, a golden locket, cold marble, and a ruling that destroys all hope. Themes and motifs assignment.' 
  },

  { 
    title: 'Maeve & Zeke — The Rooftop', 
    page: 'writing.html', 
    section: 'Writing · Original Fiction', 
    snippet: 'A rooftop scene built on tension and restraint. Zeke finds Maeve and instead of a kiss gives her the promise of one — an almost that feels like gravity. Tension and suspense assignment.' 
  },

  { 
    title: 'Tous — To Us', 
    page: 'writing.html', 
    section: 'Writing · Poetry', 
    snippet: 'A love poem in four movements: eyes, lips, hands, and finally the person themselves — built from the outside in. Ends not with a person, but a partnership.' 
  },

  //{ 
    //title: 'Racial & Societal Injustices', 
    //page: 'writing.html', 
    //section: 'Writing · Academic', 
    //snippet: 'Honors political science research paper. Racial generalization post-9/11, BLM, ACAB, implicit vs. explicit bias. POLS211H, Ivy Tech University, December 2020.' 
  //},

  { 
    title: 'Generalized Anxiety Disorder', 
    page: 'writing.html', 
    section: 'Writing · Academic', 
    snippet: 'Research paper examining GAD symptoms, causes, and impact across school stress, home life, and environmental stressors. Written December 2016. Sources: Harvard Health, Forbes, WebMD.' 
  },

  { 
    title: "Dandelion's Garden — Six Death Scenes", 
    page: 'writing.html', 
    section: 'Writing · Roleplay', 
    snippet: "Six alternate-timeline death scenes from a Percy Jackson collaborative setting. Dandelion, Cato, Josirus, Ilya, Noah, Axelle, Eli. Sacrifice, possession, betrayal, grief, loss, and rage." 
  },

  { 
    title: 'After I Fell', 
    page: 'writing.html', 
    section: 'Writing · Original Fiction', 
    snippet: 'First-person diary prose spanning 2016 to 2024. A narrator raised to manipulate, a stranger in a coffee shop named Dynim, and a tribute written at a hospital bedside. NYC setting.' 
  },

  { 
    title: 'Avalon — Chronicles of Saffael', 
    page: 'writing.html', 
    section: 'Writing · Character Profiles', 
    snippet: 'Assamite vampire, age 115, looks 25. Youngest of a Florentine mafia family. Sired by the man she loved, killed him, became a mercenary. Necromancy, knives, unarmed combat. Spells: Harm, Maze.' 
  },

  { 
    title: 'Viola Cecelia', 
    page: 'writing.html', 
    section: 'Writing · Character Profiles', 
    snippet: 'Musical Alter, age 17, born October 21st. Test tube baby. Optional mute, trauma-based. Guitar is her lifeline. Demisexual biromantic. Anxiety and slight PTSD. DNA: 03461920.' 
  },

  { 
    title: 'Violet Octavia Wilmington', 
    page: 'writing.html', 
    section: 'Writing · Character Profiles', 
    snippet: 'Cleric, Otter Clan, North Dynasty, Agrion 2021. Age 18, green eyes, auburn hair. Chaotic Neutral. Gifted psychology student obsessed with cold cases. Raised by therapists. Alias: Vi.' 
  },

  { 
    title: 'Marlowe Elowen Kingsleigh', 
    page: 'writing.html', 
    section: 'Writing · Character Profiles', 
    snippet: 'Artist and storyteller, age 23, Sheng Xiao. Sheep/Stag Clan. Sectoral heterochromia. Slight stutter under stress. Multi-medium artist, guitarist, street dancer. Birthday: October 21st.' 
  },

  // { 
  //   title: 'Lore Entry', 
  //   page: 'writing.html', 
  //   section: 'Writing · Lore', 
  //   snippet: 'In-world documentation — history, myth, or faction lore from a collaborative setting.' 
  // },

  // { 
  //   title: 'Solo Fiction Sample', 
  //   page: 'writing.html', 
  //   section: 'Writing · Original Fiction', 
  //   snippet: 'Standalone fiction showing solo narrative voice.' 
  // },

  { 
    title: 'Avalon Granifeth', 
    page: 'writing.html', 
    section: 'Writing · Character Profiles', 
    snippet: 'The Witch of Lylebor. Moon Elf, non-binary, age 26. Runaway noble turned Divination witch. Chaotic Neutral. Dragonsmouth. Tarot, palmistry, crystals, tea leaf reading.' 
  },

  { 
    title: 'Alesandrea Amberlyn', 
    page: 'writing.html', 
    section: 'Writing · Character Profiles', 
    snippet: 'The Cinderblade. Commander, Gilded Guard, Caelora. Fire magic, copper-red hair, arranged marriage, tactical brilliance. Has never fought for her own happiness.' 
  },

  { 
    title: "Vex'aria Thornwick", 
    page: 'writing.html', 
    section: 'Writing · Character Profiles', 
    snippet: "The Everhungered. High Priestess of the Maw Below. Gluttony faction leader, Tier IV Sovereign mage. Platinum hair, dark crown, consumption magic, and a hunger that can never be filled." 
  },

  { 
    title: 'Aaravi Mallaya', 
    page: 'writing.html', 
    section: 'Writing · Character Profiles', 
    snippet: 'Engineering expert from Agrion. Horse Clan. Systematic, hard-headed, understands machines better than people. Agrion 2021 TTRPG.' 
  },

  { 
    title: 'Wren Svendson', 
    page: 'writing.html', 
    section: 'Writing · Character Profiles', 
    snippet: 'Ultimate Astronomer. Norwegian, 19, blue hair, yellow eyes. Perceptive introvert in a killing game setting.' 
  },

  { 
    title: 'Eleonore Emric', 
    page: 'writing.html', 
    section: 'Writing · Character Profiles', 
    snippet: 'The Twin (Tilly). 16, Ragako Wall Rose, Attack on Titan. Impulsive fighter, weapon-crafter, insomniac. Moon tattoo. Alias: Tilly.' 
  },

  { 
    title: 'Carsten Emric', 
    page: 'writing.html', 
    section: 'Writing · Character Profiles', 
    snippet: 'The Twin (Rune). 16, Ragako Wall Rose, Attack on Titan. Bookish strategist, narcoleptic, moderate anxiety. Sun tattoo. Alias: Rune.' 
  },

  { 
    title: 'Lysandra Veilheart', 
    page: 'writing.html', 
    section: 'Writing · Character Profiles', 
    snippet: 'The Pearl of Seraphyne. Lust Faction Leader, age 24. Supreme Courtesan, Tier IV Allurecraft magic. Seraphyne dominion. Secretly searching for lost love Elena. Master of the Velvet Spire.' 
  },

  { 
    title: 'Morpheus Stillwater', 
    page: 'writing.html', 
    section: 'Writing · Character Profiles', 
    snippet: 'The Eternal Dreamer. Sloth Faction Leader, age 25, he/they. Grand Archivist of Dreams, Sombermoor. Entropy magic Tier IV. Dream-walking prophet who moves through life at the pace of time itself.' 
  },

  { 
    title: 'Yuna Koehito', 
    page: 'writing.html', 
    section: 'Writing · Character Profiles', 
    snippet: 'Genin, Koehito Clan, age 19. Naruto: Grievance. Empathetic, adaptable, charmingly naive. Fire and Yin natures. Genjutsu and Bukijutsu specialist. Always late, always honest about it.' 
  },

  { 
    title: 'Haiven Astigonia', 
    page: 'writing.html', 
    section: 'Writing · Character Profiles', 
    snippet: 'Chaotic Neutral, age 21, Iondir. Rezana trusted contact. Platinum hair, milky white eyes. Twin of Jinx Astigonia (MIA). Pet: Skoot the Lindara. Escaped poverty by robbing an important person.' 
  },
  
  { 
    title: 'Kaelen Vireth', 
    page: 'writing.html', 
    section: 'Writing · Character Profiles', 
    snippet: 'The Quiet Flame. Wrath Faction Leader, age 47, Kael\'Vorr. Infernal Surge magic Tier IV. A disciplined warden who trains successors to surpass him rather than serve him.' 
  },
  
  { 
    title: 'Lucien Virellion', 
    page: 'writing.html', 
    section: 'Writing · Character Profiles', 
    snippet: 'Grand Exchequer of Dravhara. Greed and Pride, age 25. Merchant Prince, Hoard Magic Tier IV. The most trusted liar in the Velvet Circle. Obsessed with legacy, contracts, and never sharing his father\'s fate.' 
  },
  
  { 
    title: 'Jinx Prescott', 
    page: 'writing.html', 
    section: 'Writing · Character Profiles', 
    snippet: 'Ultimate Unlucky Student. Silver hair, blue eyes, American, 21. High intelligence, zero leadership. Closest to Mikan and Nagito.' 
  },
  
  { 
    title: 'Maeve Donshatt', 
    page: 'writing.html', 
    section: 'Writing · Character Profiles', 
    snippet: 'Cleric, human/plant mutant from Quesh. Can speak to the dead, tends gardens, prays every night. Chaotic Good. Orphanage of Marayaz.' 
  },
  
  { 
    title: 'Nona Emerson', 
    page: 'writing.html', 
    section: 'Writing · Character Profiles', 
    snippet: 'Ultimate Social Media Influencer. Korean, 18, screen name YouMeShe. Friendliness 10, lying 9, fighting 2. Closest to Junko and Sonia.' 
  },
  
  { 
    title: 'Aaravi Noskra', 
    page: 'writing.html', 
    section: 'Writing · Character Profiles', 
    snippet: 'Tiefling tinkerer, age 21, Neutral Good, Broktoph. Stubborn and straight-forward engineer with periwinkle eyes and dark blue hair. Pet: Doogan the Telare. Artificer and Tinkerer Kit.' 
  },
  
  { 
    title: 'Katerina Petrov', 
    page: 'writing.html', 
    section: 'Writing · Character Profiles', 
    snippet: 'Kat. EAT student, weapon (Morning Star Flail), age 17, Chaotic Good. Deep indigo hair, light violet eyes. Competitive, hot-headed. Soul Eater setting. Preferred partner: Rexes.' 
  },
  
  { 
    title: 'Estelar Vulmer', 
    page: 'writing.html', 
    section: 'Writing · Character Profiles', 
    snippet: 'The Knight. Female, age 35. Red hair, topaz eyes, face mask. Requip/spatial mage — stores armors in pocket dimensions. Realistic, rigid. Madrielith setting.' 
  },
  
  { 
    title: 'Tarron Arbelladon', 
    page: 'writing.html', 
    section: 'Writing · Character Profiles', 
    snippet: 'Lightning God Slayer. Male, age 25. Stark white hair, green eyes, snake bites. Produces black lightning. Laid-back perfectionist. Madrielith setting.' 
  },
  
  { 
    title: 'Sylmae Caira', 
    page: 'writing.html', 
    section: 'Writing · Character Profiles', 
    snippet: 'Sylmae Satan. Female, age 37. Black hair, dark red eyes, gray skin, large black horns. Satan Soul take-over magic. Protective and nurturing. Madrielith setting.' 
  },
  
  { 
    title: 'Paeris Trisleth', 
    page: 'writing.html', 
    section: 'Writing · Character Profiles', 
    snippet: 'Material Man. Male, age 42. Deep purple hair, purple-gray eyes. Arc of Embodiment — materializes anything imagined. Charming, absent-minded, manipulative. Madrielith setting.' 
  },
  
  { 
    title: 'Arryn Prestoris', 
    page: 'writing.html', 
    section: 'Writing · Character Profiles', 
    snippet: 'The Soul Snatcher. Female, age 39. Short sky blue hair, purple eyes, dimples. Human Possession and Figure Eyes magic. Quick-thinking and blunt. Madrielith setting.' 
  },

  { 
    title: 'Verona Bilen', 
    page: 'writing.html', 
    section: 'Writing · Character Profiles', 
    snippet: 'The Tube Tousler. Female, age 42. Hispanic, long dark brown hair. Binding Magic — conjures magical tubes. Traditional, empathetic, self-critical. Madrielith setting.' 
  },
  
  { 
    title: 'Zandro Leonelis', 
    page: 'writing.html', 
    section: 'Writing · Character Profiles', 
    snippet: "Coffee Grinder. Male, age 23. Green hair, amber eyes. Amaterasu holder magic — hand patterns. Guild: The Jaded Dragons. Weapon: coffee mug. Weakness: breaks coffee mugs." 
  },
  
  { 
    title: 'Ofelia Erren', 
    page: 'writing.html', 
    section: 'Writing · Character Profiles', 
    snippet: 'Blonde Bandit. Female, age 24. Long blonde hair, blue eyes. Bullet Magic — finger guns that fire magic bullets. Airheaded but occasionally philosophical. Catchphrase: bang bang.' 
  },
  
  { 
    title: 'Rydel Montagor', 
    page: 'writing.html', 
    section: 'Writing · Character Profiles', 
    snippet: 'Lightning. Male, age 24. White hair, heterochromatic eyes (gold and blue). Lightning Magic. Guild: The Sunstriders. Flower tattoo over heart. Weakness: water. Loves animals.' 
  },
  
  { 
    title: 'Aiden Venali', 
    page: 'writing.html', 
    section: 'Writing · Character Profiles', 
    snippet: 'Flare. Male, age 19. Blonde hair, blue eyes, tattoos. Purple Flare magic — purple fire unaffected by wind or water. Guild: Lost Legacy. Selfless and loyal.' 
  },
  
  { 
    title: 'Amisra Grimm', 
    page: 'writing.html', 
    section: 'Writing · Character Profiles', 
    snippet: 'Rule Maker. Female, age 31. Light green hair, blue eyes, aventurine necklace. Rules of the Area — negates all spatial magic. Guild: The Sunstriders. Loves cats and lo-fi.' 
  },
  
  { 
    title: 'Orrian Solto', 
    page: 'writing.html', 
    section: 'Writing · Character Profiles', 
    snippet: "The Flattener. Male, age 34. Blonde hair, brown eyes, black gloves and vest. Flattening Magic. Guild: Trident's Keep. Power-hungry, OCD, anger issues. Hates red cream soda." 
  },
  
  { 
    title: 'Liluth Leomys', 
    page: 'writing.html', 
    section: 'Writing · Character Profiles', 
    snippet: "The Destroyer. Female, age 26. Long dark brown hair, blue eyes. Ars Magia — can destroy a country; costs the user's life. Guild: Lost Legacy. Keeps bees. Shows no emotions." 
  },
  
  { 
    title: 'Erendriel Torvaris', 
    page: 'writing.html', 
    section: 'Writing · Character Profiles', 
    snippet: 'Lightning Dragon Slayer. Male, age 28. Long silver hair, silver eyes, pointy ears. Incorporates lightning into his body. Guild: The Jaded Dragons. Lawful evil peacemaker. Weakness: earth, stone.' 
  },
  
  { 
    title: 'Ambrose Easton', 
    page: 'writing.html', 
    section: 'Writing · Character Profiles', 
    snippet: 'Ultimate Tattoo Artist / Ultimate Mortician. Male (trans), age 22, British, Capricorn. White-blonde hair, blue-green eyes, snake bites. Lies 10/10, intelligence 9/10. Aromantic bisexual. Killing game setting.' 
  },
  
  { 
    title: 'Yuna Uchiha', 
    page: 'writing.html', 
    section: 'Writing · Character Profiles', 
    snippet: 'Yuna Momoko Uchiha. Princess/Angel of Death. Genin, Uchiha Clan, age 14. Black wavy bob, freckles, Sharingan. Scythe weapon. Stealth specialist. Naruto Densetsu. Birthday: October 21st.' 
  },
  
  { 
    title: 'Rayna Fyodor Yankov', 
    page: 'writing.html', 
    section: 'Writing · Character Profiles', 
    snippet: 'Ray / Fyo. Female, age 20, two-thirds human one-third Eldari. Born on planet Bretheda. Engineer, metalworks, shapeshifting. Robotic creatures, taser whip, laser pistol. Barcode tattoo. Cyberpunk sci-fi setting.' 
  },
  
  { 
    title: 'Elanore Nightstar', 
    page: 'writing.html', 
    section: 'Writing · Character Profiles', 
    snippet: 'Singer in training, Kaethan Clan, Arphaen, age 21. Demisexual bicurious. Orphaned at sixteen. Plays Lyre. Sews. Hopeless romantic, artistic, humble. Goal: become a skilled performer.' 
  },
  
  { 
    title: 'Cornaith Farsys', 
    page: 'writing.html', 
    section: 'Writing · Character Profiles', 
    snippet: 'The Water Viper. Male, age 34. Cerulean hair, blood orange eyes. Water Magic, trident. Guild: Trident\u2019s Keep. Calm but terrifying when angered. Huge romantic. Married to Rina. Madrielith.' 
  },
  
  { 
    title: 'Rina Ennelis-Farsys', 
    page: 'writing.html', 
    section: 'Writing · Character Profiles', 
    snippet: 'Gardenia. Female, age 32. Chestnut brown hair, emerald eyes. White Magic healer, magic rod. Guild: Trident\u2019s Keep. Grammar stickler. Dog: Kobe. Married to Cornaith. Madrielith.' 
  },
  
  { 
    title: 'Sillavana Renestrae', 
    page: 'writing.html', 
    section: 'Writing · Character Profiles', 
    snippet: 'The All-Seeing Iris. Female, age 35. Shoulder-length blonde hair, brown eyes. Heaven\u2019s Eye magic \u2014 sees through solid objects and over long distances. Guild: The Sunstriders. Likes scotch and classical music.' 
  },
  
  { 
    title: 'Tinlef Trazumin', 
    page: 'writing.html', 
    section: 'Writing · Character Profiles', 
    snippet: 'Starfight. Male, age 23. Golden blonde hair, dark amber eyes. Light Magic, orb. Guild: Lost Legacy. Super happy and excitable. Afraid of the dark. Weakness: dark days. Madrielith.' 
  },
  
  { 
    title: 'Valindra Arthion', 
    page: 'writing.html', 
    section: 'Writing · Character Profiles', 
    snippet: 'Sky Dragon Slayer. Female, age 26. Dark brown hair, deep green eyes, monk style. Guild: The Jaded Dragons. Strict, precise. Loves order. Hates chaos and idiots. Weakness: underwater. Madrielith.' 
  },
  
  { 
    title: 'Arasnae Amnestria', 
    page: 'writing.html', 
    section: 'Writing · Character Profiles', 
    snippet: 'Aeroblow. Female, age 30. Dark blue hair, small blue wings by ears, emo chains, large blue trench coat. Smoke Magic holder. Guild: Demon\u2019s Repent. Slightly masochistic. Weapon: cigarettes and lighter. Madrielith.' 
  },
  
  { 
    title: 'Zakkarium Fel Trendon', 
    page: 'writing.html', 
    section: 'Writing · Character Profiles', 
    snippet: 'The Cannibal. Male, age 19. Black sclera, red pupils, shaggy blonde hair, double fangs, forked tongue. Beast Soul magic. Guild: Genocide Paradox. Edgy emo who loves strawberry ice cream and rom-coms. Madrielith.' 
  },
  
  { 
    title: 'Axil Virion', 
    page: 'writing.html', 
    section: 'Writing · Character Profiles', 
    snippet: 'Transmorphia. Genderfluid, age 28. Short deep purple hair, deep gray eyes, suit and tie. Copy Magic \u2014 transforms flawlessly into others. Guild: Devoted Oblivion. Cold but secretly cares about guild. Madrielith.' 
  },
  
  { 
    title: 'Nym Ettrion', 
    page: 'writing.html', 
    section: 'Writing · Character Profiles', 
    snippet: 'Illusionist. Male, age 40, mute. Black hair with blue tips. Card Magic holder. Guild: Celtic Cross. Anxious, shy, never wanted to be a dark guild leader. Loves big sweaters and coffee. Madrielith.' 
  },
  
  { 
    title: 'Tsarra Orican', 
    page: 'writing.html', 
    section: 'Writing · Character Profiles', 
    snippet: 'The Puppeteer. Female, age 22. Reddish-pink space buns, hazel eyes. Doll Attack magic \u2014 animates any object except humans. Guild: Abandonment Agony. Abandonment issues. Go with the flow. Madrielith.' 
  },
  
  { 
    title: 'Rhys Cailen', 
    page: 'writing.html', 
    section: 'Writing · Character Profiles', 
    snippet: 'Voodoo. Male, age 37. Shaggy red hair, blood red eyes. Voodoo doll magic (Ushi no Koko Mairi). Guild: Blood Lust. Bloodthirsty, yandere, diagnosed insanity. Weakness: seeing blood causes breakdown. Madrielith.' 
  },
  
  { 
    title: 'Ara Adren', 
    page: 'writing.html', 
    section: 'Writing · Character Profiles', 
    snippet: 'Dazzler. Female, age 48 (do not ask). Blonde hair, blue eyes, always in frilly dresses with excessive glitter. Mirror Magic. Guild: Pure Privilege. Spoiled, pampered, everything about her. Madrielith.' 
  },
  
  { 
    title: 'Theodore Zinna', 
    page: 'writing.html', 
    section: 'Writing · Character Profiles', 
    snippet: 'Homie G(ramps). Male, age 69. Super tan, big bushy eyebrows, big red robe, cool aviators. Dancer Magic \u2014 buffs allies and debuffs enemies through dance. Guild: Enigma\u2019s of Shame. Will break a hip break dancing. Madrielith.' 
  },
  
  { title: 'Jamie Xilvan', 
  page: 'writing.html', 
  section: 'Writing · Character Profiles', 
  snippet: 'Caesar. Male, age 20. Brown hair, topaz eyes, spartan armor, lots of swords. Sword Magic holder. Guild: Spartan\u2019s Point. For Sparta type guy. Hates cats. Close range specialist. Madrielith.' 
  },
  
  { title: 'Remi Rendahl', 
  page: 'writing.html', 
  section: 'Writing · Character Profiles', 
  snippet: 'Mcree. Genderfluid, age 21. Dark green curly hair, olive skin. Thought Projection magic. Guild: High Noobs. Gamer, artist, perfectionist. Will yell it\u2019s high noobs. Dislikes needles. Madrielith.' 
  },
  
  { 
    title: 'Renki', 
    page: 'writing.html', 
    section: 'Writing · Character Profiles', 
    snippet: 'The Seductress / Succubus. Female, age 32. Blonde curly hair, ruby red eyes, 5 foot 11. Influence magic \u2014 hypnotizes targets into attraction. Guild: Seducers of Seduction. Confident, blunt, intelligent, manipulative. Madrielith.' 
  },
  
  // { 
  //   title: 'Live RP Feed', 
  //   page: 'writing.html', 
  //   section: 'Writing · Live RP Feed', 
  //   snippet: 'Real-time Discord roleplay messages streamed live from the RP channel. Updated instantly as messages are sent.' 
  // },
  
  { 
    title: 'Alura', 
    page: 'art.html', 
    section: 'Art · Character', 
    snippet: 'Character design with full color palette reference. Original character from my novel.' 
  },
  
  { 
    title: 'Kiran', 
    page: 'art.html', 
    section: 'Art · Character', 
    snippet: 'Full-body character design, casual outfit, dark hair, green eyes. Original character from my novel.' 
  },
  
  { 
    title: 'Demon Slayer OC — Commission', 
    page: 'art.html', 
    section: 'Art · Character', 
    snippet: 'Demon Slayer style reimagining of my cousin, drawn as a commission for my mom.' 
  },
  
  { 
    title: 'Character Art', 
    page: 'art.html', 
    section: 'Art · Character', 
    snippet: 'Character portraits and illustrations.' 
  },
  
  // { 
  //   title: 'Concept Art', 
  //   page: 'art.html', 
  //   section: 'Art · Concept', 
  //   snippet: 'Environment and concept pieces for collaborative worlds and settings.' 
  // },
  
  { 
    title: 'Echoes of the Arcane Vault', 
    page: 'gamedesign.html#game-echoes', 
    section: 'Game Design · TTRPG Campaign', 
    snippet: 'A four-act D\&D campaign about magic vs. non-magic balance, rival factions, ancient mysteries, and a world-altering final decision.' 
  },

  { 
    title: 'Boids', 
    page: 'gamedesign.html#game-boids', 
    section: 'Game Design · Digital', 
    snippet: 'Unity flocking simulation using Craig Reynolds\' Boids algorithm — neon cyberpunk city, obstacle avoidance, glowing trails. Play it in-browser.' 
  },

  { 
    title: 'Apple Picker — Modified Prototype', 
    page: 'gamedesign.html#game-applepicker', 
    section: 'Game Design · Digital', 
    snippet: 'Reworked classic prototype with five tuned difficulty modes, guided tutorial, and win conditions. Play it in-browser.' 
  },

  { 
    title: 'Skies of Ember', 
    page: 'gamedesign.html#game-skiesofember', 
    section: 'Game Design · Digital', 
    snippet: '2D side-scrolling action RPG — Ember navigates the Skyheart Vault with swappable weapons and elemental abilities. Team project. Play it in-browser.' 
  },

  { 
    title: 'Space Schmup', 
    page: 'gamedesign.html#game-spaceschmup', 
    section: 'Game Design · Digital', 
    snippet: 'Top-down arcade shoot-em-up built in Unity. Play it in-browser.' 
  },

  { 
    title: 'Legends Arena — Sports TTRPG', 
    page: 'gamedesign.html#game-legendsarena', 
    section: 'Game Design · Digital', 
    snippet: 'Browser-based sports TTRPG hybrid — turn-based volleyball driven by character stats, with a live play-by-play log. Play it in-browser.' 
  },
  
  // { 
  //   title: 'Discord Bot', 
  //   page: 'coding.html', 
  //   section: 'Coding · Bot', 
  //   snippet: 'Discord bot or tool — roleplay utility, dice roller, character sheet manager. Python.' 
  // },
  
  // { 
  //   title: 'Web Project', 
  //   page: 'coding.html', 
  //   section: 'Coding · Web', 
  //   snippet: 'Website, web app, or interactive tool. HTML, CSS, JavaScript.' 
  // },

  // { 
  //   title: 'Game Dev Project', 
  //   page: 'coding.html', 
  //   section: 'Coding · Game', 
  //   snippet: 'Game prototype or jam entry. C#, Unity.' 
  // },

  // { 
  //   title: 'Game Design Project', 
  //   page: 'gamedesign.html', 
  //   section: 'Game Design · Digital', 
  //   snippet: 'Digital game or design project — narrative design, prototyping, Unity.' 
  // },

  // { 
  //   title: 'TTRPG System', 
  //   page: 'gamedesign.html', 
  //   section: 'Game Design · TTRPG', 
  //   snippet: 'Homebrew tabletop system or campaign setting — rules, world-building, playtested.' 
  // },
];

function highlight(text, query) 
{
  const escaped = query.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

  return text.replace(new RegExp('(' + escaped + ')', 'gi'), '<mark>$1</mark>');
}

function runSearch(query) 
{
  const resultsEl = document.getElementById('search-results');

  if (!query || query.length < 2) 
  { 
    resultsEl.innerHTML = ''; 
    return; 
  }

  const q = query.toLowerCase();
  const matches = searchIndex.filter(item =>
    item.title.toLowerCase().includes(q) ||
    item.snippet.toLowerCase().includes(q) ||
    item.section.toLowerCase().includes(q));

  if (matches.length === 0) 
  {
    resultsEl.innerHTML = '<div class="search-empty">No results found</div>';
    return;
  }

  resultsEl.innerHTML = matches.map(item =>
    '<a class="search-result-item" href="' + item.page + '">' +
    '<div class="search-result-title">' + highlight(item.title, query) + '</div>' +
    '<div class="search-result-meta">' + item.section + '</div>' +
    '<div class="search-result-snippet">' + highlight(item.snippet, query) + '</div>' +
    '</a>').join('');
}

document.getElementById('search-input').addEventListener('input', e => runSearch(e.target.value.trim()));
