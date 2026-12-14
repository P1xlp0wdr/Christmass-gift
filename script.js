/* -------------------------
 FIND HTML ELEMENTS
------------------------- */

const loginScreen = document.getElementById("loginScreen");
const warningScreen = document.getElementById("warningScreen");
const introScreen = document.getElementById("introScreen");
const homeScreen = document.getElementById("homeScreen");
const revealScreen = document.getElementById("revealScreen");
const giftScreen = document.getElementById("giftScreen");

const loginBackground = document.getElementById("loginBackground");

const passwordForm = document.getElementById("passwordForm");
const passwordInput = document.getElementById("passwordInput");
const passwordMessage = document.getElementById("passwordMessage");

const introImage = document.getElementById("introImage");

const sceneStage = document.getElementById("sceneStage");
const sceneFrame = document.getElementById("sceneFrame");
const sceneBackground = document.getElementById("sceneBackground");

const catImage = document.getElementById("catImage");
const reactionImage = document.getElementById("reactionImage");
const catTarget = document.getElementById("catTarget");

const fightImage = document.getElementById("fightImage");

const ribbonTarget = document.getElementById("ribbonTarget");

const smallSemibot = document.getElementById("smallSemibot");

const sceneHint = document.getElementById("sceneHint");


/* -------------------------
 SHOW SCREEN
------------------------- */

function showScreen(screen) {

 const screens = [
  loginScreen,
  warningScreen,
  introScreen,
  homeScreen,
  revealScreen,
  giftScreen
 ];

 screens.forEach(element => {
  element.classList.add("hidden");
 });

 screen.classList.remove("hidden");
}


/* -------------------------
 IMAGE RECTANGLE
------------------------- */

function getContainedImageRect(
    containerWidth,
    containerHeight,
    imageWidth,
    imageHeight
) {

 if (!imageWidth || !imageHeight) {
  return null;
 }

 const scale = Math.min(
     containerWidth / imageWidth,
     containerHeight / imageHeight
 );

 const width = imageWidth * scale;
 const height = imageHeight * scale;

 return {
  width: width,
  height: height,

  left: (containerWidth - width) / 2,
  top: (containerHeight - height) / 2
 };
}


/* -------------------------
 LOGIN IMAGE ALIGNMENT
------------------------- */

function updateLoginImageLayout() {

 const rect = getContainedImageRect(
     loginScreen.clientWidth,
     loginScreen.clientHeight,
     loginBackground.naturalWidth,
     loginBackground.naturalHeight
 );

 if (!rect) {
  return;
 }

 loginScreen.style.setProperty(
     "--image-top",
     rect.top + "px"
 );

 loginScreen.style.setProperty(
     "--image-height",
     rect.height + "px"
 );

 loginScreen.style.setProperty(
     "--image-width",
     rect.width + "px"
 );
}


/* -------------------------
 MAIN SCENE ALIGNMENT
------------------------- */

function updateSceneLayout() {

 const stageWidth = sceneStage.clientWidth;
 const stageHeight = sceneStage.clientHeight;

 const availableWidth = stageWidth * 0.96;
 const availableHeight = stageHeight * 0.96;

 const rect = getContainedImageRect(
     availableWidth,
     availableHeight,
     sceneBackground.naturalWidth,
     sceneBackground.naturalHeight
 );

 if (!rect) {
  return;
 }

 const left = stageWidth * 0.02 + rect.left;
 const top = stageHeight * 0.02 + rect.top;

 sceneStage.style.setProperty(
     "--scene-left",
     left + "px"
 );

 sceneStage.style.setProperty(
     "--scene-top",
     top + "px"
 );

 sceneStage.style.setProperty(
     "--scene-width",
     rect.width + "px"
 );

 sceneStage.style.setProperty(
     "--scene-height",
     rect.height + "px"
 );
}


/* -------------------------
 RESIZE HANDLING
------------------------- */

function updateAllLayouts() {
 updateLoginImageLayout();
 updateSceneLayout();
}

loginBackground.addEventListener(
    "load",
    updateLoginImageLayout
);

sceneBackground.addEventListener(
    "load",
    updateSceneLayout
);

window.addEventListener(
    "resize",
    updateAllLayouts
);

if (window.visualViewport) {

 window.visualViewport.addEventListener(
     "resize",
     updateAllLayouts
 );
}


/* -------------------------
 PRELOAD IMAGES
------------------------- */
const imagePaths = [
 "images/fight.png",
 "images/fight2.jpeg",
 "images/aftermath.jpeg",
 "images/aftermath2.jpeg",
 "images/background2.jpeg",
 "images/cat_aftermath.png",
 "images/reveal.jpeg",
 "images/semibot.png"
];

