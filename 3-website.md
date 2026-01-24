---
layout: layout.njk
title: Snowswallow - Website
folio_footer: true
portfolio: true
---

<div class="layout theme3">
  <div>
    <h1 class="heading-cap">This Portfolio!</h1>
    <div class="intro-flex">
      <p>
      Being unhappy about the lack of control over the automatic changes to my Adobe-hosted portfolio meant it was finally time for me to build my website on my own terms. Although I could've done this through a template-generated site (how everything has a Squarespace ad!), I wanted better flexibility and control, even as I knew a number of things would be more complicated for me. 
      </p>
      <div class="explorations boxed box-shadow">
        <span id="exploration-title">Explorations:</span> 
        <ul aria-described-by="exploration-title">
          <li><a href="#1">"Start in the Middle"</a></li>
          <li><a href="#2">Reduce, Reuse, Recycle (Assets)</a></li>
          <li><a href="#3">About NavBar & Home</a></li>
          <li><a href="#4">Tap this for a cat picture</a></li>
          <li><a href="#5">Stepping Forward</a></li>
          <li><a href="#6">Being Sassy</a></li>
          <li><a href="#7">Contact & Footer</a></li>
          <li><a href="#8">To Be Continued...</a></li>
        </ul>
      </div>
    </div>
  </div>


  <hr class="dashed">


  <div id="1">
  <h2 class="highlight-cap">"Start in the Middle"</h2>
    <p>
    The hardest part of the design was following a single theme. The projects I’ve worked on haven’t had a singular style, and my variety of hobbies didn’t help. In the end, I went back to an old lesson from a comics workshop: “Start in the middle.” This lesson applies all over the place: sometimes you have to start anywhere, and worry about the rest when you’ve got that anchor. 
    </p>
    <p>
    So, I opened up Figma, and started to put copy and images together. Even though this took more time than dummy text and empty images, this method helped me figure out exactly what components I needed, and it allowed me to see whether a layout worked across the board.
    </p>
    <figure>
      <img class="example-image box-shadow" src="/assets/images/site images/portfolio/folio_0.jpg" alt="Close up of green pears">
    </figure>
    <p>
    So I had a layout. It was neat, it was readable, it used dyslexia-friendly fonts. It was… Boring...? It was time to look at what others were doing. There are some incredibly cool UX portfolios out there! And I watched <a href="https://youtu.be/_tWh4cYCTv0?si=p_vnPc8w10XuVqSB">this video by Shar Yap</a>. Yap speaks fondly of the individuality of early websites that were full of fun and personality. Her process of bringing these points into a modern and accessible design were really inspiring. I wanted to achieve this balance too.
    </p>
    <p>
    I went back to basics: doodling around on paper and digital canvases. I started with one idea: a sticker! I have an A4 storage box full of stickers and washi tapes from indie art markets and shops. I’ve even made my own washi tape! I wanted this asset for my NavBar. I built the component, and its hover variant in Figma. 
    </p>
    <div class="multi-figure-flex">
    <figure>
      <img class="example-image box-shadow" src="/assets/images/site images/portfolio/folio_1.jpg" alt="Close up of green pears">
    </figure>
    <figure>
      <img class="example-image box-shadow" src="/assets/images/site images/portfolio/folio_2.jpg" alt="Close up of green pears">
    </figure>
    </div>
    <figure>
      <img class="example-image box-shadow" src="/assets/images/site images/portfolio/folio_3.jpg" alt="Close up of green pears">
    </figure>
    <p>
    I didn’t like it! Or rather, I do like it, but not in this setting. It's a little 'kindergarten' or 00s haberdashery storefront, which isn't exactly the look I'm after for a NavBar.
    </p>
  </div>


  <div id="2">
  <h2 class="highlight-cap">Reduce, Reuse, Recycle (Assets)</h2>
    <p>
    But starting with stickers gave me a trail to follow. I put the NavBar aside for a moment, and concentrated on the body. I began to revisit the stationery assets I had made during my time at GCSEPod: layers of paper, labels, tape, sticky notes, highlighters. 
    </p>
    <p>
    This would give me a reusable page for each portfolio project. Drop shadows gave the illusion of paper layers. I considered sticky photo corners for images, but decided they were too much visual clutter with how many images might end up stacked. I had used green as the page background because it’s my favourite colour. Green - stationery - paper crafts - ? What if the background was a paper cutting mat?
    </p>
    <p>
    The Portfolio styling came together relatively quickly. My priority here was tidiness, as I knew these pages would be image and text heavy. Pseudo elements would style the headers and captions with faux torn-tape ends, so I could keep the text lengths flexible. 
    </p>
    <figure>
      <img class="example-image box-shadow" src="/assets/images/site images/portfolio/folio_4.jpg" alt="Close up of green pears">
    </figure>
    <p>
    And now we build!
    </p>
    <p>
    In Figma, I liked having a 2-columns introduction, where an introductory paragraph would sit next to a navigation menu for the page. Although I liked this in the mock-up, an issue I hadn't noticed was how long the main body's line lengths were.
    </p>
    <p>
    With the optimal line length being ~80 characters long, narrowing all the elements to keep them in line meant the introductory paragraph would sometimes end up extremely narrow and visually displeasing. In the mobile view, I had them in rows, and in the end, this became the main style choice. 
    </p>
    <p>
    To carry on the stationery theme, I had the navigation menu listed on some lined paper. Clicking or tapping on the list auto-scrolls to the corresponding title/id. Some of my projects end up being quite long!
    </p>
    <p>
    I ended up dropping the sticky tab 'tags' as well. As I'm using Bootstrap 5.0 to help make this site responsive, the tabs offset the page and took up a lot of valuable body space. But I still like the simple design element of them, and would like to bring them back if I can.
    </p>
    <figure>
      <img class="example-image box-shadow" src="/assets/images/site images/portfolio/folio_5.jpg" alt="Close up of green pears">
    </figure>
  </div>


  <div id="3">
  <h2 class="highlight-cap">About NavBar & Home</h2>
    <p>
    Now that the body was set, I could look at the NavBar again. I knew I wanted my logo/Home button to be a Chinese seal <i>yin</i>, and I wanted the NavLinks to be separated by some sort of decorative element. So after looking up the Chinese seal script characters for my name, I drew one and got out my lino tools. Was it ironic, turning digital research into an analogue process, only to be turned back into digital, and compressed into a 20px square? Yes. Would I have it any other way? No.
    </p>
    <div class="multi-figure-flex">
      <figure>
        <img class="example-image box-shadow" src="/assets/images/site images/portfolio/folio_6.jpg" alt="Close up of green pears">
      </figure>
      <figure>
      <img class="example-image box-shadow" src="/assets/images/site images/portfolio/folio_7.jpg" alt="Close up of green pears">
      <figcaption class="tape-caption">Green pears</figcaption>
    </figure>
    </div>
    <p>
    While my prints were drying, I continued on. The seal script concept had unlocked thoughts about <i>zhongguojie</i> (Chinese knots) a folk art that I find mesmerising for their symmetry, structure, and symbolism. They were perfect as a subtle separator for the NavLinks.
    </p>
    <figure>
      <img class="example-image box-shadow" src="/assets/images/site images/portfolio/folio_8.jpg" alt="Close up of green pears">
    </figure>
    <figure>
      <img class="example-image box-shadow" src="/assets/images/site images/portfolio/folio_9.jpg" alt="Close up of green pears">
      <figcaption class="tape-caption">Thank you, pseudo elements</figcaption>
    </figure>
    <p>
    Now the Home page. Which is also the About page! I was sure about a bit of paper for my bio, with a larger view of my seal logo. While this would have quick-fire technical information, like software and visual references of my Portfolio projects, I wanted this page to have the most personality and fun! I have an Instax I like and Polaroids all over the house, so with that inspiration, I built a new component off a Bootstrap card. 
    </p>
    <figure>
      <img class="example-image box-shadow" src="/assets/images/site images/portfolio/folio_10.jpg" alt="Close up of green pears">
    </figure>
    <p>
    Without the ‘paper’ element behind it, my <b>h2</b> didn’t work as well here, so I looked around my craft shelves again for an idea: my old-school label maker! This nostalgic bit of kit works so nicely with the Polaroids! At this point, a cat climbed onto me for the umpteenth time. This gave me another idea.
    </p>
    <figure>
      <img class="example-image box-shadow" src="/assets/images/site images/portfolio/folio_11.jpg" alt="Close up of green pears">
      <figcaption class="tape-caption">How very retro!</figcaption>
    </figure>
  </div>

  <div id="4">
  <h2 class="highlight-cap">My 'Colleagues'</h2>
    <figure>
      <img class="example-image box-shadow" src="/assets/images/site images/portfolio/folio_12.jpg" alt="Close up of green pears">
      <figcaption class="tape-caption">You wanted to see a cat picture?</figcaption>
    </figure>
    <p>
    Enter: the cat cards. They’re my companions throughout the working day, so I wanted them on my About page. They flip on a tap/click command, as opposed to a hover.
    </p>
    <figure>
      <img class="example-image box-shadow" src="/assets/images/site images/portfolio/folio_13.gif" alt="Close up of green pears">
    </figure>
    <figure>
      <img class="example-image box-shadow" src="/assets/images/site images/portfolio/folio_13b.jpg" alt="Close up of green pears">
      <figcaption class="tape-caption"><i>'Click!'</i></figcaption>
    </figure>
  </div>


  <div id="5">
  <h2 class="highlight-cap">Stepping Forward</h2>
    <p>
    With the Polaroid-style cards sorted, I thought they could be nice at the end of each Portfolio page, to give site visitors a step forward instead of going back to the Home page or up to the NavBar. But 4 cards together was too visually squashed, and having more rectangle elements after a rectangle-image-heavy page didn't have enough thematic separation to me. I toyed with a carousel, but that didn't fit with the 'real world stationery' theme.
    </p>
    <figure>
      <img class="example-image box-shadow" src="/assets/images/site images/portfolio/folio_14.jpg" alt="Close up of green pears">
    </figure>
    <p>
    And then it came full circle (pun intended): that sticker-styled button I'd made at the start! I tried this element out with a sticker sheet design. A little Flexbox styling later, and I had a responsive sheet of kiss-cut stickers!
    </p>
    <figure>
      <img class="example-image box-shadow" src="/assets/images/site images/portfolio/folio_15.jpg" alt="Close up of green pears">
    </figure>
    <figure>
      <img class="example-image box-shadow" src="/assets/images/site images/portfolio/folio_16.jpg" alt="Close up of green pears">
      <figcaption class="tape-caption">Future note: add a 'peeling off' animation on click?</figcaption>
    </figure>
  </div>


