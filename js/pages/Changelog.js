export default {
    template: `
        <main v-if="loading">
            <Changelog></Changelog>
        </main>
        <div v-else class="page-changelog">
            <div class="change">
                <h2>04/12/2026</h2>
                <p>"BOBER CHALLENGE" has been removed from the list due to being unrated, pushing "MoPlPl2" back into the main list.</p>
            </div>
            <div class="change">
                <h2>22/11/2026</h2>
                <p>"BOBER CHALLENGE" has been placed at #38, pushing "MoPlPl2" into the extended list.</p>
            </div>
            <div class="change">
                <h2>05/09/2026</h2>
                <p>"Volcano Cave" has been placed at #24, pushing "HOW DO I PLATFORMER" into the extended list.</p>
                <p>"2 rooms lvl" has been placed at #31, pushing "Thisishowyoueataburger" into the extended list.</p>
                <p>"Fifty" has been placed at #35, pushing "Spider part" into the extended list.</p>
                <p>"Robot and Ball Level I Guess" has been placed at #40, pushing "Worlds Easiest Game" into the extended list.</p>
            </div>
            <div class="change">
                <h2>11/08/2026</h2>
                <p>"Take Pride" has been placed at #6, pushing "IWannaDanceDance" out of the top 10 and "A aa aa a a a a a a a a a aa a a aaa" into the extended list.</p>
                <p>"You Cant Stop" has been placed at #43, pushing "I Wanna Slope Boost" into the extended list.</p>
            </div>
            <div class="change">
                <h2>31/07/2026</h2>
                <h3>v1.3</h3>
                <p>Added enjoyment ratings to levels! Please check your past records, if one is missing a rating and you would like to add it, DM "ki07crafT" on Discord.</p>
            </div>
            <div class="change">
                <h2>17/07/2026</h2>
                <p>"Spamish" has been placed at #19, pushing "TimeMaze2" into the extended list.</p>
            </div>
            <div class="change">
                <h2>30/06/2026</h2>
                <p>"Myrce" has been moved #6 -> #4.</p>
                <p>"IWannaDanceDance" has been moved #12 -> #10, replacing "Trials of Elements" in the top 10.</p>
                <p>"Slope Tower" has been moved #23 -> #27.</p>
            </div>
            <div class="change">
                <h2>10/06/2026</h2>
                <p>"HELIOPOLIS" has been placed at #28, pushing "ultra dash" into the extended list.</p>
            </div>
            <div class="change">
                <h2>02/06/2026</h2>
                <h3>v1.2.4</h3>
                <p>Main list is now complete, the list reached 75 levels with new placements (see below)!</p>
                <h3>Placements</h3>
                <p>"Space Race" has been placed at #4, pushing "IWannaDanceDance" out of the top 10.</p>
                <p>"Milky Ways" has been placed at #9, pushing "IWannaBeOrNotToBe" out of the top 10.</p>
            </div>
            <div class="change">
                <h2>26/05/2026</h2>
                <p>"VerySwagChip" has been placed at #27.</p>
            </div>
            <div class="change">
                <h2>24/04/2026</h2>
                <p>"Shipping1" has been placed at #4, pushing "I WANNA BE THE don" out of the top 10.</p>
            </div>
            <div class="change">
                <h2>21/04/2026</h2>
                <p>"Swag Processing" has been placed at #30.</p>
            </div>
            <div class="change">
                <h2>14/04/2026</h2>
                <p>"i am the wamba" has been placed at #1, dethroning "3x3" and pushing "Two Steps Ahead" out of the top 10.</p>
            </div>
            <div class="change">
                <h2>01/04/2026</h2>
                <p>FIRE IN THE HOLE!</p>
                <p>:)</p>
            </div>
            <div class="change">
                <h2>27/03/2026</h2>
                <p>"IWannaDanceDance" has been moved #11 -> #8, pushing "The Agony Tower" out of the top 10.</p>
                <p>"shock therapy" has been placed at #53.</p>
            </div>
            <div class="change">
                <h2>26/03/2026</h2>
                <p>"Defeated Swag" has been placed at #27.</p>
            </div>
            <div class="change">
                <h2>24/03/2026</h2>
                <p>Fixed an issue caused by the previous update which made clicking on a link to see the completion video from a player profile in the leaderboard impossible.</p>
                <p>Work on roulette system has benn started, it will hopefully be finished soon.</p>
            </div>
            <div class="change">
                <h2>23/03/2026</h2>
                <h3>v1.2.3</h3>
                <p>Different text styles depending on placement modified a bit, plus now also apply to leaderboard.</p>
                <h3>Placements</h3>
                <p>"Swag" has been placed at #32.</p>
            </div>
            <div class="change">
                <h2>18/03/2026</h2>
                <p>"Boss Barrage" has been placed at #41.</p>
            </div>
            <div class="change">
                <h2>14/03/2026</h2>
                <p>"IWannaBeOrNotToBe" has been placed at #7, pushing "IWannaDanceDance" out of the top 10.</p>
            </div>
            <div class="change">
                <h2>03/03/2026</h2>
                <p>"room level" has been placed at #48.</p>
                <p>"Xyldraxx" has been moved #6 -> #4.</p>
                <p>"I wanna be the girl" has been moved #16 -> #12.</p>
            </div>
            <div class="change">
                <h2>27/02/2026</h2>
                <p>"Trials of Elements" has been moved #4 -> #5.</p>
            </div>
            <div class="change">
                <h2>19/02/2026</h2>
                <p>"RIGEL" has been placed at #2, pushing "snow world" out of the top 10.</p>
                <p>"the world easiest level" has been placed at #25.</p>
                <p>"Tidal trials" has been placed at #39.</p>
            </div>
            <div class="change">
                <h2>09/02/2026</h2>
                <p>"Trials of elements" has been placed at #3, pushing "Final Destination" out of the top 10.</p>
                <p>"Robot level I Guess" has been placed at #44.</p>
                <p>"Interception" has been placed at #45.</p>
                <p>"TrOlLeD aNd TrOlLeD" has been placed at #46.</p>
            </div>
            <div class="change">
                <h2>07/02/2026</h2>
                <h3v1.2.2</h3>
                <p>Added coins displays</p>
                <h3>Placements</h3>
                <p>"a7852b2811c1992" has been placed at #36.</p>
                <p>"Tough Day" has been placed at #46.</p>
                <p>"Flash Game" has been placed at #47.</p>
                <p>"MoPlPl2" has been placed at #48.</p>
                <p>"Worlds Easiest Game" has been placed at #49.</p>
                <p>"Spider part" has been placed at #50.</p>
                <p>"HOW DO I PLATFORMER" has been placed at #52.</p>
                <p>"A aa aa a a a a a a a a a aa a a aaa" has been placed at #54.</p>
                <p>"TimeMaze2" has been placed at #55.</p>
            </div>
            <div class="change">
                <h2>06/02/2026</h2>
                <p>"ChromaLightJugBacon" has been placed at #24.</p>
                <p>"Switch" has been placed at #25.</p>
                <p>"Oxogen" has been placed at #27.</p>
                <p>"50roomsOfDifficulty" has been placed at #29.</p>
                <p>"ten plat" has been placed at #30.</p>
                <p>"MindSet" has been placed at #31.</p>
                <p>"NEW PLACE" has been placed at #33.</p>
                <p>"Dark And Light" has been placed at #34.</p>
                <p>"Mindset II" has been placed at #35.</p>
                <p>"the shelf" has been placed at #36.</p>
                <p>"Jam Heights" has been placed at #37.</p>
                <p>"Thermometer" has been placed at #38.</p>
                <p>"wait what a plat lvl" has been placed at #39.</p>
                <p>"MESMERIZER" has been placed at #40.</p>
                <p>"Atone the HtP" has been placed at #41.</p>
                <p>"hollow cube" has been placed at #42.</p>
                <p>"Before New Year" has been placed at #43.</p>
                <p>"Winter Storm" has been placed at #44.</p>
                <p>"Thisishowyoueataburger" has been placed at #45.</p>
                <p>"I Wanna Slope Boost" has been placed at #46.</p>
                <p>"ultra dash" has been placed at #47.</p>
            </div>
            <div class="change">
                <h2>03/02/2026</h2>
                <p>"5 rooms of" has been placed at #22.</p>
                <p>"john pork at 3AM" has been placed at #23.</p>
                <p>"C i r c l e s" has been placed at #24.</p>
                <p>"HYPER dash" has been placed at #25.</p>
                <p>"iwannabethesigma" has been placed at #26.</p>
            </div>
            <div class="change">
                <h2>31/01/2026</h2>
                <h3>v1.2.1</h3>
                <p>The roulette tab has been temporarily removed, I will try to rework it to work with platformer levels as percentage doesn't quite make sense.</p>
                <h3>Placements</h3>
                <p>"The Agony Tower" has been placed at #7, below "Two Steps Ahead", pushing "7" out of the top 10.</p>
            </div>
            <div class="change">
                <h2>30/01/2026</h2>
                <p>Added changelog tab. Older changelogs are not available.</p>
                <p>This page will show all future changes to list rankings aswell as changes to the list format or rules.</p>
            </div>
        </div>
    `,
};
