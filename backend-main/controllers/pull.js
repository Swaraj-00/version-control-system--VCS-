const fs = require("fs").promises;
const path = require("path");
const { supabase, BUCKET } = require("../config/supabase-config");

async function pullRepo() {
  const repoPath = path.resolve(process.cwd(), ".apnaGit");
  const commitsPath = path.join(repoPath, "commits");

  try {
    const storage = supabase.storage.from(BUCKET);

    const { data: folders, error } = await storage.list("commits");
    if (error) throw error;

    for (const folder of folders) {
      const commitDir = path.join(commitsPath, folder.name);
      await fs.mkdir(commitDir, { recursive: true });

      const { data: files, error: listError } = await storage.list(
        `commits/${folder.name}`
      );
      if (listError) throw listError;

      for (const file of files) {
        const { data, error: downloadError } = await storage.download(
          `commits/${folder.name}/${file.name}`
        );
        if (downloadError) throw downloadError;

        const buffer = Buffer.from(await data.arrayBuffer());
        await fs.writeFile(path.join(commitDir, file.name), buffer);
      }
    }

    console.log("All commits pulled from Supabase.");
  } catch (err) {
    console.error("Unable to pull : ", err);
  }
}

module.exports = { pullRepo };