<div id="6">
  <h2 class="highlight-cap">Being Sassy</h2>
    <p>
    I started styling with CSS, but quickly slid towards Sass for the themes and mixins. Each portfolio page was going to have its own colour theme, while keeping the layout and components the same. I was also going to repeat paper patterns (lines, dots, checks - all inspired by the papers I get for my Filofax). Using Sass made the most sense.
    </p>
    <p>
    Choosing what colours to use was made easier by my assets and components. For instance, those plastic retro labels have common colours in real life, so I brought in a retro red, green and blue. Design lessons have taught me that the best reading colours are either light text on a dark background, or dark text on a light background (not black and white). Personally I find dark mode very hard to 'see', so I've done a light theme first. I went with the cream of cartridge paper, note paper white, and dark desaturated brown as the main papers and text. The papers are very subtly different from each other, but have enough contrast when laid 'on top' of each other, emphasised by drop shadows.
    </p>
    <p>
    Finally, I looked at my highlighter set on my desk, and used their pastel rainbow shades for my <b>h2</b> headers. A slightly deeper tone of these completed the tape colour set for my <b>h1</b>. And, having 5 colours for these, meant bringing the retro colours up to 5 as well, by adding in a retro purple and brown (for text on any yellows). Lastly, I set all image captions to be masking tape yellow. This colour goes with the papers, while being a not-grey neutral companion to the rainbow.
    </p>
    <figure>
      <img class="example-image box-shadow" src="/assets/images/site images/portfolio/folio_17.jpg" alt="Close up of green pears">
      <figcaption class="tape-caption">And my queer heart loves having a rainbow throughout!</figcaption>
    </figure>
  </div>


  <div id="7">
  <h2 class="highlight-cap">Contact & Footer</h2>
    <p>
    Next on the list was to give visitors a way to contact me, and a footer. My first idea for a contact page was to have an address book page, much like the ones in diaries. It fit the theme quite well!
    <p>
    <figure>
      <img class="example-image box-shadow" src="/assets/images/site images/portfolio/folio_19.jpg" alt="Close up of green pears">
    </figure>
    <p>
    However, I felt it looked too similar to my Portfolio pages, especially with the paper trailing off the page, and too sparse as I only wanted my email address on there. I found inspiration on our kitchen cork-board where we gather local business cards and post-it notes! I went the simple route here with a 'scribbled' post-it note, but I would like to revisit the business card design in the future.
    </p>
    <figure>
      <img class="example-image box-shadow" src="/assets/images/site images/portfolio/folio_20.jpg" alt="Close up of green pears">
    </figure>
    <p>
    In my case, a footer is functionally optional, but I like the ‘full-stop’ feeling to a page. 
    </p>
    <figure>
      <img class="example-image box-shadow" src="https://www.shutterstock.com/image-photo/pears-large-group-background-italian-600nw-1957456111.jpg" alt="Close up of green pears">
      <figcaption class="tape-caption">Green pears</figcaption>
    </figure>
  </div>

  <div id="8">
  <h2 class="highlight-cap">To Be Continued...</h2>
  <p>
  Like all Portfolios, this is a constant work in progress. I'm happy with what I have so far, and I also know I want to add more - both small, and large. The biggest one is making it fully responsive to as many (all??) screen sizes, as it's best on desktop at the moment. It also doesn't have a night mode just yet, because I want it to have a good and interesting dark palette (I'm thinking childhood rainbow scratchboards and more lino cutting). I will also be adding a Yarn Blog (crochet is a big, big part of my life), as a fun way to document my crochet projects!
  </p>
</div>