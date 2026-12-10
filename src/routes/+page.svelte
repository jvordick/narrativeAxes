<script>
    import Background from '#lib/Background.svelte'
    import Images from '#lib/Images.svelte';
	import Grid from '../lib/Grid.svelte';

    const images = [
        {fileName: 'images/after_storm_wapo.png' , publication: 'The Washington Post and Independent Lens', date: '2015-04-07', left: '80', top: '65', title: 'After the Storm', category: 'multimedia investigation', link: 'https://www.washingtonpost.com/pr/wp/2015/04/27/independent-lens-and-the-washington-post-launch-first-joint-online-distribution-venture-after-the-storm/'},
        {fileName: 'images/trading_game_bloomberg.png' , publication: 'Bloomberg', date: '2015-12-09', left: '80', top: '9', title: 'The Trading Game', category: 'game', link: 'https://www.bloomberg.com/features/2015-stock-chart-trading-game/'},
        {fileName: 'images/gerrymandering_nyt.png' , publication: 'The New York Times', date: '2022-01-27', left: '85', top: '15', title: 'Can You Gerrymander Your Party to Power?', category: 'game', link: 'https://www.nytimes.com/interactive/2025/us/politics/congressional-gerrymandering-redistricting-game.html'},
        {fileName: 'images/up_north_msj.png' , publication: 'Milwaukee Journal Sentinel', date: '2017-07-10', left: '28', top: '13', title: "Where does 'up north' begin for Wisconsinites? Draw your own line", category: 'where do you fit in?', link: 'https://projects.jsonline.com/news/2017/7/10/where-does-up-north-begin-wisconsinites-draw-your-own-line.html'},
        {fileName: 'images/gerrymandering_wapo.png' , publication: 'The Washington Post', date: '2022-01-10', left: '80', top: '24', title: 'Play mini golf to see how politicians tilt elections using maps', category: 'game', link: 'https://www.washingtonpost.com/politics/interactive/2022/redistricting-mini-golf/'},
        {fileName: 'images/six_durations_fa.png' , publication: 'Forensic Architecture', date: '2019-09-18', left: '75', top: '80', title: 'Six Durations of a Split Second: The Killing of Harith Augustus ', category: 'multimedia investigation', link: 'https://forensic-architecture.org/investigation/the-killing-of-harith-augustus'},
        {fileName: 'images/submersible_wsj.png' , publication: 'The Wall Street Journal', date: '2023-06-22', left: '38', top: '59', title: 'See How Deep the Titan Submersible and Wreck of the Titanic Are', category: 'one big chart', link: 'https://www.wsj.com/us-news/how-deep-is-the-titan-submersible-titantic-c3633649?mod=author_content_page_1_pos_36'},
        {fileName: 'images/oneName_twoLists_airwars.png' , publication: 'Airwars', date: '2024-07-24', left: '50', top: '53', title: 'One Name, Two Lists', category: 'scrolly', link: 'https://gaza-civilians.airwars.org/'},
        {fileName: 'images/incident.png' , publication: 'Bill Morrison', date: '2024-08-28', left: '90', top: '90', title: 'Incident', category: 'multimedia investigation', link: 'https://www.newyorker.com/culture/the-new-yorker-documentary/incident-shows-how-officers-react-when-a-police-killing-is-caught-on-tape#:~:text=New%20Yorker%20Documentary-,%E2%80%9CIncident%E2%80%9D%20Shows%20How%20Officers%20React%20When%20a%20Police%20Killing%20Is,attempts%20to%20shape%20the%20story.'},
        {fileName: 'images/killings_they_tweeted_airwars.png' , publication: 'Airwars', date: '2024-10-09', left: '60', top: '60', title: 'The Killings They Tweeted', category: 'multimedia investigation', link: 'https://idf-tweets-gaza.airwars.org/'},
        {fileName: 'images/nursing_home_inspect_propublica.png' , publication: 'ProPublica', date: '2026-11-01', left: '10', top: '10', title: 'Nursing Home Inspect', category: 'dashboard', link: 'https://projects.propublica.org/nursing-homes/'}, 
        {fileName: 'images/snow_fall_nyt.png' , publication: 'The New York Times', date: '2012-12-01', left: '70', top: '70', title: 'Snow Fall', category: 'multimedia investigation', link: 'https://www.nytimes.com/projects/2012/snow-fall/index.html#/?part=tunnel-creek'},
        {fileName: 'images/extremely_detailed_map_nyt.png' , publication: 'The New York Times', date: '2025-01-01', left: '46', top: '15', title: 'An Extremely Detailed Map of the 2024 Election', category: 'explore for yourself', link: 'https://www.nytimes.com/interactive/2025/us/elections/2024-election-map-precinct-results.html'},
        {fileName: 'images/nonprofit_explorer_propublica.png' , publication: 'ProPublica', date: '2013-05-01', left: '13', top: '13', title: 'Nonprofit Explorer', category: 'dashboard', link: 'https://projects.propublica.org/nonprofits/'},
        {fileName: 'images/anthropic_upshot.png' , publication: 'The New York Times', date: '2026-11-19', left: '30', top: '20', title: 'How Much Anthropic Are You About to Own?', category: 'where do you fit in?', link: 'https://www.nytimes.com/2026/11/19/upshot/anthropic-ipo-stock.html'},
        {fileName: 'images/aca_rates_wapo.png' , publication: 'The Washington Post', date: '2026-10-29', left: '26', top: '40', title: 'ACA premiums are getting more expensive. Here’s who will be paying the most.', category: 'where do you fit in?', link: 'https://www.washingtonpost.com/health/interactive/2026/10/29/aca-premiums-are-going-up-again-see-what-it-means-you/'},
        {fileName: 'images/gas_calculator_upshot.png' , publication: 'The New York Times', date: '2026-06-11', left: '24', top: '27', title: 'Electric vs. Gas Car Calculator: Which Is the Better Deal?', category: 'where do you fit in?', link: 'https://www.nytimes.com/interactive/2025/upshot/ev-vs-gas-calculator.html'},
        {fileName: 'images/uber_ft.png' , publication: 'Financial Times', date: '2017-10-01', left: '70', top: '45', title: 'The Uber Game', category: 'game', link: 'https://ig.ft.com/uber-game/'},
        {fileName: 'images/courts_pudding.png' , publication: 'The Pudding', date: '2024-09-01', left: '35', top: '12', title: 'bball courts mapped', category: 'explore for yourself', link: 'https://pudding.cool/2024/09/courts/'},
        {fileName: 'images/free_kick_wsj.png' , publication: 'The Wall Street Journal', date: '2026-07-07', left: '73', top: '12', title: 'Can You Save a Penalty Kick? Play Our Game to Find Out.', category: 'game', link: 'https://www.wsj.com/sports/soccer/can-you-save-a-penalty-kick-play-our-game-to-find-out-7e1d84cc'},
        {fileName: 'images/al_qaeda_charticle_nyt.png' , publication: 'The New York Times', date: '2011-09-30', left: '10', top: '80', title: 'Killing of Awlaki Is Latest in Campaign Against Qaeda Leaders', category: 'charticle', link: 'https://archive.nytimes.com/www.nytimes.com/interactive/2011/09/30/world/middleeast/the-killing-of-anwar-al-awlaki.html'},
        {fileName: 'images/nvidia_timeline_nyt.png' , publication: 'The New York Times', date: '2026-12-03', left: '12', top: '65', title: 'Overlapping Timelines: Nvidia Chief’s Affair and a U.S. Chip Investigation', category: 'charticle', link: 'https://www.nytimes.com/interactive/2026/11/13/technology/nvidia-jensen-huang.html'},
        {fileName: 'images/pennies_wsj.png' , publication: 'The Wall Street Journal', date: '2026-06-11', left: '60', top: '75', title: 'You Have No Idea What a Trillion Dollars Is—and We Have Proof', category: 'scrolly', link: 'https://www.wsj.com/business/trillions-game-spacex-first-trillionaire-elon-musk-75cfbf1b?mod=author_content_page_1_pos_9'},
        {fileName: 'images/protests_india_reuters.png' , publication: 'Reuters', date: '2026-10-14', left: '28', top: '74', title: 'How India polices protests', category: 'charticle', link: 'https://www.reuters.com/graphics/INDIA-POLITICS/POLICING/znvngnxmdpl/'},
        {fileName: 'images/choking_hormuz_nyt.png' , publication: 'The New York Times', date: '2026-03-25', left: '49', top: '67', title: 'The Choking of Hormuz', category: 'one big chart', link: 'https://www.nytimes.com/interactive/2026/03/25/business/energy-environment/strait-hormuz-oil-gas.html'},
        {fileName: 'images/thanksgiving_wsj.png' , publication: 'The Wall Street Journal', date: '2021-11-09', left: '51', top: '80', title: 'Thanksgiving Dinner Staples Are Low in Stock Thanks to Supply-Chain Issues', category: 'scrolly', link: 'https://www.wsj.com/business/retail/thanksgiving-dinner-staples-might-be-hard-to-find-thanks-to-supply-chain-issues-11636453800?mod=author_content_page_2_pos_9'},
        {fileName: 'images/unexploded_bombs_reuters.png' , publication: 'Reuters', date: '2025-04-17', left: '71', top: '90', title: 'Gazans survive among unexploded bombs', category: 'scrolly', link: 'https://www.reuters.com/graphics/ISRAEL-PALESTINIANS/GAZA-ORDNANCE/byvrxbenwve/'},
        {fileName: 'images/satellites_die_zeit.png' , publication: 'Die Zeit', date: '2026-12-03', left: '46', top: '86', title: 'So greift Russland im Weltall an', category: 'scrolly', link: 'https://www.zeit.de/politik/ausland/2026-12/spionage-weltall-russland-bundeswehr-satelliten'},
        {fileName: 'images/data_centers_math_nyt.png' , publication: 'The New York Times', date: '2026-10-15', left: '60', top: '86', title: 'What Are Data Centers Doing? A Mind-Boggling Amount of Math.', category: 'scrolly', link: 'https://www.nytimes.com/interactive/2026/10/15/upshot/ai-data-center-math.html'},
        {fileName: 'images/my_life_in_limbo_stitch.png' , publication: 'Stitch Media', date: '2020-11-01', left: '82', top: '75', title: 'My Life in Limbo', category: 'multimedia investigation', link: 'https://www.mylifeinlimbo.ca/'},
        {fileName: 'images/data_centers_bloomberg.png' , publication: 'Bloomberg', date: '', left: '40', top: '73', title: 'AI Data Centers Release Heat, Posing New Problem for Cities', category: 'scrolly', link: 'https://www.bloomberg.com/graphics/2026-ai-data-center-heat-pollution-cities/?srnd=phx-graphics-v2'},
        {fileName: 'images/elections_reuters.png' , publication: 'Reuters', date: '2026-09-03', left: '18', top: '60', title: 'US midterm results in maps and charts', category: 'charticle', link: 'https://www.reuters.com/graphics/US-ELECTIONS/GRAPHICS-BLOG/akpelkldzvr/'},
        {fileName: 'images/senate_election_nyt.png' , publication: 'The New York Times', date: '2026-11-04', left: '23', top: '89', title: 'The 7 States That Flipped and Broke Republican Control of the Senate', category: 'charticle', link: 'https://www.nytimes.com/interactive/2026/11/04/us/elections/midterms-senate-states.html'},
        {fileName: 'images/cozy_game_reuters.png' , publication: 'Reuters', date: '2025-01-01', left: '84', top: '40', title: 'Cozy comfort', category: 'game', link: 'https://www.reuters.com/graphics/VIDEO-GAMES/MENTAL-HEALTH/akpeewkqgpr/'},
        {fileName: 'images/restaurant_menus_pudding.png' , publication: 'The Pudding', date: '2026-06-01', left: '42', top: '26', title: '5,000 restaurant menus', category: 'explore for yourself', link: 'https://pudding.cool/2026/06/menu-collection/'},
        {fileName: 'images/neighborhoods_nyt.png' , publication: 'The New York Times', date: '2023-10-09', left: '43', top: '13', title: 'An Extremely Detailed Map of New York City Neighborhoods', category: 'explore for yourself', link: 'https://www.nytimes.com/interactive/2023/upshot/extremely-detailed-nyc-neighborhood-map.html'},
        {fileName: 'images/heklina_closet_sfc.png' , publication: 'San Francisco Chronicle', date: '2025-09-26', left: '37', top: '78', title: 'Inside Heklina\'s Closet', category: 'scrolly', link: 'https://www.sfchronicle.com/projects/2025/heklina-drag-closet/'},
        {fileName: 'images/school_explorer_texastrib.png' , publication: 'The Texas Tribune', date: '2012-07-17', left: '8', top: '14', title: 'Texas Public Schools Explorer', category: 'dashboard', link: 'https://schools.texastribune.org/'},
        {fileName: 'images/data_center_near_me_texastrib.png' , publication: 'The Texas Tribune', date: '2026-09-02', left: '14', top: '25', title: 'Find data centers near you in Texas with our search tools', category: 'where do you fit in?', link: 'https://www.texastribune.org/2026/09/02/texas-data-center-information-lookups/'},
        {fileName: 'images/russian_grain_fleet_bellingcat.png' , publication: 'Bellingcat', date: '2025-10-23', left: '40', top: '79', title: 'Russia’s Grain Smuggling Fleet Continues Undeterred', category: 'scrolly', link: 'https://www.bellingcat.com/news/2025/10/23/russias-grain-smuggling-fleet-continues-undeterred/'},
        {fileName: 'images/gambling_ads_wapo.png' , publication: 'The Washington Post', date: '2026-05-19', left: '20', top: '79', title: 'We had AI analyze 50 hours of sports on TV.', category: 'charticle', link: 'https://www.washingtonpost.com/investigations/interactive/2026/05/19/post-ai-analysis-sports-tv-detected-an-excess-gambling-ads/'},
        {fileName: 'images/see_your_airport_wapo.png' , publication: 'The Washington Post', date: '2025-06-26', left: '20', top: '10', title: 'See how your airport ranks among the best in the country', category: 'where do you fit in?', link: 'https://www.washingtonpost.com/travel/interactive/2025/airports-near-me-ranked/'},
        {fileName: 'images/blm_murals_wapo.png' , publication: 'The Washington Post', date: '2025-03-20', left: '29', top: '82', title: 'D.C.’s BLM street painting is nearly gone. What about all the others?', category: 'charticle', link: 'https://www.washingtonpost.com/nation/2025/03/20/black-lives-matter-street-art/'},
        {fileName: 'images/data_centers_above_nyt.png' , publication: 'The New York Times', date: '2026-10-05', left: '55', top: '75', title: 'What the Data Center Boom Looks Like From the Sky', category: 'scrolly', link: 'https://www.nytimes.com/interactive/2026/10/05/upshot/data-center-scale.html'},
        {fileName: 'images/el_cap_drawing_nyt.png' , publication: 'The New York Times', date: '2017-06-05', left: '55', top: '65', title: 'A Record-Setting Climb Up El Capitan, Without Ropes', category: 'one big chart', link: 'https://www.nytimes.com/interactive/2017/06/05/us/el-capitan-solo-freerider-climb-alex-honnold.html'},
        {fileName: 'images/dawn_wall_close_nyt.png' , publication: 'The New York Times', date: '2015-01-04', left: '60', top: '55', title: 'The Dawn Wall, Up Close', category: 'one big chart', link: 'https://www.nytimes.com/interactive/2015/01/14/sports/the-dawn-wall-up-close.html'},
        {fileName: 'images/adam_ondra_nyt.png' , publication: 'The New York Times', date: '2021-07-21', left: '70', top: '60', title: 'Adam Ondra The Climber', category: 'multimedia investigation', link: 'https://www.nytimes.com/interactive/2021/sports/olympics/adam-ondra-climbing.html'},
        {fileName: 'images/species_save_us_wapo.png' , publication: 'The Washington Post', date: '2025-11-14', left: '45', top: '30', title: '50 Species that Save Us', category: 'explore for yourself', link: 'https://www.washingtonpost.com/climate-environment/interactive/2025/how-animals-plants-help-people-health/?itid=sf_climate-environment_toptable_1_2'},
        {fileName: 'images/rx_inspector_propublica.png' , publication: 'ProPublica', date: '2025-12-01', left: '10', top: '20', title: 'Rx Inspector', category: 'dashboard', link: 'https://projects.propublica.org/rx-inspector/'},
        {fileName: 'images/wall_sound_nyt.png' , publication: 'The New York Times', date: '2026-10-29', left: '88', top: '70', title: 'It’s the Worst Mile of the Marathon. Then the ‘Wall of Sound’ Hits', category: 'multimedia investigation', link: 'https://www.nytimes.com/interactive/2026/10/29/nyregion/nyc-marathon-running-audio.html'},
        {fileName: 'images/rcv_cnn.png' , publication: 'CNN', date: '2025-06-24', left: '60', top: '25',  title: 'Get the scoop on ranked-choice voting', category: 'game', link: 'https://www.cnn.com/interactive/politics/ranked-choice-voting-explained-dg/'},
        {fileName: 'images/fractions_second_nyt.png' , publication: 'The New York Times', date: '2010-02-26', left: '80', top: '50', title: 'Fractions of a Second: An Olympic Musical', category: 'multimedia investigation', link: 'https://archive.nytimes.com/www.nytimes.com/interactive/2010/02/26/sports/olympics/20100226-olysymphony.html?'},
        {fileName: 'images/nine_rounds_second_nyt.png' , publication: 'The New York Times', date: '2017-10-02', left: '80', top: '67', title: 'Nine Rounds a Second: How the Las Vegas Gunman Outfitted a Rifle to Fire Faster', category: 'multimedia investigation', link: 'https://www.nytimes.com/interactive/2017/10/02/us/vegas-guns.html'},
    ]

    let open = $state(true);

