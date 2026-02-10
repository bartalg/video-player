This is a custom video player that uses the HTML5 tag called <video> and, instead of using the default controls, it adds its own basic controls (play/stop/progress slider and a timestamp).

JavaScript functions add custom functionality to the controls events.

This video player is simple, but can be expanded with volume control, keyboard quick press buttons, and other blows and whistles.

This video player showcases my ability to use embedded mechanisms and build upon them, changing the default behaviours.

There is one twitch in the behaviour of the player: when you move the slider, it "twitches" back and forth between the previous slider position and the new position. The reason for this is that the two event listeners - for "timeupdate" and for "change" - run all the time and sometimes "conflict" causing that twitching effect. This can be remedied in the more advanced version of the custom player. but I will leave this as is for now.
