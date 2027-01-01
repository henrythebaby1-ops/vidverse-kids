// Every line the app says. Questions and lessons are also shown in words. After a change run tools/voice.mjs.
import { WORLDS } from './videos.js';
import { RHYMES, OPPOSITES, IS_ARE, LETTERS, PLACED } from './lessons.js';
import { shapes } from './art.js';
const N = ['zero','one','two','three','four','five','six','seven','eight','nine','ten','eleven','twelve','thirteen','fourteen','fifteen','sixteen','seventeen','eighteen','nineteen','twenty'];
const P = {
  hello: "Hi! Welcome to Vid Verse!",
  day_start: 'Here are your three jobs for today!', day_next: 'Great! Here comes the next one!', day_done: "Hooray! You did all your jobs today! You win a trophy! Now let's watch!",
  question: "Question time!",
  sleeping: "Oh! That video is sleeping. Let's pick another one!",
  choose: "Do you want to try a challenge, or watch a video?",
  start_challenge: "Challenge time! Can you win a trophy?", trophy: "Wow! You won a trophy! You are a champion!",
  yes_1: 'Yes! Great job!', yes_2: 'You got it!', yes_3: 'Wonderful!', yes_4: 'Super smart!', yes_5: 'Woo hoo! That is right!',
  time_out: "Time is up! No video yet. Here is a new question!",
  wrong_video: 'Oops! Not that one. No video yet. Here is a new question!',
  wrong_1: "Good try! This is the right one. Here is a new question!", wrong_2: "Not that one. Let's try something new!",
  not_animal: 'Which one is not an animal?', not_food: 'Which one is not food?',
  more: 'Which one has more?', fewer: 'Which one has fewer?', next: 'What comes next?', odd: 'Which one is different?', belong: 'Which one does not belong?',
  shadow: 'Whose shadow is this?', biggest: 'Which one is the biggest?', smallest: 'Which one is the smallest?',
  missing: 'Which number is missing?', eat: 'Which one can you eat?', animal: 'Which one is an animal?', wheels: 'Which one has wheels?',
  w_blippi: 'Blippi!', w_peppa: 'Peppa Pig!', w_paw: 'Paw Patrol!', w_bluey: 'Bluey!', w_coco: 'Coco melon!', w_sesame: 'Sesame Street!', w_blocks: 'Number blocks!', w_thomas: 'Thomas and friends!',
  w_songs: 'Songs!', w_animals: 'Animals!', w_numbers: 'Numbers!', w_letters: 'Letters, colors, and shapes!',
  w_stories: 'Stories!', w_move: "Let's dance!", w_science: 'Space and science!',
};
const THINGS = { apple:'apples', banana:'bananas', strawberry:'strawberries', carrot:'carrots', cookie:'cookies', fish:'fish', duck:'ducks', cat:'cats', star:'stars', ball:'balls', flower:'flowers', car:'cars', balloon:'balloons', hat:'hats', tree:'trees', bee:'bees', key:'keys', moon:'moons', spoon:'spoons', house:'houses', mouse:'mice', dog:'dogs', frog:'frogs', sun:'suns', boat:'boats' };
for (const [k, v] of Object.entries(THINGS)) {
  P['count_' + k] = `How many ${v} can you count?`; P['find_' + k] = `Can you find the ${k}?`;
  if (v !== k) { P['one_' + k] = `Show me one ${k}!`; P['many_' + k] = `Show me the ${v}!`; }
}
for (const k of IS_ARE) { P['is_' + k] = `Listen! The ${k} is here. Which picture is it?`; P['are_' + k] = `Listen! The ${THINGS[k]} are here. Which picture is it?`; }
for (const k of RHYMES.flat()) P['rhyme_' + k] = `What rhymes with ${k}?`;
for (const k of OPPOSITES.flat()) P['opp_' + k] = `What is the opposite of ${k}?`;
for (const l of LETTERS) P['letter_' + l] = `Which one starts with the letter ${l.toUpperCase()}?`;
for (const k of PLACED) { P['on_' + k] = `Where is the ${k} on the table?`; P['under_' + k] = `Where is the ${k} under the table?`; P['next_' + k] = `Where is the ${k} next to the table?`; }
for (const [k, v] of Object.entries({
  bee: 'What buzzes and makes honey?', key: 'What opens a lock?', spoon: 'What do you use to eat soup?',
  moon: 'What do you see in the sky at bedtime?', sun: 'What keeps us warm and bright in the daytime?', boat: 'What do people sail on the water?',
  house: 'What do people live in?', frog: 'Who is green and says ribbit?', duck: 'Who says quack?', dog: 'Who says woof?', cat: 'Who says meow?',
  car: 'What do people drive on the road?', hat: 'What do you wear on your head?', carrot: 'What crunchy food do bunnies love?',
  tree: 'What is tall, with a trunk and lots of leaves?', fish: 'Who has fins and lives in the water?',
})) P['riddle_' + k] = v;
for (const c of ['red','blue','yellow','green','purple','orange']) P['color_' + c] = `Find the ${c} balloon!`;
for (let i = 0; i <= 20; i++) P['n_' + i] = N[i] + '!';
for (let a = 1; a <= 15; a++) for (let b = 1; b <= 9; b++) {
  if (a <= 11 && a + b <= 20) { P[`add_${a}_${b}`] = `What is ${N[a]} plus ${N[b]}?`; P[`added_${a}_${b}`] = `Yes! ${N[a]} plus ${N[b]} is ${N[a + b]}!`; }
  if (b < a) { P[`sub_${a}_${b}`] = `What is ${N[a]} take away ${N[b]}?`; P[`subbed_${a}_${b}`] = `Yes! ${N[a]} take away ${N[b]} is ${N[a - b]}!`; }
}
Object.assign(P, {
  g_menu: "Here are today's games!",
  g_math: 'Number challenge! Can you win a trophy?', g_words: 'Word challenge! Can you win a trophy?', g_logic: 'Puzzle challenge! Can you win a trophy?',
  g_rush: 'Lightning challenge! How many can you get in one minute? Ready, set, go!', rush_end: 'Time is up! This is how many you got!',
  song_start: 'Tap the tiles to play the music!', song_done: 'Bravo! What beautiful music!',
  paint_start: 'Pick a color. Then tap every part with the same number!', paint_sum: 'Do the little sums to find the right color!', paint_done: 'Wow! What a beautiful picture!',
  altogether: 'How many altogether?', num_big: 'Which number is the biggest?', num_small: 'Which number is the smallest?',
  memory: 'Look carefully! One picture will go away. Which one was it?', heaviest: 'Which one is the heaviest?', lightest: 'Which one is the lightest?',
});
for (let i = 1; i <= 20; i++) P['see_' + i] = `Can you find the number ${N[i]}?`;
for (let i = 1; i <= 12; i++) P['time_' + i] = `Which clock says ${N[i]} o'clock?`;
for (let i = 3; i <= 6; i++) P['sides_' + i] = `Which shape has ${N[i]} sides?`;
for (const k in shapes) P['shape_' + k] = `Can you find the ${k}?`;
for (const k in THINGS) P['starts_' + k] = `Which letter does ${k} start with?`;
// Hints, one for each kind of question
for (const [k, v] of Object.entries({
  add: 'Count all of them together!', add3: 'Add the first two. Then add the last one!', sub: 'Count only the ones that are not crossed out!', count: 'Touch each one as you count!',
  missing: 'Say the numbers out loud. Do they jump by one, or by more?', bignumber: 'Which number comes later when you count?', numeral: 'Count up in your head, and look at the shape of the number!',
  time: 'Look at the short red hand. Which number does it point to?', name: 'Say the name of each picture out loud!', plural: 'Is it just one, or more than one?', rhyme: 'Say each word out loud. Which ones sound the same at the end?',
  opposite: 'Think of the one that is as different as can be!', where: 'Look at the table first. Is it on top, below, or beside?', not: 'Find all the ones that fit. The one left over is the answer!',
  letter: 'Say the name of each picture. What sound comes first?', starts: 'Say the word slowly. What sound comes first?', next: 'Say the pattern out loud from the start!', odd: 'Three of them go together. Which one is left?',
  shadow: 'Look at the outside edge. Do you see ears, leaves, or wheels?', compare: 'Count each group!', size: 'Look at how much space each one takes!', shape: 'Is it round, or does it have corners?',
  sides: 'Count the straight edges with your finger!', memory: 'Say what you can still see. What is not there?', weight: 'Which one could you pick up with one hand?', color: 'Look at every balloon, one at a time!', sort: 'Think about each picture. What is it for?',
})) P['hint_' + k] = v;
// Teach mode
Object.assign(P, {
  g_teach: "Let's learn something new!", t_start: 'Let me show you how it works!', t_again: "Let's do another one!", t_try: 'Now you try!',
  t_count: 'To count, touch each one and say a number.', t_count2: 'The last number you say is how many there are!',
  t_add: 'Plus means put them together. Then count them all.', t_add3: 'Put all three groups together. Then count them all.',
  t_sub: 'Take away means that some go away.', t_gone2: 'Two go away. Count what is left.', t_gone1: 'One goes away. Count what is left.',
  t_missing: 'Numbers go in order. Count along to find the missing one.', t_twos: 'Sometimes we jump! Here we count by twos.',
  t_bignum: 'A bigger number means more.', t_5_2: 'Five is bigger than two. Two is smaller!', t_7_3: 'Seven is bigger than three. Three is smaller!',
  t_numeral: 'Every number has its own shape. Look and listen!', t_time: 'The short red hand tells you the hour.', t_time3: "It points to three. So it is three o'clock!", t_time7: "Here it points to seven. So it is seven o'clock!",
  t_shape_circle: 'This is a circle. It is round, with no corners.', t_shape_square: 'This is a square. It has four sides, all the same.', t_shape_triangle: 'This is a triangle. It has three sides.',
  t_shape_rectangle: 'This is a rectangle. It has two long sides and two short sides.', t_shape_oval: 'This is an oval. It is like a stretched circle.', t_shape_diamond: 'This is a diamond. It stands on its point.',
  t_shape_heart: 'This is a heart. It means love!', t_shape_pentagon: 'This is a pentagon. It has five sides.', t_shape_hexagon: 'This is a hexagon. It has six sides.',
  t_sides: "A side is a straight edge of a shape. Let's count the sides!", t_side3: 'A triangle has three sides!', t_side4: 'A square has four sides!', t_side5: 'A pentagon has five sides!', t_side6: 'A hexagon has six sides!',
  t_round: 'A circle is round. It has no straight sides at all!', t_memory: 'Say the name of each picture. That helps you remember.', t_memory2: 'One is gone! I can still see the cat and the sun. So the car went away!',
  t_weight: 'Heavy things are hard to lift. Light things are easy to lift.', t_heavy: 'A house is very heavy!', t_light: 'A flower is very light!', t_heavy2: 'A car is heavy!', t_light2: 'A spoon is light!',
  t_letter: 'Every word starts with a letter. Listen!', t_ball: 'Ball starts with the letter B!', t_cat: 'Cat starts with the letter C!', t_sun: 'Sun starts with the letter S!',
  t_next: 'A pattern is something that repeats. Say it with me!', t_next_ball: 'The ball comes next!', t_next_dog: 'Two cats, then a dog. The dog comes next!',
  t_odd: 'Look for the one that is not like the others.', t_odd2: 'These are apples, but this is a car. The car is different!', t_odd3: 'You can eat all of these.', t_odd4: 'You cannot eat a ball. The ball does not belong!',
  t_shadow: 'A shadow is a dark shape. Look at its edge.', t_shadow2: 'I see a beak and a tail. It is the duck!', t_shadow3: 'I see a trunk and round leaves. It is the tree!',
  t_compare: 'Count both groups.', t_compare2: 'Five is more. Two is fewer!', t_size: 'Look at how much space each one takes.', t_big: 'This one is the biggest!', t_small: 'This one is the smallest!',
  t_color: 'These are colors. Say them with me!', t_sort: 'These are food. We can eat them!', t_sort2: 'These are not food. We cannot eat them!', t_sort3: 'These are animals. They are alive!', t_sort4: 'A car has wheels, so it can roll!',
  t_name: 'Listen to the clue. Then look at each picture.', t_name2: 'A key opens a lock!', t_name3: 'A duck says quack!',
  t_one: 'Here is one cat.', t_many: 'Here are three cats. The S at the end means more than one!', t_is: 'The duck is here. We say is, for one.', t_are: 'The ducks are here. We say are, for more than one!',
  t_rhyme: 'Rhyming words sound the same at the end.', t_rhyme1: 'Cat, hat!', t_rhyme2: 'Moon, spoon!', t_rhyme3: 'Bee, tree!',
  t_opp: 'Opposites are as different as can be.', t_opp1: 'Hot, and cold!', t_opp2: 'Up, and down!', t_opp3: 'Full, and empty!', t_opp4: 'Day, and night!', t_opp5: 'Happy, and sad!',
  t_where_on: 'The ball is on the table. On means on top!', t_where_under: 'The ball is under the table. Under means below!', t_where_next: 'The ball is next to the table. Next to means beside!',
  t_not: 'Which one is not an animal? Look for the one that is something else.', t_not2: 'The cat, the dog, and the fish are animals.', t_not3: 'The car is not an animal. That is the answer!',
});
for (const k of ['cat', 'car', 'sun', 'star', 'ball', 'dog', 'red', 'blue', 'yellow', 'green', 'purple', 'orange']) P['it_' + k] = k[0].toUpperCase() + k.slice(1) + '!';
for (const w of WORLDS) for (const [id, name] of w.videos) P['v_' + id] = name + (/[?!]$/.test(name) ? '' : '!');
export default P;
