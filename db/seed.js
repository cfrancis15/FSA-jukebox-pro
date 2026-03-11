import bcrypt from "bcrypt";
import db from "#db/client";

import { createPlaylist } from "#db/queries/playlists";
import { createPlaylistTrack } from "#db/queries/playlists_tracks";
import { createTrack } from "#db/queries/tracks";
import { createUser } from "#db/queries/users";
await db.connect();
await seed();
await db.end();
console.log("🌱 Database seeded.");

async function seed() {
  const hash1 = await bcrypt.hash("password123", 10);
  const hash2 = await bcrypt.hash("password456", 10);

  const [user1, user2] = await Promise.all([
    createUser("eFa7xWeIF5A3cpF5JrM1UzsI", hash1),
    createUser("secondUser", hash2),
  ]);

  for (let i = 1; i <= 20; i++) {
    await createTrack("Track " + i, i * 50000);
  }

  const p1 = await createPlaylist("Playlist 1", "lorem ipsum playlist description", user1.id);
  for (let i = 1; i <= 5; i++) {
    await createPlaylistTrack(p1.id, i);
  }

  const p2 = await createPlaylist("Playlist 2", "second user playlist", user2.id);
  for (let i = 6; i <= 10; i++) {
    await createPlaylistTrack(p2.id, i);
  }
}