</script>

<div class="g-content-wrapper" style="grid-template-columns: {open ? '1fr 300px' : '1fr 0px'}">
    <div class="g-map-container">
        <Background/>
        <Images {images}/>
        <Grid {images}/>
    </div>
    <div class="g-explanation-container">
        <div class="g-explanation-text">
            <div class="g-title">
                <div class="g-open">
                    close
                    <button onclick={() => open = !open}>x</button>
                </div>
                Last year, I became obsessed with two ideas: archiving, and defining my own work.
            </div>
            <div class="g-header">On archiving</div>
            <br/><br/>
            I used to keep a list in my notes app of projects that inspired me. The list has also lived in a sticky note on my computer and in various google docs, but never somewhere that I could systematically add to. 
            <br/><br/>
            After experiencing and making regular use of the internal graphics archives during my time at The New York Times, I realized there would be significant value to formalizing my list. 
            At The Times, graphics are archived by graphic type, allowing for easy navigation when searching for a reference. 
            <br/><br/>
            While this is undoubtedly valuable, I had a different idea in mind. Last spring I was exploring various ideas for my masters thesis at Carnegie Mellon. 
            One of those ideas was to formulate a new paradigm for understanding journalistic graphics based on the form, rather than the content. I made a sketch of what this could look like (pictured below) and moved on with my semester.
            But the idea has stuck with me for the better part of a year now.
            <br/><br/>
            <img src="images/territoryMapfull.png" alt="My original map."/>
            <br/><br/>
            This is my attempt at bringing that idea to life.
            <br/><br/>
            <div class="g-header">On defining my own work</div>
            <br/><br/>
            Even though I have an overflowing portfolio of personal projects, I still often find myself explaining what kind of work I want to make by referencing other published work. Or, when that doesn't work, a smattering of adjectives including <span style:color="deepskyblue">experimental,</span> <span style:color="mediumpurple">immersive,</span> <span style:color="hotpink">experiential,</span> <span style:color="yellowgreen">data-driven,</span> etc.
            <br/><br/>
            But really, I think the best way to explain what I want to do is just to show it. For me (right now), it's the bottom right corner here.
            <br/><br/>
            For others, it might be somewhere else. So feel free to use this as a guide for where you want your work to exist!
        </div>
    </div>
    {#if !open}
    <div class="g-open">
        what am i looking at
        <button onclick={() => open = !open}>?</button>
    </div>
    {/if}

    <!-- <svg viewBox="0 0 100 100" class="g-interaction">
        <path d="M 16 32 C 16 24 8 16 0 16 C 8 16 16 8 16 0 C 16 8 24 16 32 16 C 24 16 16 24 16 32" stroke="black" fill="white"></path>
    </svg> -->
</div>


<style>

    .g-content-wrapper {
        position: absolute;
        left: 0;
        top: 0;
        height: 100%;
        width: 100%;
        overflow: hidden;
        display: grid;
        transition: grid-template-columns 1s ease;
    }

    .g-map-container {
        /* position: absolute;
        left: 0;
        top: 0; */
        position: relative;
        height: 100%;
        width: 100%;
        overflow: hidden;
    }

    .g-explanation-container {
        background-color: white;
        padding: 0px 10px 10px 10px;
        font-family: system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, 'Open Sans', 'Helvetica Neue', sans-serif;
        color: black;
        font-size: 13px;
        border-left: solid black 1px;
        overflow-y: scroll;
        overflow-x: hidden;
    }

    .g-explanation-text img {
        display: inline;
        width: 100%
    }

    .g-title {
        position: sticky;
        font-weight: normal;
        font-size: 20px;
        top: 0px;
        padding-top: 30px;
        padding-left: 10px;
        padding-bottom: 10px;
        box-sizing: border-box;
        width: calc(100% + 20px);
        margin-left: -10px;
        background-color: white;
        border-bottom: solid black 1px;
    }

    .g-header {
        display: inline-block;
        width: calc(100% + 10px);
        margin-left: -10px;
        background-color: black;
        color: white;
        padding: 10px;
    }

    .g-open button {
        cursor: pointer;
        background-color: white;
        background-color: white;
        box-shadow: none;
        border: solid black 1px;
    }

    .g-open button:hover {
        background-color: aqua;
    }

    .g-open button:active {
        background-color: yellow;
    }

    .g-open {
        position: absolute;
        top: 5px;
        right: 5px;
        font-family: system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, 'Open Sans', 'Helvetica Neue', sans-serif;
        color: black;
        font-size: 11px;
    }

    .g-explanation-text span {
        font-weight: bold;
    }

    /* .g-interaction {
        position: absolute;
        left: 10px;
        top: 10px;
        width: 80px;
        height: 80px;
    } */

</style>