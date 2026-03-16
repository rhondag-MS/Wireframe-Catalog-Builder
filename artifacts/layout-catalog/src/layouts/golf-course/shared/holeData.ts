export interface HoleData {
  number: number;
  par: number;
  yards: number;
  handicap: number;
  description: string;
  videoThumbnail: string;
}

export const holes: HoleData[] = [
  { number: 1, par: 4, yards: 425, handicap: 7, description: "A welcoming opener with a wide fairway that narrows near the green. A large bunker guards the right side, while mature oaks line the left.", videoThumbnail: "https://images.unsplash.com/photo-1587174486073-ae5e5cff23aa?w=800&h=500&fit=crop&q=80" },
  { number: 2, par: 5, yards: 545, handicap: 3, description: "A sweeping dogleg left that rewards a well-placed tee shot. The layup area is generous, but the approach must carry a creek fronting the green.", videoThumbnail: "https://images.unsplash.com/photo-1592919505780-303950717480?w=800&h=500&fit=crop&q=80" },
  { number: 3, par: 3, yards: 185, handicap: 13, description: "The signature island green surrounded by native grasses and sand. Club selection is everything on this picturesque par 3.", videoThumbnail: "https://images.unsplash.com/photo-1593111774240-d529f12cf4bb?w=800&h=500&fit=crop&q=80" },
  { number: 4, par: 4, yards: 410, handicap: 9, description: "A straight hole with a slightly elevated green. Two deep bunkers frame the putting surface, demanding precision on approach.", videoThumbnail: "https://images.unsplash.com/photo-1611374243147-44a702c2d44c?w=800&h=500&fit=crop&q=80" },
  { number: 5, par: 4, yards: 445, handicap: 1, description: "The number one handicap hole. A long par 4 that plays into the prevailing wind with out-of-bounds left and a pond guarding the green.", videoThumbnail: "https://images.unsplash.com/photo-1535131749006-b7f58c99034b?w=800&h=500&fit=crop&q=80" },
  { number: 6, par: 3, yards: 165, handicap: 15, description: "A short but demanding par 3 over water. The green slopes severely from back to front, making pin placement critical.", videoThumbnail: "https://images.unsplash.com/photo-1587174486073-ae5e5cff23aa?w=800&h=500&fit=crop&q=80" },
  { number: 7, par: 5, yards: 530, handicap: 5, description: "A risk-reward par 5 with a split fairway. The aggressive line over the bunkers leaves a short iron in, but the bailout right adds 40 yards.", videoThumbnail: "https://images.unsplash.com/photo-1592919505780-303950717480?w=800&h=500&fit=crop&q=80" },
  { number: 8, par: 4, yards: 380, handicap: 11, description: "A driveable par 4 for the bold. The green sits atop a plateau with steep runoffs on three sides. Accuracy trumps distance here.", videoThumbnail: "https://images.unsplash.com/photo-1593111774240-d529f12cf4bb?w=800&h=500&fit=crop&q=80" },
  { number: 9, par: 4, yards: 435, handicap: 7, description: "The front nine closer plays uphill toward the clubhouse. A fairway bunker at 260 yards catches the wayward drive, and the green breaks toward the valley.", videoThumbnail: "https://images.unsplash.com/photo-1611374243147-44a702c2d44c?w=800&h=500&fit=crop&q=80" },
  { number: 10, par: 4, yards: 400, handicap: 8, description: "The back nine begins with a sharp dogleg right through a corridor of pines. The approach is downhill to a two-tiered green.", videoThumbnail: "https://images.unsplash.com/photo-1535131749006-b7f58c99034b?w=800&h=500&fit=crop&q=80" },
  { number: 11, par: 5, yards: 555, handicap: 4, description: "The longest hole on the course winds through a valley. A creek crosses the fairway at 480 yards, creating a true three-shot hole for most.", videoThumbnail: "https://images.unsplash.com/photo-1587174486073-ae5e5cff23aa?w=800&h=500&fit=crop&q=80" },
  { number: 12, par: 3, yards: 200, handicap: 12, description: "A mid-length par 3 that plays over a ravine. The green is wide but shallow, and the prevailing crosswind adds to the challenge.", videoThumbnail: "https://images.unsplash.com/photo-1592919505780-303950717480?w=800&h=500&fit=crop&q=80" },
  { number: 13, par: 4, yards: 390, handicap: 10, description: "A gentle dogleg left through mature hardwoods. The fairway tilts right-to-left, feeding balls toward the trees. A well-placed fade holds the center.", videoThumbnail: "https://images.unsplash.com/photo-1593111774240-d529f12cf4bb?w=800&h=500&fit=crop&q=80" },
  { number: 14, par: 4, yards: 460, handicap: 2, description: "The second-hardest hole demands two powerful, precise shots. The fairway narrows dramatically at the landing zone, and the green is protected by deep pot bunkers.", videoThumbnail: "https://images.unsplash.com/photo-1611374243147-44a702c2d44c?w=800&h=500&fit=crop&q=80" },
  { number: 15, par: 5, yards: 510, handicap: 14, description: "Short par 5 with a down hill sloped approach shot. A birdie opportunity for those who find the fairway off the tee.", videoThumbnail: "https://images.unsplash.com/photo-1535131749006-b7f58c99034b?w=800&h=500&fit=crop&q=80" },
  { number: 16, par: 3, yards: 175, handicap: 16, description: "A beautiful par 3 with the green nestled in an amphitheatre of oaks. The putting surface has subtle undulations that can turn birdie putts into three-putts.", videoThumbnail: "https://images.unsplash.com/photo-1587174486073-ae5e5cff23aa?w=800&h=500&fit=crop&q=80" },
  { number: 17, par: 4, yards: 415, handicap: 6, description: "The penultimate hole runs alongside the lake with water down the entire left side. The green juts out into the lake, making the approach one of the most nerve-wracking on the course.", videoThumbnail: "https://images.unsplash.com/photo-1592919505780-303950717480?w=800&h=500&fit=crop&q=80" },
  { number: 18, par: 4, yards: 440, handicap: 8, description: "A dramatic finisher that climbs uphill to the clubhouse. The fairway is generous, but the approach must carry a deep fronting bunker to reach the severely sloped green.", videoThumbnail: "https://images.unsplash.com/photo-1593111774240-d529f12cf4bb?w=800&h=500&fit=crop&q=80" },
];

export const holePositions: { x: number; y: number }[] = [
  { x: 68.4, y: 67.2 },
  { x: 59.2, y: 61.1 },
  { x: 49.1, y: 57.8 },
  { x: 59.5, y: 78.9 },
  { x: 85.0, y: 79.2 },
  { x: 72.8, y: 58.8 },
  { x: 64.1, y: 48.1 },
  { x: 34.5, y: 53.6 },
  { x: 26.4, y: 73.5 },
  { x: 15.2, y: 66.1 },
  { x: 27.7, y: 91.5 },
  { x: 37.0, y: 78.8 },
  { x: 44.8, y: 36.5 },
  { x: 31.4, y: 28.9 },
  { x: 56.4, y: 20.2 },
  { x: 57.3, y: 30.5 },
  { x: 65.2, y: 25.8 },
  { x: 87.0, y: 43.4 },
];
