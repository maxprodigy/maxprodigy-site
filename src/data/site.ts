export const site = {
  name: 'Max Prodigy',
  url: 'https://maxprodigy.space',
  tagline: 'Where street storytelling meets melody.',
  description:
    'Max Prodigy is a Nigerian rapper, singer and songwriter based in Kigali, making music with a message across rap, Afropop and Afroswing.',
  email: 'maxprodigymusic@gmail.com',
  bookingEmail: 'management@siryushub.com',
  management: 'SIRYUS Artist Management',
  grantSite: 'https://peterjohnson.space',
};

export const links = {
  spotify: 'https://open.spotify.com/artist/5DEI5M3s5NAhk2AloQlNKb',
  appleMusic: 'https://music.apple.com/us/artist/max-prodigy/1540379359',
  youtube: 'https://youtube.com/@maxprodigymusic',
  instagram: 'https://instagram.com/iammaxprodigy',
  tiktok: 'https://tiktok.com/@maxprodigymusic',
  x: 'https://x.com/maxprodigee',
  linktree: 'https://linktr.ee/maxprodigymusic',
  siryus: 'https://artists.siryushub.com/artists/max-prodigy',
};

export const socials = [
  { label: 'Spotify', href: links.spotify },
  { label: 'YouTube @maxprodigymusic', href: links.youtube },
  { label: 'Instagram @iammaxprodigy', href: links.instagram },
  { label: 'TikTok @maxprodigymusic', href: links.tiktok },
  { label: 'X @maxprodigee', href: links.x },
];

export const releases = [
  ['Sankara', 'Single', '2026'],
  ['Africa Is Calling (feat. Mosee)', 'Single', '2026'],
  ['Affirmations / Plenty Stories', 'Single', '2026'],
  ['NOBODY', 'Feature', '2026'],
  ['LEVITATE', 'EP', '2025'],
  ['Green Passport (feat. Big Bad Boyo)', 'Single', '2025'],
  ["Don't Let Me Go", 'Single', '2025'],
  ['Better Man', 'Single', '2024'],
  ['Tarama', 'Feature', '2024'],
  ['The Avalanche Cypher', 'Single', '2024'],
  ['She Knows (feat. Vivi Ndaya)', 'Single', '2024'],
  ['ALL I WANT (Story Story)', 'Single', '2024'],
  ['Concussions!', 'Single', '2023'],
  ['Odeshi!', 'Single', '2023'],
  ['Like John!', 'Single', '2022'],
  ['Chop This Life', 'Single', '2021'],
  ['Wavy', 'Single', '2021'],
  ['Dream Killers', 'Single', '2021'],
  ['Beyond Doubts', 'Single', '2020'],
].map(([title, type, year]) => ({ title, type, year }));

export const videos = [
  { id: 'XN02vmrlemE', kind: 'Interview · Royal FM 94.3 Kigali · Aug 2026', title: "Inside Rwanda's Hip Hop Movement: Max Prodigy, Romeo Rapstar & Icenova" },
  { id: 'mAYv9ZPhcg4', kind: 'Music video', title: 'Africa Is Calling (feat. Mosee)' },
  { id: '-OS4jnoMEtM', kind: 'Lyric video', title: 'Sankara' },
  { id: 'ZTiL-0Pbp-I', kind: 'Official audio · LEVITATE EP', title: 'Happiness Is Free (feat. ALU Choir & SIRYUS A.M)' },
];
