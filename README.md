# DESKTOP.exe 

A mystery game inside a fake 1998 computer. Turn it on, click around, and find out what the last user was hiding.

**[Play it on itch.io](https://saanchi-tanisha.github.io/Desktop-exe/)** (no download needed)

## What is it?

You find an old computer in an abandoned house. It still has files, emails, a terminal, a browser, and a music player. Some of it looks normal. Some of it doesn't. The more you dig, the more it seems like the computer knows you're there.

## Why I made it

I wanted a game that feels like you're really using a computer, being watched and get an eerie feeling; not just playing a game with a computer skin. I also really like the old Windows 98 look and creepy stories, so I combined both.

## Features

- A working desktop with a taskbar, and a Start menu
- File Explorer with folders, a locked folder, and photos
- A Terminal with commands,you can search for by typing help in the prompt box`
- Mail, a pseudo 1998 browser, Notes, and a music player
- The desktop changes as you get further in the story
- Three questions where the computer tries to predict your answers
- Several different endings
- Your progress is saved in your browser

## Tech stack

- HTML, CSS, and plain JavaScript (no frameworks)
- Browser `localStorage` for saving progress
- VS Code and Git

## How to run it

You need VS Code, Chrome, and an internet connection (for 98.css).

1. Download the code:
```sh
git clone https://github.com/saanchi-tanisha/desktop-exe.git
cd desktop-exe
```

2. Open the folder in VS Code.

3. Install the **Live Server** extension (by Ritwick Dey) from the Extensions tab.

4. Right-click `index.html` and choose **Open with Live Server**.

Don't double-click `index.html` to open it. The game loads data files, and Chrome blocks that unless you run it through Live Server.

## Project structure

```
desktop-exe/
├── index.html        the page
├── style.css         all the styling
├── script.js         desktop, icons, Start menu
├── windows.js        window manager and password box
├── state.js          saving and story flags
├── effects.js        sounds, notifications, glitches
├── story.js          story events
├── boot.js           boot screen and endings
├── apps/             each program (Explorer, Terminal, Mail...)
├── data/             files, emails, and websites (JSON)
├── assets/           icons, wallpapers, and photos
├── sounds/           sound effects and the recording
└── fonts/            VT323 font
```

## How I made it

Most of the work was in the details. Here are some problems I ran into:

- **The boot screen didn't play sound.** Browsers block sound until the player clicks something, so I added this feature, where when you click the boot screen, it's followed by a startup sound followed by loading boot terminal.
- **Notifications stacked on top of each other.** I put them in a column with a small gap, so each one is readable and don't overlap.
- **Hidden folder files showed up in search.** The `search` command was reading locked folders. Now it skips them until you unlock them.

## Screenshots

![Desktop](<img width="1911" height="917" alt="Screenshot 2026-12-10 122120" src="https://github.com/user-attachments/assets/d9d2216b-7c51-4b4f-b348-adbce05d6558" />
)
![Mail, where crucial details are stored]<img width="1913" height="920" alt="Screenshot 2026-12-10 122157" src="https://github.com/user-attachments/assets/c7f950b5-5336-416c-ac01-7a06796d01be" />
<img width="1917" height="907" alt="Screenshot 2026-12-10 122322" src="https://github.com/user-attachments/assets/972c9761-33ed-4d19-b656-a1df37db1e55" />

![Password prompt](<img width="1915" height="915" alt="Screenshot 2026-12-10 122304" src="https://github.com/user-attachments/assets/03503a30-fa98-4b13-ab7a-1040022a7b92" />
)
![Corrupted desktop](<img width="1917" height="907" alt="Screenshot 2026-12-10 122322" src="https://github.com/user-attachments/assets/638e3d11-6748-4343-ba75-31a714229fcf" />
)
![ECHO's questions](<img width="1902" height="905" alt="Screenshot 2026-12-10 122616" src="https://github.com/user-attachments/assets/db89cac8-cb06-4f2d-8507-8abde940fb16" />
)

![Recording](<img width="1917" height="910" alt="Screenshot 2026-12-10 122533" src="https://github.com/user-attachments/assets/df123d76-99e5-477b-a118-3135b1747553" />
)

![Browser link](<img width="1907" height="918" alt="Screenshot 2026-12-10 122603" src="https://github.com/user-attachments/assets/7c7773d5-f140-42b4-b7ca-522f48473a0d" />
)
## AI disclosure

[Be honest and specific. For example:]

I used AI to help debug some of the JavaScript and CSS, and to help plan the story structure. I wrote the emails, documents, the recording script, and the final choices myself. I tested every part of the game by hand and fixed the bugs I found while playing.

