import { WORLDS } from '../js/videos.js';
const N = ['zero','one','two','three','four','five','six','seven','eight','nine','ten'];
const P = {
  hello: "Hi! Welcome to Vid Verse! Let's pick a video!",
  need_time: "Let's play a learning game to unlock the videos!",
  start_lesson: "Let's play and learn!",
  unlocked: "Hooray! You did it! You unlocked ten minutes of videos!",
  one_minute: "One more minute!",
  time_up: "Great watching! Now it's time to play and learn!",
  sleeping: "Oh! That video is sleeping. Let's pick another one!",
  full: "Wow! Your stars are all full! Go watch a video!",
  yes_1: 'Yes! Great job!', yes_2: 'You got it!', yes_3: 'Wonderful!', yes_4: 'Super smart!', yes_5: 'Woo hoo! That is right!',
  no_1: 'Almost! Try again!', no_2: "Good try! Let's look again.", no_3: 'Not that one. You can do it!',
  hint: 'Look! It is the one that is wiggling!',
  more: 'Which one has more?', fewer: 'Which one has fewer?', next: 'What comes next?', odd: 'Which one is different?',
  shadow: 'Whose shadow is this?', biggest: 'Which one is the biggest?', smallest: 'Which one is the smallest?',
  missing: 'Which number is missing?', eat: 'Which one can you eat?', animal: 'Which one is an animal?', wheels: 'Which one has wheels?',
  w_songs: 'Songs!', w_animals: 'Animals!', w_numbers: 'Numbers!', w_letters: 'Letters, colors, and shapes!',
  w_stories: 'Stories!', w_move: "Let's dance!", w_science: 'Space and science!',
};
for (const [k, v] of Object.entries({ apple:'apples', banana:'bananas', strawberry:'strawberries', carrot:'carrots', cookie:'cookies', fish:'fish', duck:'ducks', cat:'cats', star:'stars', ball:'balls', flower:'flowers', car:'cars', balloon:'balloons', hat:'hats' })) P['count_' + k] = `How many ${v} can you count?`;
for (const c of ['red','blue','yellow','green','purple','orange']) P['color_' + c] = `Find the ${c} balloon!`;
for (let i = 0; i <= 10; i++) P['n_' + i] = N[i] + '!';
for (let a = 1; a <= 5; a++) for (let b = 1; b <= 5; b++) {
  P[`add_${a}_${b}`] = `What is ${N[a]} plus ${N[b]}?`;
  P[`added_${a}_${b}`] = `Yes! ${N[a]} plus ${N[b]} is ${N[a + b]}!`;
  if (b < a) { P[`sub_${a}_${b}`] = `What is ${N[a]} take away ${N[b]}?`; P[`subbed_${a}_${b}`] = `Yes! ${N[a]} take away ${N[b]} is ${N[a - b]}!`; }
}
for (const w of WORLDS) for (const [id, name] of w.videos) P['v_' + id] = name + (/[?!]$/.test(name) ? '' : '!');
export default P;
