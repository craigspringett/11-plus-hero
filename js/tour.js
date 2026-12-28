// The world tour: every show Ada finishes takes her to the next city, with a
// postcard and a fun fact. Gold records every 10 shows, a platinum record
// for finishing the whole tour, then a new tour starts.
// The tour started on the night this feature arrived (state.tourStart), so it
// never changes her level, stars or anything she had already earned.

export const TOUR = [
  { city: 'Manchester', country: 'England', color: '#C9A8FF', fact: 'The first railway to carry passengers between two cities using only steam engines ran between Manchester and Liverpool. It opened in 1830.' },
  { city: 'Liverpool', country: 'England', color: '#7CC7FF', fact: 'Two giant stone-and-copper birds called the Liver Birds sit on top of the Royal Liver Building. Legend says that if they ever fly away, the city will disappear!' },
  { city: 'Glasgow', country: 'Scotland', color: '#FF8C6B', fact: 'Glasgow\u2019s underground railway opened in 1896. Its trains are orange, so people nickname it the Clockwork Orange.' },
  { city: 'Dublin', country: 'Ireland', color: '#6EE7B7', fact: 'The harp is the symbol of Ireland. You can find one on every Irish euro coin.' },
  { city: 'Cardiff', country: 'Wales', color: '#FF7AB8', fact: 'The Welsh flag has a red dragon on it, and Wales has two official languages: Welsh and English.' },
  { city: 'London', country: 'England', color: '#FFD166', fact: 'Big Ben is really the name of the giant bell inside the clock tower. The tower itself is called the Elizabeth Tower.' },
  { city: 'Paris', country: 'France', color: '#C9A8FF', fact: 'The Eiffel Tower is repainted by hand about every seven years. It takes around 60 tonnes of paint!' },
  { city: 'Amsterdam', country: 'the Netherlands', color: '#7CC7FF', fact: 'Amsterdam has more bicycles than people, and more than a thousand bridges over its canals.' },
  { city: 'Berlin', country: 'Germany', color: '#FF8C6B', fact: 'A wall once divided Berlin in two. When it came down in 1989, people climbed on top of it and danced.' },
  { city: 'Rome', country: 'Italy', color: '#6EE7B7', fact: 'People throw coins into the Trevi Fountain for luck. Thousands of euros are collected every week and given to charity.' },
  { city: 'Barcelona', country: 'Spain', color: '#FF7AB8', fact: 'Work on Barcelona\u2019s famous Sagrada Fam\u00edlia church began in 1882, and builders are still working on it today.' },
  { city: 'Stockholm', country: 'Sweden', color: '#FFD166', fact: 'Stockholm is built on 14 islands, joined together by more than 50 bridges.' },
  { city: 'Reykjavik', country: 'Iceland', color: '#C9A8FF', fact: 'On dark winter nights, the sky above Iceland can glow green and purple with the northern lights.' },
  { city: 'New York', country: 'the USA', color: '#7CC7FF', fact: 'The Statue of Liberty was a gift from France. She is made of copper, which slowly turned green in the weather.' },
  { city: 'Toronto', country: 'Canada', color: '#FF8C6B', fact: 'Toronto\u2019s CN Tower is so tall that lightning strikes it dozens of times every year. It is built to cope!' },
  { city: 'Los Angeles', country: 'the USA', color: '#6EE7B7', fact: 'Los Angeles is home to Hollywood. Each letter of the giant HOLLYWOOD sign on the hills is about 14 metres tall.' },
  { city: 'Mexico City', country: 'Mexico', color: '#FF7AB8', fact: 'Mexico City was built on top of an old lake, and some parts of the city sink a little every year.' },
  { city: 'Rio de Janeiro', country: 'Brazil', color: '#FFD166', fact: 'Rio\u2019s carnival is one of the biggest parties on Earth, with samba dancers parading through the streets.' },
  { city: 'Buenos Aires', country: 'Argentina', color: '#C9A8FF', fact: 'Buenos Aires is the home of the tango, a dramatic dance for two people.' },
  { city: 'Cape Town', country: 'South Africa', color: '#7CC7FF', fact: 'At Boulders Beach, near Cape Town, African penguins waddle across the sand right next to swimmers.' },
  { city: 'Nairobi', country: 'Kenya', color: '#FF8C6B', fact: 'Nairobi has a national park on its edge, where giraffes and lions live with skyscrapers in the background.' },
  { city: 'Cairo', country: 'Egypt', color: '#6EE7B7', fact: 'The Great Pyramid, just outside Cairo, is about 4,500 years old. For thousands of years it was the tallest building in the world.' },
  { city: 'Dubai', country: 'the United Arab Emirates', color: '#FF7AB8', fact: 'The Burj Khalifa in Dubai is the tallest building in the world, at 828 metres.' },
  { city: 'Mumbai', country: 'India', color: '#FFD166', fact: 'Mumbai is home to Bollywood, one of the busiest film industries in the world, famous for its songs and dancing.' },
  { city: 'Beijing', country: 'China', color: '#C9A8FF', fact: 'The Great Wall of China passes close to Beijing. With all its branches, it stretches for more than 20,000 kilometres.' },
  { city: 'Seoul', country: 'South Korea', color: '#7CC7FF', fact: 'Seoul is the home of K-pop, where pop groups practise for years to learn their singing and dance moves.' },
  { city: 'Tokyo', country: 'Japan', color: '#FF8C6B', fact: 'Tokyo is the biggest city in the world, and its trains are famous for arriving exactly on time.' },
  { city: 'Sydney', country: 'Australia', color: '#6EE7B7', fact: 'The roof of the Sydney Opera House is covered in more than a million shiny tiles.' },
  { city: 'Auckland', country: 'New Zealand', color: '#FF7AB8', fact: 'Auckland is built on top of about 50 old volcanoes. Don\u2019t worry: they are sleeping!' },
  { city: 'Manchester', country: 'England', color: '#FFD166', fact: 'The homecoming show! You have sung on six continents. Now the whole of Manchester has come to cheer you home.', homecoming: true },
];

export const GOLD_EVERY = 10;

// Shows finished since the tour began.
export function showsOnTour(state) {
  const start = typeof state.tourStart === 'number' ? state.tourStart : state.totals.missions;
  return Math.max(0, state.totals.missions - start);
}

// Where tonight's show is, and what she has collected so far.
export function tourInfo(state) {
  const done = showsOnTour(state);
  const index = done % TOUR.length;
  return {
    done,
    tourNumber: Math.floor(done / TOUR.length) + 1,
    next: TOUR[index],
    nextIndex: index,
    gold: Math.floor(done / GOLD_EVERY),
    platinum: Math.floor(done / TOUR.length),
    visited: done >= TOUR.length ? TOUR.length : index,
  };
}

// What finishing a show just earned: the postcard from the city she played
// in, and any record. `doneAfter` counts the show just finished.
export function tourReward(doneAfter) {
  if (doneAfter < 1) return null;
  const stop = TOUR[(doneAfter - 1) % TOUR.length];
  return {
    stop,
    number: ((doneAfter - 1) % TOUR.length) + 1,
    gold: doneAfter % GOLD_EVERY === 0,
    platinum: doneAfter % TOUR.length === 0,
    next: TOUR[doneAfter % TOUR.length],
  };
}