const preloadedImages = {};

imagePaths.forEach(src => {

 const image = new Image();

 image.src = src;

 preloadedImages[src] = image;
});


/* -------------------------
 LOGIN AND CLAW
------------------------- */

let warningHasBeenShown = false;

function showWarning() {

 passwordInput.blur();

 showScreen(warningScreen);
}

/* First interaction with password field */

passwordInput.addEventListener("focus", () => {

 if (!warningHasBeenShown) {

  warningHasBeenShown = true;

  showWarning();
 }
});

/* Submit password */

passwordForm.addEventListener("submit", event => {

 event.preventDefault();

 if (!warningHasBeenShown) {

  warningHasBeenShown = true;

  showWarning();

  return;
 }

 if (passwordInput.value === "pelle") {

  passwordMessage.textContent = "";

  passwordInput.blur();

  startIntro();

 } else {

  passwordInput.value = "";

  passwordMessage.textContent = "";

  showWarning();
 }
});

/* Tap anywhere to dismiss claw */

warningScreen.addEventListener("click", () => {

 showScreen(loginScreen);

 passwordMessage.textContent = "";

 updateLoginImageLayout();
});


/* -------------------------
 INTRO: 2, 3, 4
------------------------- */

function startIntro() {

 showScreen(introScreen);
 const introImages = [
  {
   src: "images/2.jpeg",
   duration: 450
  },
  {
   src: "images/3.jpeg",
   duration: 600
  },
  {
   src: "images/4.jpeg",
   duration: 845
  },
 ];

 let index = 0;

 function showNextImage() {

  const currentImage = introImages[index];

  introImage.src = currentImage.src;

  setTimeout(() => {

   index++;

   if (index >= introImages.length) {

    showScreen(homeScreen);

    updateSceneLayout();

    return;
   }

   showNextImage();

  }, currentImage.duration);
 }

 showNextImage();
}


/* -------------------------
 SCENE STATE
------------------------- */

let currentScene = "background";

let giftHasBeenOpened = false;

let pokeCount = 0;

let fightIsPlaying = false;
let fightIsScheduled = false;

let reactionTimer = null;


/* -------------------------
 UPDATE SCENE
------------------------- */
function updateScene() {

 clearTimeout(reactionTimer);

 if (currentScene === "background") {

  if (giftHasBeenOpened) {
   sceneBackground.src = "images/background2.jpeg";
  } else {
   sceneBackground.src = "images/background.jpeg";
  }

  catImage.src = "images/cat_background.png";

  catImage.classList.remove("aftermath-cat");

 } else {

  if (giftHasBeenOpened) {
   sceneBackground.src = "images/aftermath2.jpeg";
  } else {
   sceneBackground.src = "images/aftermath.jpeg";
  }

  catImage.src = "images/cat_aftermath.png";

  catImage.classList.add("aftermath-cat");
 }

 catImage.classList.remove("hidden");

 reactionImage.classList.add("hidden");

 fightImage.classList.add("hidden");

 ribbonTarget.classList.toggle(
     "hidden",
     giftHasBeenOpened
 );

 /*
 Semibot is already part of your new
 background2 and aftermath2 images.
 Therefore, do not overlay another one.
 */

 smallSemibot.classList.add("hidden");

 updateSceneLayout();
}

/* -------------------------
 CAT REACTIONS
------------------------- */
function showReaction(imageName, duration) {

 if (fightIsPlaying || fightIsScheduled) {
  return;
 }

 clearTimeout(reactionTimer);

 if (currentScene === "aftermath") {

  if (imageName === "angry") {
   reactionImage.src = "images/cat_aft_angry.png";
  } else {
   reactionImage.src = "images/cat_aft_happy.png";
  }

 } else {

  reactionImage.src = "images/" + imageName + ".png";

 }

 catImage.classList.add("hidden");
 reactionImage.classList.remove("hidden");

 if (duration !== null) {

  reactionTimer = setTimeout(() => {
   reactionImage.classList.add("hidden");
   catImage.classList.remove("hidden");
  }, duration);

 }
}

