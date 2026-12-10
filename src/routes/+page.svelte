<script>
    import Background from '#lib/Background.svelte'
    import Images from '#lib/Images.svelte';
	import Grid from '../lib/Grid.svelte';

    let { data } = $props();
    const rows = $derived(data.rows)
    // $inspect(rows)
    
    let open = $state(true);

</script>

<div class="g-content-wrapper" style="grid-template-columns: {open ? '1fr 300px' : '1fr 0px'}">
    <div class="g-map-container">
        <Background/>
        <Images {rows}/>
        <Grid {rows}/>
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
        'left': 0;
        'top': 0; */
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
        'left': 10px;
        'top': 10px;
        width: 80px;
        height: 80px;
    } */

</style>