# Nine Floors

![A nine-storey building. A lift goes up, and on every floor the same word is painted in a different Indian script](media/nine-floors.gif)

**[Write your name on it](https://tringytrongy.github.io/nine-floors/)**

```js
String.fromCodePoint('क'.codePointAt(0) + 128) // 'ক'
```

That line turns a Hindi letter into the Bengali one. Add another 128 and it is Punjabi. Keep going and you pass Gujarati, Odia, Tamil, Telugu and Kannada, and stop at Malayalam.

Unicode gives each of these nine scripts a block of 128 numbers. The blocks stand one after another, and the same letter sits at the same place in each. So I drew them as a building: nine floors, 128 rooms on a floor, and “ka” always in room 21.

Type a name. The lift goes up and paints it on every floor.

## How it works

- A word becomes a list of room numbers. Going up a floor adds 128.
- `\p{Assigned}` in a regular expression asks the browser which rooms have somebody in them. The empty ones are drawn as bricked-up windows.
- If a room is empty, it knocks next door and takes the closest sound. Tamil has one letter for ka, kha, ga and gha, so all four end up at the same door.
- A few spelling habits are handled by hand: Punjabi's own nasal and doubling marks, the two Tamil letters for n, the second ya of Bengali and Odia, the short e and o of the south, and the closed endings of Malayalam.
- About 350 common names are spelled out in a list. Any other English letters are read with a small table of guesses.

No libraries and no build step. The browser does the hard part, which is joining the letters up.

## Counted

| | |
| --- | --- |
| Rooms on a floor | 128 |
| Rooms with a window here, from the first vowel to the vowel killer | 73 |
| Of those, lived in on the Devanagari floor | 73 |
| On the Tamil floor | 47 |

## Limits

- It is a trick with numbers, not a translator. Every script has more spelling habits than the ones above.
- English spelling hides things. “Tara” does not say which t, or how long each a is. Type the name in a script you know to get a better result.
- Hindi drops the vowel at the end of a word and Odia keeps it. I close such words on the top four floors, unless they end in a cluster.
- A word already written in a script is left exactly as it is on that floor.
- The same room is not always the same sound. Bengali says its first vowel closer to “o”.
- Nobody who reads all nine has checked this. If your script looks wrong, please open an issue.
- Sinhala and others have blocks too, but do not keep to the same plan.

## Run it

```
npm start
npm test
```

Then open http://localhost:4194. Ten tests.

## Read

- [The Unicode Standard 16.0, chapter 12](https://www.unicode.org/versions/Unicode16.0.0/core-spec/chapter-12/): the shared layout, and where it comes from
- [ISCII](https://en.wikipedia.org/wiki/Indian_Script_Code_for_Information_Interchange), Wikipedia: the Indian standard that gave one set of numbers to all of them

Fonts: [Baloo 2](https://github.com/EkType/Baloo2) and its eight sisters, by Ek Type, SIL Open Font License.

Built with Claude Code. MIT licence.
