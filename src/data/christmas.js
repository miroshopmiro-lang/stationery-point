// Site-wide season switch. OFF since 1 Jan 2027.
// 'christmas' turns the theme back on: colours in src/index.css under html[data-season]
// (also set data-season="christmas" on <html> in index.html) and the copy in the components
// that import isXmas. The Christmas page, popup, bar, tiles and rail were deleted with the
// commit that turned this off; get them back from its parent. The products are kept in
// src/data/seasonal/christmas-2026/, their photos in public/christmas-2026/.
export const SEASON = '';
export const isXmas = SEASON === 'christmas';
