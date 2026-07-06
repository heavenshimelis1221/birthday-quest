const text = document.getElementById("text");

const letter = `

Loading ...

████████████████████ 100%

Opening file...

Dear bestie,

Happy Birthday! 🎉

Every developer knows that
behind every successful project
there are countless small steps.

This little website is one of mine.

I wanted to build something
instead of sending only words.

Every click...
Every animation...
Every page...

was made with one purpose—

to make you smile today.

May this new year of your life
be filled with happiness,
success,
good health,
and exciting adventures.

Keep creating.

Keep learning.

Keep inspiring others.

Happy Birthday once again.

❤️

End of pages not a friendship.

`;

let i = 0;

function type(){

    if(i < letter.length){

        text.innerHTML += letter.charAt(i);

        i++;

        window.scrollTo(0,document.body.scrollHeight);

        setTimeout(type,35);

    }

}

type();