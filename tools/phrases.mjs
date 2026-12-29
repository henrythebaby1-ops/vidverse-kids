import { WORLDS } from '../js/videos.js';
const N = ['zero','one','two','three','four','five','six','seven','eight','nine','ten','eleven','twelve','thirteen','fourteen','fifteen','sixteen','seventeen','eighteen','nineteen','twenty'];
const P = {
  hello: "Hi! Welcome to Vid Verse! Let's pick a video!",
  need_time: "Let's play a learning game to unlock the videos!",
  start_lesson: "Let's play and learn!",
  unlocked: "Hooray! You did it! You unlocked ten minutes of videos!",
  one_minute: "One more minute!",
  time_up: "Great watching! Now it's time to play and learn!",
  sleeping: "Oh! That video is sleeping. Let's pick another one!",
  full: "Wow! You did it! Your stars are all full! You are a learning superstar!",
  choose: "Do you want to try a challenge, or watch a video?",
  start_challenge: "Challenge time! Can you win a trophy?", trophy: "Wow! You won a trophy! You are a champion!",
  yes_1: 'Yes! Great job!', yes_2: 'You got it!', yes_3: 'Wonderful!', yes_4: 'Super smart!', yes_5: 'Woo hoo! That is right!',
  no_1: 'Almost! Try again!', no_2: "Good try! Let's look again.", no_3: 'Not that one. You can do it!',
  hint: 'Look! It is the one that is wiggling!',
  more: 'Which one has more?', fewer: 'Which one has fewer?', next: 'What comes next?', odd: 'Which one is different?', belong: 'Which one does not belong?',
  shadow: 'Whose shadow is this?', biggest: 'Which one is the biggest?', smallest: 'Which one is the smallest?',
  missing: 'Which number is missing?', eat: 'Which one can you eat?', animal: 'Which one is an animal?', wheels: 'Which one has wheels?',
  w_blippi: 'Blippi!', w_peppa: 'Peppa Pig!', w_paw: 'Paw Patrol!', w_bluey: 'Bluey!', w_coco: 'Coco melon!', w_sesame: 'Sesame Street!', w_blocks: 'Number blocks!', w_thomas: 'Thomas and friends!',
  w_songs: 'Songs!', w_animals: 'Animals!', w_numbers: 'Numbers!', w_letters: 'Letters, colors, and shapes!',
  w_stories: 'Stories!', w_move: "Let's dance!", w_science: 'Space and science!',
};
for (const [k, v] of Object.entries({ apple:'apples', banana:'bananas', strawberry:'strawberries', carrot:'carrots', cookie:'cookies', fish:'fish', duck:'ducks', cat:'cats', star:'stars', ball:'balls', flower:'flowers', car:'cars', balloon:'balloons', hat:'hats' })) P['count_' + k] = `How many ${v} can you count?`;
for (const c of ['red','blue','yellow','green','purple','orange']) P['color_' + c] = `Find the ${c} balloon!`;
for (let i = 0; i <= 20; i++) P['n_' + i] = N[i] + '!';
for (let a = 1; a <= 10; a++) for (let b = 1; b <= 9; b++) {
  if (a < 10 && a + b <= 15) { P[`add_${a}_${b}`] = `What is ${N[a]} plus ${N[b]}?`; P[`added_${a}_${b}`] = `Yes! ${N[a]} plus ${N[b]} is ${N[a + b]}!`; }
  if (b < a) { P[`sub_${a}_${b}`] = `What is ${N[a]} take away ${N[b]}?`; P[`subbed_${a}_${b}`] = `Yes! ${N[a]} take away ${N[b]} is ${N[a - b]}!`; }
}
for (const w of WORLDS) for (const [id, name] of w.videos) P['v_' + id] = name + (/[?!]$/.test(name) ? '' : '!');
export default P;
