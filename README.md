\# The Philosophy Shelf



A small library of 33 philosophical reading pages on films and anime. Each story is a single self-contained HTML page with its own palette, hero animation, progress bar, small interactive visuals and closing questions. Pages are built for reading on a phone.



\## What's in the repo



```

index.html      the home page (the shelf)

pages/          one HTML file per story

README.md       this file

```



Every page is a single file: no build step, no dependencies to install. All visuals are inline SVG, CSS and JavaScript. The only outside request is Google Fonts, and the pages fall back to system fonts without it.



\## Run it locally



Clone or download the repo, then open `index.html` in any browser. The Offline copy mode opens the files in `pages/`.



\## Deploy with GitHub Pages



1\. Push this folder to a GitHub repo.

2\. In the repo, open Settings, then Pages.

3\. Under Source choose "Deploy from a branch", then `main` and `/ (root)`, and save.

4\. After a minute or two the site is live at `https://<your-username>.github.io/<repo-name>/`.



Note: the home page has an Offline/Online switch. "Online" links point to private Claude artifact URLs that only open for the original author, so a public site should use the Offline (relative `pages/...`) links. On phones the home page currently defaults to Online, so for a public deployment change `let mode=` in `index.html` to `'offline'` and hide the switch.



\## Stories



| Story | Type | Year / Series | Themes | Page |

| --- | --- | --- | --- | --- |

| The Truman Show | Film | 1998 | Reality · Freedom · Authenticity | \[`pages/truman.html`](pages/truman.html) |

| A Monster Calls | Film | 2016 | Grief · Truth · Letting go | \[`pages/monster.html`](pages/monster.html) |

| Good Will Hunting | Film | 1997 | Potential · Fear · Healing | \[`pages/gwh.html`](pages/gwh.html) |

| Bridge to Terabithia | Film | 2007 | Imagination · Friendship · Loss | \[`pages/terabithia.html`](pages/terabithia.html) |

| The Theory of Everything | Film | 2014 | Time · Free will · Love | \[`pages/toe.html`](pages/toe.html) |

| Eternal Sunshine of the Spotless Mind | Film | 2004 | Love · Memory · Identity · Letting go | \[`pages/eternal.html`](pages/eternal.html) |

| Liar Liar | Film | 1997 | Truth · Honesty · Integrity · Relationships | \[`pages/liar.html`](pages/liar.html) |

| Bruce Almighty | Film | 2003 | God · Free will · Responsibility · Happiness | \[`pages/bruce.html`](pages/bruce.html) |

| The Imitation Game | Film | 2014 | Intelligence · Identity · Humanity · Being different | \[`pages/imitation.html`](pages/imitation.html) |

| Where the Wild Things Are | Film | 2009 | Childhood · Loneliness · Imagination · Being loved | \[`pages/wild.html`](pages/wild.html) |

| Fullmetal Alchemist: Brotherhood | Anime | 2009 | Equivalent exchange · Sacrifice · Humanity | \[`pages/fma.html`](pages/fma.html) |

| Nagato / Pain | Anime | Naruto | Suffering · Justice · The cycle of hatred | \[`pages/nagato.html`](pages/nagato.html) |

| Itachi Uchiha | Anime | Naruto | Sacrifice · Love · Truth · The burden of choice | \[`pages/itachi.html`](pages/itachi.html) |

| Slumberland | Film | 2022 | Dreams · Loss · Letting go | \[`pages/slumberland.html`](pages/slumberland.html) |

| Grave of the Fireflies | Anime | 1988 | War · Indifference · The fragility of innocence | \[`pages/fireflies.html`](pages/fireflies.html) |

| The Green Mile | Film | 1999 | Goodness · Suffering · Justice · The burden of being human | \[`pages/greenmile.html`](pages/greenmile.html) |

| The Pursuit of Happyness | Film | 2006 | Hope · Success · The dignity of struggle | \[`pages/happyness.html`](pages/happyness.html) |

| Interstellar | Film | 2014 | Love · Time · Mortality · The search for meaning | \[`pages/interstellar.html`](pages/interstellar.html) |

| Dead Poets Society | Film | 1989 | Individuality · Conformity · Freedom · Courage | \[`pages/dps.html`](pages/dps.html) |

| The Lord of the Rings | Film | Trilogy | Power · Mortality · Friendship · Sacrifice · Hope | \[`pages/lotr.html`](pages/lotr.html) |

| Star Wars | Film | Saga | Fear · Power · Love · Redemption | \[`pages/starwars.html`](pages/starwars.html) |

| Anakin Skywalker | Film | Star Wars | The tragedy of a man who wanted to save everyone | \[`pages/anakin.html`](pages/anakin.html) |

| Jiraiya the Gallant | Anime | Naruto | Teaching · Legacy · The hero he never became | \[`pages/jiraiya.html`](pages/jiraiya.html) |

| The Matrix Trilogy | Film | Trilogy | Reality · Freedom · Control · Being human | \[`pages/matrix.html`](pages/matrix.html) |

| Harry Potter | Film | Series | Choice · Death · Power · Love | \[`pages/harry.html`](pages/harry.html) |

| Optimus Prime | Film | Transformers | Leadership · Freedom · Mercy · Tragedy | \[`pages/optimus.html`](pages/optimus.html) |

| The Perks of Being a Wallflower | Film | 2012 | Loneliness · Trauma · Friendship · Learning to live | \[`pages/perks.html`](pages/perks.html) |

| Attack on Titan | Anime | Series | Freedom · Hatred · War · The human condition | \[`pages/aot.html`](pages/aot.html) |

| The Shawshank Redemption | Film | 1994 | Hope · Freedom · Dignity · The will to survive | \[`pages/shawshank.html`](pages/shawshank.html) |

| The Chronicles of Narnia: The Lion, the Witch and the Wardrobe | Film | 2005 | Sacrifice · Faith · Temptation · Courage · Redemption | \[`pages/narnia.html`](pages/narnia.html) |

| The Secret Life of Walter Mitty | Film | 2013 | Imagination · Courage · Identity · Truly living | \[`pages/mitty.html`](pages/mitty.html) |

| Er ist wieder da (Look Who's Back) | Film | 2015 | Fascism · Manipulation · Power · Repeating history | \[`pages/erist.html`](pages/erist.html) |

| Death Note | Anime | Series | Justice · Power · Morality · Corruption of human nature | \[`pages/deathnote.html`](pages/deathnote.html) |



\## About the content



The analysis text in each page is written by the author and kept word for word. Visuals are original abstract illustrations; no film stills, characters, logos or posters are used. Heavier stories (war, abuse, death, genocide, violence) keep those subjects in text only, with the author's own caveats.



\## Notes



\- Pages have not been systematically tested across browsers. If something misbehaves, open an issue with the page name and device.

\- Film and anime titles belong to their respective owners. This project is non-commercial reading material.

