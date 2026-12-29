// Every video: [YouTube id, spoken name]. After editing names, run tools/voice.mjs.
// Show playlists come first, then topics. Each one is a picture button that plays its videos back to back.
export const WORLDS = [
  { key: 'blippi', color: '#22a7e0', videos: [
    ['0xTyKc6LGdY', 'Blippi and the garbage truck'], ['_sfjyqhjdI0', 'Blippi rides a fire truck'], ['A65YUhlkXwQ', "I'm an excavator"],
    ['qPGtTL2p1GM', 'Blippi drives a monster truck'], ['Vmc0oKonYA4', 'Blippi and the dinosaurs'], ['nVIMGjwQCfk', "Blippi's train song"],
    ['gTf7VFLXPys', 'Blippi at the indoor playground'], ['o5-MkuEnDoA', 'Blippi and the ice cream truck'], ['_iB6NFNiWq8', 'Blippi at the zoo'],
    ['KlCosaZNSUo', 'The biggest bulldozer'], ['2fOWFfpLYW0', 'Blippi at the aquarium'], ['ly0a8gwqeBs', 'Blippi flies a sea plane'],
    ['EKI3Xs2dqPA', 'Blippi and the baby animals'], ['MY4ULeQbkmc', 'The tractor song'], ['lTt9deSt7Tg', 'Learn colors with Blippi'],
    ['i-vqwYAE8aA', 'Blippi and Elmo'], ['Q35dLHdxhDc', 'Blippi and Paw Patrol'], ['0TnoIXqyYJA', 'Blippi at the science museum'] ] },
  { key: 'peppa', color: '#ff8fb4', videos: [
    ['s-S66H4XJMs', 'Peppa jumps in muddy puddles'], ['_C4X8R_48n8', 'Peppa goes swimming'], ['syySfQMXzGg', 'The bing bong song'],
    ['UYv_IPW5FXE', 'The biggest ice cream ever'], ['K1QtZYEHOfc', 'The new school bus'], ['maeAvp1-mL0', "Edmond Elephant's birthday"],
    ['SAVOrSJUpKg', "Dinosaur George's bedtime story"], ['t3DvD5DEKP8', "Peppa's songs"], ['ffFySQlfpSc', 'Ten years of muddy puddles'],
    ['KBobS-ohLxU', 'The wheel of ice cream'], ['vFmHEtm0PXw', "Peppa's cooking challenge"], ['bT1VTJB6G9A', 'Peppa and Baby Evie'],
    ['hWdLhB2okqA', 'Swimming with Peppa and George'], ['Egx3X4925n0', 'Bedtime story with Peppa'] ] },
  { key: 'paw', color: '#e23b3b', videos: [
    ['1UdI_eoDPKQ', 'The Paw Patrol song'], ['z1vXJVI2L5M', 'Pups save the penguins'], ['SDB0Ib_jKKE', 'Chase and the parachute'],
    ['M99cRFFk7mQ', 'Pups save a dolphin'], ['0GbHgBMgDCo', 'Marshall and the dinosaur'], ['hc4hH7JMV_g', 'Pups and the pirate treasure'],
    ['xTTM5gX93Og', 'Chase and the missing chicken'], ['8jLBIungNTA', 'Silly Marshall'], ['5MUvWta9gK4', 'Rubble to the rescue'],
    ['71FGc3xG-ro', 'Helicopter rescue'], ['DuCUHPyYtl4', 'Marshall saves the day'], ['RhQ_TWK9gFM', 'Pups save Christmas'],
    ['ewSPp9_pMfM', 'Paw Patrol remix'], ['hrLoICIgAgQ', 'Chase to the rescue'] ] },
  { key: 'bluey', color: '#7cc4f2', videos: [
    ['3-JaRuTxlaU', "Bingo's day"], ['uxkzq6MmrLg', 'Bluey dance mode'], ['yY4GKcH1rRg', 'Granny mobile'],
    ['mu5H_vOU72Q', 'Keepy uppy'], ['jl7GToe_1aU', 'Here come the grannies'], ['DhBFWGeoVqo', "Bingo's dance lesson"],
    ['iPnLwR26BvI', 'Lego keepy uppy'], ['aUbH-oH1EEA', "Let's play keepy uppy"], ['Bxdy7kvq5QU', 'The onesies dance'],
    ['1f_EowldxXQ', 'Too many toys'], ['Ka3vyVEaoTg', 'The dishwasher fairy tale'], ['AKDyau3hadE', 'Keepy uppy orchestra'] ] },
  { key: 'coco', color: '#5cc86a', videos: [
    ['RvgnuPL9x-s', 'The popsicle colors song'], ['FNcSYEnTTTY', 'Train choo choo'], ['3gt_G1BjTD4', 'Animal dance'],
    ['RIQDmnIJZv8', 'A B C with balloons'], ['HJkAI-Dhq50', 'Yes yes bedtime'], ['GdX7q_nk2Sk', 'Guess the animal'],
    ['aY_JqmBlsCE', 'Musical instruments'], ['JHHYXN52oUo', 'Jello colors'], ['IeHRi_xqTmc', 'The color run'],
    ['75ENi5QC-vM', 'Animal sounds'], ['RiVfCDDpoxc', 'The train song'], ['IoCHarKoNfI', 'A B C phonics'],
    ['wuuvy_CZg7s', "Grandma and Grandpa's train"], ['03VAIrkmrD0', 'Rock a bye baby'] ] },
  { key: 'sesame', color: '#2c9a4b', videos: [
    ['Ye8mB6VsUHw', 'C is for cookie'], ['vSYadh2xmcI', "Elmo's song"], ['shbgRyColvE', 'Kermit and Cookie Monster'],
    ['hbn_W5AL1Dw', 'The winter car race'], ['kihZUsADQTQ', 'Big Bird sings'], ['mQE0LQFFn3s', 'Cookie Monster eats and eats'],
    ['LDP08F3op80', "If you're happy with Elmo"], ['cjRQ6VyG1Yw', 'Abby loves words'], ['Py2f38iPBeI', 'A song about Elmo'],
    ['PzFXfvZuLK0', 'Take a break with Elmo and Big Bird'], ['I5e6ftNpGsU', "Cookie Monster, it's important"] ] },
  { key: 'blocks', color: '#b04fd0', videos: [
    ['6-duQqX5ECs', 'Three'], ['Wafr8h4EsXg', 'Four'], ['ZNNUo-uQYwQ', 'Ten'], ['bPxX5IUBKRg', "Three's song"],
    ['__OFFA-wRdY', 'Shape party'], ['gtnXvPLP4t4', 'Numberblocks peekaboo'], ['1Kc9D4b8NFg', 'Four on the dance floor'],
    ['xd4KfYY_fCs', 'Ten again'], ['YMkghWylWkY', 'Too many threes'], ['JMbRCt8MAgQ', 'What makes a shape?'],
    ['gVdjzgkBrXg', "Ten's top ten"], ['pgDEUlQ4J2Q', 'Puzzle square'], ['rinSXmlgESM', 'The rainbow makers'], ['k4i6fu0bTQ8', 'Count to ten'] ] },
  { key: 'thomas', color: '#2468c8', videos: [
    ['ALHGHaGDMV0', 'The engine roll call'], ['nrCRa168eBM', 'Duck duck whoosh'], ['46XdW2TzPFI', "Percy's promise"],
    ['hSNOU4pPYRI', "I'm gonna chug"], ['7tAgXqhhBME', 'Duck in the water'], ['yA3L5BcpicU', 'Railroad races'],
    ['49mrjTTa7hw', 'Percy and the calliope'], ['YQG2GDMf-R8', 'Race with you'], ['nmRtGPZquR0', "Toad's adventure"],
    ['yFmeD-NkWg0', "Percy's lucky day"], ['P_6MDCLiuBM', 'The steam games'], ['0n1D5TDZyaU', 'Not so slow coaches'],
    ['AosQxSI0pU8', "Let's have a race"] ] },
  { key: 'songs', color: '#ff7a59', videos: [
    ['9UasekNr8KI', 'The wheels on the bus'], ['XqZsoesa55w', 'Baby shark'], ['yCjJyiqpAuU', 'Twinkle twinkle little star'],
    ['_6HzoUcx3eo', 'Old MacDonald had a farm'], ['l4WNrvVjiTw', "If you're happy"], ['WRVsOCh907o', 'Bath song'],
    ['ZhODBFQ2-bQ', 'Five little monkeys'], ['bne3Ix_tJL8', 'The eensy weensy spider'], ['7otAJa3jui8', 'Row, row, row your boat'],
    ['ohHYABXMqUQ', 'Yes yes vegetables'], ['mbPNkDEN3Ps', 'Yes yes fruits'], ['e_04ZrNroTo', 'Wheels on the bus with JJ'],
    ['Q3vH8TjBkTg', 'Disco sharks'], ['Mk3BUMHjOSU', 'Five little monkeys with Cookie Monster'], ['yWirdnSDsV4', 'The bus with Noodle and Pals'],
    ['aQysGkH70QU', "Peppa's lullaby"], ['GbDiJcYYO28', 'Lullaby forest'], ['M6LoRZsHMSs', 'Clap your hands'] ] },
  { key: 'animals', color: '#39b56a', videos: [
    ['GbK-UCkpJSU', 'Peek a zoo'], ['GoSq-yZcJ-4', 'Walking in the jungle'], ['rbsEaqvUjmY', 'Tyrannosaurus Rex'],
    ['zXEq-QO3xTg', 'The animals on the farm'], ['kRrDox31-wk', 'Penguins'], ['J20eXhZTHEo', 'Cheetah'],
    ['Z0h8ST8lvto', 'Animal families'], ['N_jDmVykIxI', 'Clap, snap, lobster'], ['8oXZ_shnsZc', 'If dinosaurs were still alive'],
    ['_Zg3wy-hQUg', 'Who took the acorns?'], ['fYsAK24le6U', 'Glowing ocean animals'], ['0N7FGPeykfE', 'Animals with winter coats'],
    ['YVgv1EFJZHc', 'What do you hear?'], ['EUtE02UpUB8', 'Animals sound fun'], ['k8stTlYJmEY', 'Elmo at the zoo'],
    ['xbSSm_p782c', 'Walking in the forest'], ['T8Wp2yWH_3E', 'Three funny penguins'] ] },
  { key: 'numbers', color: '#ffc02e', videos: [
    ['giKrPf4rCCw', 'One plus one is two'], ['S7CYJ9US2fk', 'Just add one'], ['Aq4UAss33qA', 'Count and move'],
    ['jft6MQeq9sY', 'Learn to add'], ['eAZ7UJweYZ8', 'Count to twenty'], ['fZ9WiuJPnNA', 'One, two, three, four'],
    ['OEImTjGGheE', "One's fix it shop"], ['0b-v-wMR69k', 'Counting to five'], ['tIxk5NeiTck', "Let's count to one hundred"],
    ['aqMh7Bd5DCw', 'Number blobs'], ['I73EDjFOl50', 'One to ten'], ['DzKqCmjVXLI', 'Writing numbers'],
    ['_MVzXKfr6e8', 'Count and work out'], ['M3Ig3c0PGFc', 'Double doors'], ['FkcUV354Tqw', 'Numberblocks count to twenty'],
    ['0Zi8KbgVhFc', 'Sesame Street counting songs'] ] },
  { key: 'letters', color: '#2f9be8', videos: [
    ['vD98OvvDNEs', 'The alphabet song'], ['kDdg2M1_EuE', 'The alphabet is so much fun'], ['783EsrHchXA', 'Sing the alphabet with Sesame Street'],
    ['TJhfl5vdxp4', 'The shape song'], ['jYAWf8Y91hA', 'I see something blue'], ['WRy9ai1406c', 'Alphablocks castles'],
    ['GG44px1LfHc', 'Animal alphabet'], ['zxIpA5nF_LY', "What's your favorite color?"], ['T9gDuDfcKTg', 'Learn colors with Hogi'],
    ['AlB6ZNqykXU', 'I like to draw'], ['Asb8N0nz9OI', 'I see something pink'], ['VUvjYw8IN8k', 'Alphablocks, who can help?'],
    ['CU6x9olTzuo', 'Letter sounds song'], ['EOueakRcv2Q', 'Alphabet remix'], ['ZCZ2YeOzpF0', 'The backwards alphabet'],
    ['03pyY9C2Pm8', 'Another shape song'] ] },
  { key: 'stories', color: '#e8609a', videos: [
    ['sMhPJ4hWmKA', 'Daniel Tiger'], ['3Vm9NT33GHc', 'Bluey family time'], ['kZownq0BLOE', 'Shaun the Sheep and the kite'],
    ['6NlJMl1asew', 'Pocoyo at the shops'], ['lzDDCCQuuVA', 'Masha and the Bear'], ['VEGHwkrgVGc', 'Thomas and the last train'],
    ['T18NCobS43c', 'The library lion'], ['OeVp9S1HzqI', "Elmo's world, birthdays"], ['a_Sgx95HE5M', 'Daniel Tiger picks ice cream'],
    ['u4PfsjHfppw', 'Shaun the Sheep watches TV'], ['AaR4s_72w6g', 'Pocoyo in the real world'], ['2jnxLs-mOgk', 'Thomas does a big job'],
    ['H-6AX5GbAYo', 'Thomas to the rescue'], ['YDhoIHgYYwo', 'Masha eats porridge'], ['CbnI4gimt1M', 'Masha and the warm hugs'] ] },
  { key: 'move', color: '#ff9430', videos: [
    ['DsUPVERZFlI', 'The wiggle dance'], ['2UcZWXvgMZE', 'Party freeze dance'], ['BQ9q4U2P3ig', 'Banana banana meatball'],
    ['VsgpUHUYuJI', 'Move'], ['rphLR-_bLFA', 'Sleepy train yoga'], ['1b6axyuaKcY', 'Boom chicka boom'],
    ['Hi63z3wn9n8', 'Can you dance and stop?'], ['ebBH6umnDPE', "Don't stop moving"], ['HmV4gXIkP6k', 'Dance with Pinkfong'],
    ['FbNRtzkGaD4', 'Snowy yoga'], ['iy98J5U3tUo', 'Clapping dance'], ['XDJHcUkkjHA', 'Wiggle, freeze, spin'],
    ['cSPmGPIyykU', 'Exercise and freeze'], ['bBzC4f82pZk', 'Baby shark dance party'], ['KhfkYzUwYFk', 'Dance with the Trolls'] ] },
  { key: 'science', color: '#7a5cd6', videos: [
    ['EO1GV4qUxgE', 'Eight little planets'], ['wE0qcTPGCVs', "We're going on a rocket ship"], 
    ['K7Oq9_DU1Mc', 'All about volcanoes'], ['ZHAqT4hXnMw', 'We are the planets'], ['Gxsym0KmwJQ', 'Draw hot chocolate'],
    ['wcB40K2PEws', 'Why do we blink?'], ['qSOhddakVFc', 'Why does cheese have holes?'], ['jRhnKXoX24o', 'Zoom around the sun'],
    ['DS_PQYIGrTc', 'Draw a cat'], ['oSw1TQxkA_M', 'Looking at the Earth'],
    ['jg9OqtXl6OY', 'Why do we cry?'], ['7b2RwBYaLAU', 'How do tornadoes form?'], ['-_TE4Ds-TFo', 'Where do planets come from?'] ] },
];
