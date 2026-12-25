const fs = require("fs").promises;
const path = require("path");
const { supabase, BUCKET } = require("../config/supabase-config");

async function pushRepo() {
  const repoPath = path.resolve(process.cwd(), ".apnaGit");
  const commitsPath = path.join(repoPath, "commits");

  try {
    const commitDirs = await fs.readdir(commitsPath);
    for (const commitDir of commitDirs) {
      const commitPath = path.join(commitsPath, commitDir);
      const files = await fs.readdir(commitPath);

      for (const file of files) {
        const filePath = path.join(commitPath, file);
        const fileContent = await fs.readFile(filePath);

        const { error } = await supabase.storage
          .from(BUCKET)
          .upload(`commits/${commitDir}/${file}`, fileContent, { upsert: true });

        if (error) throw error;
      }
    }

    console.log("All commits pushed to Supabase.");
  } catch (err) {
    console.error("Error pushing to Supabase : ", err);
  }
}

module.exports = { pushRepo };