<script>
    import { explanationState } from '../state.svelte';
    import { fly } from 'svelte/transition';

    let topperHeight = $state(0);

</script>

{#if explanationState.open == true}
<div class="g-explanation-container" transition:fly={{duration: 1000, y:1000, x:0, opacity: 1}}>
    <!-- <div class="g-explanation-text"> -->
        <div class="g-title" bind:clientHeight={topperHeight}>
            <div class="g-open">
                close
                <button onclick={() => explanationState.open = !explanationState.open}>x</button>
            </div>
            Last year, I became obsessed with two ideas: archiving, and defining my own work.
        </div>

        <div class="g-scrollable" style="height:calc(100% - {topperHeight}px - 5px)">
            <div class="g-header">On archiving</div>
            <div class="g-archiving">
                <div>
                    <img src="images/territoryMapfull.webp" srcset="images/territoryMapfull.webp 900w, imagesMobile/territoryMapfull.webp 600w" 
                        sizes="(max-width: 800px) 320px, 400px"alt="My original map."
                    />
                </div>
                <div> 
                    I used to keep a list in my notes app of projects that inspired me. The list has also lived in a sticky note on my computer and in various google docs, but never somewhere that I could systematically add to. 
                    <br/><br/>
                    After experiencing and making regular use of the internal graphics archives during my time at The New York Times, I realized there would be significant value to formalizing my list. 
                    At The Times, graphics are archived by graphic type, allowing for easy navigation when searching for a reference. 
                    <br/><br/>
                    While this is undoubtedly valuable, I had a different idea in mind. Last spring I was exploring various ideas for my masters thesis at Carnegie Mellon. 
                    <br/><br/>
                    One of those ideas was to formulate a new paradigm for understanding journalistic graphics based on the form, rather than the content. 
                    <br/><br/>
                    I made a sketch of what this could look like (pictured below) and moved on with my semester. But the idea has stuck with me for the better part of a year now. This is my attempt at bringing that idea to life.
                    <br/><br/>
                </div>
            </div>
            <div class="g-header">On defining my own work</div>
            <div>
                Even though I have an overflowing portfolio of personal projects, I still often find myself explaining what kind of work I want to make by referencing other published work. Or, when that doesn't work, a smattering of adjectives including <span style:color="deepskyblue">experimental,</span> <span style:color="mediumpurple">immersive,</span> <span style:color="hotpink">experiential,</span> <span style:color="yellowgreen">data-driven,</span> etc.
                <br/><br/>
                But really, I think the best way to explain what I want to do is just to show it. For me (right now), it's the bottom right corner here.
                <br/><br/>
                For others, it might be somewhere else. So feel free to use this as a guide for where you want your work to exist!
            </div>
        </div>
    <!-- </div> -->
</div>
{/if}

<style>

    .g-explanation-container {
        position: absolute;
        top: 15%;
        left: 17.25%;
        width: 65%;
        height: 70%;
        background-color: #ffffffeb;
        border: solid black 1px;
        z-index: 65;
        overflow: hidden;
        box-sizing: border-box;
        padding: 0px;
        @media (max-width: 600px) {
            width: 340px;
            left: calc((100% - 340px) / 2);
            /* transform: translate(-50%); */
            height: 80%;
            top: 10%;
        }
    }

    .g-explanation-container img {
        display: inline;
        float: right;
        width: 400px;
        margin-left: 20px;
        @media (max-width: 800px) { float: none; width: 320px; margin-bottom: 5px; margin-left: 3px;}
        /* box-sizing: border-box; */
    }

    /* .g-archiving div {
        vertical-align: middle;
    } */

    .g-title {
        position: sticky;
        font-weight: normal;
        font-size: 20px;
        top: -5px;
        padding-top: 30px;
        padding-left: 15px;
        padding-bottom: 10px;
        box-sizing: border-box;
        margin-left: -10px;
        background-color: white;
        border-bottom: solid black 1px;
    }

    .g-scrollable {
        /* height: calc(100% - 75px); */
        overflow-y: scroll;
        overflow-x: hidden;
        padding: 0px 5px 5px 5px;
    }

    .g-header {
        display: inline-block;
        width: calc(100% + 10px);
        margin-left: -5px;
        background-color: black;
        color: white;
        padding: 10px;
        margin-bottom: 10px;
    }

    .g-open button {
        cursor: pointer;
        background-color: white;
        background-color: white;
        box-shadow: none;
        border: solid black 1px;
    }

    .g-open button:hover {
        background-color: #eaeaeabc;
    }

    .g-open button:active {
        background-color: white;
    }

    .g-open {
        position: absolute;
        top: 5px;
        right: 5px;
        color: black;
        font-size: 11px;
    }

    .g-explanation-container span {
        font-weight: bold;
    }

</style>