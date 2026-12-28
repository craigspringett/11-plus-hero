// More reading passages (added December 2026 so stories stop repeating).
// Same shape as reading.js: the first option of each question is the right one.

export const STORIES_A = [
  {
    id: 'a-snow-day', d: 1, title: 'The Snow Day',
    text: 'When Freya woke up, her bedroom was very bright. She ran to the window. The whole garden was white with snow!\n\nFreya and her little brother Sam put on their coats, hats and wellies. They rolled a big ball for the body and a small ball for the head. Sam found two stones for eyes. Freya gave the snowman her old red scarf.\n\n\u201cHe looks cold,\u201d said Sam. Freya laughed. \u201cHe is made of snow, silly!\u201d',
    word: { word: 'wellies', meaning: 'rubber boots that keep your feet dry' },
    qs: [
      { q: 'What did Freya see from her window?', o: ['The garden was white with snow', 'Rain falling on the grass', 'A fox sitting in the garden', 'Her brother playing outside'], h: 'Look at the first paragraph.' },
      { q: 'What did Sam use for the snowman\u2019s eyes?', o: ['Two stones', 'Two buttons', 'Two carrots', 'Two sweets'], h: 'Look at what Sam found.' },
      { q: 'Why did Freya laugh?', o: ['A snowman is meant to be cold', 'Sam fell over in the snow', 'The snowman\u2019s head fell off', 'Sam was wearing her scarf'], h: 'Read what Freya says at the end.' },
    ],
  },
  {
    id: 'a-rainy-tram', d: 1, title: 'The Rainy Tram',
    text: 'It was raining again in Manchester. Kofi and his nan waited at the tram stop under her big yellow umbrella.\n\nThe tram came gliding along the street. Ding, ding! Kofi climbed on and found a seat by the window. Raindrops raced each other down the glass. Kofi picked one and cheered for it.\n\nWhen they got off in the city, the rain stopped. The sun came out, and a rainbow stretched over the tall buildings. \u201cThat is our reward for waiting,\u201d said Nan.',
    word: { word: 'gliding', meaning: 'moving along smoothly and quietly' },
    qs: [
      { q: 'What colour was Nan\u2019s umbrella?', o: ['Yellow', 'Red', 'Blue', 'Green'], h: 'Look at the first paragraph.' },
      { q: 'What game did Kofi play on the tram?', o: ['He cheered for a raindrop racing down the glass', 'He counted the people sitting on the tram', 'He drew pictures on the steamy window', 'He rang the tram bell at every stop'], h: 'Read the second paragraph.' },
      { q: 'The tram came <i>gliding</i> along. What does <i>gliding</i> mean?', o: ['Moving smoothly', 'Stopping suddenly', 'Moving noisily', 'Going backwards'], h: 'Think about how a tram moves on its rails.' },
    ],
  },
  {
    id: 'a-grandad-dance', d: 1, title: 'Grandad Learns to Dance',
    text: 'Mei loved to dance. Every day after school, she put on her favourite pop song and danced in the kitchen.\n\nOne day, Grandad watched her. \u201cCan you teach me?\u201d he asked.\n\nMei showed him how to spin and clap. Grandad spun too fast and bumped into the fridge! They both giggled. Then he tried again, slowly this time. Spin, clap, step. Soon he could do the whole dance.\n\n\u201cYou are a brilliant teacher,\u201d said Grandad, puffing. Mei felt as proud as a pop star.',
    word: { word: 'puffing', meaning: 'breathing fast and hard' },
    qs: [
      { q: 'Where did Mei dance after school?', o: ['In the kitchen', 'In the garden', 'In her bedroom', 'In the school hall'], h: 'Look at the first paragraph.' },
      { q: 'What happened when Grandad spun too fast?', o: ['He bumped into the fridge', 'He fell on the floor', 'He knocked over a cup', 'He trod on Mei\u2019s foot'], h: 'Read the third paragraph.' },
      { q: 'How did Mei feel at the end?', o: ['Proud', 'Bored', 'Cross', 'Worried'], h: 'Read the last sentence.' },
    ],
  },
  {
    id: 'a-goalkeeper-gloves', d: 1, title: 'The Goalkeeper\u2019s Gloves',
    text: 'Zainab was the goalkeeper for the Rainbow Rockets, her girls\u2019 football team. Before the match, Coach Lewis gave her a pair of new green gloves.\n\nThe other team kicked the ball hard towards the goal. Zainab dived to the left. She caught it! Her team cheered.\n\nAt half-time, Zainab looked at her gloves. They were covered in mud. \u201cYour gloves are not new any more,\u201d said Coach Lewis with a smile. \u201cNow they are real goalkeeper gloves.\u201d',
    word: { word: 'dived', meaning: 'threw herself quickly through the air' },
    qs: [
      { q: 'What is the name of Zainab\u2019s team?', o: ['The Rainbow Rockets', 'The Green Giants', 'The Muddy Stars', 'The Flying Foxes'], h: 'Look at the first sentence.' },
      { q: 'Zainab <i>dived</i> to the left. What does <i>dived</i> mean here?', o: ['Threw herself quickly sideways', 'Walked slowly', 'Swam under water', 'Sat down on the grass'], h: 'Think about how a goalkeeper reaches the ball.' },
      { q: 'Why did Coach Lewis say they were now \u201creal goalkeeper gloves\u201d?', o: ['They had been used to make saves in a match', 'They were a bigger size than before', 'Coach had written Zainab\u2019s name on them', 'They had just been washed clean'], h: 'Why were the gloves muddy?' },
    ],
  },
  {
    id: 'a-unicorn-sparkle', d: 1, title: 'Twinkle\u2019s Lost Sparkle',
    text: 'Twinkle was a little unicorn who lived in Moonbeam Meadow. Her mane shone with every colour of the rainbow.\n\nOne grey morning, Twinkle saw that her mane had turned plain white. \u201cMy sparkle has gone!\u201d she cried.\n\nHer friend Hop the rabbit had an idea. \u201cLet\u2019s play,\u201d he said. They chased butterflies and rolled down the hill, laughing. Little by little, pink, blue and gold came back into Twinkle\u2019s mane.\n\n\u201cYour sparkle comes from being happy,\u201d said Hop.',
    word: { word: 'mane', meaning: 'the long hair on the neck of a horse or unicorn' },
    qs: [
      { q: 'Where did Twinkle live?', o: ['Moonbeam Meadow', 'Rainbow River', 'Sparkle Forest', 'Cloud Castle'], h: 'Look at the first sentence.' },
      { q: 'Who helped Twinkle?', o: ['Hop the rabbit', 'A wise old owl', 'Her mum', 'A butterfly'], h: 'Read the third paragraph.' },
      { q: 'What made the colours come back?', o: ['Playing and being happy', 'Sleeping all day long', 'Eating magic grass', 'Washing in the river'], h: 'Read what Hop says at the end.' },
    ],
  },
  {
    id: 'a-barnaby-bear', d: 1, title: 'Where Is Barnaby?',
    text: 'Lucas could not find Barnaby, his old brown bear. He looked under his bed. He looked in the toy box. He even looked in the bath.\n\n\u201cBarnaby is lost!\u201d Lucas told Mum.\n\nMum thought for a moment. Then she looked through the round glass door of the washing machine. There was Barnaby, spinning round and round with the socks!\n\nWhen the washing stopped, Mum pegged Barnaby on the line to dry. That night, Barnaby smelled of flowers, and Lucas hugged him tight.',
    word: { word: 'pegged', meaning: 'hung up with clothes pegs' },
    qs: [
      { q: 'Where was Barnaby?', o: ['In the washing machine', 'Under Lucas\u2019s bed', 'In the toy box', 'In the bath'], h: 'Read the third paragraph.' },
      { q: 'Mum <i>pegged</i> Barnaby on the line. What does <i>pegged</i> mean?', o: ['Hung up with clothes pegs', 'Wrapped in a towel', 'Stitched with a needle', 'Put in a box'], h: 'Think about how washing is hung outside to dry.' },
      { q: 'Why did Barnaby smell of flowers?', o: ['He had been washed', 'Lucas sprayed him with perfume', 'He was left in a flower bed', 'Mum put flowers by the bed'], h: 'Where had Barnaby been?' },
    ],
  },
  {
    id: 'a-pop-star-cupcakes', d: 1, title: 'Pop Star Cupcakes',
    text: 'On Saturday, Dad and Ellie baked cupcakes. Ellie cracked the eggs. Dad weighed the flour and the sugar. They mixed it all in a big bowl until it was smooth.\n\nWhile the cakes were in the oven, the kitchen smelled sweet and warm. Ellie could hardly wait.\n\nAt last, the cupcakes were ready. When they had cooled, Ellie put purple icing on top. Then she added a tiny sugar star to each one. \u201cThey look like little pop stars!\u201d said Dad.',
    word: { word: 'weighed', meaning: 'found out how heavy something is' },
    qs: [
      { q: 'What job did Ellie do first?', o: ['She cracked the eggs', 'She weighed the flour', 'She turned on the oven', 'She washed the bowl'], h: 'Look at the first paragraph.' },
      { q: 'What colour was the icing?', o: ['Purple', 'Pink', 'Yellow', 'Blue'], h: 'Read the last paragraph.' },
      { q: '\u201cEllie could hardly wait.\u201d How was Ellie feeling?', o: ['Excited', 'Sleepy', 'Upset', 'Scared'], h: 'How do you feel when you can hardly wait for something?' },
    ],
  },
  {
    id: 'a-ladybirds', d: 1, title: 'Little Ladybirds',
    text: 'Ladybirds are small beetles. Many ladybirds are red with black spots, but some are yellow, orange or even black with red spots.\n\nTheir bright colours send a message to birds: \u201cDo not eat me! I taste horrible!\u201d\n\nLadybirds are a gardener\u2019s friend. They eat tiny insects called aphids, which damage plants. One ladybird can eat lots of aphids in a single day.\n\nIn winter, ladybirds huddle together in cosy places, such as cracks in trees, and sleep until spring.',
    word: { word: 'huddle', meaning: 'crowd closely together' },
    qs: [
      { q: 'What do ladybirds eat?', o: ['Aphids', 'Leaves', 'Flowers', 'Worms'], h: 'Read the third paragraph.' },
      { q: 'Why are ladybirds brightly coloured?', o: ['To warn birds not to eat them', 'To help them find friends', 'To keep themselves warm', 'To hide among flowers'], h: 'Read the second paragraph.' },
      { q: 'What do ladybirds do in winter?', o: ['Huddle together and sleep', 'Fly to hot countries', 'Build nests of leaves', 'Eat lots of aphids'], h: 'Read the last paragraph.' },
    ],
  },
  {
    id: 'a-where-rain-comes-from', d: 1, title: 'Where Does Rain Come From?',
    text: 'Have you ever wondered where rain comes from?\n\nWhen the sun warms the sea, rivers and puddles, some of the water rises into the air. It is so tiny that we cannot see it. High in the sky, the air is cold. The water turns into tiny drops, and lots of drops make a cloud.\n\nWhen the drops in a cloud join together, they get too heavy to float. Then they fall to the ground as rain. Splash!',
    word: { word: 'float', meaning: 'stay up in the air or on top of water' },
    qs: [
      { q: 'What warms the water in the sea and puddles?', o: ['The sun', 'The wind', 'The moon', 'The clouds'], h: 'Look at the second paragraph.' },
      { q: 'What is a cloud made of?', o: ['Lots of tiny drops of water', 'Smoke from chimneys', 'Dust from the ground', 'Cotton wool'], h: 'Read the end of the second paragraph.' },
      { q: 'Why do the drops fall as rain?', o: ['They get too heavy to float', 'The wind pushes them down', 'The sun melts them', 'The cloud bursts open'], h: 'Read the last paragraph.' },
    ],
  },
  {
    id: 'a-our-sun', d: 1, title: 'Our Star, the Sun',
    text: 'The Sun is a star. It looks bigger and brighter than the other stars because it is much closer to us.\n\nThe Sun is a huge ball of very hot gas. It gives Earth light and warmth. Without the Sun, plants could not grow, and Earth would be dark and frozen.\n\nThe Sun is so bright that it can hurt your eyes. You must never look straight at it, even when you are wearing sunglasses.',
    word: { word: 'warmth', meaning: 'heat that makes things feel warm' },
    qs: [
      { q: 'Why does the Sun look bigger than other stars?', o: ['It is much closer to us', 'It is the only star', 'It is the oldest star', 'It is made of fire'], h: 'Look at the first paragraph.' },
      { q: 'What is the Sun made of?', o: ['Very hot gas', 'Rock and ice', 'Melted gold', 'Water'], h: 'Read the second paragraph.' },
      { q: 'What must you never do?', o: ['Look straight at the Sun', 'Go out on a sunny day', 'Wear sunglasses', 'Plant seeds in the sun'], h: 'Read the last paragraph.' },
    ],
  },
  {
    id: 'a-pet-rabbits', d: 1, title: 'Caring for a Rabbit',
    text: 'Rabbits make lovely pets, but they need lots of care.\n\nA rabbit needs a big hutch and space to run, hop and dig every day. Rabbits like company, so it is kinder to keep two together.\n\nMost of a rabbit\u2019s food should be hay or grass. They also enjoy some leafy greens. Rabbits need fresh water all the time.\n\nA rabbit\u2019s teeth never stop growing! Chewing hay all day wears them down and keeps them healthy.',
    word: { word: 'company', meaning: 'being with others, not alone' },
    qs: [
      { q: 'What should most of a rabbit\u2019s food be?', o: ['Hay or grass', 'Carrots', 'Biscuits', 'Fruit'], h: 'Read the third paragraph.' },
      { q: 'Why is it kinder to keep two rabbits together?', o: ['Rabbits like company', 'Rabbits get cold alone', 'One rabbit eats too much', 'Hutches are very big'], h: 'Read the second paragraph.' },
      { q: 'Why do rabbits need to chew hay?', o: ['It wears down their growing teeth', 'It helps them fall asleep', 'It makes their fur soft', 'It stops them digging'], h: 'Read the last paragraph.' },
    ],
  },
  {
    id: 'a-loud-drum', d: 1, title: 'Oscar\u2019s Big Drum',
    text: 'Oscar played the drum in the school band. He loved it. Bang, bang, BANG!\n\n\u201cOscar, you are too loud,\u201d said Miss Patel. \u201cWe can\u2019t hear the recorders.\u201d\n\nOscar felt sad. He wanted everyone to hear him.\n\nThen Miss Patel had an idea. \u201cPlay softly in the quiet part,\u201d she said, \u201cand as loud as you like at the very end.\u201d\n\nAt the concert, Oscar waited. On the last note, he hit the drum with a mighty BOOM! Everyone clapped and cheered.',
    word: { word: 'mighty', meaning: 'very big and strong' },
    qs: [
      { q: 'Why did Miss Patel say Oscar was too loud?', o: ['Nobody could hear the recorders', 'The drum was broken', 'It woke up the baby', 'He played the wrong song'], h: 'Read what Miss Patel says first.' },
      { q: 'How did Oscar feel when he was told he was too loud?', o: ['Sad', 'Happy', 'Excited', 'Sleepy'], h: 'Read the third paragraph.' },
      { q: 'When could Oscar play as loud as he liked?', o: ['At the very end', 'At the very start', 'In the quiet part', 'All the time'], h: 'Read Miss Patel\u2019s idea.' },
    ],
  },

  {
    id: 'a-karaoke-surprise', d: 2, title: 'The Karaoke Surprise',
    text: 'At her cousin Amira\u2019s birthday party, Priya was the first to sing on the karaoke machine. She chose her favourite pop song, but when she began, no sound came out of the speaker. The microphone wasn\u2019t working!\n\nPriya\u2019s cheeks went hot, and she wanted to hide behind the sofa. Then she remembered what her singing teacher always said: \u201cA real performer keeps going.\u201d\n\nSo Priya sang without the microphone. Her voice was small at first, but it grew stronger and stronger. By the chorus, all the guests were clapping along. When she finished, Amira\u2019s dad held up a plug. \u201cOops,\u201d he said sheepishly. \u201cI forgot to switch it on.\u201d',
    word: { word: 'sheepishly', meaning: 'in an embarrassed way, after making a silly mistake' },
    qs: [
      { q: 'Why did no sound come out of the speaker?', o: ['The machine had not been switched on', 'The microphone had snapped in half', 'Priya was singing too quietly', 'The song was too old to play'], h: 'Read what Amira\u2019s dad says at the end.' },
      { q: '\u201cPriya\u2019s cheeks went hot.\u201d What does this tell us?', o: ['She felt embarrassed', 'She felt angry', 'She felt poorly', 'She felt sleepy'], h: 'Think about why she wanted to hide.' },
      { q: 'What helped Priya to keep singing?', o: ['Remembering her singing teacher\u2019s words', 'Amira holding her hand', 'Seeing her mum smile at her', 'Having a drink of water'], h: 'Read the second paragraph.' },
    ],
  },
  {
    id: 'a-museum-sketch', d: 2, title: 'Drawing the Dinosaur',
    text: 'Jamal\u2019s class went on a trip to the museum to see the dinosaurs. In the biggest hall stood an enormous skeleton, with a long neck that almost touched the ceiling.\n\nJamal opened his sketchbook and began to draw. He drew the tiny head, the long tail and the four thick legs, like tree trunks. It took him ages to fit the whole neck on the page.\n\nA museum guide peered over his shoulder. \u201cThat\u2019s excellent,\u201d she said. \u201cThis dinosaur ate only plants. It used its long neck to reach the leaves at the tops of trees.\u201d\n\nOn the coach home, Jamal added some trees to his picture, with the dinosaur munching happily.',
    word: { word: 'peered', meaning: 'looked closely and carefully' },
    qs: [
      { q: 'What did Jamal think the dinosaur\u2019s legs looked like?', o: ['Tree trunks', 'Long ropes', 'Thin sticks', 'Big rocks'], h: 'Read the second paragraph.' },
      { q: 'Why did the dinosaur have such a long neck?', o: ['To reach leaves at the tops of trees', 'To see other dinosaurs far away', 'To drink from deep rivers', 'To catch fish in lakes'], h: 'Read what the guide says.' },
      { q: 'Which of these happened LAST?', o: ['Jamal added trees to his picture', 'The guide looked at Jamal\u2019s drawing', 'Jamal drew the dinosaur\u2019s tail', 'The class arrived at the museum'], h: 'Look at the last paragraph.' },
    ],
  },
  {
    id: 'a-new-teammate', d: 2, title: 'The New Teammate',
    text: 'Ellie was captain of the Ashfield Arrows, a mixed football team of girls and boys. One Saturday, a new boy called Tomasz came to training. He had just moved from Poland and didn\u2019t know anyone. He stood at the edge of the pitch, staring at his boots.\n\nEllie jogged over and held out a ball. \u201cWant to practise passing with me?\u201d she asked.\n\nAt first Tomasz\u2019s passes were shy and gentle. Soon they were zooming across the grass. In the practice match, he passed to Ellie, and she scored.\n\nAfterwards, Tomasz grinned. \u201cSame time next week?\u201d he asked. Ellie nodded. The Arrows had a brilliant new player \u2013 and she had a new friend.',
    word: { word: 'zooming', meaning: 'moving very fast' },
    qs: [
      { q: 'Why did Tomasz stand at the edge of the pitch?', o: ['He didn\u2019t know anyone yet', 'He had hurt his foot', 'He did not like football', 'He had forgotten his boots'], h: 'Read the first paragraph.' },
      { q: 'What did Ellie do to help Tomasz?', o: ['Asked him to practise passing with her', 'Told the coach he looked sad', 'Gave him her captain\u2019s armband', 'Showed him the changing rooms'], h: 'Read the second paragraph.' },
      { q: 'When Tomasz asks, \u201cSame time next week?\u201d, what does it tell us?', o: ['He wants to come back again', 'He wants to leave the team', 'He is confused about the time', 'He is tired of football'], h: 'Think about how he felt after the match.' },
    ],
  },
  {
    id: 'a-garden-camp', d: 2, title: 'A Wish in the Garden',
    text: 'On a clear summer night, Niamh and her mum set up a little tent in the back garden. They lay on a blanket with their heads poking out, gazing up at the sky.\n\nAt first Niamh could only see a few stars. But as her eyes got used to the dark, more and more appeared, until the sky was speckled with them like glitter.\n\nMum pointed out a group of seven stars shaped like a saucepan. \u201cThat\u2019s the Plough,\u201d she whispered.\n\nSuddenly a bright streak flashed across the sky and vanished. \u201cA shooting star!\u201d gasped Niamh. She closed her eyes tightly and made a wish. She didn\u2019t tell anyone what it was \u2013 not even Mum.',
    word: { word: 'speckled', meaning: 'covered with lots of small spots' },
    qs: [
      { q: 'Why did Niamh see more and more stars?', o: ['Her eyes got used to the dark', 'The clouds moved away', 'Mum switched on a torch', 'The moon came out'], h: 'Read the second paragraph.' },
      { q: 'What shape is the Plough?', o: ['A saucepan', 'A heart', 'A circle', 'A kite'], h: 'Read what Mum points out.' },
      { q: 'What does \u201cthe sky was speckled with them like glitter\u201d tell us?', o: ['There were lots of small, sparkly stars', 'Real glitter was falling from the sky', 'The stars were very large and close', 'It had suddenly started to snow'], h: 'Think about what glitter looks like.' },
    ],
  },
  {
    id: 'a-dragon-kite', d: 2, title: 'The Dragon Kite',
    text: 'Harry had been waiting all week to fly his new kite at the beach. It was shaped like a dragon, with a long, wiggly tail of red ribbons.\n\nThe wind at the seaside was strong and gusty. Harry ran along the sand, and the kite soared high above the waves. Then a sudden gust tugged the string out of his hands! The dragon swooped down and landed on top of a beach hut.\n\nA lady in a sunhat came out of the hut. She fetched a long-handled fishing net and carefully hooked the kite down.\n\n\u201cYour dragon came to visit me,\u201d she laughed. Harry thanked her and, this time, he held the string tightly with both hands.',
    word: { word: 'gusty', meaning: 'with sudden strong bursts of wind' },
    qs: [
      { q: 'Where did the kite land?', o: ['On top of a beach hut', 'In the sea', 'In a tall tree', 'On a sandcastle'], h: 'Read the second paragraph.' },
      { q: 'How did the lady get the kite down?', o: ['With a long-handled fishing net', 'By climbing up a ladder', 'By pulling on the string', 'By shaking the beach hut'], h: 'Read the third paragraph.' },
      { q: 'What had Harry learned by the end?', o: ['To hold the string more tightly', 'Never to fly kites again', 'Only to fly kites in the garden', 'To let the lady fly it for him'], h: 'Read the last sentence.' },
    ],
  },
  {
    id: 'a-deep-end', d: 2, title: 'The Deep End',
    text: 'Every Tuesday, Zara went to swimming lessons. She could swim a whole width now, but she always stayed in the shallow end, where her feet could touch the bottom.\n\nThis week, her teacher, Mr Okafor, said, \u201cToday, we\u2019re swimming in the deep end.\u201d Zara\u2019s tummy did a flip. The water there looked dark and endless.\n\nMr Okafor walked along the side next to her. \u201cKick your legs and keep breathing,\u201d he said kindly. Zara pushed off from the wall. She kicked and kicked, and before she knew it, her hand touched the other side.\n\n\u201cI did it!\u201d she spluttered. Her tummy wasn\u2019t flipping any more \u2013 it was fizzing with pride.',
    word: { word: 'spluttered', meaning: 'spoke in a messy, coughing way' },
    qs: [
      { q: 'Why did Zara usually stay in the shallow end?', o: ['Her feet could touch the bottom', 'The water there was warmer', 'Her friends swam there', 'The deep end was closed'], h: 'Read the first paragraph.' },
      { q: '\u201cZara\u2019s tummy did a flip.\u201d How did she feel?', o: ['Nervous', 'Hungry', 'Bored', 'Sleepy'], h: 'Think about how she felt about the deep end.' },
      { q: 'How did Zara feel at the end?', o: ['Proud', 'Scared', 'Cross', 'Sad'], h: 'Read the last sentence.' },
    ],
  },
  {
    id: 'a-duck-parade', d: 2, title: 'The Duck Parade',
    text: 'It had rained all morning in Manchester, but Grace didn\u2019t mind. She pulled on her wellies and splashed through every puddle on the way to the park with Grandma.\n\nBy the pond, Grace spotted a mother duck with seven fluffy ducklings. The mother duck waddled across the path, and the ducklings followed her in a wobbly line. A man on a bike stopped to let them pass. So did a lady with a pram.\n\n\u201cIt\u2019s a duck parade!\u201d giggled Grace.\n\nThe ducks slid into the water, one by one. Grace counted the ducklings carefully. \u201cSeven,\u201d she said with relief. \u201cNobody got left behind.\u201d Then the rain began again, and Grandma opened her umbrella.',
    word: { word: 'relief', meaning: 'the happy feeling when a worry goes away' },
    qs: [
      { q: 'How many ducklings were there?', o: ['Seven', 'Five', 'Six', 'Eight'], h: 'Read the second paragraph.' },
      { q: 'Why did the man on the bike stop?', o: ['To let the ducks cross the path', 'To mend his bike', 'To feed the ducks', 'To talk to Grandma'], h: 'Read the second paragraph.' },
      { q: 'Why did Grace count the ducklings?', o: ['To check none had been left behind', 'To win a game against Grandma', 'Because her teacher had asked her to', 'To work out how much bread to bring'], h: 'Read what Grace says after counting.' },
    ],
  },
  {
    id: 'a-band-name', d: 2, title: 'The Band Name',
    text: 'Isla and Kemi were forming a pop band for the school talent show. They had a song and a dance, but they couldn\u2019t agree on a name.\n\n\u201cLet\u2019s be the Glitter Girls,\u201d said Isla.\n\n\u201cNo, the Thunderbolts,\u201d said Kemi. \u201cThat sounds much cooler.\u201d\n\nThey argued all through lunch until they weren\u2019t speaking at all. That afternoon, Isla sat alone, feeling miserable. Being right didn\u2019t feel as good as being friends.\n\nThe next morning, Kemi came over with a piece of paper. On it she had written GLITTER BOLTS in sparkly pen.\n\nIsla laughed. \u201cIt\u2019s perfect,\u201d she said. \u201cIt\u2019s half of each of us.\u201d',
    word: { word: 'miserable', meaning: 'very unhappy' },
    qs: [
      { q: 'Why did the girls argue?', o: ['They could not agree on a band name', 'They both wanted to sing alone', 'Kemi had forgotten the dance', 'Isla had lost the song'], h: 'Read the first paragraph.' },
      { q: 'What does \u201cBeing right didn\u2019t feel as good as being friends\u201d tell us about Isla?', o: ['She missed Kemi more than she cared about the name', 'She was sure her name was the best', 'She wanted to leave the band', 'She was happy to be on her own'], h: 'How was Isla feeling that afternoon?' },
      { q: 'Why was \u201cGlitter Bolts\u201d the perfect name?', o: ['It used part of each girl\u2019s idea', 'It was the teacher\u2019s favourite', 'It was the shortest name', 'It won a prize at the show'], h: 'Read what Isla says at the end.' },
    ],
  },
  {
    id: 'a-butterfly-life', d: 2, title: 'From Egg to Butterfly',
    text: 'A butterfly changes its shape completely during its life. This is called metamorphosis.\n\nFirst, a female butterfly lays tiny eggs on a leaf. Out of each egg hatches a caterpillar. The hungry caterpillar munches leaves and grows quickly, shedding its skin several times as it gets bigger.\n\nWhen it is fully grown, the caterpillar makes a hard case around itself, called a chrysalis. Inside, its body slowly changes.\n\nAfter a week or two, the chrysalis splits open and a butterfly crawls out. At first its wings are crumpled and damp. It rests while they dry and stiffen, and then it flutters away to drink from flowers.',
    word: { word: 'crumpled', meaning: 'creased and squashed' },
    qs: [
      { q: 'What comes out of a butterfly\u2019s egg?', o: ['A caterpillar', 'A chrysalis', 'A butterfly', 'A tiny leaf'], h: 'Read the second paragraph.' },
      { q: 'What is a chrysalis?', o: ['A hard case the caterpillar makes around itself', 'A kind of flower butterflies drink from', 'The tiny egg a butterfly lays', 'The leaf that a caterpillar eats'], h: 'Read the third paragraph.' },
      { q: 'Why does a new butterfly rest before it flies?', o: ['Its wings need to dry and stiffen', 'It is too full of leaves', 'It is waiting to lay eggs', 'It is too cold to move'], h: 'Read the last paragraph.' },
    ],
  },
  {
    id: 'a-your-heart', d: 2, title: 'Your Amazing Heart',
    text: 'Your heart is a muscle about the size of your fist. It sits in your chest, a little to the left, protected by your ribs.\n\nThe heart\u2019s job is to pump blood around your body. Blood carries oxygen, which every part of you needs to work properly. Each time your heart squeezes, it pushes blood through tubes called blood vessels.\n\nWhen you are resting, a child\u2019s heart beats about 80 to 100 times a minute. When you run, jump or dance, your muscles need more oxygen, so your heart beats faster.\n\nYou can feel your heartbeat by placing two fingers gently on the side of your neck.',
    word: { word: 'protected', meaning: 'kept safe from harm' },
    qs: [
      { q: 'How big is your heart?', o: ['About the size of your fist', 'About the size of a football', 'About the size of a pea', 'About the size of your head'], h: 'Read the first sentence.' },
      { q: 'Why does your heart beat faster when you dance?', o: ['Your muscles need more oxygen', 'Your heart gets colder', 'The music is very loud', 'Your ribs squeeze it'], h: 'Read the third paragraph.' },
      { q: 'What are blood vessels?', o: ['Tubes that carry blood', 'Bones in your chest', 'Muscles in your legs', 'Parts of your brain'], h: 'Read the second paragraph.' },
    ],
  },
  {
    id: 'a-puffins', d: 2, title: 'Puffins: Clowns of the Sea',
    text: 'Puffins are small seabirds with black and white feathers and bright, colourful beaks. Some people call them \u201cclowns of the sea\u201d.\n\nPuffins spend most of the year far out at sea. In spring, they return to land to raise their chicks. In the UK, many puffins nest on islands and cliffs, such as the Farne Islands off the coast of Northumberland.\n\nA puffin pair digs a burrow in the soil or uses an old rabbit hole. The female lays just one egg, and both parents take turns to look after it.\n\nPuffins are expert swimmers. They use their wings to \u201cfly\u201d underwater, catching small fish. A puffin can carry several fish in its beak at once.',
    word: { word: 'burrow', meaning: 'a hole or tunnel an animal digs in the ground' },
    qs: [
      { q: 'When do puffins come back to land?', o: ['In spring', 'In winter', 'Every night', 'Only when it rains'], h: 'Read the second paragraph.' },
      { q: 'How many eggs does a female puffin lay?', o: ['One', 'Two', 'Four', 'Ten'], h: 'Read the third paragraph.' },
      { q: 'How do puffins swim underwater?', o: ['They use their wings to \u201cfly\u201d', 'They paddle with their beaks', 'They float on their backs', 'They ride on the waves'], h: 'Read the last paragraph.' },
    ],
  },
  {
    id: 'a-red-planet', d: 2, title: 'Mars, the Red Planet',
    text: 'Mars is the fourth planet from the Sun. It is often called the Red Planet because its ground is covered in rusty, reddish dust.\n\nMars is smaller than Earth and much colder. It has two tiny moons, called Phobos and Deimos. A day on Mars is just a little longer than a day on Earth.\n\nNo people have ever been to Mars, but scientists have sent robot explorers called rovers. They drive slowly across the dusty ground, take photographs and study the rocks. Then they send messages back to Earth.\n\nScientists have found signs that, long ago, there was water on Mars, in rivers and lakes.',
    word: { word: 'rovers', meaning: 'robot vehicles that drive around and explore' },
    qs: [
      { q: 'Why is Mars called the Red Planet?', o: ['Its ground is covered in reddish dust', 'It is the hottest planet', 'It has red seas', 'It is closest to the Sun'], h: 'Read the first paragraph.' },
      { q: 'How many moons does Mars have?', o: ['Two', 'One', 'None', 'Four'], h: 'Read the second paragraph.' },
      { q: 'What do the rovers do?', o: ['Drive across Mars and study the rocks', 'Carry people to and from Mars', 'Bring rocks home to Earth', 'Grow plants on Mars'], h: 'Read the third paragraph.' },
    ],
  },
];
