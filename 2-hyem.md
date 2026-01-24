---
layout: layout.njk
title: Snowswallow - HYEM
folio_footer: true
portfolio: true
---

<div class="layout theme2">

  <div>
    <h1 class="heading-cap">HYEM</h1>
    <div class="intro-flex">
      <p>
      ‘Hyem’, the Geordie dialect for ‘home’, is an apt name for this web app. Collaborating with my software developer partner, HYEM solves our daily question, “what do we want for dinner?”
      </p>
      <p>Due to the back-and-forth nature of user feedback, testing, and iteration, ‘REVISED’ labels will help tell the full story of developing HYEM!
      </p>
      <div class="explorations boxed box-shadow">
        <span id="exploration-title">Explorations:</span> 
        <ul aria-described-by="exploration-title">
          <li><a href="#1">What, Why, Who, How?</a></li>
          <li><a href="#2">User Research & Initial Design</a></li>
          <li><a href="#3">Moodboard & References</a></li>
          <li><a href="#4">User Journey (FigJam)</a></li>
          <li><a href="#5">Wireframes (Figma)</a></li>
          <li>Prototyping</li>
          <li>Testing, Testing, 1,2 3</li>
          <li>Final Thoughts</li>
        </ul>
      </div>
    </div>
  </div>

  <hr class="dashed">

  <div id="1">
    <h2 class="highlight-cap">What, Why, Who, How?</h2>
    <p>HYEM is a convenient and user-friendly web app containing a database of recipes where users can use a search function to decide on what meal to make based on the items already at home. 
    </p>
    <p>The household contains multiple dietary requirements, and often hosts others with even more dietary requirements. Constantly re-looking up recipes, researching the best substitutions takes up time and mental energy. HYEM also eliminates the risk of blogs, sites, and other apps going down, as well as human forgetfulness. 
    </p>
    <p>
      The recipes will be ones that users have personally made and will use again.
      Ingredients will be input via a search bar, and it will output recipes containing those ingredients:
      <ul>
       <li>It will (but does not need to) take into account the quantity (such as ‘2 tomatoes’)</li>
        <li>It will consider category choices (such as ‘curry’)</li>
      </ul>
    </p>
    <figure>
      <img class="example-image box-shadow" src="/assets/images/site images/hyem/hyem_1.jpg" alt="Close up of green pears">
      <figcaption class="tape-caption">We do have a notebook, but it gets messy fast!</figcaption>
    </figure>
  </div>


  <div id="2">
    <h2>User Research & Initial Design</h2>
      <p>
      The priority is ideas.
      </p>
      <p>
      The recipes should be efficient, easy to read, and contain:
        <ul>
        <li>An Ingredients list.</li>
        <li>A simplified Method, in numbered bullet points.</li>
        <li>A photo of the final dish, but no photos of the individual steps. As well as adding visual interest (and motivation!), this will also help with the user’s ‘picking of the dish’ aspect in the search and home layouts.</li>
        </ul>
      </p>
      <p>
       Consider a ‘mobile-first’ approach. The app will primarily work in browser, as all users prefer a larger reading format as well as a full keyboard. However, there may be times when reading off a phone is useful and more counter-space friendly.
      </p>
      <figure>
        <img class="example-image box-shadow" src="/assets/images/site images/hyem/hyem_2.jpg" alt="Close up of green pears">
        <figcaption class="tape-caption">Scribbly! Used for a quick presentation before diving into Figma</figcaption>
      </figure>
      <div class="revised box-shadow">
        <ul>
        <b>REVISED:</b>
          <li>Searches can use a ‘Quick’ tag, for recipes under 30 minutes long</li>
          <li>There will be a Randomise button, for those days where users are extra unmotivated</li>
        </ul>
      </div>
      <div class="revised box-shadow">
        <ul>
        <b>REVISED:</b>
          <li>It will have an Add/Edit Recipe page</li>
        </ul>
      </div>
  </div>


  <div id="3">
    <h2>Moodboard & References</h2>
      <p>
      <a href="https://www.woksoflife.com">Woks of Life</a> has a lovely, modern aesthetic. It is easy to use, and not overwhelming, despite its extremely large database. The recipe section uses checkboxes and strikethrough text so you know where you are in the list of ingredients. The card designs are clear and appetising. This site is close to how we want HYEM to function.
      </p>
      <div class="multi-figure-flex">
        <figure>
        <img class="example-image box-shadow" src="/assets/images/site images/hyem/hyem_3.jpg" alt="Close up of green pears">
        </figure>
        <figure>
        <img class="example-image box-shadow" src="/assets/images/site images/hyem/hyem_4.jpg" alt="Close up of green pears">
        </figure>
      </div>
      <p>
      <a href="https://www.yarnsub.com">Yarn Substitutions</a> has a very good bullet-list system for telling a user what properties of yarn match up with others. With HYEM, it could be used to quickly detail possible substitutions in a recipe for instance, chopped tomatoes with plum tomatoes or passata.
      </p>
      <figure>
      <img class="example-image box-shadow" src="/assets/images/site images/hyem/hyem_5.jpg" alt="Close up of green pears">
      </figure>
      <p>
      <a href="https://www.indianhealthyrecipes.com/">Indian Healthy Recipes</a> employs mini-lists of ingredients in the Method, to reduce scrolling back up and losing track of where you are. However, this may contribute to reading bulk, and is worth checking in a mock-up.
      </p>
      <figure>
       <img class="example-image box-shadow" src="/assets/images/site images/hyem/hyem_6.jpg" alt="Close up of green pears">
      </figure>
      <div class="revised box-shadow">
        <b>REVISED:</b>
        <br>
        In mocking up frames for HYEM, I found that having the Ingredients and Method lists side-by-side reduced the need to scroll back and forth. This design kept all the necessary information on the screen, which also made it quicker to see a full overview of the recipe.
      </div>
  </div>


  <div id="4">
    <h2>User Flow (FigJam)</h2>
    <p>
      The initial User Flow only took into account the search steps. After multiple talks with the users and developer, I added the ability to add a ‘Quick’ variable for fast recipes, and made the Add Recipe and Edit Recipe pages the same page. 
    </p>
    <p>
      We also discussed the design of the Home page; to reduce user frustration, we would have the search function on it, like a search engine would, with 3 cards of randomised recipes below to prompt answers.
    </p>
    <figure>
      <img class="example-image box-shadow" src="/assets/images/site images/hyem/hyem_7.jpg" alt="Close up of green pears">
      <figcaption class="tape-caption">Before</figcaption>
    </figure>
    <figure>
      <img class="example-image box-shadow" src="/assets/images/site images/hyem/hyem_8.png" alt="Close up of green pears">
      <figcaption class="tape-caption">After</figcaption>
    </figure>
  </div>


  <div id="5">
    <h2>Wireframes (Figma)</h2>
    <p>
    To test the User Flow, it was time to make some mock-ups! I find visualising the app makes it easier to see what changes need to be done with the design (and user flow) and I can problem solve in the moment. This was also a good chance to practise with a design system (in this case the Material 3 Design Kit) to make the transition into development more efficient.
    </p>
    <p>
    I chose 2 recipes to focus on that would give me some boundaries I needed to test:
    <ol>
      <li>Chilli con Carne, a recipe with a very long list of ingredients</li>
      <li>Gochujang Honey Pork and Pineapple, a Quick recipe with a long (2, 3 line) title</li>
    </ol>
    </p>
    <div class="multi-figure-flex">
      <figure>
        <img class="example-image box-shadow" src="/assets/images/site images/hyem/hyem_9.png" alt="Close up of green pears">
        <figcaption class="tape-caption">1. Play around with components</figcaption>
      </figure>
      <figure>
        <img class="example-image box-shadow" src="/assets/images/site images/hyem/hyem_10.png" alt="Close up of green pears">
        <figcaption class="tape-caption">2. Sometimes it isn't clicking–</i></figcaption>
      </figure>
    </div>
    <figure>
      <img class="example-image box-shadow" src="/assets/images/site images/hyem/hyem_11.png" alt="Close up of green pears">
      <figcaption class="tape-caption">3. –but keep going!</figcaption>
    </figure>
    <figure>
      <img class="example-image box-shadow" src="/assets/images/site images/hyem/hyem_13.png" alt="Close up of green pears">
      <figcaption class="tape-caption">Testing longer titles</figcaption>
    </figure>
    <figure>
      <img class="example-image box-shadow" src="/assets/images/site images/hyem/hyem_12.png" alt="Close up of green pears">
    </figure>
    <p>
    For the Add/Edit Recipe page, forms came to mind. I have many irks about forms (mostly due to a lack of clarity), but it was the best format for the function. I looked to Google Forms and Tumblr’s Add Forms pages as a starting point, then browsed Figma’s Community page. I particularly liked <a href="figma.com/community/file/1245819860573892807/ui-ux-design-for-food-recipes-application">Galih Ayu Kinanti’s UI/UX Design for Food Recipes Application design file</a>.
    </p>
    <figure>
      <img class="example-image box-shadow" src="/assets/images/site images/hyem/hyem_14.png" alt="Close up of green pears">
    </figure>
  </div>

  <div id="6">
    <h2>Prototyping</h2>
      <p>
      Coming soon...!
      </p>
    <figure>
      <img class="example-image box-shadow" src="/assets/images/site images/hyem/hyem_15.png" alt="Close up of green pears">
    </figure>
  </div>

</div>