/* -------------------------
 PETTING
------------------------- */
function startPetting() {

 if (fightIsPlaying || fightIsScheduled) {
  return;
 }

 clearTimeout(reactionTimer);

 const imageName = currentScene === "aftermath"
     ? "images/cat_aft_happy.png"
     : "images/happy.png";

 // Only hide the normal cat once the happy image is ready.
 if (reactionImage.src.endsWith(imageName) &&
     reactionImage.complete &&
     reactionImage.naturalWidth > 0) {

  catImage.classList.add("hidden");
  reactionImage.classList.remove("hidden");

  return;
 }

 reactionImage.onload = () => {
  if (!pointerIsDown || !pointerMoved) {
   return;
  }

  catImage.classList.add("hidden");
  reactionImage.classList.remove("hidden");
 };

 reactionImage.src = imageName;
}
function stopPetting() {
 clearTimeout(reactionTimer);

 reactionImage.onload = null;

 reactionImage.classList.add("hidden");
 catImage.classList.remove("hidden");
}
/* -------------------------
 POKING
------------------------- */

function pokeCat() {

 if (fightIsPlaying || fightIsScheduled) {
  return;
 }

 pokeCount++;

 showReaction("angry", 650);

 sceneHint.textContent =
     "Pelle is getting increasingly annoyed...";

 if (pokeCount >= 4) {

  fightIsScheduled = true;

  setTimeout(() => {

   fightIsScheduled = false;

   startFight();

  }, 700);
 }
}

/* -------------------------
 FIGHT
------------------------- */

function startFight() {

 if (fightIsPlaying) {
  return;
 }

 fightIsPlaying = true;

 clearTimeout(reactionTimer);

 sceneHint.textContent =
     "Oh no. Pelle has started a fight.";

 // Hide normal scene while fighting.
 sceneFrame.classList.add("hidden");

 // FIRST IMAGE: 3 seconds
 fightImage.src = "images/fight.png";
 fightImage.classList.remove("hidden");

 setTimeout(() => {

  // SECOND IMAGE: 3 seconds
  fightImage.src = "images/fight2.jpeg";

 }, 800);

 setTimeout(() => {

  // Return to aftermath.
  currentScene = "aftermath";

  // Reset so another four pokes trigger another fight.
  pokeCount = 0;

  updateScene();

  // Restore scene.
  sceneFrame.classList.remove("hidden");

  fightImage.classList.add("hidden");

  fightIsPlaying = false;

  sceneHint.textContent =
      "Pelle is very displeased with you.";

 }, 2000);
}
/* -------------------------
 CAT POINTER INTERACTION
------------------------- */

let pointerStartX = 0;
let pointerStartY = 0;

let pointerMoved = false;
let pointerIsDown = false;

const movementThreshold = 20;

catTarget.addEventListener("pointerdown", event => {

 if (fightIsPlaying || fightIsScheduled) {
  return;
 }

 pointerIsDown = true;
 pointerMoved = false;

 pointerStartX = event.clientX;
 pointerStartY = event.clientY;

 catTarget.setPointerCapture(event.pointerId);

 event.preventDefault();
});

catTarget.addEventListener("pointermove", event => {

 if (!pointerIsDown || fightIsPlaying || fightIsScheduled) {
  return;
 }

 const distance = Math.hypot(
     event.clientX - pointerStartX,
     event.clientY - pointerStartY
 );

 if (distance > movementThreshold) {

  pointerMoved = true;

  startPetting();
 }
});

catTarget.addEventListener("pointerup", () => {

 if (!pointerIsDown) {
  return;
 }

 pointerIsDown = false;

 if (pointerMoved) {
  stopPetting();
 } else {
  pokeCat();
 }

 pointerMoved = false;
});

catTarget.addEventListener("pointercancel", () => {

 pointerIsDown = false;
 pointerMoved = false;

 stopPetting();
});
catTarget.addEventListener("lostpointercapture", () => {

 if (pointerIsDown || pointerMoved) {
  pointerIsDown = false;
  pointerMoved = false;

  stopPetting();
 }
});

/* -------------------------
 GIFT INTERACTION
------------------------- */

// Open the gift by clicking or tapping it.

ribbonTarget.addEventListener("click", () => {

 if (giftHasBeenOpened || fightIsPlaying || fightIsScheduled) {
  return;
 }

 openGift();

});
/* -------------------------
 OPEN GIFT
------------------------- */
function openGift() {

 if (giftHasBeenOpened || fightIsPlaying || fightIsScheduled) {
  return;
 }

 giftHasBeenOpened = true;

 showScreen(revealScreen);
}


/* -------------------------
 RETURN AFTER REVEAL
------------------------- */
revealScreen.addEventListener("click", () => {
 showScreen(giftScreen);
});
giftScreen.addEventListener("click", () => {

 showScreen(homeScreen);

 updateScene();

 sceneHint.textContent =
     "Pelle is back. Proceed with caution.";
});


/* -------------------------
 START WEBSITE
------------------------- */

updateScene();

updateAllLayouts();

showScreen(loginScreen);