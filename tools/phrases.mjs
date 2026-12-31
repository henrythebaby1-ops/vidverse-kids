import { WORLDS } from '../js/videos.js';
import { RHYMES, OPPOSITES, IS_ARE, LETTERS, PLACED } from '../js/lessons.js';
import { SONGS } from '../js/music.js';
import { PICTURES } from '../js/paint.js';
import { shapes } from '../js/art.js';
const N = ['zero','one','two','three','four','five','six','seven','eight','nine','ten','eleven','twelve','thirteen','fourteen','fifteen','sixteen','seventeen','eighteen','nineteen','twenty'];
const P = {
  hello: "Hi! Welcome to Vid Verse! Let's pick a video!",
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
  g_menu: "Let's play! Pick a game!", g_piano: 'Piano time! Pick a song!', g_paint: 'Color by number! Pick a picture!',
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
for (const w of WORLDS) for (const [id, name] of w.videos) P['v_' + id] = name + (/[?!]$/.test(name) ? '' : '!');
export default P;
