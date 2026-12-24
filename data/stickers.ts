export const stickers = {
  heartSparkle: "/stickers/heart-sparkle.gif",
  hearts: "/stickers/hearts.gif",
  heartBeat: "/stickers/heart-beat.gif",
  sparkles: "/stickers/sparkles.gif",
  star: "/stickers/star.gif",
  balloon: "/stickers/balloon.gif",
  party: "/stickers/party.gif",
  music: "/stickers/music.gif",
  bear: "/stickers/bear.gif",
  chick: "/stickers/chick.gif",
  tulip: "/stickers/tulip.gif",
  loveLetter: "/stickers/love-letter.gif",
  bunny: "/stickers/bunny.png",
  teddy: "/stickers/teddy.png",
  cat: "/stickers/cat.png",
  ribbon: "/stickers/ribbon.png",
  blossom: "/stickers/blossom.png",
  smileHearts: "/stickers/smile-hearts.png",
} as const;

export type StickerKey = keyof typeof stickers;
