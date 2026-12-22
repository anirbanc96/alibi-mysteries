# Alibi

**[Play Alibi in your browser](https://anirbanc96.github.io/alibi-mysteries/)**

Alibi is a static mystery game. The same files run on ChatGPT Sites and under a GitHub Pages project path. There is no build step, backend, database or server credential.

## Play

Choose Play Case, then Detective or Perpetrator. Each side opens with a narrated comic. Use Space to pause or resume, Left and Right to change panels, and the replay button to hear a line again. The last panel waits for you to enter the scene. In the first detective scene of The Hound of the Baskervilles, walk left to read the inquest report. Walk right to question Dr Mortimer. You can also consult Watson or examine the walking stick.

- On a phone, swipe across the comic to change panels. Tap Enter scene when you’re ready. You can rotate the phone during play.
- Drag the brass joystick to walk in any direction, hold a direction to keep moving, or tap it for a step. Tap the ground to walk there. Tap a person, object or marker to approach and interact. The gold button shows the current action. Explore scene lists everyone and everything you can reach, including off-screen leads. Tap replies and scroll through longer conversations.
- Walk with the arrow keys or WASD. Press E or Space near an object or person. Clicking or tapping a marker also walks your character over and interacts.
- Talk to a witness directly or inspect either object. Explore scene lists the people and objects in reach. The Q key asks an optional follow-up or tests a theory without costing a mistake. Choose a numbered reply with 1–4, the arrow keys and Enter, or a tap. Multiple tactics can lead to the same discovery. The notebook records the actual choice.
- Voices and music have separate controls. The pause menu includes Replay prologue. The game includes 210 locally synthesized MP3 clips for the original openings, witness lines and side conversations. It uses browser speech synthesis for additional dialogue, discoveries and imported stories. Available voices and language support vary across devices. Captions remain available throughout.
- A correct choice records a clue and opens the exit. Walk to it to advance. Three mistakes across the case give the opposing side the win.
- Press N to review evidence and exchanges. Escape closes a panel or pauses play. Each role has its own save. Replaying a finished role replaces that role’s previous run.

The five built-in stories have 148 scenes across ten role paths with 55 opening panels, 148 optional inquiries and 116 alternate successful approaches. A full playthrough is estimated at 15–20 minutes per role. Skipping conversations and evidence can shorten it. Older saves resume at the matching event after the new opening. The dialogue is newly written. The games follow the original clues with alternate outcomes. In A Scandal in Bohemia and The Murders in the Rue Morgue, the opposing role is the person trying to stay ahead of the investigation. The role label reflects their place in the game.

## Create a case

The case prompt requests distinct prologues, 15 scenes per role, alternate solutions and free inquiries. Short works can have fewer scenes. A shared cast and location list describes the visual details drawn from the book. Colours, headwear, proportions, facial details, backdrops and lighting use those references across scenes. Each scene has a setting, two inspectable props, a goal, a transition and optionally a second person to speak with. The game stages these using eight illustrated backdrops, 34 object designs and animated character models. For older imports and Quick Read, the game selects scenery from the words in the current passage. The built-in cases have hand-authored staging.

- For an existing case, start typing its title and choose Play now.
- For a new title, include the author or release year where possible. The AI prompt asks for a verified public-domain book or film and a source URL. AI can be mistaken about availability, attribution, events or the solution. Review the linked source before relying on an adaptation.
- For your own material, choose Upload book and select a file or paste a story. The reader accepts TXT, Markdown, unprotected EPUB, DOCX and PDFs containing selectable text. Limits are 20 MB, 3 million extracted characters and 2,000 PDF pages. Scans need text recognition first.
- Quick Read creates a local English passage-order game. The two roles reconstruct the next or previous passage. This uses sentence splitting and dialogue heuristics. Speaker identification can be imperfect.
- Use my AI subscription prepares a prompt. Paste it into ChatGPT or another chat, attach the story if requested, then import the JSON response or file. Up to 20,000 characters are embedded in the prompt. For longer books the game offers the extracted text as a file. This workflow uses your chat directly.
- Generate in Alibi connects to [OpenRouter](https://openrouter.ai/docs/guides/overview/auth/oauth) with a one-time code. The authorization link suggests a one-hour expiry and a USD 1 key limit. Review those settings on OpenRouter. This route uses paid OpenRouter credits. Its credential stays in memory during creation. Choosing Generate case sends the title or extracted text to OpenRouter and its providers. Title requests also enable [web search](https://openrouter.ai/docs/guides/features/plugins/web-search). Uploaded text is capped at 550,000 characters for direct generation. The model and prompts are in adapt.mjs.
- Import case JSON reopens an exported or AI-generated case. The parser checks both tracks for scenes, choices and outcomes. The first choice in the file is the correct one. The game randomizes their display order.

This browser stores case data, bookmarks and progress in localStorage. Pages on the same host can access this storage. Your original book file is not saved. An adaptation can include passages from it. Use Export case in details to transfer a custom case. Export does not transfer play history. Clear a custom case through Remove case. Moving to another origin, private browsing or clearing site data can make progress unavailable.

## Art Studio

Open Case Details and choose Art Studio. For an AI-generated case, the shared character and location descriptions from the response become editable image prompts. Select a character or place, copy its prompt into an image-capable AI chat, download the result, then import it here. Existing images are also accepted. See [Images in ChatGPT](https://help.openai.com/en/articles/11084440-images-in-chatgpt). Using the chat this way keeps generation within the user’s own plan and limits. [OpenAI API billing is separate](https://help.openai.com/en/articles/9039756-managing-billing-for-chatgpt-and-the-api-platform).

Each case keeps one reference per name across both roles. Scene backgrounds replace the base scenery. Character portraits appear in prologue frames, dialogue and the player badge. Walking characters use articulated models with the book’s shared appearance settings. The game does not extract movement or costume details from an uploaded portrait.

Images are stored locally in IndexedDB. They stay on this browser and origin, separate from the JSON export. Use Download to transfer individual images. The game accepts JPG, PNG and WebP up to 12 MB and 20 megapixels. Removing a case also removes its art.

## Local checks

Run `node check.mjs` with Node 22 or newer. The tests exercise movement controls, interruptions, endings, progress, validation, local reading and simulated AI responses without network requests. For local play, use `python3 -m http.server 7819 --bind 127.0.0.1` and open the resulting URL. The browser requires HTTP or HTTPS for JavaScript modules.

## GitHub Pages

GitHub Pages serves the repository root on the `gh-pages` branch. To publish a tested update, fast-forward `gh-pages` to `main` and push both branches. Keep the `assets`, `bookfiles` and `voices` directories together with index.html. All game assets and imports use relative paths. The social preview links point to the live site in index.html.

## Audio

The English voice clips were produced locally with [Kokoro](https://huggingface.co/hexgrad/Kokoro-82M) and kokoro-onnx. The model and synthesis tools are not bundled. Run `node narration.mjs` for a list of audio file stems, speakers and scripts in recording order.

## Credits

- [The Hound of the Baskervilles](https://www.gutenberg.org/ebooks/2852) and [A Scandal in Bohemia](https://www.gutenberg.org/ebooks/1661) by Arthur Conan Doyle
- [The Moonstone](https://www.gutenberg.org/ebooks/155) by Wilkie Collins
- [The Murders in the Rue Morgue](https://www.gutenberg.org/ebooks/2147) by Edgar Allan Poe
- [The Mysterious Affair at Styles](https://www.gutenberg.org/ebooks/863) by Agatha Christie

Original art and prompts are documented in artwork.md. The DM Sans and Newsreader fonts and their licenses are in assets. PDF.js, sax and fflate are distributed with their licenses in bookfiles/vendor.
